'use strict';
const el = selector => document.querySelector(selector);
const local = ['127.0.0.1:18871','127.0.0.1:18869'].includes(location.host);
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
let desktop = !local && /Windows NT/i.test(navigator.userAgent);
async function connectDesktop() {
  el('#desktop').hidden = true;
  el('#state').textContent = '正在查找本机面板';
  el('#refresh').disabled = true;
  const controller = new AbortController();
  const timeout = setTimeout(()=>controller.abort(),15000);
  try {
    const response = await fetch('http://127.0.0.1:18871/health',{
      credentials:'omit',cache:'no-store',redirect:'error',signal:controller.signal
    });
    if (!response.ok || await response.text() !== 'wow-panel-v1') throw Error();
    location.replace('http://127.0.0.1:18871/');
  } catch {
    el('#desktop').hidden = false;
    desktop = !pairing;
    el('#state').textContent = pairing ? '已配对，点刷新连接' : '本机面板未连接';
    el('#refresh').disabled = false;
  } finally {
    clearTimeout(timeout);
  }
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
function runtime(data) {
  const live = data.running && data.state !== '正在终止';
  el('#skillLabel').textContent=live ? '当前技能' : '已选技能';
  el('#skill').textContent=data.skill || '未接入新版面板';
  el('#model').textContent=live ? data.model || '等待模型确认' : '已暂停';
  el('#build').textContent=data.version ? 'v'+data.version : '';
  const p=data.stats?.pace;
  const enough=p && p.seconds>=60;
  el('#rate').textContent=enough ? Math.round(p.kills*3600/p.seconds) : '—';
  el('#rateNote').textContent=enough ?
    (live?'最近':'暂停前')+' '+Math.floor(p.seconds/60)+' 分 '+p.seconds%60+' 秒有效运行 · '+p.kills+' 只已确认'+(p.seconds<900?' · 样本不足 15 分钟':'') :
    '累计有效运行 1 分钟后显示估算';
}
function showStats(s) {
  el('#stats').hidden = !s;
  el('#kills').textContent = s?.short.seconds ? s.short.kills : '—';
  el('#hour').textContent = s?.hour.seconds ? s.hour.kills : '—';
  if (!s) return;
  function row(label,x) {
    const tr = document.createElement('tr');
    const duration = Math.floor(x.seconds/60)+'分'+String(x.seconds%60).padStart(2,'0')+'秒';
    for(const value of [label,x.kills,x.lost,x.failed,duration]){
      const td = document.createElement('td');
      td.textContent = x.seconds || value===label ? value : '—';
      tr.append(td);
    }
    return tr;
  }
  el('#windows').replaceChildren(row('近 5 分钟',s.short),row('近 1 小时',s.hour));
  el('#versions').replaceChildren(row('改动前',s.before),row('改动后',s.after));
  el('#version').textContent = s.change ? new Date(s.change*1000).toLocaleString('zh-CN',{hour12:false})+' · 首击识别优化' : '等待新版运行记录';
  const diff = s.after.kills-s.before.kills;
  el('#delta').textContent = !s.after.seconds ? '等待可比数据' :
    (diff===0 ? '击杀持平' : '改动后'+(diff>0?'多':'少')+'击杀 '+Math.abs(diff)+' 只')+
    (s.after.seconds<3600 ? ' · 样本未满 1 小时' : '');
}
function render(data,append) {
  if (!append) {
    snapshot = data;
    el('#updated').textContent = '上次刷新 · '+new Date(data.time*1000).toLocaleString('zh-CN',{hour12:false});
    el('#state').textContent = ({'已终止':'已暂停','正在终止':'正在暂停'})[data.state] || data.state;
    el('#state').classList.toggle('online',data.state==='运行中');
    runtime(data);
    showStats(data.stats);
    if (!data.stats) el('#kills').textContent = data.kills ?? '—';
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
  el('#message').textContent = data.state==='正在终止' ? '暂停请求已送达，请稍后点刷新确认。' :
    !snapshot?.stats ? '电脑端待更新。当前仅显示自然时间近 5 分钟击杀。' :
    snapshot.stats.hour.seconds<3600 ? '仅统计经验条增长或击杀提示。未满 1 小时按已有时长显示。' : '仅统计经验条增长或击杀提示，连续空血单独标记。';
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
    if (local && cmd==='stop' && data.running) setTimeout(()=>request('refresh'),2500);
  } catch {
    el('#message').textContent = '未收到电脑确认。请检查网络和电脑端服务，再点刷新。';
  } finally {
    el('#refresh').disabled = el('#more').disabled = false;
    el('#start').disabled = !snapshot || snapshot.running;
    el('#stop').disabled = !snapshot?.running || snapshot.state==='正在终止';
  }
}
el('#refresh').onclick=()=>desktop ? connectDesktop() : request('refresh');
el('#start').onclick=()=>request('start');
el('#stop').onclick=()=>request('stop');
el('#more').onclick=()=>request('refresh',true);
if (local) {
  for (const link of document.querySelectorAll('#sitetabs a[data-tab]')) {
    link.href = link.dataset.tab==='qwen' ? '/' :
      new URL('/us-trading-report'+new URL(link.href).pathname,'https://merliniky.github.io').href;
  }
  request('refresh');
} else if (desktop) {
  connectDesktop();
} else if (!pairing) {
  el('#pair').hidden = false;
  el('#state').textContent = '等待配对';
  el('#refresh').disabled = true;
}
