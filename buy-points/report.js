window.BUY_POINTS_REPORT = {
  "meta": {
    "title": "投资买点周报（按各股自身均线看图）",
    "edition": "2026-W50（2026-12-11周五正常收盘终稿；按各公司自身买点均线，不以统一的5月/5季线为买点）",
    "generatedAt": "2026-12-12 06:49:20",
    "generatedAtTimeZone": "Asia/Shanghai",
    "generatedAtNote": "报告生成时间为北京时间（Asia/Shanghai，UTC+8）。价格与均线截止于2026-12-11（周五）常规交易时段收盘，对应北京时间2026-12-12 05:00（美东冬令时收盘后）。本报告是本周周五收盘后的终稿。12月月线与2026年四季度季线、2026年年线仍为未结束周期的暂定值（用截止日收盘）。",
    "dataAsOfTradingDate": "2026-12-11",
    "dataAsOfNote": "2026-12-11是本周最后一个美股常规交易日，当日正常于美东16:00收盘。本报告采用该常规交易时段收盘价，是周五收盘后的终稿。",
    "currency": "USD",
    "supersedes": "此前截止2026-12-04收盘的2026-W49终稿（buy-points/reports/report-2026-12-04.json）。",
    "sources": [
      "历史日线：Yahoo Finance 前复权日线（截至 2026-12-04）接入 StockAnalysis 2026-12-07 至 2026-12-11 日线；2026-12-11 收盘以 StockAnalysis 历史行情表的常规时段收盘价为准，并与该站历史接口不一致处逐一核对。GOOGL、WM 在缓存之后的除息已按复权系数补调历史价格",
      "SpaceX 仅使用 2026-06-12 及之后的公开交易数据",
      "纽约证交所常规交易日历（本周无假期、无提前收盘）"
    ],
    "berkshireCalibration": {
      "symbol": "BRK-B",
      "userRule": {
        "monthly": "30月线下方为第一买点，60月线第二买点，125月线第三买点",
        "weekly": "125周线是买点",
        "quarterly": "SMA10第一买点，SMA30第三买点（未给出第二买点，本报告不自行发明）",
        "annual": "SMA5第一买点，SMA10第二买点"
      },
      "operationalDefinition": "第几买点表示更深、更长周期的买点：第一买点是较常见的回踩支撑，第二、第三买点需要更深的调整才出现。操作上，当收盘价到达或跌破该均线±2%一带，或当周最低价进入该带/吞破后收盘站稳（收盘不低于均线下方2%），且该均线向上，即视为触发该买点。月线第一买点=价格到或跌破30月线一带，以此类推。",
      "chartConfirmation": "1996年以来的复权周/月/季/年线图与上述分层一致。月线SMA30在2010、2011、2016、2018–19、2020、2022、2026年4月多次成为支撑；SMA60在2009、2011、2020年被触及；SMA125主要出现在2008–09年，2011年9月也曾接近。周线SMA125成功回踩次数多、识别度高。季线SMA20历史上也有支撑，但按用户只给出第一（MA10）与第三（MA30），不增设第二买点。",
      "current": "2026-12-11收盘560.72美元。本周没有触发。距离各层第一买点：周线买点（周线SMA125）+13.97%、月线第一买点（月线SMA30）+13.08%、季线第一买点（季线SMA10）+12.70%、年线第一买点（年线SMA5）+28.48%。"
    },
    "methodology": {
      "priceSeries": "用前复权收盘价做简单移动平均。周线按周五结束的自然周；以周五常规交易时段收盘作为周收盘，本周最低价取周一至周五交易日极值。月、季、年线同样用截止日作为未结束周期的暂定收盘。",
      "fiveWeekRule": "5周线不是买点，不用于触发、分层或排序。",
      "perStockSelection": "先在伯克希尔图上校准用户给出的均线，再对其余公司分别看图。不把伯克希尔的组合自动套到其他公司；只有该股自己的图也能指出至少一次（尽量多次）历史价格在该线附近获得支撑时，才采用该均线。选出的均线必须能指出历史触碰依据。若历史不够（如SPCX，或Visa的125月线、年线SMA10），标为历史不足，暂不给出。",
      "triggerThresholds": {
        "bandPct": 2.0,
        "thisWeek": "本周收盘距该股自己的买点均线在±2%以内，或本周最低价进入该带或吞破后收盘站稳（收盘不低于均线下方2%），且该均线向上，记为本周触发。",
        "notCounted": "仅在本月/本季/本年更早时候回踩、本周收盘已离开±2%带的，只作为背景说明，不记为本周触发。均线向下时即使踩线也不记为买点。"
      },
      "ranking": "用户名单与推荐名单分别排序。先排本周已触发的标的，触发了更深买点（第三优于第二优于第一）的更靠前；同一深度内，距该买点越近或略跌破越靠前。未触发的排在后面，按距离趋势向上的最近选定买点均线的远近排序；远低于且趋势转坏的加罚。历史不足、无法给出买点的排在最后。",
      "spacexRule": "SPCX只使用2026-06-12（含）之后的公开行情，不混用旧代码，不用5周线或任何不足样本的均线硬算买点。"
    },
    "disclaimer": "本报告根据公开行情与复权均线做看图整理，供研究参考，不构成投资建议、要约或对未来收益的保证。历史支撑不能保证未来同样有效。买入、持有或卖出应由读者自行判断并承担风险。"
  },
  "userList": [
    {
      "name": "麦当劳",
      "ticker": "MCD",
      "yahooSymbol": "MCD",
      "isPrivate": false,
      "lastClose": 283.78,
      "lastCloseDate": "2026-12-11",
      "currency": "USD",
      "weekLow": 279.35,
      "monthLow": 270.82,
      "quarterLow": 227.61,
      "yearLow": 227.61,
      "buyPointSelectionRationale": "麦当劳近年沿均线走得更平，周线除SMA125外，2020年和2026年的深回撤还明确触及SMA200，故把200周线列为该股自己的周线第二买点。月线仍以30/60/125为第一至第三买点：2020、2022年主要在30月线，2026年这轮调整的最低点已下探60月线一带。季线SMA10与年线SMA5目前也与价格交汇，和2003年、2020年的长周期买点结构一致。",
      "sameLengthsAsBerkshireButIndependentlySupported": false,
      "buyPoints": [
        {
          "timeframe": "weekly",
          "timeframeZh": "周线",
          "smaPeriod": 125,
          "maName": "周线SMA125",
          "depth": 1,
          "depthLabel": "周线第一买点",
          "value": 284.39,
          "rising": true,
          "distancePct": -0.2129,
          "enoughHistory": true,
          "sample": 2972,
          "required": 125,
          "historicalTouches": 50,
          "historicalSuccesses": 50,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2022-09-30",
              "trough": 209.81,
              "min_dist_pct": 2.0479,
              "bounce_pct": 28.112
            },
            {
              "trough_date": "2023-10-06",
              "trough": 228.57,
              "min_dist_pct": -2.9794,
              "bounce_pct": 23.0337
            },
            {
              "trough_date": "2024-07-12",
              "trough": 230.67,
              "min_dist_pct": -7.0712,
              "bounce_pct": 30.7445
            },
            {
              "trough_date": "2025-01-17",
              "trough": 265.03,
              "min_dist_pct": 2.166,
              "bounce_pct": 16.8571
            },
            {
              "trough_date": "2025-06-27",
              "trough": 274.8,
              "min_dist_pct": 1.9572,
              "bounce_pct": 13.0382
            },
            {
              "trough_date": "2026-10-09",
              "trough": 229.2,
              "min_dist_pct": -19.4059,
              "bounce_pct": 23.6911
            }
          ],
          "triggeredThisWeek": true,
          "triggerType": "close_within_2pct",
          "weekLowDistPct": -1.7707,
          "periodLowDistPct": -1.7707,
          "note": "收盘距该线 -0.21%，落在±2%以内，且均线向上",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "weekly",
          "timeframeZh": "周线",
          "smaPeriod": 200,
          "maName": "周线SMA200",
          "depth": 2,
          "depthLabel": "周线第二买点",
          "value": 274.41,
          "rising": true,
          "distancePct": 3.4137,
          "enoughHistory": true,
          "sample": 2972,
          "required": 200,
          "historicalTouches": 29,
          "historicalSuccesses": 29,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2015-08-28",
              "trough": 66.75,
              "min_dist_pct": -2.1106,
              "bounce_pct": 42.5721
            },
            {
              "trough_date": "2020-03-20",
              "trough": 106.71,
              "min_dist_pct": -21.2011,
              "bounce_pct": 83.2513
            },
            {
              "trough_date": "2024-05-31",
              "trough": 234.48,
              "min_dist_pct": 1.6329,
              "bounce_pct": 28.6199
            },
            {
              "trough_date": "2024-06-21",
              "trough": 236.18,
              "min_dist_pct": 1.9517,
              "bounce_pct": 27.6928
            },
            {
              "trough_date": "2024-07-12",
              "trough": 230.67,
              "min_dist_pct": -0.7708,
              "bounce_pct": 30.7445
            },
            {
              "trough_date": "2026-10-09",
              "trough": 229.2,
              "min_dist_pct": -16.7126,
              "bounce_pct": 23.6911
            }
          ],
          "triggeredThisWeek": true,
          "triggerType": "week_tag_and_hold",
          "weekLowDistPct": 1.7994,
          "periodLowDistPct": 1.7994,
          "note": "本周最低价距该线 +1.80%，进入或吞破±2%带后收盘站稳（收盘距该线 +3.41%），且均线向上",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 30,
          "maName": "月线SMA30",
          "depth": 1,
          "depthLabel": "月线第一买点",
          "value": 283.79,
          "rising": true,
          "distancePct": -0.002,
          "enoughHistory": true,
          "sample": 684,
          "required": 30,
          "historicalTouches": 29,
          "historicalSuccesses": 29,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2022-09-30",
              "trough": 209.81,
              "min_dist_pct": 1.9791,
              "bounce_pct": 31.5922
            },
            {
              "trough_date": "2023-10-31",
              "trough": 228.57,
              "min_dist_pct": -3.0557,
              "bounce_pct": 21.388
            },
            {
              "trough_date": "2024-07-31",
              "trough": 230.67,
              "min_dist_pct": -7.2413,
              "bounce_pct": 33.5817
            },
            {
              "trough_date": "2025-01-31",
              "trough": 265.03,
              "min_dist_pct": 2.1612,
              "bounce_pct": 16.2607
            },
            {
              "trough_date": "2025-06-30",
              "trough": 274.8,
              "min_dist_pct": 1.8422,
              "bounce_pct": 21.7252
            },
            {
              "trough_date": "2026-10-30",
              "trough": 229.2,
              "min_dist_pct": -19.0471,
              "bounce_pct": 23.6911
            }
          ],
          "triggeredThisWeek": true,
          "triggerType": "close_within_2pct",
          "weekLowDistPct": -1.563,
          "periodLowDistPct": -4.5688,
          "note": "收盘距该线 -0.00%，落在±2%以内，且均线向上",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 60,
          "maName": "月线SMA60",
          "depth": 2,
          "depthLabel": "月线第二买点",
          "value": 265.05,
          "rising": true,
          "distancePct": 7.0665,
          "enoughHistory": true,
          "sample": 684,
          "required": 60,
          "historicalTouches": 10,
          "historicalSuccesses": 10,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1980-03-31",
              "trough": 0.38,
              "min_dist_pct": -25.5846,
              "bounce_pct": 98.6687
            },
            {
              "trough_date": "1987-10-30",
              "trough": 1.85,
              "min_dist_pct": 1.4111,
              "bounce_pct": 51.3944
            },
            {
              "trough_date": "1990-09-28",
              "trough": 3.04,
              "min_dist_pct": 1.4052,
              "bounce_pct": 41.1599
            },
            {
              "trough_date": "2003-03-31",
              "trough": 6.5,
              "min_dist_pct": -60.0274,
              "bounce_pct": 182.3306
            },
            {
              "trough_date": "2020-03-31",
              "trough": 106.71,
              "min_dist_pct": -13.8927,
              "bounce_pct": 78.8989
            },
            {
              "trough_date": "2026-10-30",
              "trough": 229.2,
              "min_dist_pct": -13.5565,
              "bounce_pct": 23.6911
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 5.3952,
          "periodLowDistPct": 2.1769,
          "note": "收盘距该线 +7.07%，本周最低价距该线 +5.40%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 125,
          "maName": "月线SMA125",
          "depth": 3,
          "depthLabel": "月线第三买点",
          "value": 207.92,
          "rising": true,
          "distancePct": 36.483,
          "enoughHistory": true,
          "sample": 684,
          "required": 125,
          "historicalTouches": 6,
          "historicalSuccesses": 6,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1980-05-30",
              "trough": 0.44,
              "min_dist_pct": -3.2198,
              "bounce_pct": 41.9269
            },
            {
              "trough_date": "1980-07-31",
              "trough": 0.47,
              "min_dist_pct": 0.6355,
              "bounce_pct": 53.5623
            },
            {
              "trough_date": "1980-11-28",
              "trough": 0.46,
              "min_dist_pct": -3.9046,
              "bounce_pct": 56.8329
            },
            {
              "trough_date": "2003-03-31",
              "trough": 6.5,
              "min_dist_pct": -49.3789,
              "bounce_pct": 144.2551
            },
            {
              "trough_date": "2004-05-28",
              "trough": 13.64,
              "min_dist_pct": 0.4752,
              "bounce_pct": 34.5071
            },
            {
              "trough_date": "2004-08-31",
              "trough": 13.96,
              "min_dist_pct": 1.5568,
              "bounce_pct": 31.412
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 34.3524,
          "periodLowDistPct": 30.2499,
          "note": "收盘距该线 +36.48%，本周最低价距该线 +34.35%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 10,
          "maName": "季线SMA10",
          "depth": 1,
          "depthLabel": "季线第一买点",
          "value": 282.02,
          "rising": true,
          "distancePct": 0.6225,
          "enoughHistory": true,
          "sample": 228,
          "required": 10,
          "historicalTouches": 21,
          "historicalSuccesses": 21,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2022-03-31",
              "trough": 195.9,
              "min_dist_pct": 1.6232,
              "bounce_pct": 41.6295
            },
            {
              "trough_date": "2022-09-30",
              "trough": 209.81,
              "min_dist_pct": -0.5533,
              "bounce_pct": 38.2725
            },
            {
              "trough_date": "2023-12-29",
              "trough": 229.94,
              "min_dist_pct": -4.4892,
              "bounce_pct": 30.9515
            },
            {
              "trough_date": "2024-09-30",
              "trough": 232.01,
              "min_dist_pct": -8.1968,
              "bounce_pct": 32.115
            },
            {
              "trough_date": "2025-03-31",
              "trough": 266.56,
              "min_dist_pct": -0.2692,
              "bounce_pct": 14.9892
            },
            {
              "trough_date": "2026-11-27",
              "trough": 229.2,
              "min_dist_pct": -19.2295,
              "bounce_pct": 23.6911
            }
          ],
          "triggeredThisWeek": true,
          "triggerType": "close_within_2pct",
          "weekLowDistPct": -0.9483,
          "periodLowDistPct": -19.2938,
          "note": "收盘距该线 +0.62%，落在±2%以内，且均线向上",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 30,
          "maName": "季线SMA30",
          "depth": 3,
          "depthLabel": "季线第三买点",
          "value": 237.9,
          "rising": true,
          "distancePct": 19.2836,
          "enoughHistory": true,
          "sample": 228,
          "required": 30,
          "historicalTouches": 5,
          "historicalSuccesses": 5,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1980-03-31",
              "trough": 0.38,
              "min_dist_pct": -26.9932,
              "bounce_pct": 161.2432
            },
            {
              "trough_date": "2003-03-31",
              "trough": 6.5,
              "min_dist_pct": -56.4415,
              "bounce_pct": 240.7301
            },
            {
              "trough_date": "2005-09-30",
              "trough": 15.17,
              "min_dist_pct": -4.2684,
              "bounce_pct": 93.9535
            },
            {
              "trough_date": "2020-03-31",
              "trough": 106.71,
              "min_dist_pct": 0.7696,
              "bounce_pct": 124.8258
            },
            {
              "trough_date": "2026-11-27",
              "trough": 229.2,
              "min_dist_pct": -4.2962,
              "bounce_pct": 23.6911
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 17.4215,
          "periodLowDistPct": -4.3263,
          "note": "本期（季线）最低价距该线 -4.33%，曾接近或触及，但本周收盘已离开±2%带，不记为本周触发",
          "priorTagInPeriod": true
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 5,
          "maName": "年线SMA5",
          "depth": 1,
          "depthLabel": "年线第一买点",
          "value": 274.47,
          "rising": true,
          "distancePct": 3.3908,
          "enoughHistory": true,
          "sample": 57,
          "required": 5,
          "historicalTouches": 10,
          "historicalSuccesses": 10,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1998-12-31",
              "trough": 11.57,
              "min_dist_pct": -7.7809,
              "bounce_pct": 81.5145
            },
            {
              "trough_date": "2003-12-31",
              "trough": 6.6,
              "min_dist_pct": -55.9841,
              "bounce_pct": 476.7836
            },
            {
              "trough_date": "2009-12-31",
              "trough": 31.96,
              "min_dist_pct": 1.4964,
              "bounce_pct": 118.12
            },
            {
              "trough_date": "2014-12-31",
              "trough": 65.12,
              "min_dist_pct": -6.3511,
              "bounce_pct": 159.0448
            },
            {
              "trough_date": "2020-12-31",
              "trough": 108.7,
              "min_dist_pct": -26.6405,
              "bounce_pct": 175.7753
            },
            {
              "trough_date": "2026-11-27",
              "trough": 229.2,
              "min_dist_pct": -16.9376,
              "bounce_pct": 23.6911
            }
          ],
          "triggeredThisWeek": true,
          "triggerType": "week_tag_and_hold",
          "weekLowDistPct": 1.7768,
          "periodLowDistPct": -17.0734,
          "note": "本周最低价距该线 +1.78%，进入或吞破±2%带后收盘站稳（收盘距该线 +3.39%），且均线向上",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 10,
          "maName": "年线SMA10",
          "depth": 2,
          "depthLabel": "年线第二买点",
          "value": 225.05,
          "rising": true,
          "distancePct": 26.0949,
          "enoughHistory": true,
          "sample": 57,
          "required": 10,
          "historicalTouches": 4,
          "historicalSuccesses": 4,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1980-12-31",
              "trough": 0.38,
              "min_dist_pct": -25.4646,
              "bounce_pct": 442.1898
            },
            {
              "trough_date": "2003-12-31",
              "trough": 6.6,
              "min_dist_pct": -52.0719,
              "bounce_pct": 499.6342
            },
            {
              "trough_date": "2020-12-31",
              "trough": 108.7,
              "min_dist_pct": -1.1874,
              "bounce_pct": 155.6108
            },
            {
              "trough_date": "2026-11-27",
              "trough": 229.2,
              "min_dist_pct": 1.2379,
              "bounce_pct": 23.6911
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 24.1265,
          "periodLowDistPct": 1.1369,
          "note": "本期（年线）最低价距该线 +1.14%，曾接近或触及，但本周收盘已离开±2%带，不记为本周触发",
          "priorTagInPeriod": true
        }
      ],
      "thisWeekTriggers": [
        {
          "maName": "周线SMA125",
          "depth": 1,
          "depthLabel": "周线第一买点",
          "distancePct": -0.2129,
          "triggerType": "close_within_2pct",
          "note": "收盘距该线 -0.21%，落在±2%以内，且均线向上"
        },
        {
          "maName": "周线SMA200",
          "depth": 2,
          "depthLabel": "周线第二买点",
          "distancePct": 3.4137,
          "triggerType": "week_tag_and_hold",
          "note": "本周最低价距该线 +1.80%，进入或吞破±2%带后收盘站稳（收盘距该线 +3.41%），且均线向上"
        },
        {
          "maName": "月线SMA30",
          "depth": 1,
          "depthLabel": "月线第一买点",
          "distancePct": -0.002,
          "triggerType": "close_within_2pct",
          "note": "收盘距该线 -0.00%，落在±2%以内，且均线向上"
        },
        {
          "maName": "季线SMA10",
          "depth": 1,
          "depthLabel": "季线第一买点",
          "distancePct": 0.6225,
          "triggerType": "close_within_2pct",
          "note": "收盘距该线 +0.62%，落在±2%以内，且均线向上"
        },
        {
          "maName": "年线SMA5",
          "depth": 1,
          "depthLabel": "年线第一买点",
          "distancePct": 3.3908,
          "triggerType": "week_tag_and_hold",
          "note": "本周最低价距该线 +1.78%，进入或吞破±2%带后收盘站稳（收盘距该线 +3.39%），且均线向上"
        }
      ],
      "triggeredThisWeek": true,
      "nearestBuyPoint": {
        "maName": "周线SMA200",
        "depth": 2,
        "depthLabel": "周线第二买点",
        "distancePct": 3.4137,
        "triggerType": "week_tag_and_hold",
        "note": "本周最低价距该线 +1.80%，进入或吞破±2%带后收盘站稳（收盘距该线 +3.41%），且均线向上"
      },
      "rankTier": "triggered",
      "proximityScore": 3.4137,
      "maxTriggeredDepth": 2,
      "rankScore": -196.5863,
      "rank": 1,
      "summary": "本周触发：周线第一买点（周线SMA125，收盘距该线 -0.21%）；周线第二买点（周线SMA200，收盘距该线 +3.41%）；月线第一买点（月线SMA30，收盘距该线 -0.00%）；季线第一买点（季线SMA10，收盘距该线 +0.62%）；年线第一买点（年线SMA5，收盘距该线 +3.39%）。其中收盘踩在周线第一买点（周线SMA125，-0.21%）、月线第一买点（月线SMA30，-0.00%）、季线第一买点（季线SMA10，+0.62%）；本周最低价触及周线第二买点（周线SMA200）、年线第一买点（年线SMA5）后收盘站稳。",
      "charts": [
        "charts/MCD_selected.png",
        "charts/MCD_composite.png",
        "charts/MCD_monthly.png",
        "charts/MCD_weekly.png"
      ],
      "history": {
        "firstDateUsed": "1970-01-02",
        "nDaily": 14359,
        "nWeekly": 2972,
        "nMonthly": 684,
        "nQuarterly": 228,
        "nYearly": 57
      }
    },
    {
      "name": "特斯拉",
      "ticker": "TSLA",
      "yahooSymbol": "TSLA",
      "isPrivate": false,
      "lastClose": 349.19,
      "lastCloseDate": "2026-12-11",
      "currency": "USD",
      "weekLow": 343.6,
      "monthLow": 343.6,
      "quarterLow": 338.15,
      "yearLow": 297.38,
      "buyPointSelectionRationale": "特斯拉波动远大于伯克希尔，125月线从未被触及，不能照搬第三买点。图上2019年、尤其是2022–2024年的调整，主要在30月线与60月线、125周线与200周线一带完成；2022–23年季线SMA20也提供过可辨认的支撑，故列为从图上读出的季线第二买点。年线SMA5在2022–23年被明显回踩。这类买点被击穿的情况多于消费品公司，使用时需要更宽的容错。",
      "sameLengthsAsBerkshireButIndependentlySupported": false,
      "buyPoints": [
        {
          "timeframe": "weekly",
          "timeframeZh": "周线",
          "smaPeriod": 125,
          "maName": "周线SMA125",
          "depth": 1,
          "depthLabel": "周线第一买点",
          "value": 354.35,
          "rising": true,
          "distancePct": -1.4558,
          "enoughHistory": true,
          "sample": 859,
          "required": 125,
          "historicalTouches": 25,
          "historicalSuccesses": 25,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2025-03-14",
              "trough": 217.02,
              "min_dist_pct": -6.2646,
              "bounce_pct": 102.9306
            },
            {
              "trough_date": "2025-04-11",
              "trough": 214.25,
              "min_dist_pct": -8.0704,
              "bounce_pct": 113.0968
            },
            {
              "trough_date": "2026-07-31",
              "trough": 297.38,
              "min_dist_pct": -8.9853,
              "bounce_pct": 34.4441
            },
            {
              "trough_date": "2026-10-02",
              "trough": 345.88,
              "min_dist_pct": 1.6335,
              "bounce_pct": 15.5921
            },
            {
              "trough_date": "2026-10-16",
              "trough": 349.33,
              "min_dist_pct": 1.7367,
              "bounce_pct": 14.4505
            },
            {
              "trough_date": "2026-11-06",
              "trough": 338.15,
              "min_dist_pct": -2.8696,
              "bounce_pct": 15.3985
            }
          ],
          "triggeredThisWeek": true,
          "triggerType": "close_within_2pct",
          "weekLowDistPct": -3.0333,
          "periodLowDistPct": -3.0333,
          "note": "收盘距该线 -1.46%，落在±2%以内，且均线向上",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "weekly",
          "timeframeZh": "周线",
          "smaPeriod": 200,
          "maName": "周线SMA200",
          "depth": 2,
          "depthLabel": "周线第二买点",
          "value": 300.94,
          "rising": true,
          "distancePct": 16.0314,
          "enoughHistory": true,
          "sample": 859,
          "required": 200,
          "historicalTouches": 15,
          "historicalSuccesses": 15,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2023-04-28",
              "trough": 152.37,
              "min_dist_pct": -14.6063,
              "bounce_pct": 84.6689
            },
            {
              "trough_date": "2023-11-03",
              "trough": 194.07,
              "min_dist_pct": -6.6191,
              "bounce_pct": 30.623
            },
            {
              "trough_date": "2024-04-26",
              "trough": 138.8,
              "min_dist_pct": -38.9419,
              "bounce_pct": 214.2867
            },
            {
              "trough_date": "2024-11-08",
              "trough": 238.88,
              "min_dist_pct": 0.9251,
              "bounce_pct": 82.6147
            },
            {
              "trough_date": "2025-03-14",
              "trough": 217.02,
              "min_dist_pct": -12.5384,
              "bounce_pct": 102.9306
            },
            {
              "trough_date": "2025-04-11",
              "trough": 214.25,
              "min_dist_pct": -13.9996,
              "bounce_pct": 113.0968
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 14.174,
          "periodLowDistPct": 14.174,
          "note": "收盘距该线 +16.03%，本周最低价距该线 +14.17%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 30,
          "maName": "月线SMA30",
          "depth": 1,
          "depthLabel": "月线第一买点",
          "value": 355.75,
          "rising": true,
          "distancePct": -1.8429,
          "enoughHistory": true,
          "sample": 199,
          "required": 30,
          "historicalTouches": 12,
          "historicalSuccesses": 12,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2019-06-28",
              "trough": 11.8,
              "min_dist_pct": -41.6095,
              "bounce_pct": 1307.7633
            },
            {
              "trough_date": "2022-06-30",
              "trough": 208.69,
              "min_dist_pct": 0.302,
              "bounce_pct": 42.386
            },
            {
              "trough_date": "2023-01-31",
              "trough": 101.81,
              "min_dist_pct": -58.5596,
              "bounce_pct": 297.407
            },
            {
              "trough_date": "2025-04-30",
              "trough": 214.25,
              "min_dist_pct": -9.077,
              "bounce_pct": 113.0968
            },
            {
              "trough_date": "2026-07-31",
              "trough": 297.38,
              "min_dist_pct": -8.2519,
              "bounce_pct": 34.4441
            },
            {
              "trough_date": "2026-11-27",
              "trough": 338.15,
              "min_dist_pct": -3.2704,
              "bounce_pct": 12.4176
            }
          ],
          "triggeredThisWeek": true,
          "triggerType": "close_within_2pct",
          "weekLowDistPct": -3.4142,
          "periodLowDistPct": -3.4142,
          "note": "收盘距该线 -1.84%，落在±2%以内，且均线向上",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 60,
          "maName": "月线SMA60",
          "depth": 2,
          "depthLabel": "月线第二买点",
          "value": 293.18,
          "rising": false,
          "distancePct": 19.1056,
          "enoughHistory": true,
          "sample": 199,
          "required": 60,
          "historicalTouches": 5,
          "historicalSuccesses": 5,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2018-10-31",
              "trough": 16.52,
              "min_dist_pct": -2.1377,
              "bounce_pct": 41.4538
            },
            {
              "trough_date": "2019-06-28",
              "trough": 11.8,
              "min_dist_pct": -33.0437,
              "bounce_pct": 708.3847
            },
            {
              "trough_date": "2023-01-31",
              "trough": 101.81,
              "min_dist_pct": -25.6659,
              "bounce_pct": 162.6756
            },
            {
              "trough_date": "2024-04-30",
              "trough": 138.8,
              "min_dist_pct": -25.4446,
              "bounce_pct": 191.4986
            },
            {
              "trough_date": "2025-04-30",
              "trough": 214.25,
              "min_dist_pct": -9.2895,
              "bounce_pct": 113.0968
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 17.1989,
          "periodLowDistPct": 17.1989,
          "note": "均线向下，即使价格接近也不记为买点。收盘距该线 +19.11%，本周最低价距该线 +17.20%",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 10,
          "maName": "季线SMA10",
          "depth": 1,
          "depthLabel": "季线第一买点",
          "value": 363.31,
          "rising": true,
          "distancePct": -3.886,
          "enoughHistory": true,
          "sample": 67,
          "required": 10,
          "historicalTouches": 5,
          "historicalSuccesses": 5,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2012-09-28",
              "trough": 1.7,
              "min_dist_pct": -8.3696,
              "bounce_pct": 850.9406
            },
            {
              "trough_date": "2016-03-31",
              "trough": 9.4,
              "min_dist_pct": -37.0099,
              "bounce_pct": 156.3701
            },
            {
              "trough_date": "2019-06-28",
              "trough": 11.8,
              "min_dist_pct": -41.0491,
              "bounce_pct": 2090.7455
            },
            {
              "trough_date": "2023-03-31",
              "trough": 101.81,
              "min_dist_pct": -58.8605,
              "bounce_pct": 341.7248
            },
            {
              "trough_date": "2026-09-30",
              "trough": 297.38,
              "min_dist_pct": -14.5894,
              "bounce_pct": 27.8297
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": -5.4246,
          "periodLowDistPct": -6.9247,
          "note": "本期（季线）最低价距该线 -6.92%，曾接近或触及，但本周收盘已离开±2%带，不记为本周触发",
          "priorTagInPeriod": true
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 20,
          "maName": "季线SMA20",
          "depth": 2,
          "depthLabel": "季线第二买点",
          "value": 297.34,
          "rising": false,
          "distancePct": 17.4383,
          "enoughHistory": true,
          "sample": 67,
          "required": 20,
          "historicalTouches": 5,
          "historicalSuccesses": 5,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2016-03-31",
              "trough": 9.4,
              "min_dist_pct": 1.0524,
              "bounce_pct": 156.3701
            },
            {
              "trough_date": "2019-06-28",
              "trough": 11.8,
              "min_dist_pct": -32.8646,
              "bounce_pct": 2090.7455
            },
            {
              "trough_date": "2023-03-31",
              "trough": 101.81,
              "min_dist_pct": -28.9254,
              "bounce_pct": 296.6605
            },
            {
              "trough_date": "2024-06-28",
              "trough": 138.8,
              "min_dist_pct": -28.8709,
              "bounce_pct": 224.0058
            },
            {
              "trough_date": "2026-09-30",
              "trough": 297.38,
              "min_dist_pct": -0.0379,
              "bounce_pct": 27.8297
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 15.5583,
          "periodLowDistPct": 13.7253,
          "note": "均线向下，即使价格接近也不记为买点。收盘距该线 +17.44%，本周最低价距该线 +15.56%",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 5,
          "maName": "年线SMA5",
          "depth": 1,
          "depthLabel": "年线第一买点",
          "value": 314.88,
          "rising": false,
          "distancePct": 10.8955,
          "enoughHistory": true,
          "sample": 17,
          "required": 5,
          "historicalTouches": 2,
          "historicalSuccesses": 2,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2016-12-30",
              "trough": 9.4,
              "min_dist_pct": -63.5229,
              "bounce_pct": 4194.6475
            },
            {
              "trough_date": "2023-12-29",
              "trough": 101.81,
              "min_dist_pct": -49.0823,
              "bounce_pct": 341.7248
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 9.1202,
          "periodLowDistPct": -5.5583,
          "note": "均线向下，即使价格接近也不记为买点。收盘距该线 +10.90%，本周最低价距该线 +9.12%",
          "priorTagInPeriod": true
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 10,
          "maName": "年线SMA10",
          "depth": 2,
          "depthLabel": "年线第二买点",
          "value": 223.27,
          "rising": true,
          "distancePct": 56.3963,
          "enoughHistory": true,
          "sample": 17,
          "required": 10,
          "historicalTouches": 2,
          "historicalSuccesses": 2,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2019-12-31",
              "trough": 11.8,
              "min_dist_pct": -36.036,
              "bounce_pct": 3322.5664
            },
            {
              "trough_date": "2023-12-29",
              "trough": 101.81,
              "min_dist_pct": -5.2974,
              "bounce_pct": 341.7248
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 53.8926,
          "periodLowDistPct": 33.1915,
          "note": "收盘距该线 +56.40%，本周最低价距该线 +53.89%，未进入触发带",
          "priorTagInPeriod": false
        }
      ],
      "thisWeekTriggers": [
        {
          "maName": "周线SMA125",
          "depth": 1,
          "depthLabel": "周线第一买点",
          "distancePct": -1.4558,
          "triggerType": "close_within_2pct",
          "note": "收盘距该线 -1.46%，落在±2%以内，且均线向上"
        },
        {
          "maName": "月线SMA30",
          "depth": 1,
          "depthLabel": "月线第一买点",
          "distancePct": -1.8429,
          "triggerType": "close_within_2pct",
          "note": "收盘距该线 -1.84%，落在±2%以内，且均线向上"
        }
      ],
      "triggeredThisWeek": true,
      "nearestBuyPoint": {
        "maName": "周线SMA125",
        "depth": 1,
        "depthLabel": "周线第一买点",
        "distancePct": -1.4558,
        "triggerType": "close_within_2pct",
        "note": "收盘距该线 -1.46%，落在±2%以内，且均线向上"
      },
      "rankTier": "triggered",
      "proximityScore": -1.4558,
      "maxTriggeredDepth": 1,
      "rankScore": -101.4558,
      "rank": 2,
      "summary": "本周触发：周线第一买点（周线SMA125，收盘距该线 -1.46%）；月线第一买点（月线SMA30，收盘距该线 -1.84%）。其中收盘踩在周线第一买点（周线SMA125，-1.46%）、月线第一买点（月线SMA30，-1.84%）。",
      "charts": [
        "charts/TSLA_selected.png",
        "charts/TSLA_composite.png",
        "charts/TSLA_monthly.png",
        "charts/TSLA_weekly.png"
      ],
      "history": {
        "firstDateUsed": "2010-06-29",
        "nDaily": 4140,
        "nWeekly": 859,
        "nMonthly": 199,
        "nQuarterly": 67,
        "nYearly": 17
      }
    },
    {
      "name": "VOO（标普500 ETF）",
      "ticker": "VOO",
      "yahooSymbol": "VOO",
      "isPrivate": false,
      "lastClose": 648.43,
      "lastCloseDate": "2026-12-11",
      "currency": "USD",
      "weekLow": 645.12,
      "monthLow": 645.12,
      "quarterLow": 631.24,
      "yearLow": 575.3,
      "buyPointSelectionRationale": "VOO只有2010年以来的行情，125月线尚未被价格触及，不能套用伯克希尔的125月线。图上2020、2022年的主要支撑在30月线和125周线；更浅的回撤常在20月线和52周线结束，故月线第一买点用SMA20、第二买点用SMA30、第三买点用SMA60（2020年接近）。季线SMA20作为第二买点，主要依据2020年那次深回撤，样本较少，已在图上标明。年线SMA5在2022年被明确回踩。",
      "sameLengthsAsBerkshireButIndependentlySupported": false,
      "buyPoints": [
        {
          "timeframe": "weekly",
          "timeframeZh": "周线",
          "smaPeriod": 52,
          "maName": "周线SMA52",
          "depth": 1,
          "depthLabel": "周线第一买点",
          "value": 662.97,
          "rising": true,
          "distancePct": -2.1935,
          "enoughHistory": true,
          "sample": 849,
          "required": 52,
          "historicalTouches": 26,
          "historicalSuccesses": 23,
          "successRate": 88.4615,
          "historicalExamples": [
            {
              "trough_date": "2020-03-27",
              "trough": 182.58,
              "min_dist_pct": -26.374,
              "bounce_pct": 77.1079
            },
            {
              "trough_date": "2022-10-14",
              "trough": 302.86,
              "min_dist_pct": -17.1638,
              "bounce_pct": 32.9549
            },
            {
              "trough_date": "2023-10-06",
              "trough": 371.62,
              "min_dist_pct": 2.384,
              "bounce_pct": 25.44
            },
            {
              "trough_date": "2023-10-27",
              "trough": 361.92,
              "min_dist_pct": -1.0354,
              "bounce_pct": 28.8033
            },
            {
              "trough_date": "2025-04-11",
              "trough": 435.17,
              "min_dist_pct": -13.9954,
              "bounce_pct": 43.2329
            },
            {
              "trough_date": "2026-04-02",
              "trough": 575.3,
              "min_dist_pct": -1.6528,
              "bounce_pct": 24.3853
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": -2.6927,
          "periodLowDistPct": -2.6927,
          "note": "本期（周线）最低价距该线 -2.69%，曾接近或触及，但本周收盘已离开±2%带，不记为本周触发",
          "priorTagInPeriod": true
        },
        {
          "timeframe": "weekly",
          "timeframeZh": "周线",
          "smaPeriod": 125,
          "maName": "周线SMA125",
          "depth": 2,
          "depthLabel": "周线第二买点",
          "value": 593.46,
          "rising": true,
          "distancePct": 9.2631,
          "enoughHistory": true,
          "sample": 849,
          "required": 125,
          "historicalTouches": 12,
          "historicalSuccesses": 12,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2022-05-20",
              "trough": 328.36,
              "min_dist_pct": 0.67,
              "bounce_pct": 12.7285
            },
            {
              "trough_date": "2022-06-17",
              "trough": 313.79,
              "min_dist_pct": -4.4454,
              "bounce_pct": 17.9629
            },
            {
              "trough_date": "2022-10-14",
              "trough": 302.86,
              "min_dist_pct": -11.3539,
              "bounce_pct": 34.4316
            },
            {
              "trough_date": "2023-10-06",
              "trough": 371.62,
              "min_dist_pct": 1.5022,
              "bounce_pct": 25.44
            },
            {
              "trough_date": "2023-10-27",
              "trough": 361.92,
              "min_dist_pct": -1.2492,
              "bounce_pct": 28.8033
            },
            {
              "trough_date": "2025-04-11",
              "trough": 435.17,
              "min_dist_pct": -0.4675,
              "bounce_pct": 39.7843
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 8.7053,
          "periodLowDistPct": 8.7053,
          "note": "收盘距该线 +9.26%，本周最低价距该线 +8.71%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 20,
          "maName": "月线SMA20",
          "depth": 1,
          "depthLabel": "月线第一买点",
          "value": 635.37,
          "rising": true,
          "distancePct": 2.0556,
          "enoughHistory": true,
          "sample": 196,
          "required": 20,
          "historicalTouches": 11,
          "historicalSuccesses": 10,
          "successRate": 90.9091,
          "historicalExamples": [
            {
              "trough_date": "2019-06-28",
              "trough": 225.07,
              "min_dist_pct": 0.8912,
              "bounce_pct": 19.0925
            },
            {
              "trough_date": "2020-03-31",
              "trough": 182.58,
              "min_dist_pct": -23.0736,
              "bounce_pct": 76.6883
            },
            {
              "trough_date": "2022-10-31",
              "trough": 302.86,
              "min_dist_pct": -16.7306,
              "bounce_pct": 53.9219
            },
            {
              "trough_date": "2023-10-31",
              "trough": 361.92,
              "min_dist_pct": 0.5995,
              "bounce_pct": 39.3018
            },
            {
              "trough_date": "2025-04-30",
              "trough": 435.17,
              "min_dist_pct": -8.3616,
              "bounce_pct": 44.9459
            },
            {
              "trough_date": "2026-03-31",
              "trough": 575.3,
              "min_dist_pct": 2.2825,
              "bounce_pct": 22.2112
            }
          ],
          "triggeredThisWeek": true,
          "triggerType": "week_tag_and_hold",
          "weekLowDistPct": 1.5347,
          "periodLowDistPct": 1.5347,
          "note": "本周最低价距该线 +1.53%，进入或吞破±2%带后收盘站稳（收盘距该线 +2.06%），且均线向上",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 30,
          "maName": "月线SMA30",
          "depth": 2,
          "depthLabel": "月线第二买点",
          "value": 596.01,
          "rising": true,
          "distancePct": 8.7954,
          "enoughHistory": true,
          "sample": 196,
          "required": 30,
          "historicalTouches": 8,
          "historicalSuccesses": 8,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2016-06-30",
              "trough": 154.11,
              "min_dist_pct": 1.6319,
              "bounce_pct": 20.5315
            },
            {
              "trough_date": "2018-12-31",
              "trough": 190.74,
              "min_dist_pct": -4.7636,
              "bounce_pct": 31.6919
            },
            {
              "trough_date": "2020-03-31",
              "trough": 182.58,
              "min_dist_pct": -20.7039,
              "bounce_pct": 76.6883
            },
            {
              "trough_date": "2022-10-31",
              "trough": 302.86,
              "min_dist_pct": -10.6997,
              "bounce_pct": 53.9219
            },
            {
              "trough_date": "2023-10-31",
              "trough": 361.92,
              "min_dist_pct": -1.3107,
              "bounce_pct": 39.3018
            },
            {
              "trough_date": "2025-04-30",
              "trough": 435.17,
              "min_dist_pct": -0.8716,
              "bounce_pct": 44.9459
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 8.2401,
          "periodLowDistPct": 8.2401,
          "note": "收盘距该线 +8.80%，本周最低价距该线 +8.24%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 60,
          "maName": "月线SMA60",
          "depth": 3,
          "depthLabel": "月线第三买点",
          "value": 490.25,
          "rising": true,
          "distancePct": 32.266,
          "enoughHistory": true,
          "sample": 196,
          "required": 60,
          "historicalTouches": 1,
          "historicalSuccesses": 1,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2020-03-31",
              "trough": 182.58,
              "min_dist_pct": -8.555,
              "bounce_pct": 73.7064
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 31.5908,
          "periodLowDistPct": 31.5908,
          "note": "收盘距该线 +32.27%，本周最低价距该线 +31.59%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 10,
          "maName": "季线SMA10",
          "depth": 1,
          "depthLabel": "季线第一买点",
          "value": 596.36,
          "rising": true,
          "distancePct": 8.7312,
          "enoughHistory": true,
          "sample": 66,
          "required": 10,
          "historicalTouches": 6,
          "historicalSuccesses": 6,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2016-03-31",
              "trough": 139.62,
              "min_dist_pct": -6.783,
              "bounce_pct": 53.0271
            },
            {
              "trough_date": "2018-12-31",
              "trough": 190.74,
              "min_dist_pct": -4.9242,
              "bounce_pct": 66.2754
            },
            {
              "trough_date": "2020-03-31",
              "trough": 182.58,
              "min_dist_pct": -20.1818,
              "bounce_pct": 123.7242
            },
            {
              "trough_date": "2022-12-30",
              "trough": 304.31,
              "min_dist_pct": -11.5627,
              "bounce_pct": 73.4068
            },
            {
              "trough_date": "2023-12-29",
              "trough": 363.41,
              "min_dist_pct": -1.4642,
              "bounce_pct": 66.5892
            },
            {
              "trough_date": "2025-06-30",
              "trough": 436.51,
              "min_dist_pct": -5.3298,
              "bounce_pct": 60.5603
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 8.1762,
          "periodLowDistPct": 5.8487,
          "note": "收盘距该线 +8.73%，本周最低价距该线 +8.18%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 20,
          "maName": "季线SMA20",
          "depth": 2,
          "depthLabel": "季线第二买点",
          "value": 491.42,
          "rising": true,
          "distancePct": 31.9495,
          "enoughHistory": true,
          "sample": 66,
          "required": 20,
          "historicalTouches": 1,
          "historicalSuccesses": 1,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2020-03-31",
              "trough": 182.58,
              "min_dist_pct": -8.4563,
              "bounce_pct": 123.7242
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 31.2759,
          "periodLowDistPct": 28.4514,
          "note": "收盘距该线 +31.95%，本周最低价距该线 +31.28%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 5,
          "maName": "年线SMA5",
          "depth": 1,
          "depthLabel": "年线第一买点",
          "value": 510.87,
          "rising": true,
          "distancePct": 26.9269,
          "enoughHistory": true,
          "sample": 17,
          "required": 5,
          "historicalTouches": 4,
          "historicalSuccesses": 4,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2016-12-30",
              "trough": 141.83,
              "min_dist_pct": -2.3529,
              "bounce_pct": 123.6217
            },
            {
              "trough_date": "2020-12-31",
              "trough": 185.07,
              "min_dist_pct": -21.472,
              "bounce_pct": 185.1312
            },
            {
              "trough_date": "2022-12-30",
              "trough": 304.31,
              "min_dist_pct": -4.1202,
              "bounce_pct": 116.5143
            },
            {
              "trough_date": "2025-12-31",
              "trough": 439.0,
              "min_dist_pct": -5.1598,
              "bounce_pct": 50.0856
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 26.279,
          "periodLowDistPct": 12.6123,
          "note": "收盘距该线 +26.93%，本周最低价距该线 +26.28%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 10,
          "maName": "年线SMA10",
          "depth": 2,
          "depthLabel": "年线第二买点",
          "value": 396.57,
          "rising": true,
          "distancePct": 63.5081,
          "enoughHistory": true,
          "sample": 17,
          "required": 10,
          "historicalTouches": 1,
          "historicalSuccesses": 1,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2020-12-31",
              "trough": 185.07,
              "min_dist_pct": 1.7891,
              "bounce_pct": 185.1312
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 62.6734,
          "periodLowDistPct": 45.0679,
          "note": "收盘距该线 +63.51%，本周最低价距该线 +62.67%，未进入触发带",
          "priorTagInPeriod": false
        }
      ],
      "thisWeekTriggers": [
        {
          "maName": "月线SMA20",
          "depth": 1,
          "depthLabel": "月线第一买点",
          "distancePct": 2.0556,
          "triggerType": "week_tag_and_hold",
          "note": "本周最低价距该线 +1.53%，进入或吞破±2%带后收盘站稳（收盘距该线 +2.06%），且均线向上"
        }
      ],
      "triggeredThisWeek": true,
      "nearestBuyPoint": {
        "maName": "月线SMA20",
        "depth": 1,
        "depthLabel": "月线第一买点",
        "distancePct": 2.0556,
        "triggerType": "week_tag_and_hold",
        "note": "本周最低价距该线 +1.53%，进入或吞破±2%带后收盘站稳（收盘距该线 +2.06%），且均线向上"
      },
      "rankTier": "triggered",
      "proximityScore": 2.0556,
      "maxTriggeredDepth": 1,
      "rankScore": -97.9444,
      "rank": 3,
      "summary": "本周触发：月线第一买点（月线SMA20，收盘距该线 +2.06%）。其中本周最低价触及月线第一买点（月线SMA20）后收盘站稳。",
      "charts": [
        "charts/VOO_selected.png",
        "charts/VOO_composite.png",
        "charts/VOO_monthly.png",
        "charts/VOO_weekly.png"
      ],
      "history": {
        "firstDateUsed": "2010-09-09",
        "nDaily": 4090,
        "nWeekly": 849,
        "nMonthly": 196,
        "nQuarterly": 66,
        "nYearly": 17
      }
    },
    {
      "name": "伯克希尔哈撒韦B股",
      "ticker": "BRK.B",
      "yahooSymbol": "BRK-B",
      "isPrivate": false,
      "lastClose": 560.72,
      "lastCloseDate": "2026-12-11",
      "currency": "USD",
      "weekLow": 559.62,
      "monthLow": 559.62,
      "quarterLow": 495.96,
      "yearLow": 464.01,
      "buyPointSelectionRationale": "以用户给出的伯克希尔分层做校准，并与1996年以来复权图核对：月线SMA30是常态回踩的第一买点（2010、2011、2016、2018–19、2020、2022、2026年4月等）；跌到SMA60为第二买点（2009、2011、2020）；只有大熊市才到SMA125第三买点（2008年11月、2009年2月，2011年9月也曾接近）。周线只采用SMA125，2000–2003、2008–09、2011、2016、2020、2022、2026年4月多次在该线附近获得支撑。季线采用SMA10为第一买点、SMA30为第三买点；季线SMA20历史上也有支撑，但用户未给出第二买点，本报告不自行发明。年线SMA5为第一买点（2000、2016、2020），SMA10为第二买点（2009、2020）。",
      "sameLengthsAsBerkshireButIndependentlySupported": false,
      "buyPoints": [
        {
          "timeframe": "weekly",
          "timeframeZh": "周线",
          "smaPeriod": 125,
          "maName": "周线SMA125",
          "depth": 1,
          "depthLabel": "周线买点",
          "value": 491.99,
          "rising": true,
          "distancePct": 13.9703,
          "enoughHistory": true,
          "sample": 1597,
          "required": 125,
          "historicalTouches": 36,
          "historicalSuccesses": 36,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2020-03-27",
              "trough": 159.5,
              "min_dist_pct": -22.4727,
              "bounce_pct": 58.7147
            },
            {
              "trough_date": "2020-10-30",
              "trough": 197.81,
              "min_dist_pct": -3.5571,
              "bounce_pct": 47.0755
            },
            {
              "trough_date": "2022-10-14",
              "trough": 259.85,
              "min_dist_pct": -2.7003,
              "bounce_pct": 26.4383
            },
            {
              "trough_date": "2023-03-17",
              "trough": 292.42,
              "min_dist_pct": 2.4005,
              "bounce_pct": 25.7985
            },
            {
              "trough_date": "2026-03-27",
              "trough": 467.21,
              "min_dist_pct": 2.1487,
              "bounce_pct": 11.6843
            },
            {
              "trough_date": "2026-04-17",
              "trough": 464.01,
              "min_dist_pct": 0.2083,
              "bounce_pct": 27.786
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 13.7467,
          "periodLowDistPct": 13.7467,
          "note": "收盘距该线 +13.97%，本周最低价距该线 +13.75%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 30,
          "maName": "月线SMA30",
          "depth": 1,
          "depthLabel": "月线第一买点",
          "value": 495.85,
          "rising": true,
          "distancePct": 13.0821,
          "enoughHistory": true,
          "sample": 368,
          "required": 30,
          "historicalTouches": 19,
          "historicalSuccesses": 19,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2019-06-28",
              "trough": 196.89,
              "min_dist_pct": 1.9078,
              "bounce_pct": 15.0389
            },
            {
              "trough_date": "2019-08-30",
              "trough": 195.4,
              "min_dist_pct": -0.1261,
              "bounce_pct": 15.9161
            },
            {
              "trough_date": "2020-03-31",
              "trough": 159.5,
              "min_dist_pct": -22.1243,
              "bounce_pct": 81.4671
            },
            {
              "trough_date": "2022-10-31",
              "trough": 259.85,
              "min_dist_pct": -2.0925,
              "bounce_pct": 35.4474
            },
            {
              "trough_date": "2026-04-30",
              "trough": 464.01,
              "min_dist_pct": -0.549,
              "bounce_pct": 24.8508
            },
            {
              "trough_date": "2026-10-30",
              "trough": 495.96,
              "min_dist_pct": 2.1761,
              "bounce_pct": 16.8078
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 12.8603,
          "periodLowDistPct": 12.8603,
          "note": "收盘距该线 +13.08%，本周最低价距该线 +12.86%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 60,
          "maName": "月线SMA60",
          "depth": 2,
          "depthLabel": "月线第二买点",
          "value": 416.9,
          "rising": true,
          "distancePct": 34.4979,
          "enoughHistory": true,
          "sample": 368,
          "required": 60,
          "historicalTouches": 7,
          "historicalSuccesses": 7,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2003-02-28",
              "trough": 40.3,
              "min_dist_pct": -8.4798,
              "bounce_pct": 47.9404
            },
            {
              "trough_date": "2005-09-30",
              "trough": 52.24,
              "min_dist_pct": 2.1243,
              "bounce_pct": 17.4962
            },
            {
              "trough_date": "2009-02-27",
              "trough": 44.82,
              "min_dist_pct": -33.931,
              "bounce_pct": 84.4712
            },
            {
              "trough_date": "2010-05-28",
              "trough": 68.48,
              "min_dist_pct": -2.3755,
              "bounce_pct": 27.4533
            },
            {
              "trough_date": "2011-09-30",
              "trough": 65.35,
              "min_dist_pct": -13.5593,
              "bounce_pct": 59.4491
            },
            {
              "trough_date": "2020-03-31",
              "trough": 159.5,
              "min_dist_pct": -10.193,
              "bounce_pct": 72.3825
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 34.2341,
          "periodLowDistPct": 34.2341,
          "note": "收盘距该线 +34.50%，本周最低价距该线 +34.23%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 125,
          "maName": "月线SMA125",
          "depth": 3,
          "depthLabel": "月线第三买点",
          "value": 308.53,
          "rising": true,
          "distancePct": 81.7389,
          "enoughHistory": true,
          "sample": 368,
          "required": 125,
          "historicalTouches": 3,
          "historicalSuccesses": 3,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2008-11-28",
              "trough": 49.02,
              "min_dist_pct": -12.0555,
              "bounce_pct": 42.7581
            },
            {
              "trough_date": "2009-02-27",
              "trough": 44.82,
              "min_dist_pct": -20.1461,
              "bounce_pct": 81.3253
            },
            {
              "trough_date": "2011-09-30",
              "trough": 65.35,
              "min_dist_pct": 1.9519,
              "bounce_pct": 27.5134
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 81.3824,
          "periodLowDistPct": 81.3824,
          "note": "收盘距该线 +81.74%，本周最低价距该线 +81.38%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 10,
          "maName": "季线SMA10",
          "depth": 1,
          "depthLabel": "季线第一买点",
          "value": 497.55,
          "rising": true,
          "distancePct": 12.6953,
          "enoughHistory": true,
          "sample": 123,
          "required": 10,
          "historicalTouches": 10,
          "historicalSuccesses": 10,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2009-03-31",
              "trough": 44.82,
              "min_dist_pct": -41.8119,
              "bounce_pct": 86.5908
            },
            {
              "trough_date": "2011-09-30",
              "trough": 65.35,
              "min_dist_pct": -12.3889,
              "bounce_pct": 93.6649
            },
            {
              "trough_date": "2016-03-31",
              "trough": 123.55,
              "min_dist_pct": -8.0134,
              "bounce_pct": 73.2983
            },
            {
              "trough_date": "2020-03-31",
              "trough": 159.5,
              "min_dist_pct": -21.585,
              "bounce_pct": 121.2602
            },
            {
              "trough_date": "2022-12-30",
              "trough": 259.85,
              "min_dist_pct": -5.5774,
              "bounce_pct": 77.1253
            },
            {
              "trough_date": "2026-06-30",
              "trough": 464.01,
              "min_dist_pct": -2.1941,
              "bounce_pct": 24.8508
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 12.4742,
          "periodLowDistPct": -0.3204,
          "note": "本期（季线）最低价距该线 -0.32%，曾接近或触及，但本周收盘已离开±2%带，不记为本周触发",
          "priorTagInPeriod": true
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 30,
          "maName": "季线SMA30",
          "depth": 3,
          "depthLabel": "季线第三买点",
          "value": 356.91,
          "rising": true,
          "distancePct": 57.102,
          "enoughHistory": true,
          "sample": 123,
          "required": 30,
          "historicalTouches": 3,
          "historicalSuccesses": 3,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2009-03-31",
              "trough": 44.82,
              "min_dist_pct": -27.5656,
              "bounce_pct": 86.5908
            },
            {
              "trough_date": "2011-09-30",
              "trough": 65.35,
              "min_dist_pct": -6.7366,
              "bounce_pct": 73.6955
            },
            {
              "trough_date": "2020-03-31",
              "trough": 159.5,
              "min_dist_pct": 0.354,
              "bounce_pct": 87.4608
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 56.7938,
          "periodLowDistPct": 38.9576,
          "note": "收盘距该线 +57.10%，本周最低价距该线 +56.79%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 5,
          "maName": "年线SMA5",
          "depth": 1,
          "depthLabel": "年线第一买点",
          "value": 436.44,
          "rising": true,
          "distancePct": 28.4753,
          "enoughHistory": true,
          "sample": 31,
          "required": 5,
          "historicalTouches": 3,
          "historicalSuccesses": 3,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2000-12-29",
              "trough": 27.02,
              "min_dist_pct": -37.1829,
              "bounce_pct": 503.1828
            },
            {
              "trough_date": "2016-12-30",
              "trough": 123.55,
              "min_dist_pct": -5.4604,
              "bounce_pct": 87.673
            },
            {
              "trough_date": "2020-12-31",
              "trough": 159.5,
              "min_dist_pct": -22.1001,
              "bounce_pct": 263.21
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 28.2232,
          "periodLowDistPct": 6.3165,
          "note": "收盘距该线 +28.48%，本周最低价距该线 +28.22%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 10,
          "maName": "年线SMA10",
          "depth": 2,
          "depthLabel": "年线第二买点",
          "value": 334.2,
          "rising": true,
          "distancePct": 67.7808,
          "enoughHistory": true,
          "sample": 31,
          "required": 10,
          "historicalTouches": 2,
          "historicalSuccesses": 2,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2009-12-31",
              "trough": 44.82,
              "min_dist_pct": -27.4534,
              "bounce_pct": 235.0067
            },
            {
              "trough_date": "2020-12-31",
              "trough": 159.5,
              "min_dist_pct": 0.2829,
              "bounce_pct": 184.1881
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 67.4516,
          "periodLowDistPct": 38.8428,
          "note": "收盘距该线 +67.78%，本周最低价距该线 +67.45%，未进入触发带",
          "priorTagInPeriod": false
        }
      ],
      "thisWeekTriggers": [],
      "triggeredThisWeek": false,
      "nearestBuyPoint": {
        "maName": "季线SMA10",
        "depth": 1,
        "depthLabel": "季线第一买点",
        "distancePct": 12.6953,
        "triggerType": null,
        "note": "本期（季线）最低价距该线 -0.32%，曾接近或触及，但本周收盘已离开±2%带，不记为本周触发"
      },
      "rankTier": "none",
      "proximityScore": 12.6953,
      "maxTriggeredDepth": 0,
      "rankScore": 1012.6953,
      "rank": 4,
      "summary": "本周没有买点。收盘距最近的季线第一买点（季线SMA10）+12.70%。",
      "charts": [
        "charts/BRK-B_composite.png",
        "charts/BRK-B_selected.png",
        "charts/BRK-B_monthly.png",
        "charts/BRK-B_monthly_2008.png",
        "charts/BRK-B_weekly.png",
        "charts/BRK-B_weekly_2008.png",
        "charts/BRK-B_quarterly.png",
        "charts/BRK-B_annual.png"
      ],
      "history": {
        "firstDateUsed": "1996-05-09",
        "nDaily": 7698,
        "nWeekly": 1597,
        "nMonthly": 368,
        "nQuarterly": 123,
        "nYearly": 31
      }
    },
    {
      "name": "苹果",
      "ticker": "AAPL",
      "yahooSymbol": "AAPL",
      "isPrivate": false,
      "lastClose": 338.65,
      "lastCloseDate": "2026-12-11",
      "currency": "USD",
      "weekLow": 338.15,
      "monthLow": 338.15,
      "quarterLow": 325.08,
      "yearLow": 242.57,
      "buyPointSelectionRationale": "苹果自己的月线图支持与伯克希尔类似的分层，并非简单套用：2013、2016、2018–19、2022年多次在30月线一带止跌；2008–09年更深地回踩60月线附近。周线SMA125在上述同一批调整中也反复提供支撑。季线SMA10、年线SMA5分别是较常见的长周期第一买点，2008–09与2020年更接近年线SMA10。",
      "sameLengthsAsBerkshireButIndependentlySupported": true,
      "buyPoints": [
        {
          "timeframe": "weekly",
          "timeframeZh": "周线",
          "smaPeriod": 125,
          "maName": "周线SMA125",
          "depth": 1,
          "depthLabel": "周线买点",
          "value": 258.23,
          "rising": true,
          "distancePct": 31.1434,
          "enoughHistory": true,
          "sample": 2401,
          "required": 125,
          "historicalTouches": 45,
          "historicalSuccesses": 45,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2023-03-03",
              "trough": 141.48,
              "min_dist_pct": -0.0101,
              "bounce_pct": 36.2758
            },
            {
              "trough_date": "2024-04-19",
              "trough": 162.19,
              "min_dist_pct": -0.5937,
              "bounce_pct": 43.5831
            },
            {
              "trough_date": "2025-04-11",
              "trough": 168.05,
              "min_dist_pct": -11.5184,
              "bounce_pct": 60.1748
            },
            {
              "trough_date": "2025-05-09",
              "trough": 191.92,
              "min_dist_pct": 0.0308,
              "bounce_pct": 41.4445
            },
            {
              "trough_date": "2025-05-23",
              "trough": 192.38,
              "min_dist_pct": -0.5813,
              "bounce_pct": 44.4418
            },
            {
              "trough_date": "2025-08-01",
              "trough": 200.38,
              "min_dist_pct": 0.9944,
              "bounce_pct": 38.6785
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 30.9498,
          "periodLowDistPct": 30.9498,
          "note": "收盘距该线 +31.14%，本周最低价距该线 +30.95%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 30,
          "maName": "月线SMA30",
          "depth": 1,
          "depthLabel": "月线第一买点",
          "value": 261.51,
          "rising": true,
          "distancePct": 29.4993,
          "enoughHistory": true,
          "sample": 553,
          "required": 30,
          "historicalTouches": 24,
          "historicalSuccesses": 24,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2019-06-28",
              "trough": 40.66,
              "min_dist_pct": 0.4911,
              "bounce_pct": 83.0144
            },
            {
              "trough_date": "2022-06-30",
              "trough": 126.3,
              "min_dist_pct": 1.8987,
              "bounce_pct": 28.3753
            },
            {
              "trough_date": "2023-01-31",
              "trough": 121.9,
              "min_dist_pct": -12.7536,
              "bounce_pct": 58.6712
            },
            {
              "trough_date": "2024-04-30",
              "trough": 162.19,
              "min_dist_pct": -1.0167,
              "bounce_pct": 53.1729
            },
            {
              "trough_date": "2025-04-30",
              "trough": 168.05,
              "min_dist_pct": -12.1083,
              "bounce_pct": 65.3588
            },
            {
              "trough_date": "2025-08-29",
              "trough": 200.61,
              "min_dist_pct": 0.0066,
              "bounce_pct": 55.3066
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 29.3081,
          "periodLowDistPct": 29.3081,
          "note": "收盘距该线 +29.50%，本周最低价距该线 +29.31%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 60,
          "maName": "月线SMA60",
          "depth": 2,
          "depthLabel": "月线第二买点",
          "value": 213.75,
          "rising": true,
          "distancePct": 58.4338,
          "enoughHistory": true,
          "sample": 553,
          "required": 60,
          "historicalTouches": 7,
          "historicalSuccesses": 7,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1990-10-31",
              "trough": 0.17,
              "min_dist_pct": -28.0023,
              "bounce_pct": 181.9416
            },
            {
              "trough_date": "1992-10-30",
              "trough": 0.3,
              "min_dist_pct": -5.6476,
              "bounce_pct": 44.2822
            },
            {
              "trough_date": "1997-12-31",
              "trough": 0.1,
              "min_dist_pct": -61.6485,
              "bounce_pct": 260.785
            },
            {
              "trough_date": "1998-10-30",
              "trough": 0.21,
              "min_dist_pct": -0.7256,
              "bounce_pct": 95.395
            },
            {
              "trough_date": "2003-04-30",
              "trough": 0.19,
              "min_dist_pct": -50.4742,
              "bounce_pct": 605.3455
            },
            {
              "trough_date": "2009-01-30",
              "trough": 2.34,
              "min_dist_pct": -6.3119,
              "bounce_pct": 169.4757
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 58.1999,
          "periodLowDistPct": 58.1999,
          "note": "收盘距该线 +58.43%，本周最低价距该线 +58.20%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 125,
          "maName": "月线SMA125",
          "depth": 3,
          "depthLabel": "月线第三买点",
          "value": 138.38,
          "rising": true,
          "distancePct": 144.7168,
          "enoughHistory": true,
          "sample": 553,
          "required": 125,
          "historicalTouches": 6,
          "historicalSuccesses": 6,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1993-10-29",
              "trough": 0.16,
              "min_dist_pct": -32.4973,
              "bounce_pct": 116.01
            },
            {
              "trough_date": "1994-12-30",
              "trough": 0.26,
              "min_dist_pct": 1.323,
              "bounce_pct": 34.3721
            },
            {
              "trough_date": "1995-04-28",
              "trough": 0.25,
              "min_dist_pct": -4.0806,
              "bounce_pct": 38.4873
            },
            {
              "trough_date": "1997-12-31",
              "trough": 0.1,
              "min_dist_pct": -66.1334,
              "bounce_pct": 713.7273
            },
            {
              "trough_date": "2000-12-29",
              "trough": 0.2,
              "min_dist_pct": -36.4978,
              "bounce_pct": 87.0824
            },
            {
              "trough_date": "2003-04-30",
              "trough": 0.19,
              "min_dist_pct": -37.2963,
              "bounce_pct": 204.6379
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 144.3555,
          "periodLowDistPct": 144.3555,
          "note": "收盘距该线 +144.72%，本周最低价距该线 +144.36%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 10,
          "maName": "季线SMA10",
          "depth": 1,
          "depthLabel": "季线第一买点",
          "value": 264.18,
          "rising": true,
          "distancePct": 28.1881,
          "enoughHistory": true,
          "sample": 185,
          "required": 10,
          "historicalTouches": 12,
          "historicalSuccesses": 12,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2015-09-30",
              "trough": 20.58,
              "min_dist_pct": -0.9887,
              "bounce_pct": 62.0744
            },
            {
              "trough_date": "2016-06-30",
              "trough": 20.33,
              "min_dist_pct": -13.0204,
              "bounce_pct": 162.0529
            },
            {
              "trough_date": "2019-03-29",
              "trough": 33.78,
              "min_dist_pct": -12.7403,
              "bounce_pct": 281.033
            },
            {
              "trough_date": "2023-03-31",
              "trough": 122.09,
              "min_dist_pct": -14.1145,
              "bounce_pct": 103.4852
            },
            {
              "trough_date": "2024-06-28",
              "trough": 162.41,
              "min_dist_pct": -2.0114,
              "bounce_pct": 66.8128
            },
            {
              "trough_date": "2025-06-30",
              "trough": 168.27,
              "min_dist_pct": -15.6085,
              "bounce_pct": 111.3173
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 27.9988,
          "periodLowDistPct": 23.0526,
          "note": "收盘距该线 +28.19%，本周最低价距该线 +28.00%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 30,
          "maName": "季线SMA30",
          "depth": 3,
          "depthLabel": "季线第三买点",
          "value": 179.23,
          "rising": true,
          "distancePct": 88.9426,
          "enoughHistory": true,
          "sample": 185,
          "required": 30,
          "historicalTouches": 3,
          "historicalSuccesses": 3,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1990-12-31",
              "trough": 0.17,
              "min_dist_pct": -11.2382,
              "bounce_pct": 181.0022
            },
            {
              "trough_date": "1997-12-31",
              "trough": 0.1,
              "min_dist_pct": -64.5835,
              "bounce_pct": 965.1995
            },
            {
              "trough_date": "2003-06-30",
              "trough": 0.19,
              "min_dist_pct": -38.136,
              "bounce_pct": 1030.3451
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 88.6637,
          "periodLowDistPct": 81.3732,
          "note": "收盘距该线 +88.94%，本周最低价距该线 +88.66%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 5,
          "maName": "年线SMA5",
          "depth": 1,
          "depthLabel": "年线第一买点",
          "value": 235.12,
          "rising": true,
          "distancePct": 44.0311,
          "enoughHistory": true,
          "sample": 47,
          "required": 5,
          "historicalTouches": 7,
          "historicalSuccesses": 7,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1997-12-31",
              "trough": 0.1,
              "min_dist_pct": -54.8976,
              "bounce_pct": 6114.2919
            },
            {
              "trough_date": "2009-12-31",
              "trough": 2.34,
              "min_dist_pct": -39.9284,
              "bounce_pct": 641.9707
            },
            {
              "trough_date": "2013-12-31",
              "trough": 11.9,
              "min_dist_pct": -3.1141,
              "bounce_pct": 231.7944
            },
            {
              "trough_date": "2016-12-30",
              "trough": 20.55,
              "min_dist_pct": -4.8836,
              "bounce_pct": 743.3979
            },
            {
              "trough_date": "2019-12-31",
              "trough": 34.14,
              "min_dist_pct": -14.8548,
              "bounce_pct": 627.6134
            },
            {
              "trough_date": "2023-12-29",
              "trough": 122.58,
              "min_dist_pct": -16.5468,
              "bounce_pct": 190.077
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 43.8184,
          "periodLowDistPct": 3.1694,
          "note": "收盘距该线 +44.03%，本周最低价距该线 +43.82%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 10,
          "maName": "年线SMA10",
          "depth": 2,
          "depthLabel": "年线第二买点",
          "value": 162.51,
          "rising": true,
          "distancePct": 108.385,
          "enoughHistory": true,
          "sample": 47,
          "required": 10,
          "historicalTouches": 2,
          "historicalSuccesses": 2,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1990-12-31",
              "trough": 0.17,
              "min_dist_pct": 1.4701,
              "bounce_pct": 150.8673
            },
            {
              "trough_date": "1997-12-31",
              "trough": 0.1,
              "min_dist_pct": -64.1024,
              "bounce_pct": 6114.2919
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 108.0773,
          "periodLowDistPct": 49.2661,
          "note": "收盘距该线 +108.39%，本周最低价距该线 +108.08%，未进入触发带",
          "priorTagInPeriod": false
        }
      ],
      "thisWeekTriggers": [],
      "triggeredThisWeek": false,
      "nearestBuyPoint": {
        "maName": "季线SMA10",
        "depth": 1,
        "depthLabel": "季线第一买点",
        "distancePct": 28.1881,
        "triggerType": null,
        "note": "收盘距该线 +28.19%，本周最低价距该线 +28.00%，未进入触发带"
      },
      "rankTier": "none",
      "proximityScore": 28.1881,
      "maxTriggeredDepth": 0,
      "rankScore": 1028.1881,
      "rank": 5,
      "summary": "本周没有买点。收盘距最近的季线第一买点（季线SMA10）+28.19%。",
      "charts": [
        "charts/AAPL_selected.png",
        "charts/AAPL_composite.png",
        "charts/AAPL_monthly.png",
        "charts/AAPL_weekly.png"
      ],
      "history": {
        "firstDateUsed": "1980-12-12",
        "nDaily": 11593,
        "nWeekly": 2401,
        "nMonthly": 553,
        "nQuarterly": 185,
        "nYearly": 47
      }
    },
    {
      "name": "可口可乐",
      "ticker": "KO",
      "yahooSymbol": "KO",
      "isPrivate": false,
      "lastClose": 94.18,
      "lastCloseDate": "2026-12-11",
      "currency": "USD",
      "weekLow": 93.96,
      "monthLow": 93.61,
      "quarterLow": 84.66,
      "yearLow": 65.62,
      "buyPointSelectionRationale": "可口可乐的月线图同样能看出三层：2016、2018、2020年主要在30月线一带获得支撑；2008–09年则明显下探到125月线一带，属于第三买点。周线SMA125、季线SMA10与年线SMA5在2020年及更早的熊市中也有可辨认的回踩。",
      "sameLengthsAsBerkshireButIndependentlySupported": true,
      "buyPoints": [
        {
          "timeframe": "weekly",
          "timeframeZh": "周线",
          "smaPeriod": 125,
          "maName": "周线SMA125",
          "depth": 1,
          "depthLabel": "周线买点",
          "value": 72.18,
          "rising": true,
          "distancePct": 30.4829,
          "enoughHistory": true,
          "sample": 2972,
          "required": 125,
          "historicalTouches": 47,
          "historicalSuccesses": 42,
          "successRate": 89.3617,
          "historicalExamples": [
            {
              "trough_date": "2021-01-29",
              "trough": 40.6,
              "min_dist_pct": -0.1799,
              "bounce_pct": 20.8505
            },
            {
              "trough_date": "2021-02-26",
              "trough": 41.33,
              "min_dist_pct": 1.1385,
              "bounce_pct": 18.7282
            },
            {
              "trough_date": "2022-10-14",
              "trough": 48.08,
              "min_dist_pct": 0.8288,
              "bounce_pct": 20.5119
            },
            {
              "trough_date": "2023-10-06",
              "trough": 47.29,
              "min_dist_pct": -10.6009,
              "bounce_pct": 43.9431
            },
            {
              "trough_date": "2024-04-19",
              "trough": 53.99,
              "min_dist_pct": -0.7359,
              "bounce_pct": 26.07
            },
            {
              "trough_date": "2025-01-10",
              "trough": 57.76,
              "min_dist_pct": 1.8569,
              "bounce_pct": 21.311
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 30.1781,
          "periodLowDistPct": 30.1781,
          "note": "收盘距该线 +30.48%，本周最低价距该线 +30.18%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 30,
          "maName": "月线SMA30",
          "depth": 1,
          "depthLabel": "月线第一买点",
          "value": 72.93,
          "rising": true,
          "distancePct": 29.1319,
          "enoughHistory": true,
          "sample": 684,
          "required": 30,
          "historicalTouches": 26,
          "historicalSuccesses": 25,
          "successRate": 96.1538,
          "historicalExamples": [
            {
              "trough_date": "2018-05-31",
              "trough": 31.97,
              "min_dist_pct": -2.1324,
              "bounce_pct": 24.697
            },
            {
              "trough_date": "2020-03-31",
              "trough": 29.86,
              "min_dist_pct": -22.2764,
              "bounce_pct": 63.771
            },
            {
              "trough_date": "2021-01-29",
              "trough": 40.6,
              "min_dist_pct": -0.0188,
              "bounce_pct": 26.9521
            },
            {
              "trough_date": "2022-10-31",
              "trough": 48.08,
              "min_dist_pct": 1.1561,
              "bounce_pct": 20.5119
            },
            {
              "trough_date": "2023-10-31",
              "trough": 47.29,
              "min_dist_pct": -10.4825,
              "bounce_pct": 43.9431
            },
            {
              "trough_date": "2025-01-31",
              "trough": 57.76,
              "min_dist_pct": 1.3357,
              "bounce_pct": 20.5632
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 28.8303,
          "periodLowDistPct": 28.3504,
          "note": "收盘距该线 +29.13%，本周最低价距该线 +28.83%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 60,
          "maName": "月线SMA60",
          "depth": 2,
          "depthLabel": "月线第二买点",
          "value": 63.9,
          "rising": true,
          "distancePct": 47.3962,
          "enoughHistory": true,
          "sample": 684,
          "required": 60,
          "historicalTouches": 14,
          "historicalSuccesses": 13,
          "successRate": 92.8571,
          "historicalExamples": [
            {
              "trough_date": "1999-10-29",
              "trough": 11.18,
              "min_dist_pct": -9.9429,
              "bounce_pct": 42.615
            },
            {
              "trough_date": "2003-03-31",
              "trough": 9.28,
              "min_dist_pct": -30.5272,
              "bounce_pct": 41.4638
            },
            {
              "trough_date": "2004-10-29",
              "trough": 9.9,
              "min_dist_pct": -18.5181,
              "bounce_pct": 47.9874
            },
            {
              "trough_date": "2009-03-31",
              "trough": 10.96,
              "min_dist_pct": -15.8838,
              "bounce_pct": 56.4457
            },
            {
              "trough_date": "2020-03-31",
              "trough": 29.86,
              "min_dist_pct": -14.2256,
              "bounce_pct": 55.014
            },
            {
              "trough_date": "2023-10-31",
              "trough": 47.29,
              "min_dist_pct": 0.5467,
              "bounce_pct": 32.5619
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 47.0519,
          "periodLowDistPct": 46.5041,
          "note": "收盘距该线 +47.40%，本周最低价距该线 +47.05%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 125,
          "maName": "月线SMA125",
          "depth": 3,
          "depthLabel": "月线第三买点",
          "value": 50.74,
          "rising": true,
          "distancePct": 85.6149,
          "enoughHistory": true,
          "sample": 684,
          "required": 125,
          "historicalTouches": 5,
          "historicalSuccesses": 5,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1980-11-28",
              "trough": 0.17,
              "min_dist_pct": -20.6836,
              "bounce_pct": 121.2564
            },
            {
              "trough_date": "2003-03-31",
              "trough": 9.28,
              "min_dist_pct": -14.8949,
              "bounce_pct": 39.1104
            },
            {
              "trough_date": "2003-07-31",
              "trough": 10.66,
              "min_dist_pct": -4.1781,
              "bounce_pct": 23.2464
            },
            {
              "trough_date": "2004-10-29",
              "trough": 9.9,
              "min_dist_pct": -17.4762,
              "bounce_pct": 76.6164
            },
            {
              "trough_date": "2009-03-31",
              "trough": 10.96,
              "min_dist_pct": -14.6552,
              "bounce_pct": 56.4457
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 85.1813,
          "periodLowDistPct": 84.4915,
          "note": "收盘距该线 +85.61%，本周最低价距该线 +85.18%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 10,
          "maName": "季线SMA10",
          "depth": 1,
          "depthLabel": "季线第一买点",
          "value": 73.02,
          "rising": true,
          "distancePct": 28.9736,
          "enoughHistory": true,
          "sample": 228,
          "required": 10,
          "historicalTouches": 18,
          "historicalSuccesses": 18,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2016-12-30",
              "trough": 29.5,
              "min_dist_pct": -2.3643,
              "bounce_pct": 26.9683
            },
            {
              "trough_date": "2018-06-29",
              "trough": 32.25,
              "min_dist_pct": -2.3845,
              "bounce_pct": 40.036
            },
            {
              "trough_date": "2020-03-31",
              "trough": 29.86,
              "min_dist_pct": -21.5166,
              "bounce_pct": 90.9596
            },
            {
              "trough_date": "2022-12-30",
              "trough": 48.42,
              "min_dist_pct": -1.7054,
              "bounce_pct": 40.3481
            },
            {
              "trough_date": "2023-12-29",
              "trough": 47.66,
              "min_dist_pct": -10.1352,
              "bounce_pct": 57.5941
            },
            {
              "trough_date": "2025-03-31",
              "trough": 58.19,
              "min_dist_pct": -0.7903,
              "bounce_pct": 67.7176
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 28.6723,
          "periodLowDistPct": 15.9362,
          "note": "收盘距该线 +28.97%，本周最低价距该线 +28.67%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 30,
          "maName": "季线SMA30",
          "depth": 3,
          "depthLabel": "季线第三买点",
          "value": 57.12,
          "rising": true,
          "distancePct": 64.8785,
          "enoughHistory": true,
          "sample": 228,
          "required": 30,
          "historicalTouches": 7,
          "historicalSuccesses": 7,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1981-09-30",
              "trough": 0.19,
              "min_dist_pct": -2.9983,
              "bounce_pct": 93.2643
            },
            {
              "trough_date": "1982-03-31",
              "trough": 0.19,
              "min_dist_pct": -3.1081,
              "bounce_pct": 98.6721
            },
            {
              "trough_date": "2000-03-31",
              "trough": 10.2,
              "min_dist_pct": -1.0362,
              "bounce_pct": 43.4469
            },
            {
              "trough_date": "2003-03-31",
              "trough": 9.28,
              "min_dist_pct": -28.5616,
              "bounce_pct": 86.141
            },
            {
              "trough_date": "2009-03-31",
              "trough": 10.96,
              "min_dist_pct": -13.6213,
              "bounce_pct": 88.5159
            },
            {
              "trough_date": "2020-03-31",
              "trough": 29.86,
              "min_dist_pct": -7.4092,
              "bounce_pct": 72.6429
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 64.4933,
          "periodLowDistPct": 48.2116,
          "note": "收盘距该线 +64.88%，本周最低价距该线 +64.49%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 5,
          "maName": "年线SMA5",
          "depth": 1,
          "depthLabel": "年线第一买点",
          "value": 66.45,
          "rising": true,
          "distancePct": 41.7263,
          "enoughHistory": true,
          "sample": 57,
          "required": 5,
          "historicalTouches": 6,
          "historicalSuccesses": 6,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1974-12-31",
              "trough": 0.1,
              "min_dist_pct": -56.5768,
              "bounce_pct": 793.5971
            },
            {
              "trough_date": "1989-12-29",
              "trough": 1.12,
              "min_dist_pct": -0.2004,
              "bounce_pct": 339.1135
            },
            {
              "trough_date": "1994-12-30",
              "trough": 4.37,
              "min_dist_pct": -0.9019,
              "bounce_pct": 259.4414
            },
            {
              "trough_date": "2003-12-31",
              "trough": 9.42,
              "min_dist_pct": -28.3106,
              "bounce_pct": 210.7827
            },
            {
              "trough_date": "2015-12-31",
              "trough": 26.19,
              "min_dist_pct": -2.1553,
              "bounce_pct": 72.4531
            },
            {
              "trough_date": "2020-12-31",
              "trough": 30.61,
              "min_dist_pct": -21.3688,
              "bounce_pct": 218.8147
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 41.3952,
          "periodLowDistPct": -1.2465,
          "note": "本期（年线）最低价距该线 -1.25%，曾接近或触及，但本周收盘已离开±2%带，不记为本周触发",
          "priorTagInPeriod": true
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 10,
          "maName": "年线SMA10",
          "depth": 2,
          "depthLabel": "年线第二买点",
          "value": 54.66,
          "rising": true,
          "distancePct": 72.3034,
          "enoughHistory": true,
          "sample": 57,
          "required": 10,
          "historicalTouches": 3,
          "historicalSuccesses": 3,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1980-12-31",
              "trough": 0.17,
              "min_dist_pct": -21.6745,
              "bounce_pct": 431.8449
            },
            {
              "trough_date": "2003-12-31",
              "trough": 9.42,
              "min_dist_pct": -22.4431,
              "bounce_pct": 195.2354
            },
            {
              "trough_date": "2020-12-31",
              "trough": 30.61,
              "min_dist_pct": -6.8136,
              "bounce_pct": 93.8027
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 71.9009,
          "periodLowDistPct": 20.0594,
          "note": "收盘距该线 +72.30%，本周最低价距该线 +71.90%，未进入触发带",
          "priorTagInPeriod": false
        }
      ],
      "thisWeekTriggers": [],
      "triggeredThisWeek": false,
      "nearestBuyPoint": {
        "maName": "季线SMA10",
        "depth": 1,
        "depthLabel": "季线第一买点",
        "distancePct": 28.9736,
        "triggerType": null,
        "note": "收盘距该线 +28.97%，本周最低价距该线 +28.67%，未进入触发带"
      },
      "rankTier": "none",
      "proximityScore": 28.9736,
      "maxTriggeredDepth": 0,
      "rankScore": 1028.9736,
      "rank": 6,
      "summary": "本周没有买点。收盘距最近的季线第一买点（季线SMA10）+28.97%。",
      "charts": [
        "charts/KO_selected.png",
        "charts/KO_composite.png",
        "charts/KO_monthly.png",
        "charts/KO_weekly.png"
      ],
      "history": {
        "firstDateUsed": "1970-01-02",
        "nDaily": 14359,
        "nWeekly": 2972,
        "nMonthly": 684,
        "nQuarterly": 228,
        "nYearly": 57
      }
    },
    {
      "name": "SpaceX",
      "ticker": "SPCX",
      "yahooSymbol": "SPCX",
      "isPrivate": false,
      "lastClose": 144.76,
      "lastCloseDate": "2026-12-11",
      "currency": "USD",
      "weekLow": 126.88,
      "monthLow": 126.88,
      "quarterLow": 112.93,
      "yearLow": 104.83,
      "buyPointSelectionRationale": "SpaceX于2026-06-12上市，本报告只使用该日之后的公开交易数据（127个交易日、27根周线、7根月线、3根季线）。周线SMA26及更长均线、月线SMA10及更长、季线与年线均历史不足，暂不给出买点，不以5周线替代，也不拼接旧SPCX代码或上市前数据。",
      "sameLengthsAsBerkshireButIndependentlySupported": false,
      "buyPoints": [],
      "thisWeekTriggers": [],
      "triggeredThisWeek": false,
      "nearestBuyPoint": null,
      "rankTier": "insufficient_history",
      "proximityScore": 999.0,
      "maxTriggeredDepth": 0,
      "rankScore": 3999.0,
      "rank": 7,
      "summary": "本周没有买点。上市不足半年，周、月、季、年各层买点均历史不足，暂不给出，也不用5周线替代。收盘144.76美元，高于发行价135美元。",
      "charts": [
        "charts/SPCX_selected.png",
        "charts/SPCX_composite.png",
        "charts/SPCX_monthly.png",
        "charts/SPCX_weekly.png"
      ],
      "history": {
        "firstDateUsed": "2026-06-12",
        "nDaily": 127,
        "nWeekly": 27,
        "nMonthly": 7,
        "nQuarterly": 3,
        "nYearly": 1
      }
    }
  ],
  "recommendedList": [
    {
      "name": "Alphabet",
      "ticker": "GOOGL",
      "yahooSymbol": "GOOGL",
      "isPrivate": false,
      "lastClose": 268.85,
      "lastCloseDate": "2026-12-11",
      "currency": "USD",
      "weekLow": 262.07,
      "monthLow": 262.07,
      "quarterLow": 262.07,
      "yearLow": 262.07,
      "buyPointSelectionRationale": "Alphabet当前这轮回撤已经跌破52周线，停在100周线一带，而2022年的熊市主要在125周线与200周线、30月线与60月线、季线SMA10–20和年线SMA5完成探底。因此周线采用100/125/200三层，而不是伯克希尔的单一125周线；125月线和年线SMA10尚未有合格触及，暂不给出。",
      "sameLengthsAsBerkshireButIndependentlySupported": false,
      "buyPoints": [
        {
          "timeframe": "weekly",
          "timeframeZh": "周线",
          "smaPeriod": 100,
          "maName": "周线SMA100",
          "depth": 1,
          "depthLabel": "周线第一买点",
          "value": 270.32,
          "rising": true,
          "distancePct": -0.5429,
          "enoughHistory": true,
          "sample": 1165,
          "required": 100,
          "historicalTouches": 22,
          "historicalSuccesses": 21,
          "successRate": 95.4545,
          "historicalExamples": [
            {
              "trough_date": "2018-12-28",
              "trough": 48.42,
              "min_dist_pct": -5.9048,
              "bounce_pct": 30.661
            },
            {
              "trough_date": "2019-06-07",
              "trough": 50.87,
              "min_dist_pct": -6.344,
              "bounce_pct": 44.0581
            },
            {
              "trough_date": "2020-03-27",
              "trough": 49.97,
              "min_dist_pct": -15.5588,
              "bounce_pct": 74.4259
            },
            {
              "trough_date": "2022-11-04",
              "trough": 82.55,
              "min_dist_pct": -30.6666,
              "bounce_pct": 82.6134
            },
            {
              "trough_date": "2025-04-11",
              "trough": 139.87,
              "min_dist_pct": -8.87,
              "bounce_pct": 113.6847
            },
            {
              "trough_date": "2025-06-27",
              "trough": 161.44,
              "min_dist_pct": 2.0076,
              "bounce_pct": 98.4922
            }
          ],
          "triggeredThisWeek": true,
          "triggerType": "close_within_2pct",
          "weekLowDistPct": -3.0511,
          "periodLowDistPct": -3.0511,
          "note": "收盘距该线 -0.54%，落在±2%以内，且均线向上",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "weekly",
          "timeframeZh": "周线",
          "smaPeriod": 125,
          "maName": "周线SMA125",
          "depth": 2,
          "depthLabel": "周线第二买点",
          "value": 250.17,
          "rising": true,
          "distancePct": 7.4683,
          "enoughHistory": true,
          "sample": 1165,
          "required": 125,
          "historicalTouches": 25,
          "historicalSuccesses": 25,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2022-11-04",
              "trough": 82.55,
              "min_dist_pct": -25.4775,
              "bounce_pct": 65.0828
            },
            {
              "trough_date": "2023-07-14",
              "trough": 114.26,
              "min_dist_pct": -2.3106,
              "bounce_pct": 31.9376
            },
            {
              "trough_date": "2023-10-27",
              "trough": 119.08,
              "min_dist_pct": -0.284,
              "bounce_pct": 43.0414
            },
            {
              "trough_date": "2025-04-11",
              "trough": 139.87,
              "min_dist_pct": -1.7295,
              "bounce_pct": 81.6384
            },
            {
              "trough_date": "2025-04-25",
              "trough": 145.41,
              "min_dist_pct": 1.5058,
              "bounce_pct": 92.8694
            },
            {
              "trough_date": "2025-05-09",
              "trough": 147.15,
              "min_dist_pct": 1.9522,
              "bounce_pct": 90.5994
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 4.7581,
          "periodLowDistPct": 4.7581,
          "note": "收盘距该线 +7.47%，本周最低价距该线 +4.76%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "weekly",
          "timeframeZh": "周线",
          "smaPeriod": 200,
          "maName": "周线SMA200",
          "depth": 3,
          "depthLabel": "周线第三买点",
          "value": 207.1,
          "rising": true,
          "distancePct": 29.8179,
          "enoughHistory": true,
          "sample": 1165,
          "required": 200,
          "historicalTouches": 10,
          "historicalSuccesses": 10,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2011-08-19",
              "trough": 12.17,
              "min_dist_pct": -2.7435,
              "bounce_pct": 32.4247
            },
            {
              "trough_date": "2011-09-09",
              "trough": 12.65,
              "min_dist_pct": 1.6244,
              "bounce_pct": 27.3301
            },
            {
              "trough_date": "2011-10-07",
              "trough": 11.91,
              "min_dist_pct": -3.7377,
              "bounce_pct": 35.2518
            },
            {
              "trough_date": "2020-03-27",
              "trough": 49.97,
              "min_dist_pct": -4.4209,
              "bounce_pct": 62.5016
            },
            {
              "trough_date": "2022-10-14",
              "trough": 93.49,
              "min_dist_pct": 1.9444,
              "bounce_pct": 15.3528
            },
            {
              "trough_date": "2022-11-04",
              "trough": 82.55,
              "min_dist_pct": -10.5994,
              "bounce_pct": 64.8668
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 26.5441,
          "periodLowDistPct": 26.5441,
          "note": "收盘距该线 +29.82%，本周最低价距该线 +26.54%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 30,
          "maName": "月线SMA30",
          "depth": 1,
          "depthLabel": "月线第一买点",
          "value": 251.53,
          "rising": true,
          "distancePct": 6.8871,
          "enoughHistory": true,
          "sample": 269,
          "required": 30,
          "historicalTouches": 12,
          "historicalSuccesses": 12,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2018-12-31",
              "trough": 48.42,
              "min_dist_pct": -0.9031,
              "bounce_pct": 28.7564
            },
            {
              "trough_date": "2019-06-28",
              "trough": 50.87,
              "min_dist_pct": -2.6549,
              "bounce_pct": 39.5071
            },
            {
              "trough_date": "2020-03-31",
              "trough": 49.97,
              "min_dist_pct": -13.2495,
              "bounce_pct": 81.1294
            },
            {
              "trough_date": "2022-11-30",
              "trough": 82.55,
              "min_dist_pct": -24.6759,
              "bounce_pct": 95.3204
            },
            {
              "trough_date": "2023-10-31",
              "trough": 119.08,
              "min_dist_pct": 0.0533,
              "bounce_pct": 51.7004
            },
            {
              "trough_date": "2025-04-30",
              "trough": 139.87,
              "min_dist_pct": -1.441,
              "bounce_pct": 141.1823
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 4.1916,
          "periodLowDistPct": 4.1916,
          "note": "收盘距该线 +6.89%，本周最低价距该线 +4.19%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 60,
          "maName": "月线SMA60",
          "depth": 2,
          "depthLabel": "月线第二买点",
          "value": 187.39,
          "rising": true,
          "distancePct": 43.4677,
          "enoughHistory": true,
          "sample": 269,
          "required": 60,
          "historicalTouches": 4,
          "historicalSuccesses": 4,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2009-07-31",
              "trough": 9.82,
              "min_dist_pct": -0.8631,
              "bounce_pct": 56.5685
            },
            {
              "trough_date": "2010-07-30",
              "trough": 10.75,
              "min_dist_pct": -6.3656,
              "bounce_pct": 41.5262
            },
            {
              "trough_date": "2011-06-30",
              "trough": 11.73,
              "min_dist_pct": -4.9131,
              "bounce_pct": 36.5481
            },
            {
              "trough_date": "2022-11-30",
              "trough": 82.55,
              "min_dist_pct": -1.9384,
              "bounce_pct": 67.6146
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 39.8497,
          "periodLowDistPct": 39.8497,
          "note": "收盘距该线 +43.47%，本周最低价距该线 +39.85%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 10,
          "maName": "季线SMA10",
          "depth": 1,
          "depthLabel": "季线第一买点",
          "value": 249.28,
          "rising": true,
          "distancePct": 7.8489,
          "enoughHistory": true,
          "sample": 90,
          "required": 10,
          "historicalTouches": 8,
          "historicalSuccesses": 8,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2011-06-30",
              "trough": 11.73,
              "min_dist_pct": -12.6458,
              "bounce_pct": 146.9601
            },
            {
              "trough_date": "2015-03-31",
              "trough": 24.31,
              "min_dist_pct": -1.9695,
              "bounce_pct": 89.3789
            },
            {
              "trough_date": "2018-12-31",
              "trough": 48.42,
              "min_dist_pct": -2.0258,
              "bounce_pct": 149.7586
            },
            {
              "trough_date": "2020-03-31",
              "trough": 49.97,
              "min_dist_pct": -11.9194,
              "bounce_pct": 187.157
            },
            {
              "trough_date": "2022-12-30",
              "trough": 82.55,
              "min_dist_pct": -24.7038,
              "bounce_pct": 193.7086
            },
            {
              "trough_date": "2025-06-30",
              "trough": 140.04,
              "min_dist_pct": -6.7574,
              "bounce_pct": 155.027
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 5.1291,
          "periodLowDistPct": 5.1291,
          "note": "收盘距该线 +7.85%，本周最低价距该线 +5.13%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 20,
          "maName": "季线SMA20",
          "depth": 2,
          "depthLabel": "季线第二买点",
          "value": 186.96,
          "rising": true,
          "distancePct": 43.8013,
          "enoughHistory": true,
          "sample": 90,
          "required": 20,
          "historicalTouches": 4,
          "historicalSuccesses": 4,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2009-06-30",
              "trough": 8.44,
              "min_dist_pct": -13.599,
              "bounce_pct": 82.0205
            },
            {
              "trough_date": "2010-09-30",
              "trough": 10.75,
              "min_dist_pct": -7.9789,
              "bounce_pct": 48.9519
            },
            {
              "trough_date": "2011-06-30",
              "trough": 11.73,
              "min_dist_pct": -5.6357,
              "bounce_pct": 86.1168
            },
            {
              "trough_date": "2022-12-30",
              "trough": 82.55,
              "min_dist_pct": -2.4243,
              "bounce_pct": 127.9653
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 40.1748,
          "periodLowDistPct": 40.1748,
          "note": "收盘距该线 +43.80%，本周最低价距该线 +40.17%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 5,
          "maName": "年线SMA5",
          "depth": 1,
          "depthLabel": "年线第一买点",
          "value": 198.93,
          "rising": true,
          "distancePct": 35.1481,
          "enoughHistory": true,
          "sample": 23,
          "required": 5,
          "historicalTouches": 4,
          "historicalSuccesses": 4,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2008-12-31",
              "trough": 6.13,
              "min_dist_pct": -43.3242,
              "bounce_pct": 751.0687
            },
            {
              "trough_date": "2015-12-31",
              "trough": 24.31,
              "min_dist_pct": -3.6261,
              "bounce_pct": 172.8381
            },
            {
              "trough_date": "2020-12-31",
              "trough": 49.97,
              "min_dist_pct": -15.6864,
              "bounce_pct": 276.6317
            },
            {
              "trough_date": "2022-12-30",
              "trough": 82.55,
              "min_dist_pct": -19.5447,
              "bounce_pct": 278.4077
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 31.7399,
          "periodLowDistPct": 31.7399,
          "note": "收盘距该线 +35.15%，本周最低价距该线 +31.74%，未进入触发带",
          "priorTagInPeriod": false
        }
      ],
      "thisWeekTriggers": [
        {
          "maName": "周线SMA100",
          "depth": 1,
          "depthLabel": "周线第一买点",
          "distancePct": -0.5429,
          "triggerType": "close_within_2pct",
          "note": "收盘距该线 -0.54%，落在±2%以内，且均线向上"
        }
      ],
      "triggeredThisWeek": true,
      "nearestBuyPoint": {
        "maName": "周线SMA100",
        "depth": 1,
        "depthLabel": "周线第一买点",
        "distancePct": -0.5429,
        "triggerType": "close_within_2pct",
        "note": "收盘距该线 -0.54%，落在±2%以内，且均线向上"
      },
      "rankTier": "triggered",
      "proximityScore": -0.5429,
      "maxTriggeredDepth": 1,
      "rankScore": -100.5429,
      "rank": 1,
      "summary": "本周触发：周线第一买点（周线SMA100，收盘距该线 -0.54%）。其中收盘踩在周线第一买点（周线SMA100，-0.54%）。",
      "charts": [
        "charts/GOOGL_selected.png",
        "charts/GOOGL_composite.png",
        "charts/GOOGL_monthly.png",
        "charts/GOOGL_weekly.png"
      ],
      "history": {
        "firstDateUsed": "2004-08-19",
        "nDaily": 5615,
        "nWeekly": 1165,
        "nMonthly": 269,
        "nQuarterly": 90,
        "nYearly": 23
      }
    },
    {
      "name": "微软",
      "ticker": "MSFT",
      "yahooSymbol": "MSFT",
      "isPrivate": false,
      "lastClose": 439.91,
      "lastCloseDate": "2026-12-11",
      "currency": "USD",
      "weekLow": 435.7,
      "monthLow": 435.7,
      "quarterLow": 435.7,
      "yearLow": 347.87,
      "buyPointSelectionRationale": "微软自身月线图支持30/60/125分层：2022年和2026年较早时候的回撤明显在30月线一带止跌；2008–09年则下探到125月线附近。周线SMA125、季线SMA10、年线SMA5在2022年同样被回踩。2000–2013年的长平台期里这些长均线纠缠在一起，更适合作为历史对照，而不是单独的短线买点。",
      "sameLengthsAsBerkshireButIndependentlySupported": true,
      "buyPoints": [
        {
          "timeframe": "weekly",
          "timeframeZh": "周线",
          "smaPeriod": 125,
          "maName": "周线SMA125",
          "depth": 1,
          "depthLabel": "周线买点",
          "value": 444.45,
          "rising": true,
          "distancePct": -1.0204,
          "enoughHistory": true,
          "sample": 2127,
          "required": 125,
          "historicalTouches": 38,
          "historicalSuccesses": 37,
          "successRate": 97.3684,
          "historicalExamples": [
            {
              "trough_date": "2022-05-20",
              "trough": 237.53,
              "min_dist_pct": 2.1935,
              "bounce_pct": 18.4507
            },
            {
              "trough_date": "2022-06-17",
              "trough": 232.78,
              "min_dist_pct": -1.1845,
              "bounce_pct": 20.8687
            },
            {
              "trough_date": "2022-07-15",
              "trough": 237.05,
              "min_dist_pct": -0.5105,
              "bounce_pct": 18.6916
            },
            {
              "trough_date": "2022-11-04",
              "trough": 206.15,
              "min_dist_pct": -17.2348,
              "bounce_pct": 62.9756
            },
            {
              "trough_date": "2025-04-11",
              "trough": 340.13,
              "min_dist_pct": -5.0766,
              "bounce_pct": 52.3924
            },
            {
              "trough_date": "2026-06-26",
              "trough": 347.87,
              "min_dist_pct": -19.465,
              "bounce_pct": 53.5158
            }
          ],
          "triggeredThisWeek": true,
          "triggerType": "close_within_2pct",
          "weekLowDistPct": -1.9677,
          "periodLowDistPct": -1.9677,
          "note": "收盘距该线 -1.02%，落在±2%以内，且均线向上",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 30,
          "maName": "月线SMA30",
          "depth": 1,
          "depthLabel": "月线第一买点",
          "value": 444.76,
          "rising": true,
          "distancePct": -1.09,
          "enoughHistory": true,
          "sample": 490,
          "required": 30,
          "historicalTouches": 20,
          "historicalSuccesses": 20,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2012-12-31",
              "trough": 20.97,
              "min_dist_pct": -1.6578,
              "bounce_pct": 49.5955
            },
            {
              "trough_date": "2015-08-31",
              "trough": 34.26,
              "min_dist_pct": 1.5607,
              "bounce_pct": 40.9906
            },
            {
              "trough_date": "2022-06-30",
              "trough": 232.78,
              "min_dist_pct": -1.1753,
              "bounce_pct": 28.1741
            },
            {
              "trough_date": "2022-11-30",
              "trough": 206.73,
              "min_dist_pct": -17.0966,
              "bounce_pct": 79.1078
            },
            {
              "trough_date": "2025-04-30",
              "trough": 340.13,
              "min_dist_pct": -4.4533,
              "bounce_pct": 55.0159
            },
            {
              "trough_date": "2026-06-30",
              "trough": 347.87,
              "min_dist_pct": -18.7569,
              "bounce_pct": 49.7401
            }
          ],
          "triggeredThisWeek": true,
          "triggerType": "close_within_2pct",
          "weekLowDistPct": -2.0366,
          "periodLowDistPct": -2.0366,
          "note": "收盘距该线 -1.09%，落在±2%以内，且均线向上",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 60,
          "maName": "月线SMA60",
          "depth": 2,
          "depthLabel": "月线第二买点",
          "value": 376.98,
          "rising": true,
          "distancePct": 16.6937,
          "enoughHistory": true,
          "sample": 490,
          "required": 60,
          "historicalTouches": 11,
          "historicalSuccesses": 11,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2006-06-30",
              "trough": 14.95,
              "min_dist_pct": -11.5042,
              "bounce_pct": 44.9952
            },
            {
              "trough_date": "2009-03-31",
              "trough": 10.84,
              "min_dist_pct": -41.5526,
              "bounce_pct": 109.7414
            },
            {
              "trough_date": "2010-07-30",
              "trough": 17.0,
              "min_dist_pct": -11.0381,
              "bounce_pct": 24.2028
            },
            {
              "trough_date": "2011-06-30",
              "trough": 18.12,
              "min_dist_pct": -6.6956,
              "bounce_pct": 39.211
            },
            {
              "trough_date": "2026-03-31",
              "trough": 354.16,
              "min_dist_pct": 1.2289,
              "bounce_pct": 47.0823
            },
            {
              "trough_date": "2026-06-30",
              "trough": 347.87,
              "min_dist_pct": -2.8234,
              "bounce_pct": 49.7401
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 15.5769,
          "periodLowDistPct": 15.5769,
          "note": "收盘距该线 +16.69%，本周最低价距该线 +15.58%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 125,
          "maName": "月线SMA125",
          "depth": 3,
          "depthLabel": "月线第三买点",
          "value": 253.57,
          "rising": true,
          "distancePct": 73.4847,
          "enoughHistory": true,
          "sample": 490,
          "required": 125,
          "historicalTouches": 7,
          "historicalSuccesses": 6,
          "successRate": 85.7143,
          "historicalExamples": [
            {
              "trough_date": "2006-06-30",
              "trough": 14.95,
              "min_dist_pct": -9.6495,
              "bounce_pct": 44.9952
            },
            {
              "trough_date": "2009-03-31",
              "trough": 10.84,
              "min_dist_pct": -43.525,
              "bounce_pct": 109.7414
            },
            {
              "trough_date": "2010-07-30",
              "trough": 17.0,
              "min_dist_pct": -7.107,
              "bounce_pct": 24.2028
            },
            {
              "trough_date": "2011-06-30",
              "trough": 18.12,
              "min_dist_pct": -0.523,
              "bounce_pct": 39.211
            },
            {
              "trough_date": "2011-08-31",
              "trough": 18.34,
              "min_dist_pct": 0.3862,
              "bounce_pct": 37.5238
            },
            {
              "trough_date": "2011-10-31",
              "trough": 18.7,
              "min_dist_pct": 2.4483,
              "bounce_pct": 34.8595
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 71.8244,
          "periodLowDistPct": 71.8244,
          "note": "收盘距该线 +73.48%，本周最低价距该线 +71.82%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 10,
          "maName": "季线SMA10",
          "depth": 1,
          "depthLabel": "季线第一买点",
          "value": 438.34,
          "rising": true,
          "distancePct": 0.3572,
          "enoughHistory": true,
          "sample": 164,
          "required": 10,
          "historicalTouches": 12,
          "historicalSuccesses": 12,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2010-09-30",
              "trough": 17.09,
              "min_dist_pct": -7.0437,
              "bounce_pct": 80.0918
            },
            {
              "trough_date": "2012-12-31",
              "trough": 20.97,
              "min_dist_pct": -2.4528,
              "bounce_pct": 87.2275
            },
            {
              "trough_date": "2015-09-30",
              "trough": 34.26,
              "min_dist_pct": -0.2889,
              "bounce_pct": 81.6269
            },
            {
              "trough_date": "2022-12-30",
              "trough": 206.73,
              "min_dist_pct": -17.1068,
              "bounce_pct": 112.0422
            },
            {
              "trough_date": "2025-06-30",
              "trough": 340.76,
              "min_dist_pct": -11.1846,
              "bounce_pct": 50.4688
            },
            {
              "trough_date": "2026-06-30",
              "trough": 347.87,
              "min_dist_pct": -18.7571,
              "bounce_pct": 47.1551
            }
          ],
          "triggeredThisWeek": true,
          "triggerType": "close_within_2pct",
          "weekLowDistPct": -0.6032,
          "periodLowDistPct": -0.6032,
          "note": "收盘距该线 +0.36%，落在±2%以内，且均线向上",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 30,
          "maName": "季线SMA30",
          "depth": 3,
          "depthLabel": "季线第三买点",
          "value": 321.01,
          "rising": true,
          "distancePct": 37.0394,
          "enoughHistory": true,
          "sample": 164,
          "required": 30,
          "historicalTouches": 3,
          "historicalSuccesses": 3,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2002-09-30",
              "trough": 12.54,
              "min_dist_pct": -22.6092,
              "bounce_pct": 101.8103
            },
            {
              "trough_date": "2009-03-31",
              "trough": 10.84,
              "min_dist_pct": -39.0347,
              "bounce_pct": 108.3551
            },
            {
              "trough_date": "2010-09-30",
              "trough": 17.09,
              "min_dist_pct": -7.0144,
              "bounce_pct": 63.8694
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 35.728,
          "periodLowDistPct": 35.728,
          "note": "收盘距该线 +37.04%，本周最低价距该线 +35.73%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 5,
          "maName": "年线SMA5",
          "depth": 1,
          "depthLabel": "年线第一买点",
          "value": 386.86,
          "rising": true,
          "distancePct": 13.7134,
          "enoughHistory": true,
          "sample": 41,
          "required": 5,
          "historicalTouches": 6,
          "historicalSuccesses": 6,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1994-12-30",
              "trough": 1.48,
              "min_dist_pct": -1.4806,
              "bounce_pct": 1322.4364
            },
            {
              "trough_date": "1996-12-31",
              "trough": 3.02,
              "min_dist_pct": 0.5666,
              "bounce_pct": 1069.3263
            },
            {
              "trough_date": "2009-12-31",
              "trough": 11.02,
              "min_dist_pct": -45.4473,
              "bounce_pct": 337.1398
            },
            {
              "trough_date": "2013-12-31",
              "trough": 21.62,
              "min_dist_pct": -6.7809,
              "bounce_pct": 260.818
            },
            {
              "trough_date": "2022-12-30",
              "trough": 206.73,
              "min_dist_pct": -16.4438,
              "bounce_pct": 136.987
            },
            {
              "trough_date": "2025-12-31",
              "trough": 341.96,
              "min_dist_pct": -12.0099,
              "bounce_pct": 43.2729
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 12.6251,
          "periodLowDistPct": -10.0778,
          "note": "本期（年线）最低价距该线 -10.08%，曾接近或触及，但本周收盘已离开±2%带，不记为本周触发",
          "priorTagInPeriod": true
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 10,
          "maName": "年线SMA10",
          "depth": 2,
          "depthLabel": "年线第二买点",
          "value": 278.95,
          "rising": true,
          "distancePct": 57.703,
          "enoughHistory": true,
          "sample": 41,
          "required": 10,
          "historicalTouches": 2,
          "historicalSuccesses": 2,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2009-12-31",
              "trough": 11.02,
              "min_dist_pct": -40.3819,
              "bounce_pct": 337.1398
            },
            {
              "trough_date": "2013-12-31",
              "trough": 21.62,
              "min_dist_pct": 1.6826,
              "bounce_pct": 260.818
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 56.1938,
          "periodLowDistPct": 24.7083,
          "note": "收盘距该线 +57.70%，本周最低价距该线 +56.19%，未进入触发带",
          "priorTagInPeriod": false
        }
      ],
      "thisWeekTriggers": [
        {
          "maName": "周线SMA125",
          "depth": 1,
          "depthLabel": "周线买点",
          "distancePct": -1.0204,
          "triggerType": "close_within_2pct",
          "note": "收盘距该线 -1.02%，落在±2%以内，且均线向上"
        },
        {
          "maName": "月线SMA30",
          "depth": 1,
          "depthLabel": "月线第一买点",
          "distancePct": -1.09,
          "triggerType": "close_within_2pct",
          "note": "收盘距该线 -1.09%，落在±2%以内，且均线向上"
        },
        {
          "maName": "季线SMA10",
          "depth": 1,
          "depthLabel": "季线第一买点",
          "distancePct": 0.3572,
          "triggerType": "close_within_2pct",
          "note": "收盘距该线 +0.36%，落在±2%以内，且均线向上"
        }
      ],
      "triggeredThisWeek": true,
      "nearestBuyPoint": {
        "maName": "季线SMA10",
        "depth": 1,
        "depthLabel": "季线第一买点",
        "distancePct": 0.3572,
        "triggerType": "close_within_2pct",
        "note": "收盘距该线 +0.36%，落在±2%以内，且均线向上"
      },
      "rankTier": "triggered",
      "proximityScore": 0.3572,
      "maxTriggeredDepth": 1,
      "rankScore": -99.6428,
      "rank": 2,
      "summary": "本周触发：周线买点（周线SMA125，收盘距该线 -1.02%）；月线第一买点（月线SMA30，收盘距该线 -1.09%）；季线第一买点（季线SMA10，收盘距该线 +0.36%）。其中收盘踩在周线买点（周线SMA125，-1.02%）、月线第一买点（月线SMA30，-1.09%）、季线第一买点（季线SMA10，+0.36%）。",
      "charts": [
        "charts/MSFT_selected.png",
        "charts/MSFT_composite.png",
        "charts/MSFT_monthly.png",
        "charts/MSFT_weekly.png"
      ],
      "history": {
        "firstDateUsed": "1986-03-13",
        "nDaily": 10267,
        "nWeekly": 2127,
        "nMonthly": 490,
        "nQuarterly": 164,
        "nYearly": 41
      }
    },
    {
      "name": "标普全球",
      "ticker": "SPGI",
      "yahooSymbol": "SPGI",
      "isPrivate": false,
      "lastClose": 459.89,
      "lastCloseDate": "2026-12-11",
      "currency": "USD",
      "weekLow": 458.45,
      "monthLow": 455.37,
      "quarterLow": 381.4,
      "yearLow": 357.79,
      "buyPointSelectionRationale": "标普全球2022–23年长期围绕30月线整理；2026年更早的低点已下探60月线（第二买点）后回升，当前价格重新回到30月线与125周线一带。2008–09年曾击穿多层均线，属于更极端的第三买点环境。季线SMA10与年线SMA5也有多次历史回踩（含2008–09、2022）。",
      "sameLengthsAsBerkshireButIndependentlySupported": true,
      "buyPoints": [
        {
          "timeframe": "weekly",
          "timeframeZh": "周线",
          "smaPeriod": 125,
          "maName": "周线SMA125",
          "depth": 1,
          "depthLabel": "周线买点",
          "value": 454.43,
          "rising": true,
          "distancePct": 1.202,
          "enoughHistory": true,
          "sample": 2808,
          "required": 125,
          "historicalTouches": 44,
          "historicalSuccesses": 43,
          "successRate": 97.7273,
          "historicalExamples": [
            {
              "trough_date": "2020-03-20",
              "trough": 166.34,
              "min_dist_pct": -12.3494,
              "bounce_pct": 97.9497
            },
            {
              "trough_date": "2022-10-14",
              "trough": 254.87,
              "min_dist_pct": -25.1377,
              "bounce_pct": 59.6167
            },
            {
              "trough_date": "2023-11-03",
              "trough": 313.76,
              "min_dist_pct": -10.2746,
              "bounce_pct": 33.6417
            },
            {
              "trough_date": "2025-04-11",
              "trough": 398.25,
              "min_dist_pct": 0.6605,
              "bounce_pct": 30.6144
            },
            {
              "trough_date": "2025-10-17",
              "trough": 439.8,
              "min_dist_pct": 2.0249,
              "bounce_pct": 16.4732
            },
            {
              "trough_date": "2026-02-13",
              "trough": 357.79,
              "min_dist_pct": -19.6022,
              "bounce_pct": 32.0839
            }
          ],
          "triggeredThisWeek": true,
          "triggerType": "close_within_2pct",
          "weekLowDistPct": 0.8851,
          "periodLowDistPct": 0.8851,
          "note": "收盘距该线 +1.20%，落在±2%以内，且均线向上",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 30,
          "maName": "月线SMA30",
          "depth": 1,
          "depthLabel": "月线第一买点",
          "value": 457.27,
          "rising": true,
          "distancePct": 0.5726,
          "enoughHistory": true,
          "sample": 647,
          "required": 30,
          "historicalTouches": 30,
          "historicalSuccesses": 30,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2018-12-31",
              "trough": 138.38,
              "min_dist_pct": -0.349,
              "bounce_pct": 67.3499
            },
            {
              "trough_date": "2020-03-31",
              "trough": 166.34,
              "min_dist_pct": -11.8272,
              "bounce_pct": 97.7285
            },
            {
              "trough_date": "2022-10-31",
              "trough": 254.87,
              "min_dist_pct": -24.7185,
              "bounce_pct": 87.0861
            },
            {
              "trough_date": "2025-04-30",
              "trough": 398.25,
              "min_dist_pct": 0.0917,
              "bounce_pct": 29.2611
            },
            {
              "trough_date": "2025-10-31",
              "trough": 439.8,
              "min_dist_pct": 2.1668,
              "bounce_pct": 12.5165
            },
            {
              "trough_date": "2026-02-27",
              "trough": 358.62,
              "min_dist_pct": -19.4268,
              "bounce_pct": 29.8187
            }
          ],
          "triggeredThisWeek": true,
          "triggerType": "close_within_2pct",
          "weekLowDistPct": 0.2577,
          "periodLowDistPct": -0.4158,
          "note": "收盘距该线 +0.57%，落在±2%以内，且均线向上",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 60,
          "maName": "月线SMA60",
          "depth": 2,
          "depthLabel": "月线第二买点",
          "value": 403.71,
          "rising": true,
          "distancePct": 13.9148,
          "enoughHistory": true,
          "sample": 647,
          "required": 60,
          "historicalTouches": 13,
          "historicalSuccesses": 13,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2003-03-31",
              "trough": 16.36,
              "min_dist_pct": -3.8809,
              "bounce_pct": 46.8896
            },
            {
              "trough_date": "2008-10-31",
              "trough": 11.8,
              "min_dist_pct": -63.0361,
              "bounce_pct": 196.3103
            },
            {
              "trough_date": "2011-06-30",
              "trough": 29.31,
              "min_dist_pct": 2.0305,
              "bounce_pct": 26.3537
            },
            {
              "trough_date": "2011-08-31",
              "trough": 26.4,
              "min_dist_pct": -7.4709,
              "bounce_pct": 42.2898
            },
            {
              "trough_date": "2022-10-31",
              "trough": 254.87,
              "min_dist_pct": -4.074,
              "bounce_pct": 44.6052
            },
            {
              "trough_date": "2026-02-27",
              "trough": 358.62,
              "min_dist_pct": -9.7268,
              "bounce_pct": 29.8187
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 13.5581,
          "periodLowDistPct": 12.7952,
          "note": "收盘距该线 +13.91%，本周最低价距该线 +13.56%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 125,
          "maName": "月线SMA125",
          "depth": 3,
          "depthLabel": "月线第三买点",
          "value": 309.0,
          "rising": true,
          "distancePct": 48.8305,
          "enoughHistory": true,
          "sample": 647,
          "required": 125,
          "historicalTouches": 5,
          "historicalSuccesses": 5,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1990-10-31",
              "trough": 2.25,
              "min_dist_pct": -5.2532,
              "bounce_pct": 62.7902
            },
            {
              "trough_date": "2008-03-31",
              "trough": 23.07,
              "min_dist_pct": -2.0796,
              "bounce_pct": 27.6881
            },
            {
              "trough_date": "2008-07-31",
              "trough": 24.11,
              "min_dist_pct": -0.0658,
              "bounce_pct": 22.2088
            },
            {
              "trough_date": "2008-10-31",
              "trough": 11.8,
              "min_dist_pct": -51.687,
              "bounce_pct": 170.2487
            },
            {
              "trough_date": "2011-08-31",
              "trough": 26.4,
              "min_dist_pct": -0.4765,
              "bounce_pct": 42.2898
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 48.3645,
          "periodLowDistPct": 47.3677,
          "note": "收盘距该线 +48.83%，本周最低价距该线 +48.36%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 10,
          "maName": "季线SMA10",
          "depth": 1,
          "depthLabel": "季线第一买点",
          "value": 449.2,
          "rising": true,
          "distancePct": 2.3793,
          "enoughHistory": true,
          "sample": 216,
          "required": 10,
          "historicalTouches": 23,
          "historicalSuccesses": 23,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2016-03-31",
              "trough": 67.25,
              "min_dist_pct": -11.299,
              "bounce_pct": 120.1468
            },
            {
              "trough_date": "2018-12-31",
              "trough": 138.38,
              "min_dist_pct": -1.3777,
              "bounce_pct": 133.9051
            },
            {
              "trough_date": "2020-03-31",
              "trough": 166.34,
              "min_dist_pct": -11.8137,
              "bounce_pct": 157.1664
            },
            {
              "trough_date": "2022-12-30",
              "trough": 255.48,
              "min_dist_pct": -24.5226,
              "bounce_pct": 92.792
            },
            {
              "trough_date": "2025-06-30",
              "trough": 398.99,
              "min_dist_pct": -3.7496,
              "bounce_pct": 23.4466
            },
            {
              "trough_date": "2026-03-31",
              "trough": 358.62,
              "min_dist_pct": -19.7547,
              "bounce_pct": 28.4758
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 2.0587,
          "periodLowDistPct": -15.0949,
          "note": "本期（季线）最低价距该线 -15.09%，曾接近或触及，但本周收盘已离开±2%带，不记为本周触发",
          "priorTagInPeriod": true
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 30,
          "maName": "季线SMA30",
          "depth": 3,
          "depthLabel": "季线第三买点",
          "value": 369.61,
          "rising": true,
          "distancePct": 24.425,
          "enoughHistory": true,
          "sample": 216,
          "required": 30,
          "historicalTouches": 4,
          "historicalSuccesses": 4,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1990-03-30",
              "trough": 2.69,
              "min_dist_pct": -2.1529,
              "bounce_pct": 28.5236
            },
            {
              "trough_date": "1990-12-31",
              "trough": 2.28,
              "min_dist_pct": -19.3263,
              "bounce_pct": 66.1514
            },
            {
              "trough_date": "1991-12-31",
              "trough": 2.98,
              "min_dist_pct": -0.4153,
              "bounce_pct": 44.2336
            },
            {
              "trough_date": "2008-12-31",
              "trough": 11.94,
              "min_dist_pct": -56.3195,
              "bounce_pct": 354.0602
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 24.0354,
          "periodLowDistPct": 3.188,
          "note": "收盘距该线 +24.43%，本周最低价距该线 +24.04%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 5,
          "maName": "年线SMA5",
          "depth": 1,
          "depthLabel": "年线第一买点",
          "value": 425.31,
          "rising": true,
          "distancePct": 8.1307,
          "enoughHistory": true,
          "sample": 54,
          "required": 5,
          "historicalTouches": 13,
          "historicalSuccesses": 13,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2000-12-29",
              "trough": 12.76,
              "min_dist_pct": -14.2256,
              "bounce_pct": 255.5201
            },
            {
              "trough_date": "2008-12-31",
              "trough": 11.94,
              "min_dist_pct": -61.4842,
              "bounce_pct": 604.2814
            },
            {
              "trough_date": "2013-12-31",
              "trough": 34.9,
              "min_dist_pct": -10.3331,
              "bounce_pct": 324.2944
            },
            {
              "trough_date": "2016-12-30",
              "trough": 67.88,
              "min_dist_pct": -6.0368,
              "bounce_pct": 530.1844
            },
            {
              "trough_date": "2019-12-31",
              "trough": 146.27,
              "min_dist_pct": -10.0592,
              "bounce_pct": 216.8811
            },
            {
              "trough_date": "2022-12-30",
              "trough": 255.48,
              "min_dist_pct": -15.1472,
              "bounce_pct": 91.7829
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 7.7921,
          "periodLowDistPct": -15.8757,
          "note": "本期（年线）最低价距该线 -15.88%，曾接近或触及，但本周收盘已离开±2%带，不记为本周触发",
          "priorTagInPeriod": true
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 10,
          "maName": "年线SMA10",
          "depth": 2,
          "depthLabel": "年线第二买点",
          "value": 339.17,
          "rising": true,
          "distancePct": 35.5932,
          "enoughHistory": true,
          "sample": 54,
          "required": 10,
          "historicalTouches": 3,
          "historicalSuccesses": 3,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1990-12-31",
              "trough": 2.28,
              "min_dist_pct": -5.5306,
              "bounce_pct": 94.0794
            },
            {
              "trough_date": "2008-12-31",
              "trough": 11.94,
              "min_dist_pct": -52.557,
              "bounce_pct": 604.2814
            },
            {
              "trough_date": "2013-12-31",
              "trough": 34.9,
              "min_dist_pct": -0.1666,
              "bounce_pct": 324.2944
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 35.1686,
          "periodLowDistPct": 5.4897,
          "note": "收盘距该线 +35.59%，本周最低价距该线 +35.17%，未进入触发带",
          "priorTagInPeriod": false
        }
      ],
      "thisWeekTriggers": [
        {
          "maName": "周线SMA125",
          "depth": 1,
          "depthLabel": "周线买点",
          "distancePct": 1.202,
          "triggerType": "close_within_2pct",
          "note": "收盘距该线 +1.20%，落在±2%以内，且均线向上"
        },
        {
          "maName": "月线SMA30",
          "depth": 1,
          "depthLabel": "月线第一买点",
          "distancePct": 0.5726,
          "triggerType": "close_within_2pct",
          "note": "收盘距该线 +0.57%，落在±2%以内，且均线向上"
        }
      ],
      "triggeredThisWeek": true,
      "nearestBuyPoint": {
        "maName": "月线SMA30",
        "depth": 1,
        "depthLabel": "月线第一买点",
        "distancePct": 0.5726,
        "triggerType": "close_within_2pct",
        "note": "收盘距该线 +0.57%，落在±2%以内，且均线向上"
      },
      "rankTier": "triggered",
      "proximityScore": 0.5726,
      "maxTriggeredDepth": 1,
      "rankScore": -99.4274,
      "rank": 3,
      "summary": "本周触发：周线买点（周线SMA125，收盘距该线 +1.20%）；月线第一买点（月线SMA30，收盘距该线 +0.57%）。其中收盘踩在周线买点（周线SMA125，+1.20%）、月线第一买点（月线SMA30，+0.57%）。",
      "charts": [
        "charts/SPGI_selected.png",
        "charts/SPGI_composite.png",
        "charts/SPGI_monthly.png",
        "charts/SPGI_weekly.png"
      ],
      "history": {
        "firstDateUsed": "1973-02-21",
        "nDaily": 13567,
        "nWeekly": 2808,
        "nMonthly": 647,
        "nQuarterly": 216,
        "nYearly": 54
      }
    },
    {
      "name": "废物管理（Waste Management）",
      "ticker": "WM",
      "yahooSymbol": "WM",
      "isPrivate": false,
      "lastClose": 240.53,
      "lastCloseDate": "2026-12-11",
      "currency": "USD",
      "weekLow": 240.3,
      "monthLow": 240.3,
      "quarterLow": 199.8,
      "yearLow": 199.8,
      "buyPointSelectionRationale": "废物管理在2020年明显回踩30月线；2008–09年和2011–12年分别触及125月线与30月线一带。周线SMA125、季线SMA10和年线SMA5也有反复的支撑记录，结构与伯克希尔相近，但是由该股自己的图支持。",
      "sameLengthsAsBerkshireButIndependentlySupported": true,
      "buyPoints": [
        {
          "timeframe": "weekly",
          "timeframeZh": "周线",
          "smaPeriod": 125,
          "maName": "周线SMA125",
          "depth": 1,
          "depthLabel": "周线买点",
          "value": 217.98,
          "rising": true,
          "distancePct": 10.3473,
          "enoughHistory": true,
          "sample": 2008,
          "required": 125,
          "historicalTouches": 34,
          "historicalSuccesses": 34,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2020-07-10",
              "trough": 91.27,
              "min_dist_pct": 2.2915,
              "bounce_pct": 21.3521
            },
            {
              "trough_date": "2023-03-03",
              "trough": 139.76,
              "min_dist_pct": 2.2073,
              "bounce_pct": 17.9894
            },
            {
              "trough_date": "2023-10-06",
              "trough": 143.0,
              "min_dist_pct": -3.0182,
              "bounce_pct": 43.4748
            },
            {
              "trough_date": "2025-11-07",
              "trough": 190.92,
              "min_dist_pct": -3.3107,
              "bounce_pct": 27.2481
            },
            {
              "trough_date": "2026-06-05",
              "trough": 209.2,
              "min_dist_pct": -1.6063,
              "bounce_pct": 18.21
            },
            {
              "trough_date": "2026-10-02",
              "trough": 200.58,
              "min_dist_pct": -7.2146,
              "bounce_pct": 23.2875
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 10.2417,
          "periodLowDistPct": 10.2417,
          "note": "收盘距该线 +10.35%，本周最低价距该线 +10.24%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 30,
          "maName": "月线SMA30",
          "depth": 1,
          "depthLabel": "月线第一买点",
          "value": 218.77,
          "rising": true,
          "distancePct": 9.9444,
          "enoughHistory": true,
          "sample": 463,
          "required": 30,
          "historicalTouches": 25,
          "historicalSuccesses": 25,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2020-03-31",
              "trough": 76.77,
              "min_dist_pct": -11.147,
              "bounce_pct": 64.7957
            },
            {
              "trough_date": "2023-03-31",
              "trough": 140.42,
              "min_dist_pct": 2.4732,
              "bounce_pct": 22.3362
            },
            {
              "trough_date": "2023-10-31",
              "trough": 143.0,
              "min_dist_pct": -3.2078,
              "bounce_pct": 44.1366
            },
            {
              "trough_date": "2025-11-28",
              "trough": 190.92,
              "min_dist_pct": -3.8215,
              "bounce_pct": 24.5537
            },
            {
              "trough_date": "2026-06-30",
              "trough": 209.2,
              "min_dist_pct": -2.1101,
              "bounce_pct": 18.21
            },
            {
              "trough_date": "2026-10-30",
              "trough": 200.58,
              "min_dist_pct": -7.5857,
              "bounce_pct": 23.2875
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 9.8393,
          "periodLowDistPct": 9.8393,
          "note": "收盘距该线 +9.94%，本周最低价距该线 +9.84%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 60,
          "maName": "月线SMA60",
          "depth": 2,
          "depthLabel": "月线第二买点",
          "value": 189.59,
          "rising": true,
          "distancePct": 26.8695,
          "enoughHistory": true,
          "sample": 463,
          "required": 60,
          "historicalTouches": 8,
          "historicalSuccesses": 8,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2004-02-27",
              "trough": 14.24,
              "min_dist_pct": 0.3958,
              "bounce_pct": 20.1792
            },
            {
              "trough_date": "2008-01-31",
              "trough": 16.89,
              "min_dist_pct": -6.1872,
              "bounce_pct": 39.6923
            },
            {
              "trough_date": "2009-03-31",
              "trough": 14.14,
              "min_dist_pct": -27.3025,
              "bounce_pct": 63.1109
            },
            {
              "trough_date": "2010-05-28",
              "trough": 20.9,
              "min_dist_pct": 1.9028,
              "bounce_pct": 30.3739
            },
            {
              "trough_date": "2011-08-31",
              "trough": 19.33,
              "min_dist_pct": -11.3688,
              "bounce_pct": 30.0863
            },
            {
              "trough_date": "2012-07-31",
              "trough": 22.59,
              "min_dist_pct": 2.0427,
              "bounce_pct": 36.0688
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 26.7482,
          "periodLowDistPct": 26.7482,
          "note": "收盘距该线 +26.87%，本周最低价距该线 +26.75%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 125,
          "maName": "月线SMA125",
          "depth": 3,
          "depthLabel": "月线第三买点",
          "value": 138.11,
          "rising": true,
          "distancePct": 74.1629,
          "enoughHistory": true,
          "sample": 463,
          "required": 125,
          "historicalTouches": 13,
          "historicalSuccesses": 13,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2004-10-29",
              "trough": 14.64,
              "min_dist_pct": -4.9749,
              "bounce_pct": 15.7492
            },
            {
              "trough_date": "2005-04-29",
              "trough": 15.48,
              "min_dist_pct": -4.4794,
              "bounce_pct": 41.6389
            },
            {
              "trough_date": "2008-01-31",
              "trough": 16.89,
              "min_dist_pct": -3.5379,
              "bounce_pct": 39.6923
            },
            {
              "trough_date": "2008-10-31",
              "trough": 15.36,
              "min_dist_pct": -11.8874,
              "bounce_pct": 36.441
            },
            {
              "trough_date": "2009-03-31",
              "trough": 14.14,
              "min_dist_pct": -17.3441,
              "bounce_pct": 57.502
            },
            {
              "trough_date": "2009-07-31",
              "trough": 17.01,
              "min_dist_pct": 0.9535,
              "bounce_pct": 35.5937
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 73.9964,
          "periodLowDistPct": 73.9964,
          "note": "收盘距该线 +74.16%，本周最低价距该线 +74.00%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 10,
          "maName": "季线SMA10",
          "depth": 1,
          "depthLabel": "季线第一买点",
          "value": 216.86,
          "rising": true,
          "distancePct": 10.9131,
          "enoughHistory": true,
          "sample": 155,
          "required": 10,
          "historicalTouches": 11,
          "historicalSuccesses": 11,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2009-03-31",
              "trough": 14.14,
              "min_dist_pct": -32.7815,
              "bounce_pct": 83.5604
            },
            {
              "trough_date": "2011-09-30",
              "trough": 19.53,
              "min_dist_pct": -14.3394,
              "bounce_pct": 109.131
            },
            {
              "trough_date": "2020-03-31",
              "trough": 76.77,
              "min_dist_pct": -10.5883,
              "bounce_pct": 101.6297
            },
            {
              "trough_date": "2023-03-31",
              "trough": 140.42,
              "min_dist_pct": 0.9351,
              "bounce_pct": 46.7877
            },
            {
              "trough_date": "2023-12-29",
              "trough": 143.59,
              "min_dist_pct": -5.4392,
              "bounce_pct": 57.4386
            },
            {
              "trough_date": "2025-12-31",
              "trough": 191.66,
              "min_dist_pct": -8.1152,
              "bounce_pct": 29.0254
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 10.807,
          "periodLowDistPct": -7.8696,
          "note": "本期（季线）最低价距该线 -7.87%，曾接近或触及，但本周收盘已离开±2%带，不记为本周触发",
          "priorTagInPeriod": true
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 30,
          "maName": "季线SMA30",
          "depth": 3,
          "depthLabel": "季线第三买点",
          "value": 164.3,
          "rising": true,
          "distancePct": 46.3978,
          "enoughHistory": true,
          "sample": 155,
          "required": 30,
          "historicalTouches": 4,
          "historicalSuccesses": 4,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2000-03-31",
              "trough": 7.15,
              "min_dist_pct": -50.5464,
              "bounce_pct": 229.869
            },
            {
              "trough_date": "2008-03-31",
              "trough": 17.02,
              "min_dist_pct": -0.8796,
              "bounce_pct": 37.7743
            },
            {
              "trough_date": "2009-03-31",
              "trough": 14.14,
              "min_dist_pct": -20.7087,
              "bounce_pct": 83.5604
            },
            {
              "trough_date": "2011-09-30",
              "trough": 19.53,
              "min_dist_pct": -5.2287,
              "bounce_pct": 61.2643
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 46.2578,
          "periodLowDistPct": 21.6058,
          "note": "收盘距该线 +46.40%，本周最低价距该线 +46.26%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 5,
          "maName": "年线SMA5",
          "depth": 1,
          "depthLabel": "年线第一买点",
          "value": 194.11,
          "rising": true,
          "distancePct": 23.9145,
          "enoughHistory": true,
          "sample": 39,
          "required": 5,
          "historicalTouches": 5,
          "historicalSuccesses": 5,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1993-12-31",
              "trough": 5.36,
              "min_dist_pct": -32.0882,
              "bounce_pct": 378.4108
            },
            {
              "trough_date": "2000-12-29",
              "trough": 7.16,
              "min_dist_pct": -60.005,
              "bounce_pct": 211.1895
            },
            {
              "trough_date": "2009-12-31",
              "trough": 14.56,
              "min_dist_pct": -29.196,
              "bounce_pct": 410.1286
            },
            {
              "trough_date": "2020-12-31",
              "trough": 77.89,
              "min_dist_pct": -7.6905,
              "bounce_pct": 178.5324
            },
            {
              "trough_date": "2026-11-27",
              "trough": 200.58,
              "min_dist_pct": 2.3191,
              "bounce_pct": 23.2875
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 23.796,
          "periodLowDistPct": 2.93,
          "note": "收盘距该线 +23.91%，本周最低价距该线 +23.80%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 10,
          "maName": "年线SMA10",
          "depth": 2,
          "depthLabel": "年线第二买点",
          "value": 148.55,
          "rising": true,
          "distancePct": 61.9165,
          "enoughHistory": true,
          "sample": 39,
          "required": 10,
          "historicalTouches": 3,
          "historicalSuccesses": 3,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2000-12-29",
              "trough": 7.16,
              "min_dist_pct": -44.9232,
              "bounce_pct": 252.4201
            },
            {
              "trough_date": "2009-12-31",
              "trough": 14.56,
              "min_dist_pct": -19.8072,
              "bounce_pct": 137.2475
            },
            {
              "trough_date": "2011-12-30",
              "trough": 19.75,
              "min_dist_pct": 0.1531,
              "bounce_pct": 121.5258
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 61.7617,
          "periodLowDistPct": 34.4966,
          "note": "收盘距该线 +61.92%，本周最低价距该线 +61.76%，未进入触发带",
          "priorTagInPeriod": false
        }
      ],
      "thisWeekTriggers": [],
      "triggeredThisWeek": false,
      "nearestBuyPoint": {
        "maName": "月线SMA30",
        "depth": 1,
        "depthLabel": "月线第一买点",
        "distancePct": 9.9444,
        "triggerType": null,
        "note": "收盘距该线 +9.94%，本周最低价距该线 +9.84%，未进入触发带"
      },
      "rankTier": "none",
      "proximityScore": 9.9444,
      "maxTriggeredDepth": 0,
      "rankScore": 1009.9444,
      "rank": 4,
      "summary": "本周没有买点。收盘距最近的月线第一买点（月线SMA30）+9.94%。",
      "charts": [
        "charts/WM_selected.png",
        "charts/WM_composite.png",
        "charts/WM_monthly.png",
        "charts/WM_weekly.png"
      ],
      "history": {
        "firstDateUsed": "1988-06-22",
        "nDaily": 9691,
        "nWeekly": 2008,
        "nMonthly": 463,
        "nQuarterly": 155,
        "nYearly": 39
      }
    },
    {
      "name": "宝洁",
      "ticker": "PG",
      "yahooSymbol": "PG",
      "isPrivate": false,
      "lastClose": 173.06,
      "lastCloseDate": "2026-12-11",
      "currency": "USD",
      "weekLow": 172.98,
      "monthLow": 170.94,
      "quarterLow": 142.46,
      "yearLow": 133.74,
      "buyPointSelectionRationale": "宝洁2008–09年回撤到125月线一带（第三买点）；2015–16、2018、2022–23年主要在30月线，部分更深的脚也接近60月线。2025–26年再次测试30月线并接近60月线后回升。周线SMA125与年线SMA5同样有多次历史买点。",
      "sameLengthsAsBerkshireButIndependentlySupported": true,
      "buyPoints": [
        {
          "timeframe": "weekly",
          "timeframeZh": "周线",
          "smaPeriod": 125,
          "maName": "周线SMA125",
          "depth": 1,
          "depthLabel": "周线买点",
          "value": 152.97,
          "rising": true,
          "distancePct": 13.1322,
          "enoughHistory": true,
          "sample": 2972,
          "required": 125,
          "historicalTouches": 52,
          "historicalSuccesses": 50,
          "successRate": 96.1538,
          "historicalExamples": [
            {
              "trough_date": "2023-12-15",
              "trough": 131.64,
              "min_dist_pct": -0.7852,
              "bounce_pct": 21.6107
            },
            {
              "trough_date": "2025-04-11",
              "trough": 149.26,
              "min_dist_pct": 1.7578,
              "bounce_pct": 9.1001
            },
            {
              "trough_date": "2025-04-25",
              "trough": 150.08,
              "min_dist_pct": 2.0474,
              "bounce_pct": 8.5005
            },
            {
              "trough_date": "2025-05-16",
              "trough": 150.19,
              "min_dist_pct": 1.8284,
              "bounce_pct": 8.4243
            },
            {
              "trough_date": "2026-01-09",
              "trough": 133.74,
              "min_dist_pct": -11.4256,
              "bounce_pct": 22.3566
            },
            {
              "trough_date": "2026-06-05",
              "trough": 136.92,
              "min_dist_pct": -10.2283,
              "bounce_pct": 26.5148
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 13.0799,
          "periodLowDistPct": 13.0799,
          "note": "收盘距该线 +13.13%，本周最低价距该线 +13.08%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 30,
          "maName": "月线SMA30",
          "depth": 1,
          "depthLabel": "月线第一买点",
          "value": 153.89,
          "rising": true,
          "distancePct": 12.4543,
          "enoughHistory": true,
          "sample": 684,
          "required": 30,
          "historicalTouches": 33,
          "historicalSuccesses": 32,
          "successRate": 96.9697,
          "historicalExamples": [
            {
              "trough_date": "2022-10-31",
              "trough": 110.07,
              "min_dist_pct": -9.6231,
              "bounce_pct": 30.3509
            },
            {
              "trough_date": "2023-02-28",
              "trough": 123.14,
              "min_dist_pct": -1.698,
              "bounce_pct": 16.5203
            },
            {
              "trough_date": "2023-05-31",
              "trough": 129.45,
              "min_dist_pct": 2.0393,
              "bounce_pct": 16.519
            },
            {
              "trough_date": "2023-10-31",
              "trough": 130.67,
              "min_dist_pct": -0.211,
              "bounce_pct": 18.0864
            },
            {
              "trough_date": "2023-12-29",
              "trough": 131.64,
              "min_dist_pct": -0.5578,
              "bounce_pct": 23.8416
            },
            {
              "trough_date": "2025-12-31",
              "trough": 134.24,
              "min_dist_pct": -11.1541,
              "bounce_pct": 29.0416
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 12.4023,
          "periodLowDistPct": 11.0767,
          "note": "收盘距该线 +12.45%，本周最低价距该线 +12.40%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 60,
          "maName": "月线SMA60",
          "depth": 2,
          "depthLabel": "月线第二买点",
          "value": 145.44,
          "rising": true,
          "distancePct": 18.9916,
          "enoughHistory": true,
          "sample": 684,
          "required": 60,
          "historicalTouches": 17,
          "historicalSuccesses": 16,
          "successRate": 94.1176,
          "historicalExamples": [
            {
              "trough_date": "2011-08-31",
              "trough": 37.11,
              "min_dist_pct": -0.703,
              "bounce_pct": 19.3811
            },
            {
              "trough_date": "2012-06-29",
              "trough": 39.03,
              "min_dist_pct": 1.6681,
              "bounce_pct": 33.7431
            },
            {
              "trough_date": "2015-08-31",
              "trough": 47.57,
              "min_dist_pct": -4.2004,
              "bounce_pct": 33.6228
            },
            {
              "trough_date": "2018-05-31",
              "trough": 56.55,
              "min_dist_pct": -7.5321,
              "bounce_pct": 55.5555
            },
            {
              "trough_date": "2025-12-31",
              "trough": 134.24,
              "min_dist_pct": -3.6957,
              "bounce_pct": 21.896
            },
            {
              "trough_date": "2026-06-30",
              "trough": 136.92,
              "min_dist_pct": -3.9587,
              "bounce_pct": 26.5148
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 18.9366,
          "periodLowDistPct": 17.5339,
          "note": "收盘距该线 +18.99%，本周最低价距该线 +18.94%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 125,
          "maName": "月线SMA125",
          "depth": 3,
          "depthLabel": "月线第三买点",
          "value": 116.42,
          "rising": true,
          "distancePct": 48.6496,
          "enoughHistory": true,
          "sample": 684,
          "required": 125,
          "historicalTouches": 4,
          "historicalSuccesses": 4,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1980-05-30",
              "trough": 0.61,
              "min_dist_pct": 0.4854,
              "bounce_pct": 14.0744
            },
            {
              "trough_date": "1980-12-31",
              "trough": 0.55,
              "min_dist_pct": -11.5141,
              "bounce_pct": 47.1356
            },
            {
              "trough_date": "2009-03-31",
              "trough": 26.19,
              "min_dist_pct": -4.5274,
              "bounce_pct": 45.4013
            },
            {
              "trough_date": "2010-05-28",
              "trough": 24.41,
              "min_dist_pct": -15.2355,
              "bounce_pct": 65.9432
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 48.5808,
          "periodLowDistPct": 46.8286,
          "note": "收盘距该线 +48.65%，本周最低价距该线 +48.58%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 10,
          "maName": "季线SMA10",
          "depth": 1,
          "depthLabel": "季线第一买点",
          "value": 152.77,
          "rising": true,
          "distancePct": 13.2828,
          "enoughHistory": true,
          "sample": 228,
          "required": 10,
          "historicalTouches": 21,
          "historicalSuccesses": 21,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2015-09-30",
              "trough": 47.57,
              "min_dist_pct": -15.8669,
              "bounce_pct": 51.8726
            },
            {
              "trough_date": "2016-12-30",
              "trough": 61.89,
              "min_dist_pct": 1.7359,
              "bounce_pct": 16.721
            },
            {
              "trough_date": "2018-06-29",
              "trough": 56.55,
              "min_dist_pct": -14.5508,
              "bounce_pct": 109.5854
            },
            {
              "trough_date": "2020-03-31",
              "trough": 79.42,
              "min_dist_pct": -2.6674,
              "bounce_pct": 81.0698
            },
            {
              "trough_date": "2022-12-30",
              "trough": 110.07,
              "min_dist_pct": -11.9481,
              "bounce_pct": 48.1047
            },
            {
              "trough_date": "2025-12-31",
              "trough": 134.24,
              "min_dist_pct": -10.578,
              "bounce_pct": 29.0416
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 13.2304,
          "periodLowDistPct": -6.7496,
          "note": "本期（季线）最低价距该线 -6.75%，曾接近或触及，但本周收盘已离开±2%带，不记为本周触发",
          "priorTagInPeriod": true
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 30,
          "maName": "季线SMA30",
          "depth": 3,
          "depthLabel": "季线第三买点",
          "value": 134.24,
          "rising": true,
          "distancePct": 28.916,
          "enoughHistory": true,
          "sample": 228,
          "required": 30,
          "historicalTouches": 7,
          "historicalSuccesses": 7,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1980-03-31",
              "trough": 0.53,
              "min_dist_pct": -19.378,
              "bounce_pct": 123.8775
            },
            {
              "trough_date": "2000-03-31",
              "trough": 12.96,
              "min_dist_pct": -1.061,
              "bounce_pct": 78.6763
            },
            {
              "trough_date": "2001-06-29",
              "trough": 14.12,
              "min_dist_pct": -4.2255,
              "bounce_pct": 65.94
            },
            {
              "trough_date": "2009-03-31",
              "trough": 26.19,
              "min_dist_pct": -14.6455,
              "bounce_pct": 55.2126
            },
            {
              "trough_date": "2010-06-30",
              "trough": 24.41,
              "min_dist_pct": -25.8431,
              "bounce_pct": 80.426
            },
            {
              "trough_date": "2018-06-29",
              "trough": 56.55,
              "min_dist_pct": 1.0967,
              "bounce_pct": 84.8198
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 28.8564,
          "periodLowDistPct": 6.1191,
          "note": "收盘距该线 +28.92%，本周最低价距该线 +28.86%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 5,
          "maName": "年线SMA5",
          "depth": 1,
          "depthLabel": "年线第一买点",
          "value": 148.59,
          "rising": true,
          "distancePct": 16.4653,
          "enoughHistory": true,
          "sample": 57,
          "required": 5,
          "historicalTouches": 10,
          "historicalSuccesses": 10,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2000-12-29",
              "trough": 13.16,
              "min_dist_pct": -34.3316,
              "bounce_pct": 222.6616
            },
            {
              "trough_date": "2006-12-29",
              "trough": 29.88,
              "min_dist_pct": 1.2041,
              "bounce_pct": 42.1161
            },
            {
              "trough_date": "2010-12-31",
              "trough": 24.79,
              "min_dist_pct": -35.7893,
              "bounce_pct": 162.6622
            },
            {
              "trough_date": "2015-12-31",
              "trough": 47.99,
              "min_dist_pct": -10.8288,
              "bounce_pct": 148.6044
            },
            {
              "trough_date": "2018-12-31",
              "trough": 57.57,
              "min_dist_pct": -14.0431,
              "bounce_pct": 175.7062
            },
            {
              "trough_date": "2022-12-30",
              "trough": 110.07,
              "min_dist_pct": -7.4062,
              "bounce_pct": 57.377
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 16.4115,
          "periodLowDistPct": -9.9973,
          "note": "本期（年线）最低价距该线 -10.00%，曾接近或触及，但本周收盘已离开±2%带，不记为本周触发",
          "priorTagInPeriod": true
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 10,
          "maName": "年线SMA10",
          "depth": 2,
          "depthLabel": "年线第二买点",
          "value": 125.77,
          "rising": true,
          "distancePct": 37.6041,
          "enoughHistory": true,
          "sample": 57,
          "required": 10,
          "historicalTouches": 3,
          "historicalSuccesses": 3,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1980-12-31",
              "trough": 0.55,
              "min_dist_pct": -15.1453,
              "bounce_pct": 180.4918
            },
            {
              "trough_date": "2000-12-29",
              "trough": 13.16,
              "min_dist_pct": -4.2548,
              "bounce_pct": 143.9724
            },
            {
              "trough_date": "2010-12-31",
              "trough": 24.79,
              "min_dist_pct": -23.5951,
              "bounce_pct": 162.6622
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 37.5405,
          "periodLowDistPct": 6.3384,
          "note": "收盘距该线 +37.60%，本周最低价距该线 +37.54%，未进入触发带",
          "priorTagInPeriod": false
        }
      ],
      "thisWeekTriggers": [],
      "triggeredThisWeek": false,
      "nearestBuyPoint": {
        "maName": "月线SMA30",
        "depth": 1,
        "depthLabel": "月线第一买点",
        "distancePct": 12.4543,
        "triggerType": null,
        "note": "收盘距该线 +12.45%，本周最低价距该线 +12.40%，未进入触发带"
      },
      "rankTier": "none",
      "proximityScore": 12.4543,
      "maxTriggeredDepth": 0,
      "rankScore": 1012.4543,
      "rank": 5,
      "summary": "本周没有买点。收盘距最近的月线第一买点（月线SMA30）+12.45%。",
      "charts": [
        "charts/PG_selected.png",
        "charts/PG_composite.png",
        "charts/PG_monthly.png",
        "charts/PG_weekly.png"
      ],
      "history": {
        "firstDateUsed": "1970-01-02",
        "nDaily": 14359,
        "nWeekly": 2972,
        "nMonthly": 684,
        "nQuarterly": 228,
        "nYearly": 57
      }
    },
    {
      "name": "开市客（Costco）",
      "ticker": "COST",
      "yahooSymbol": "COST",
      "isPrivate": false,
      "lastClose": 1048.88,
      "lastCloseDate": "2026-12-11",
      "currency": "USD",
      "weekLow": 1048.02,
      "monthLow": 1048.02,
      "quarterLow": 877.79,
      "yearLow": 824.34,
      "buyPointSelectionRationale": "开市客2016、2018、2020、2022–23年多次在30月线一带止跌；2008–09年更深，触及125月线附近。周线SMA125、季线SMA10、年线SMA5在同一批调整中也可辨认，因此采用与伯克希尔相同的分层，依据是该股自己的图。",
      "sameLengthsAsBerkshireButIndependentlySupported": true,
      "buyPoints": [
        {
          "timeframe": "weekly",
          "timeframeZh": "周线",
          "smaPeriod": 125,
          "maName": "周线SMA125",
          "depth": 1,
          "depthLabel": "周线买点",
          "value": 925.9,
          "rising": true,
          "distancePct": 13.2821,
          "enoughHistory": true,
          "sample": 2110,
          "required": 125,
          "historicalTouches": 39,
          "historicalSuccesses": 39,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2017-08-25",
              "trough": 129.62,
              "min_dist_pct": 1.2494,
              "bounce_pct": 32.947
            },
            {
              "trough_date": "2023-01-06",
              "trough": 415.68,
              "min_dist_pct": 0.5689,
              "bounce_pct": 22.526
            },
            {
              "trough_date": "2023-03-03",
              "trough": 432.61,
              "min_dist_pct": 2.1923,
              "bounce_pct": 21.3106
            },
            {
              "trough_date": "2023-05-26",
              "trough": 444.15,
              "min_dist_pct": 2.175,
              "bounce_pct": 25.5318
            },
            {
              "trough_date": "2025-12-19",
              "trough": 816.18,
              "min_dist_pct": 1.8109,
              "bounce_pct": 24.6247
            },
            {
              "trough_date": "2026-09-25",
              "trough": 857.7,
              "min_dist_pct": -5.4356,
              "bounce_pct": 26.7119
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 13.1892,
          "periodLowDistPct": 13.1892,
          "note": "收盘距该线 +13.28%，本周最低价距该线 +13.19%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 30,
          "maName": "月线SMA30",
          "depth": 1,
          "depthLabel": "月线第一买点",
          "value": 925.07,
          "rising": true,
          "distancePct": 13.3838,
          "enoughHistory": true,
          "sample": 486,
          "required": 30,
          "historicalTouches": 19,
          "historicalSuccesses": 19,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2017-07-31",
              "trough": 129.16,
              "min_dist_pct": 0.9966,
              "bounce_pct": 33.7206
            },
            {
              "trough_date": "2023-01-31",
              "trough": 415.68,
              "min_dist_pct": -0.0089,
              "bounce_pct": 26.8577
            },
            {
              "trough_date": "2023-03-31",
              "trough": 432.61,
              "min_dist_pct": 1.7238,
              "bounce_pct": 45.9224
            },
            {
              "trough_date": "2023-05-31",
              "trough": 444.15,
              "min_dist_pct": 2.224,
              "bounce_pct": 60.4123
            },
            {
              "trough_date": "2025-12-31",
              "trough": 816.18,
              "min_dist_pct": 2.0828,
              "bounce_pct": 20.6372
            },
            {
              "trough_date": "2026-09-30",
              "trough": 857.7,
              "min_dist_pct": -4.4333,
              "bounce_pct": 26.7119
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 13.2908,
          "periodLowDistPct": 13.2908,
          "note": "收盘距该线 +13.38%，本周最低价距该线 +13.29%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 60,
          "maName": "月线SMA60",
          "depth": 2,
          "depthLabel": "月线第二买点",
          "value": 731.13,
          "rising": true,
          "distancePct": 43.4601,
          "enoughHistory": true,
          "sample": 486,
          "required": 60,
          "historicalTouches": 5,
          "historicalSuccesses": 5,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1995-03-31",
              "trough": 3.88,
              "min_dist_pct": -37.7768,
              "bounce_pct": 121.8751
            },
            {
              "trough_date": "2001-09-28",
              "trough": 19.27,
              "min_dist_pct": -5.7955,
              "bounce_pct": 54.2072
            },
            {
              "trough_date": "2003-03-31",
              "trough": 17.44,
              "min_dist_pct": -27.627,
              "bounce_pct": 81.297
            },
            {
              "trough_date": "2009-03-31",
              "trough": 25.92,
              "min_dist_pct": -26.2836,
              "bounce_pct": 61.928
            },
            {
              "trough_date": "2010-07-30",
              "trough": 36.89,
              "min_dist_pct": -2.0565,
              "bounce_pct": 56.3741
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 43.3425,
          "periodLowDistPct": 43.3425,
          "note": "收盘距该线 +43.46%，本周最低价距该线 +43.34%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 125,
          "maName": "月线SMA125",
          "depth": 3,
          "depthLabel": "月线第三买点",
          "value": 475.61,
          "rising": true,
          "distancePct": 120.533,
          "enoughHistory": true,
          "sample": 486,
          "required": 125,
          "historicalTouches": 3,
          "historicalSuccesses": 3,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1996-11-29",
              "trough": 6.3,
              "min_dist_pct": 1.47,
              "bounce_pct": 94.2307
            },
            {
              "trough_date": "2008-11-28",
              "trough": 29.69,
              "min_dist_pct": 1.6521,
              "bounce_pct": 19.6445
            },
            {
              "trough_date": "2009-03-31",
              "trough": 25.92,
              "min_dist_pct": -12.6647,
              "bounce_pct": 61.928
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 120.3522,
          "periodLowDistPct": 120.3522,
          "note": "收盘距该线 +120.53%，本周最低价距该线 +120.35%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 10,
          "maName": "季线SMA10",
          "depth": 1,
          "depthLabel": "季线第一买点",
          "value": 913.11,
          "rising": true,
          "distancePct": 14.8691,
          "enoughHistory": true,
          "sample": 162,
          "required": 10,
          "historicalTouches": 16,
          "historicalSuccesses": 16,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2016-12-30",
              "trough": 116.96,
              "min_dist_pct": -2.713,
              "bounce_pct": 75.4005
            },
            {
              "trough_date": "2017-09-29",
              "trough": 129.57,
              "min_dist_pct": -0.5053,
              "bounce_pct": 96.1505
            },
            {
              "trough_date": "2022-06-30",
              "trough": 375.94,
              "min_dist_pct": -0.5699,
              "bounce_pct": 86.6489
            },
            {
              "trough_date": "2023-03-31",
              "trough": 416.41,
              "min_dist_pct": -2.3971,
              "bounce_pct": 118.7278
            },
            {
              "trough_date": "2025-12-31",
              "trough": 816.18,
              "min_dist_pct": -2.1874,
              "bounce_pct": 33.1577
            },
            {
              "trough_date": "2026-09-30",
              "trough": 857.7,
              "min_dist_pct": -3.6031,
              "bounce_pct": 26.7119
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 14.7749,
          "periodLowDistPct": -3.8683,
          "note": "本期（季线）最低价距该线 -3.87%，曾接近或触及，但本周收盘已离开±2%带，不记为本周触发",
          "priorTagInPeriod": true
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 30,
          "maName": "季线SMA30",
          "depth": 3,
          "depthLabel": "季线第三买点",
          "value": 597.55,
          "rising": true,
          "distancePct": 75.5305,
          "enoughHistory": true,
          "sample": 162,
          "required": 30,
          "historicalTouches": 4,
          "historicalSuccesses": 4,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1995-03-31",
              "trough": 3.88,
              "min_dist_pct": -37.6961,
              "bounce_pct": 425.5208
            },
            {
              "trough_date": "2003-03-31",
              "trough": 17.44,
              "min_dist_pct": -9.7035,
              "bounce_pct": 80.5883
            },
            {
              "trough_date": "2004-06-30",
              "trough": 22.7,
              "min_dist_pct": 2.3361,
              "bounce_pct": 57.1106
            },
            {
              "trough_date": "2009-03-31",
              "trough": 25.92,
              "min_dist_pct": -17.2188,
              "bounce_pct": 119.232
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 75.3866,
          "periodLowDistPct": 46.8981,
          "note": "收盘距该线 +75.53%，本周最低价距该线 +75.39%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 5,
          "maName": "年线SMA5",
          "depth": 1,
          "depthLabel": "年线第一买点",
          "value": 763.82,
          "rising": true,
          "distancePct": 37.3206,
          "enoughHistory": true,
          "sample": 41,
          "required": 5,
          "historicalTouches": 7,
          "historicalSuccesses": 7,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2000-12-29",
              "trough": 16.76,
              "min_dist_pct": -30.834,
              "bounce_pct": 178.8728
            },
            {
              "trough_date": "2009-12-31",
              "trough": 26.19,
              "min_dist_pct": -31.2253,
              "bounce_pct": 321.7635
            },
            {
              "trough_date": "2015-12-31",
              "trough": 95.22,
              "min_dist_pct": 1.8427,
              "bounce_pct": 172.883
            },
            {
              "trough_date": "2019-12-31",
              "trough": 176.68,
              "min_dist_pct": 2.4103,
              "bounce_pct": 257.3004
            },
            {
              "trough_date": "2021-12-31",
              "trough": 283.03,
              "min_dist_pct": -3.5706,
              "bounce_pct": 211.4239
            },
            {
              "trough_date": "2023-12-29",
              "trough": 428.36,
              "min_dist_pct": -1.8827,
              "bounce_pct": 153.7161
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 37.208,
          "periodLowDistPct": 7.924,
          "note": "收盘距该线 +37.32%，本周最低价距该线 +37.21%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 10,
          "maName": "年线SMA10",
          "depth": 2,
          "depthLabel": "年线第二买点",
          "value": 528.66,
          "rising": true,
          "distancePct": 98.4028,
          "enoughHistory": true,
          "sample": 41,
          "required": 10,
          "historicalTouches": 3,
          "historicalSuccesses": 3,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1995-12-29",
              "trough": 3.88,
              "min_dist_pct": -35.0913,
              "bounce_pct": 660.4168
            },
            {
              "trough_date": "2003-12-31",
              "trough": 17.44,
              "min_dist_pct": -3.645,
              "bounce_pct": 167.8988
            },
            {
              "trough_date": "2009-12-31",
              "trough": 26.19,
              "min_dist_pct": -17.7711,
              "bounce_pct": 250.1263
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 98.2402,
          "periodLowDistPct": 55.9302,
          "note": "收盘距该线 +98.40%，本周最低价距该线 +98.24%，未进入触发带",
          "priorTagInPeriod": false
        }
      ],
      "thisWeekTriggers": [],
      "triggeredThisWeek": false,
      "nearestBuyPoint": {
        "maName": "周线SMA125",
        "depth": 1,
        "depthLabel": "周线买点",
        "distancePct": 13.2821,
        "triggerType": null,
        "note": "收盘距该线 +13.28%，本周最低价距该线 +13.19%，未进入触发带"
      },
      "rankTier": "none",
      "proximityScore": 13.2821,
      "maxTriggeredDepth": 0,
      "rankScore": 1013.2821,
      "rank": 6,
      "summary": "本周没有买点。收盘距最近的周线买点（周线SMA125）+13.28%。",
      "charts": [
        "charts/COST_selected.png",
        "charts/COST_composite.png",
        "charts/COST_monthly.png",
        "charts/COST_weekly.png"
      ],
      "history": {
        "firstDateUsed": "1986-07-09",
        "nDaily": 10186,
        "nWeekly": 2110,
        "nMonthly": 486,
        "nQuarterly": 162,
        "nYearly": 41
      }
    },
    {
      "name": "Visa",
      "ticker": "V",
      "yahooSymbol": "V",
      "isPrivate": false,
      "lastClose": 429.4,
      "lastCloseDate": "2026-12-11",
      "currency": "USD",
      "weekLow": 425.8,
      "monthLow": 423.37,
      "quarterLow": 356.09,
      "yearLow": 292.2,
      "buyPointSelectionRationale": "Visa只有2008年上市以来的行情。图上最清楚的月线买点是30月线（2022年回踩尤其标准）；60月线样本很少，仅作为第二买点谨慎保留；125月线从未触及，暂不给出。周线SMA125、季线SMA10、年线SMA5有多次回踩；年线SMA10尚无合格历史触碰，不列为买点。",
      "sameLengthsAsBerkshireButIndependentlySupported": false,
      "buyPoints": [
        {
          "timeframe": "weekly",
          "timeframeZh": "周线",
          "smaPeriod": 125,
          "maName": "周线SMA125",
          "depth": 1,
          "depthLabel": "周线买点",
          "value": 333.64,
          "rising": true,
          "distancePct": 28.7002,
          "enoughHistory": true,
          "sample": 978,
          "required": 125,
          "historicalTouches": 16,
          "historicalSuccesses": 16,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2022-10-14",
              "trough": 168.99,
              "min_dist_pct": -16.98,
              "bounce_pct": 40.1242
            },
            {
              "trough_date": "2023-01-27",
              "trough": 210.14,
              "min_dist_pct": 2.2177,
              "bounce_pct": 12.6858
            },
            {
              "trough_date": "2023-03-17",
              "trough": 202.9,
              "min_dist_pct": -1.9491,
              "bounce_pct": 19.305
            },
            {
              "trough_date": "2023-06-02",
              "trough": 210.48,
              "min_dist_pct": 0.6464,
              "bounce_pct": 20.0459
            },
            {
              "trough_date": "2026-04-02",
              "trough": 292.2,
              "min_dist_pct": -4.265,
              "bounce_pct": 45.7098
            },
            {
              "trough_date": "2026-06-05",
              "trough": 307.86,
              "min_dist_pct": -0.704,
              "bounce_pct": 38.2979
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 27.6212,
          "periodLowDistPct": 27.6212,
          "note": "收盘距该线 +28.70%，本周最低价距该线 +27.62%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 30,
          "maName": "月线SMA30",
          "depth": 1,
          "depthLabel": "月线第一买点",
          "value": 338.48,
          "rising": true,
          "distancePct": 26.8625,
          "enoughHistory": true,
          "sample": 226,
          "required": 30,
          "historicalTouches": 8,
          "historicalSuccesses": 8,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2011-06-30",
              "trough": 16.34,
              "min_dist_pct": 0.6443,
              "bounce_pct": 62.366
            },
            {
              "trough_date": "2011-08-31",
              "trough": 17.04,
              "min_dist_pct": 1.7269,
              "bounce_pct": 62.2643
            },
            {
              "trough_date": "2020-03-31",
              "trough": 127.55,
              "min_dist_pct": -10.1196,
              "bounce_pct": 64.0844
            },
            {
              "trough_date": "2022-10-31",
              "trough": 168.99,
              "min_dist_pct": -16.4468,
              "bounce_pct": 50.6323
            },
            {
              "trough_date": "2023-05-31",
              "trough": 210.48,
              "min_dist_pct": 0.9246,
              "bounce_pct": 31.5368
            },
            {
              "trough_date": "2026-04-30",
              "trough": 292.2,
              "min_dist_pct": -4.9788,
              "bounce_pct": 45.2409
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 25.7989,
          "periodLowDistPct": 25.081,
          "note": "收盘距该线 +26.86%，本周最低价距该线 +25.80%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 60,
          "maName": "月线SMA60",
          "depth": 2,
          "depthLabel": "月线第二买点",
          "value": 282.36,
          "rising": true,
          "distancePct": 52.0751,
          "enoughHistory": true,
          "sample": 226,
          "required": 60,
          "historicalTouches": 1,
          "historicalSuccesses": 1,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2022-10-31",
              "trough": 168.99,
              "min_dist_pct": -2.4331,
              "bounce_pct": 36.9951
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 50.8001,
          "periodLowDistPct": 49.9395,
          "note": "收盘距该线 +52.08%，本周最低价距该线 +50.80%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 10,
          "maName": "季线SMA10",
          "depth": 1,
          "depthLabel": "季线第一买点",
          "value": 339.49,
          "rising": true,
          "distancePct": 26.482,
          "enoughHistory": true,
          "sample": 76,
          "required": 10,
          "historicalTouches": 5,
          "historicalSuccesses": 5,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2010-09-30",
              "trough": 14.42,
              "min_dist_pct": -7.3921,
              "bounce_pct": 201.4625
            },
            {
              "trough_date": "2014-12-31",
              "trough": 44.83,
              "min_dist_pct": 0.6396,
              "bounce_pct": 71.6028
            },
            {
              "trough_date": "2020-03-31",
              "trough": 127.55,
              "min_dist_pct": -10.0689,
              "bounce_pct": 75.9319
            },
            {
              "trough_date": "2022-09-30",
              "trough": 169.21,
              "min_dist_pct": -16.4832,
              "bounce_pct": 104.3922
            },
            {
              "trough_date": "2026-03-31",
              "trough": 292.62,
              "min_dist_pct": -6.6862,
              "bounce_pct": 45.0287
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 25.4216,
          "periodLowDistPct": 4.8884,
          "note": "收盘距该线 +26.48%，本周最低价距该线 +25.42%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 5,
          "maName": "年线SMA5",
          "depth": 1,
          "depthLabel": "年线第一买点",
          "value": 308.96,
          "rising": true,
          "distancePct": 38.981,
          "enoughHistory": true,
          "sample": 19,
          "required": 5,
          "historicalTouches": 4,
          "historicalSuccesses": 4,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2017-12-29",
              "trough": 73.68,
              "min_dist_pct": 1.6358,
              "bounce_pct": 184.0672
            },
            {
              "trough_date": "2020-12-31",
              "trough": 128.15,
              "min_dist_pct": -7.4599,
              "bounce_pct": 142.9622
            },
            {
              "trough_date": "2022-12-30",
              "trough": 169.37,
              "min_dist_pct": -8.2358,
              "bounce_pct": 150.5763
            },
            {
              "trough_date": "2026-11-27",
              "trough": 293.89,
              "min_dist_pct": -4.5691,
              "bounce_pct": 44.4044
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 37.8158,
          "periodLowDistPct": -5.4265,
          "note": "本期（年线）最低价距该线 -5.43%，曾接近或触及，但本周收盘已离开±2%带，不记为本周触发",
          "priorTagInPeriod": true
        }
      ],
      "thisWeekTriggers": [],
      "triggeredThisWeek": false,
      "nearestBuyPoint": {
        "maName": "季线SMA10",
        "depth": 1,
        "depthLabel": "季线第一买点",
        "distancePct": 26.482,
        "triggerType": null,
        "note": "收盘距该线 +26.48%，本周最低价距该线 +25.42%，未进入触发带"
      },
      "rankTier": "none",
      "proximityScore": 26.482,
      "maxTriggeredDepth": 0,
      "rankScore": 1026.482,
      "rank": 7,
      "summary": "本周没有买点。收盘距最近的季线第一买点（季线SMA10）+26.48%。",
      "charts": [
        "charts/V_selected.png",
        "charts/V_composite.png",
        "charts/V_monthly.png",
        "charts/V_weekly.png"
      ],
      "history": {
        "firstDateUsed": "2008-03-19",
        "nDaily": 4714,
        "nWeekly": 978,
        "nMonthly": 226,
        "nQuarterly": 76,
        "nYearly": 19
      }
    },
    {
      "name": "强生",
      "ticker": "JNJ",
      "yahooSymbol": "JNJ",
      "isPrivate": false,
      "lastClose": 258.48,
      "lastCloseDate": "2026-12-11",
      "currency": "USD",
      "weekLow": 256.7,
      "monthLow": 256.7,
      "quarterLow": 243.95,
      "yearLow": 196.75,
      "buyPointSelectionRationale": "强生在2016、2018、2020年和2023–25年的横盘中多次以30月线为支撑；2025年的更深回撤已经接近60月线，随后在2026年出现一波大涨。2008–09年则下探60–125月线一带。周线SMA125与年线SMA5也有多次可辨认回踩。",
      "sameLengthsAsBerkshireButIndependentlySupported": true,
      "buyPoints": [
        {
          "timeframe": "weekly",
          "timeframeZh": "周线",
          "smaPeriod": 125,
          "maName": "周线SMA125",
          "depth": 1,
          "depthLabel": "周线买点",
          "value": 193.99,
          "rising": true,
          "distancePct": 33.2442,
          "enoughHistory": true,
          "sample": 2972,
          "required": 125,
          "historicalTouches": 64,
          "historicalSuccesses": 63,
          "successRate": 98.4375,
          "historicalExamples": [
            {
              "trough_date": "2022-09-16",
              "trough": 142.83,
              "min_dist_pct": 2.0357,
              "bounce_pct": 12.8123
            },
            {
              "trough_date": "2022-10-07",
              "trough": 141.37,
              "min_dist_pct": 0.4956,
              "bounce_pct": 13.9746
            },
            {
              "trough_date": "2023-03-24",
              "trough": 135.15,
              "min_dist_pct": -7.2341,
              "bounce_pct": 17.1117
            },
            {
              "trough_date": "2023-10-27",
              "trough": 132.44,
              "min_dist_pct": -10.7411,
              "bounce_pct": 19.3387
            },
            {
              "trough_date": "2025-01-10",
              "trough": 133.67,
              "min_dist_pct": -8.6283,
              "bounce_pct": 29.5667
            },
            {
              "trough_date": "2025-04-11",
              "trough": 135.53,
              "min_dist_pct": -7.4617,
              "bounce_pct": 59.065
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 32.3266,
          "periodLowDistPct": 32.3266,
          "note": "收盘距该线 +33.24%，本周最低价距该线 +32.33%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 30,
          "maName": "月线SMA30",
          "depth": 1,
          "depthLabel": "月线第一买点",
          "value": 196.45,
          "rising": true,
          "distancePct": 31.5724,
          "enoughHistory": true,
          "sample": 684,
          "required": 30,
          "historicalTouches": 37,
          "historicalSuccesses": 37,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2019-10-31",
              "trough": 103.58,
              "min_dist_pct": -2.5099,
              "bounce_pct": 24.9622
            },
            {
              "trough_date": "2020-03-31",
              "trough": 90.87,
              "min_dist_pct": -16.3218,
              "bounce_pct": 52.5312
            },
            {
              "trough_date": "2020-10-30",
              "trough": 112.77,
              "min_dist_pct": 0.1005,
              "bounce_pct": 32.8571
            },
            {
              "trough_date": "2022-10-31",
              "trough": 141.37,
              "min_dist_pct": 0.5877,
              "bounce_pct": 12.5519
            },
            {
              "trough_date": "2023-10-31",
              "trough": 132.44,
              "min_dist_pct": -10.2475,
              "bounce_pct": 52.9957
            },
            {
              "trough_date": "2025-04-30",
              "trough": 135.53,
              "min_dist_pct": -7.5441,
              "bounce_pct": 80.4606
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 30.6663,
          "periodLowDistPct": 30.6663,
          "note": "收盘距该线 +31.57%，本周最低价距该线 +30.67%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 60,
          "maName": "月线SMA60",
          "depth": 2,
          "depthLabel": "月线第二买点",
          "value": 171.79,
          "rising": true,
          "distancePct": 50.4585,
          "enoughHistory": true,
          "sample": 684,
          "required": 60,
          "historicalTouches": 16,
          "historicalSuccesses": 16,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2011-03-31",
              "trough": 36.76,
              "min_dist_pct": 0.2708,
              "bounce_pct": 18.0411
            },
            {
              "trough_date": "2020-03-31",
              "trough": 90.87,
              "min_dist_pct": -6.3754,
              "bounce_pct": 47.1548
            },
            {
              "trough_date": "2023-10-31",
              "trough": 132.44,
              "min_dist_pct": -0.547,
              "bounce_pct": 18.0464
            },
            {
              "trough_date": "2024-04-30",
              "trough": 132.83,
              "min_dist_pct": -2.6539,
              "bounce_pct": 19.5838
            },
            {
              "trough_date": "2025-01-31",
              "trough": 133.67,
              "min_dist_pct": -5.5685,
              "bounce_pct": 51.588
            },
            {
              "trough_date": "2025-04-30",
              "trough": 135.53,
              "min_dist_pct": -5.5985,
              "bounce_pct": 80.4606
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 49.4224,
          "periodLowDistPct": 49.4224,
          "note": "收盘距该线 +50.46%，本周最低价距该线 +49.42%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "monthly",
          "timeframeZh": "月线",
          "smaPeriod": 125,
          "maName": "月线SMA125",
          "depth": 3,
          "depthLabel": "月线第三买点",
          "value": 141.66,
          "rising": true,
          "distancePct": 82.4687,
          "enoughHistory": true,
          "sample": 684,
          "required": 125,
          "historicalTouches": 3,
          "historicalSuccesses": 3,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1980-05-30",
              "trough": 0.52,
              "min_dist_pct": -5.1733,
              "bounce_pct": 56.7298
            },
            {
              "trough_date": "1984-07-31",
              "trough": 0.64,
              "min_dist_pct": -0.1125,
              "bounce_pct": 60.7422
            },
            {
              "trough_date": "2009-03-31",
              "trough": 27.61,
              "min_dist_pct": -8.4984,
              "bounce_pct": 42.7562
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 81.2122,
          "periodLowDistPct": 81.2122,
          "note": "收盘距该线 +82.47%，本周最低价距该线 +81.21%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 10,
          "maName": "季线SMA10",
          "depth": 1,
          "depthLabel": "季线第一买点",
          "value": 199.37,
          "rising": true,
          "distancePct": 29.648,
          "enoughHistory": true,
          "sample": 228,
          "required": 10,
          "historicalTouches": 20,
          "historicalSuccesses": 20,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "2012-06-29",
              "trough": 41.27,
              "min_dist_pct": 0.8657,
              "bounce_pct": 68.1699
            },
            {
              "trough_date": "2015-09-30",
              "trough": 60.28,
              "min_dist_pct": -12.9904,
              "bounce_pct": 81.5483
            },
            {
              "trough_date": "2020-03-31",
              "trough": 90.87,
              "min_dist_pct": -16.1682,
              "bounce_pct": 70.982
            },
            {
              "trough_date": "2020-12-31",
              "trough": 113.55,
              "min_dist_pct": -1.6285,
              "bounce_pct": 37.919
            },
            {
              "trough_date": "2022-03-31",
              "trough": 136.51,
              "min_dist_pct": 2.3785,
              "bounce_pct": 15.6787
            },
            {
              "trough_date": "2023-12-29",
              "trough": 133.5,
              "min_dist_pct": -9.8012,
              "bounce_pct": 105.1909
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 28.7552,
          "periodLowDistPct": 22.3618,
          "note": "收盘距该线 +29.65%，本周最低价距该线 +28.76%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "quarterly",
          "timeframeZh": "季线",
          "smaPeriod": 30,
          "maName": "季线SMA30",
          "depth": 3,
          "depthLabel": "季线第三买点",
          "value": 158.43,
          "rising": true,
          "distancePct": 63.1516,
          "enoughHistory": true,
          "sample": 228,
          "required": 30,
          "historicalTouches": 4,
          "historicalSuccesses": 4,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1977-06-30",
              "trough": 0.4,
              "min_dist_pct": -29.4713,
              "bounce_pct": 137.4671
            },
            {
              "trough_date": "1984-09-28",
              "trough": 0.64,
              "min_dist_pct": -6.0632,
              "bounce_pct": 172.3494
            },
            {
              "trough_date": "2009-03-31",
              "trough": 27.61,
              "min_dist_pct": -15.733,
              "bounce_pct": 55.35
            },
            {
              "trough_date": "2025-03-31",
              "trough": 134.74,
              "min_dist_pct": 2.1817,
              "bounce_pct": 103.3038
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 62.0281,
          "periodLowDistPct": 53.9825,
          "note": "收盘距该线 +63.15%，本周最低价距该线 +62.03%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 5,
          "maName": "年线SMA5",
          "depth": 1,
          "depthLabel": "年线第一买点",
          "value": 180.17,
          "rising": true,
          "distancePct": 43.4668,
          "enoughHistory": true,
          "sample": 57,
          "required": 5,
          "historicalTouches": 8,
          "historicalSuccesses": 8,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1993-12-31",
              "trough": 4.02,
              "min_dist_pct": -22.8029,
              "bounce_pct": 476.7211
            },
            {
              "trough_date": "2000-12-29",
              "trough": 16.67,
              "min_dist_pct": -16.4387,
              "bounce_pct": 130.2498
            },
            {
              "trough_date": "2009-12-31",
              "trough": 28.3,
              "min_dist_pct": -22.7649,
              "bounce_pct": 210.7405
            },
            {
              "trough_date": "2015-12-31",
              "trough": 60.72,
              "min_dist_pct": -1.0113,
              "bounce_pct": 120.2106
            },
            {
              "trough_date": "2020-12-31",
              "trough": 92.74,
              "min_dist_pct": -16.5309,
              "bounce_pct": 70.264
            },
            {
              "trough_date": "2023-12-29",
              "trough": 133.5,
              "min_dist_pct": -12.9564,
              "bounce_pct": 105.1909
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 42.4789,
          "periodLowDistPct": 9.2033,
          "note": "收盘距该线 +43.47%，本周最低价距该线 +42.48%，未进入触发带",
          "priorTagInPeriod": false
        },
        {
          "timeframe": "annual",
          "timeframeZh": "年线",
          "smaPeriod": 10,
          "maName": "年线SMA10",
          "depth": 2,
          "depthLabel": "年线第二买点",
          "value": 151.75,
          "rising": true,
          "distancePct": 70.3379,
          "enoughHistory": true,
          "sample": 57,
          "required": 10,
          "historicalTouches": 4,
          "historicalSuccesses": 4,
          "successRate": 100.0,
          "historicalExamples": [
            {
              "trough_date": "1979-12-31",
              "trough": 0.44,
              "min_dist_pct": -21.4257,
              "bounce_pct": 186.9423
            },
            {
              "trough_date": "1984-12-31",
              "trough": 0.65,
              "min_dist_pct": -5.7442,
              "bounce_pct": 233.7068
            },
            {
              "trough_date": "2009-12-31",
              "trough": 28.3,
              "min_dist_pct": -13.9907,
              "bounce_pct": 127.0336
            },
            {
              "trough_date": "2025-12-31",
              "trough": 137.77,
              "min_dist_pct": 2.282,
              "bounce_pct": 98.8443
            }
          ],
          "triggeredThisWeek": false,
          "triggerType": null,
          "weekLowDistPct": 69.1649,
          "periodLowDistPct": 29.6569,
          "note": "收盘距该线 +70.34%，本周最低价距该线 +69.16%，未进入触发带",
          "priorTagInPeriod": false
        }
      ],
      "thisWeekTriggers": [],
      "triggeredThisWeek": false,
      "nearestBuyPoint": {
        "maName": "季线SMA10",
        "depth": 1,
        "depthLabel": "季线第一买点",
        "distancePct": 29.648,
        "triggerType": null,
        "note": "收盘距该线 +29.65%，本周最低价距该线 +28.76%，未进入触发带"
      },
      "rankTier": "none",
      "proximityScore": 29.648,
      "maxTriggeredDepth": 0,
      "rankScore": 1029.648,
      "rank": 8,
      "summary": "本周没有买点。收盘距最近的季线第一买点（季线SMA10）+29.65%。",
      "charts": [
        "charts/JNJ_selected.png",
        "charts/JNJ_composite.png",
        "charts/JNJ_monthly.png",
        "charts/JNJ_weekly.png"
      ],
      "history": {
        "firstDateUsed": "1970-01-02",
        "nDaily": 14359,
        "nWeekly": 2972,
        "nMonthly": 684,
        "nQuarterly": 228,
        "nYearly": 57
      }
    }
  ],
  "thisWeekTriggers": [
    {
      "list": "user",
      "name": "麦当劳",
      "ticker": "MCD",
      "maName": "周线SMA125",
      "depth": 1,
      "depthLabel": "周线第一买点",
      "distancePct": -0.2129,
      "triggerType": "close_within_2pct",
      "note": "收盘距该线 -0.21%，落在±2%以内，且均线向上"
    },
    {
      "list": "user",
      "name": "麦当劳",
      "ticker": "MCD",
      "maName": "周线SMA200",
      "depth": 2,
      "depthLabel": "周线第二买点",
      "distancePct": 3.4137,
      "triggerType": "week_tag_and_hold",
      "note": "本周最低价距该线 +1.80%，进入或吞破±2%带后收盘站稳（收盘距该线 +3.41%），且均线向上"
    },
    {
      "list": "user",
      "name": "麦当劳",
      "ticker": "MCD",
      "maName": "月线SMA30",
      "depth": 1,
      "depthLabel": "月线第一买点",
      "distancePct": -0.002,
      "triggerType": "close_within_2pct",
      "note": "收盘距该线 -0.00%，落在±2%以内，且均线向上"
    },
    {
      "list": "user",
      "name": "麦当劳",
      "ticker": "MCD",
      "maName": "季线SMA10",
      "depth": 1,
      "depthLabel": "季线第一买点",
      "distancePct": 0.6225,
      "triggerType": "close_within_2pct",
      "note": "收盘距该线 +0.62%，落在±2%以内，且均线向上"
    },
    {
      "list": "user",
      "name": "麦当劳",
      "ticker": "MCD",
      "maName": "年线SMA5",
      "depth": 1,
      "depthLabel": "年线第一买点",
      "distancePct": 3.3908,
      "triggerType": "week_tag_and_hold",
      "note": "本周最低价距该线 +1.78%，进入或吞破±2%带后收盘站稳（收盘距该线 +3.39%），且均线向上"
    },
    {
      "list": "user",
      "name": "特斯拉",
      "ticker": "TSLA",
      "maName": "周线SMA125",
      "depth": 1,
      "depthLabel": "周线第一买点",
      "distancePct": -1.4558,
      "triggerType": "close_within_2pct",
      "note": "收盘距该线 -1.46%，落在±2%以内，且均线向上"
    },
    {
      "list": "user",
      "name": "特斯拉",
      "ticker": "TSLA",
      "maName": "月线SMA30",
      "depth": 1,
      "depthLabel": "月线第一买点",
      "distancePct": -1.8429,
      "triggerType": "close_within_2pct",
      "note": "收盘距该线 -1.84%，落在±2%以内，且均线向上"
    },
    {
      "list": "user",
      "name": "VOO（标普500 ETF）",
      "ticker": "VOO",
      "maName": "月线SMA20",
      "depth": 1,
      "depthLabel": "月线第一买点",
      "distancePct": 2.0556,
      "triggerType": "week_tag_and_hold",
      "note": "本周最低价距该线 +1.53%，进入或吞破±2%带后收盘站稳（收盘距该线 +2.06%），且均线向上"
    },
    {
      "list": "recommended",
      "name": "Alphabet",
      "ticker": "GOOGL",
      "maName": "周线SMA100",
      "depth": 1,
      "depthLabel": "周线第一买点",
      "distancePct": -0.5429,
      "triggerType": "close_within_2pct",
      "note": "收盘距该线 -0.54%，落在±2%以内，且均线向上"
    },
    {
      "list": "recommended",
      "name": "微软",
      "ticker": "MSFT",
      "maName": "周线SMA125",
      "depth": 1,
      "depthLabel": "周线买点",
      "distancePct": -1.0204,
      "triggerType": "close_within_2pct",
      "note": "收盘距该线 -1.02%，落在±2%以内，且均线向上"
    },
    {
      "list": "recommended",
      "name": "微软",
      "ticker": "MSFT",
      "maName": "月线SMA30",
      "depth": 1,
      "depthLabel": "月线第一买点",
      "distancePct": -1.09,
      "triggerType": "close_within_2pct",
      "note": "收盘距该线 -1.09%，落在±2%以内，且均线向上"
    },
    {
      "list": "recommended",
      "name": "微软",
      "ticker": "MSFT",
      "maName": "季线SMA10",
      "depth": 1,
      "depthLabel": "季线第一买点",
      "distancePct": 0.3572,
      "triggerType": "close_within_2pct",
      "note": "收盘距该线 +0.36%，落在±2%以内，且均线向上"
    },
    {
      "list": "recommended",
      "name": "标普全球",
      "ticker": "SPGI",
      "maName": "周线SMA125",
      "depth": 1,
      "depthLabel": "周线买点",
      "distancePct": 1.202,
      "triggerType": "close_within_2pct",
      "note": "收盘距该线 +1.20%，落在±2%以内，且均线向上"
    },
    {
      "list": "recommended",
      "name": "标普全球",
      "ticker": "SPGI",
      "maName": "月线SMA30",
      "depth": 1,
      "depthLabel": "月线第一买点",
      "distancePct": 0.5726,
      "triggerType": "close_within_2pct",
      "note": "收盘距该线 +0.57%，落在±2%以内，且均线向上"
    }
  ],
  "noBuyPointThisWeek": {
    "overall": false,
    "userList": false,
    "recommendedList": false
  }
};
