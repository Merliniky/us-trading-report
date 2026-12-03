'use strict';
const el = selector => document.querySelector(selector);
const local = location.host === '127.0.0.1:18869';
const storage = 'hunter.pair.v1';
const encoder = new TextEncoder();
const hex = bytes => Array.from(bytes, n => n.toString(16).padStart(2,'0')).join('');
const random = length => crypto.getRandomValues(new Uint8Array(length));
const format = seconds => new Date(seconds*1000).toLocaleTimeString('zh-CN',{hour12:false});
let pairing = location.hash.slice(1);
if (location.hash) history.replaceState(null,'',location.pathname);
try {
  if (/^[\w-]{43}$/.test(pairing)) localStorage.setItem(storage,pairing);
  else pairing = localStorage.getItem(storage);
} catch {
  el('#message').textContent = '无法保存配对，请在普通 Safari 标签页打开。';
}
if (!local && !pairing) {
  el('#pair').hidden = false;
  el('#state').textContent = '等待配对';
  el('#refresh').disabled = true;
}

async function remote(request) {
  const bytes = Uint8Array.from(atob(pairing.replace(/-/g,'+').replace(/_/g,'/')+'='),c=>c.charCodeAt(0));
  const key = await crypto.subtle.importKey('raw', bytes, 'AES-GCM',false,['encrypt','decrypt']);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
  const topic = 'hunter/v1/'+hex(digest.slice(0,16));
  const id = hex(random(16));
  const iv = random(12);
  const data = encoder.encode(JSON.stringify({...request,id,ts:Math.floor(Date.now()/1000)}));
  const encrypted = await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:encoder.encode('request')},key,data);
  const packet = new Uint8Array(12+encrypted.byteLength);
  packet.set(iv);
  packet.set(new Uint8Array(encrypted),12);
  const client = new Paho.Client('wss://broker.emqx.io:8084/mqtt','hp'+id.slice(0,18));
  try {
    return await new Promise((resolve,reject)=>{
      const timer = setTimeout(()=>reject(Error('timeout')),request.cmd==='start'?45000:18000);
      const fail = () => { clearTimeout(timer); reject(Error('offline')); };
      client.onConnectionLost = fail;
      client.onMessageArrived = async message => {
        try {
          const raw = new Uint8Array(message.payloadBytes);
          const decrypted = await crypto.subtle.decrypt({name:'AES-GCM',iv:raw.slice(0,12),
            additionalData:encoder.encode(id)}, key,raw.slice(12));
          const result = JSON.parse(new TextDecoder().decode(decrypted));
          clearTimeout(timer);
          resolve(result);
        } catch { /* Ignore unauthenticated messages. */ }
      };
      client.connect({useSSL:true,mqttVersion:4,timeout:10,onFailure:fail,onSuccess(){
        client.subscribe(topic+'/reply/'+id,{onFailure:fail,onSuccess(){
          client.send(topic+'/request',packet.buffer,0,false);
        }});
      }});
    });
  } finally {
    if(client.isConnected()) client.disconnect();
  }
}

let cursor = 0;
let snapshot;
function render(data,append) {
  if (!append) {
    snapshot = data;
    el('#updated').textContent = '上次刷新 · '+new Date(data.time*1000).toLocaleString('zh-CN',{hour12:false});
    el('#state').textContent = data.state;
    el('#state').classList.toggle('online',data.state==='运行中');
    el('#kills').textContent = data.kills;
    el('#action').textContent = data.action || '—';
    el('#latency').textContent = data.latency ? data.latency+' 秒' : '—';
    el('ol').replaceChildren();
  }
  for (const [id,ts,kind,msg] of data.events) {
    const row = document.createElement('li');
    const stamp = document.createElement('time');
    const text = document.createElement('span');
    stamp.textContent = ts ? format(ts) : '旧日志';
    if(ts && new Date(ts*1000).toDateString() !== new Date(data.time*1000).toDateString()){
      stamp.textContent = new Date(ts*1000).toLocaleDateString('zh-CN')+' '+format(ts);
    }
    text.textContent = msg;
    row.className = kind;
    row.append(stamp,text);
    el('ol').append(row);
    cursor = id;
  }
  el('#empty').hidden = !!el('ol').children.length;
  el('#more').hidden = !data.more;
  el('#message').textContent = data.state==='正在终止' ? '终止请求已送达，请稍后点刷新确认。' :
    data.seconds<300 ? '本轮已记录 '+data.seconds+' 秒，击杀按已确认的战斗结束事件统计。' : '击杀按经验条增长、连续空血或击杀提示统计。';
}

async function request(cmd,append=false) {
  const body = {cmd,before:append?cursor:0};
  document.querySelectorAll('button').forEach(button=>button.disabled=true);
  el('#message').textContent = '正在连接电脑…';
  try {
    const data = local ? await (await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify(body)})).json() : await remote(body);
    if(data.error) throw Error();
    render(data,append);
  } catch {
    el('#message').textContent = '未收到电脑确认。请检查网络和电脑端服务，再点刷新。';
  } finally {
    el('#refresh').disabled = el('#more').disabled = false;
    el('#start').disabled = !snapshot || snapshot.running;
    el('#stop').disabled = !snapshot?.running || snapshot.state==='正在终止';
  }
}
el('#refresh').onclick=()=>request('refresh');
el('#start').onclick=()=>request('start');
el('#stop').onclick=()=>request('stop');
el('#more').onclick=()=>request('refresh',true);
