/* Tradeprint Academy · ICT Concepts
   Independent explanations and original charts. Terminology credited to Michael J. Huddleston (ICT). */
(function () {
  const A = window.TPAcademy;
  const FVG = '100,102,99,101 101,103,100,102 102,108,101.6,107.6 107.6,110,105,109';

  A.figures({
    'ict-liq': { type: 'candles', title: 'Where stops are assumed to rest', axis: false, h: 290, c: '104,106,103,105 105,110,104,108 108,109,104,105 105,106,100.4,102 102,105,101,104 104,109.8,103,107 107,108,103,104 104,105,100.2,102 102,106,101,105 105,110,104,108 108,109,105,106 106,108,104,107', ann: [['zone', 1, null, 110.2, 111.8, 'Buy-side liquidity', 'neg'], ['zone', 3, null, 98.4, 100, 'Sell-side liquidity', 'pos', 'above'], ['n', 5, 110, '1'], ['n', 7, 100, '2', 'b']], notes: ['Three highs near the same price. Shorts often place buy stops just above, and breakout traders place buy orders there too.', 'Two lows near the same price. Longs often place sell stops just below.'] },
    'ict-sweep-run': { type: 'grid', title: 'Same break, two outcomes', items: [
      { type: 'candles', title: 'Sweep', axis: false, h: 240, c: '100,103,99,102 102,106,101,105 105,110,104,108 108,109,104,105 105,107,103,106 106,109,105,108 108,113,107,109 109,110,104,105 105,106,100,101 101,102,97,98', ann: [['line', 110, '', 'warn', 2], ['n', 6, 113, '1']], cap: 'Price trades above the old high, but the candle closes back below it. The move reverses.' },
      { type: 'candles', title: 'Run', axis: false, h: 240, c: '100,103,99,102 102,106,101,105 105,110,104,108 108,109,104,105 105,107,103,106 106,109,105,108 108,113,107,112.5 112.5,116,111,115 115,117,112,113 113,119,112,118', ann: [['line', 110, '', 'warn', 2], ['n', 6, 113, '1']], cap: 'Price trades above the old high and closes above it. The next pullback holds, and the move continues.' }], cap: 'Until candle 1 closes, the two charts are nearly the same. That is why a sweep cannot be confirmed at the moment of the break.' },
    'ict-levels': { type: 'candles', title: 'One day with common reference levels', axis: false, h: 320, sess: [[0, 7, 'Asia', 'mute'], [8, 13, 'London', 'acc'], [14, 21, 'New York', 'mute', 'NY']], c: '102,103,101,102.5 102.5,104,102,103 103,103.5,101,101.5 101.5,102.5,100,102 102,103.5,101.5,103 103,103.8,102,102.4 102.4,103,100.4,101 101,102,100.6,101.6 101.6,102,98.6,100.8 100.8,103.4,100.4,103 103,105.5,102.6,105 105,106.8,104,106 106,106.4,104.2,104.8 104.8,106,104.4,105.6 105.6,108.2,105,107.6 107.6,110.4,106.8,108 108,108.6,104.8,105.4 105.4,106,102.8,103.4 103.4,104.6,102.6,104 104,104.4,101.4,102 102,103,100.8,101.4 101.4,102.6,100.9,102', ann: [['line', 109.6, 'PDH', 'b', null, null, 'left'], ['line', 97.4, 'PDL', 'b', null, null, 'left'], ['line', 104, '', 'c', 1, 10], ['line', 100, '', 'c', 3, 10], ['n', 8, 98.6, '1', 'b'], ['n', 15, 110.4, '2', 'r']], notes: ['London trades below the Asian low (lower teal line), then closes back above it.', "New York trades above the previous day's high, then closes back below it."] },
    'ict-disp': { type: 'grid', title: 'Two breaks of the same level', items: [
      { type: 'candles', title: 'Weak break', axis: false, h: 230, c: '100,103,99,102 102,104,101,103 103,106,102,104 104,105,101,102 102,104,101,103 103,105,102,104.5 104.5,106.5,103.5,105.5 105.5,107,104.5,106.4 106.4,107.2,105,105.8 105.8,107.4,105.2,106.6', ann: [['line', 106, '', 'warn', 2]], cap: 'Small, overlapping candles. The level is crossed, but nobody seems in a hurry.' },
      { type: 'candles', title: 'Displacement', axis: false, h: 230, c: '100,103,99,102 102,104,101,103 103,106,102,104 104,105,101,102 102,104,101,103 103,106.8,102.8,106.4 106.4,112.4,106.2,112 112,116,111,115.4 115.4,116.4,113.4,114.2 114.2,115.6,113,115', ann: [['line', 106, '', 'warn', 2], ['zone', 6, null, 106.8, 111, 'Gap left behind', 'acc']], cap: 'Large bodies, closes near the extremes, and an untraded gap between candles.' }] },
    'ict-mss': { type: 'candles', title: 'Sweep, then a shift in structure', axis: false, h: 320, c: '118,119,114,115 115,116,110,111 111,114,110,113 113,114,107,108 108,112,107,111 111,112,104,105 105,109,104.5,108 108,109,103,104 104,105,100.6,103.6 103.6,106,103,105.4 105.4,111.4,105.2,111 111,114,109.6,113 113,113.6,108,110.6 110.6,115,110.2,114.4', ann: [['line', 109, 'Last lower high', 'warn', 6, 13, 'left'], ['line', 103, '', 'mute', 7, 9], ['zone', 10, null, 106, 108, '', 'acc'], ['n', 8, 100.6, '1', 'b'], ['n', 10, 111.4, '2'], ['n', 12, 108, '3', 'b']], notes: ['Price trades below the previous low and closes back above it: a sweep of sell-side liquidity.', 'A strong candle **closes** above the last lower high. ICT traders call this the market structure shift.', 'Price pulls back toward the area the strong move left behind. This is where many of them look for an entry. It is also where the idea can fail.'] },
    'ict-premium': { type: 'candles', title: 'One range, split at its midpoint', axis: false, h: 300, c: '101,103,100,102 102,107,101,106 106,109,105,108 108,114,107,113 113,117,112,116 116,120,115,118 118,119,114,115 115,116,111,112 112,113,107,108 108,110,106,109 109,113,108,112', room: 2, ann: [['zone', 0, null, 110, 120, 'Premium', 'neg'], ['zone', 0, null, 100, 110, 'Discount', 'pos'], ['line', 110, 'Equilibrium (50%)', 'text', null, null, 'left']], cap: 'With a range of 100 to 120, equilibrium is 110. The pullback to 106 is in discount. The candle at 116 to 118 was in premium.' },
    'ict-ote': { type: 'candles', title: 'A leg from 100 to 120 and its OTE band', h: 310, prec: 0, c: '101,103,100,102 102,108,101,107 107,113,106,112 112,118,111,117 117,120,115,118 118,118.5,113,114 114,115,109,110 110,111,105.6,107 107,111,106.4,110 110,116,109,115 115,121,114,120.5', ann: [['zone', 5, null, 104.2, 107.6, '62% to 79%', 'acc'], ['seg', 0, 100, 4, 120, 'mute'], ['line', 100, 'Idea is wrong below 100', 'neg', 1, null, 'below'], ['n', 7, 105.6, '1', 'b']], notes: ['The pullback reaches 105.6, inside the band. 62% back is 107.6 and 79% back is 104.2. The band only exists because you chose 100 and 120 as the ends of the leg.'] },
    'ict-ote-w': { type: 'widget', w: 'fib', title: 'Work out premium, discount and OTE' },
    'ict-fvg': { type: 'candles', title: 'A bullish fair value gap, measured exactly', h: 330, prec: 0, c: '21000,21012,20994,21008 21008,21016,21002,21012 21012,21020,21008,21018 21018,21062,21016,21058 21058,21074,21036,21070 21070,21078,21060,21064 21064,21068,21044,21048 21048,21052,21029,21046 21046,21072,21042,21068 21068,21086,21064,21082', ann: [['zone', 3, null, 21020, 21036, 'FVG 21,020 to 21,036', 'acc'], ['n', 2, 21008, '1', 'b'], ['n', 3, 21016, '2', 'b'], ['n', 4, 21074, '3'], ['n', 7, 21029, '4', 'b']], notes: ['First candle. Its **high**, 21,020, is the bottom of the gap.', 'Second candle. The strong one that creates the gap.', 'Third candle. Its **low**, 21,036, is the top of the gap. The pattern does not exist until this candle closes.', 'Price returns, trades as low as 21,029, and moves away. The midpoint is 21,028, which ICT calls consequent encroachment.'] },
    'ict-fvg-spot': { type: 'spot', title: 'Find the bearish gap', axis: false, h: 270, c: '110,111,108,109 109,110.5,107.5,110 110,111.5,109,111 111,112,109.5,110 110,110.5,108.6,109 109,109.8,102,102.6 102.6,104,100,101 101,103.4,100.4,103 103,105,102,104.4 104.4,105,101,101.6', ask: 'Which candle is the middle candle of a bearish fair value gap?', ok: [5], right: 'Yes. The candle before it has a low of 108.6 and the candle after it has a high of 104. Nothing traded between 104 and 108.6 except this one candle.', wrong: "Check the neighbors. In a bearish gap, the low of the candle before must be above the high of the candle after.", reveal: [['zone', 5, null, 104, 108.6, 'Bearish FVG', 'neg']] },
    'ict-fvg-fail': { type: 'grid', cols: 3, title: 'Three things that happen to a bullish gap', items: [
      { type: 'candles', title: 'Holds', axis: false, h: 210, c: FVG + ' 109,110.6,106,106.6 106.6,107,104,106.4 106.4,111,106,110.4 110.4,114,109.6,113', ann: [['zone', 2, null, 103, 105, '', 'acc']], cap: 'Price enters the zone and leaves in the original direction.' },
      { type: 'candles', title: 'Fails', axis: false, h: 210, c: FVG + ' 109,110,106,106.6 106.6,107,103.6,104 104,104.4,99,99.6 99.6,101,96,97', ann: [['zone', 2, null, 103, 105, '', 'neg']], cap: 'Price closes straight through. The reason for the trade is gone.' },
      { type: 'candles', title: 'Never returns', axis: false, h: 210, c: FVG + ' 109,112,108,111.4 111.4,115,110.6,114 114,114.6,112,112.6 112.6,118,112,117.4', ann: [['zone', 2, null, 103, 105, '', 'mute']], cap: 'Price leaves without you. Gaps do not have to be filled.' }] },
    'ict-ifvg': { type: 'candles', title: 'A bullish gap fails and switches sides', axis: false, h: 310, c: FVG + ' 109,110.6,107,108 108,109,105.4,106 106,106.4,101,101.4 101.4,103,100,102 102,104.6,101,102.6 102.6,103.2,98,98.8 98.8,100,96,97', ann: [['zone', 2, 6, 103, 105, 'Bullish FVG', 'pos', 'left'], ['zone', 7, null, 103, 105, 'Inverted', 'neg'], ['n', 6, 101, '1', 'b'], ['n', 8, 104.6, '2']], notes: ['A candle **closes** below the whole gap. A wick through it would not count under the usual rule.', 'Price returns to the zone from below and is rejected. The former support area is now treated as resistance.'] },
    'ict-bpr': { type: 'candles', title: 'Two opposite gaps that overlap', axis: false, h: 310, c: '113,115,112,114 114,114.6,111,112 112,113,110,110.6 110.6,111,102,102.6 102.6,106,101,102 102,104,100.6,103.4 103.4,111,103,110.6 110.6,113,107.6,112 112,114,110,111 111,111.6,106.8,108.6 108.6,114,108,113.4 113.4,117,112,116', ann: [['zone', 3, 6, 106, 110, 'Bearish gap', 'neg', 'left'], ['zone', 6, null, 104, 107.6, 'Bullish gap', 'pos', 'below'], ['zone', 6, null, 106, 107.6, '', 'text'], ['n', 9, 106.8, '1', 'b']], notes: ['The bearish gap runs from 106 to 110 and the bullish gap from 104 to 107.6. The brighter strip where they overlap, 106 to 107.6, is the balanced price range. Price returns to it here.'] },
    'ict-ob': { type: 'candles', title: 'A bullish order block', axis: false, h: 320, c: '108,109,105,106 106,107,103,104 104,105,101,102 102,104,101.4,103.6 103.6,104,100.6,101.2 101.2,107.4,101,107 107,112,106.4,111.4 111.4,113,109.6,110.4 110.4,111,106,106.6 106.6,107,103.2,104.4 104.4,109,104,108.6 108.6,114,108,113.4', ann: [['zone', 4, null, 100.6, 104, 'Order block', 'acc'], ['n', 4, 100.6, '1', 'b'], ['n', 6, 112, '2'], ['n', 9, 103.2, '3', 'b']], notes: ['The last **down** candle before the strong move up. It also dips below the earlier low, which ICT traders like to see.', 'Displacement away from the block. Without it, this is just another red candle.', 'Price returns to the block. The idea is that unfilled interest may remain. That is an interpretation, not something the chart can prove.'] },
    'ict-breaker': { type: 'candles', title: 'A bearish breaker', axis: false, h: 330, c: '100,104,99,103 103,108,102,107 107,110,106,108 108,109,104,104.6 104.6,105.4,103,103.6 103.6,108.6,103.4,108 108,112.6,107,109.4 109.4,110,104.6,105 105,105.4,99,99.6 99.6,101.6,98,101 101,104.8,100.4,103 103,103.6,97,97.8 97.8,99,94,95', ann: [['zone', 4, null, 103, 105.4, 'Breaker', 'neg'], ['line', 110, 'Old high', 'warn', 2, 7, 'left'], ['n', 4, 103, '1', 'b'], ['n', 6, 112.6, '2'], ['n', 8, 99, '3', 'l'], ['n', 10, 104.8, '4']], notes: ['A block forms at the swing low and price rallies from it. So far it is a working bullish order block.', 'The rally sweeps the old high and fails to hold above it.', 'Price falls and closes below the block. The order block has failed.', 'Price returns to the failed block from below. It is now watched as resistance.'] },
    'ict-mitigation': { type: 'grid', title: 'Breaker and mitigation block, side by side', items: [
      { type: 'candles', title: 'Breaker: the high is swept first', axis: false, h: 250, c: '103,108,102,107 107,110,106,108 108,109,104,104.6 104.6,105.4,103,103.6 103.6,108.6,103.4,108 108,112.6,107,109.4 109.4,110,104.6,105 105,105.4,99,99.6 99.6,104.8,99,102.6 102.6,103,96,97', ann: [['zone', 3, null, 103, 105.4, '', 'neg'], ['line', 110, '', 'warn', 1, 6], ['n', 5, 112.6, '1']], cap: 'The rally trades above the old high before failing.' },
      { type: 'candles', title: 'Mitigation: the high is never reached', axis: false, h: 250, c: '103,108,102,107 107,110,106,108 108,109,104,104.6 104.6,105.4,103,103.6 103.6,107.6,103.4,107 107,108.8,105.6,106.2 106.2,107,104,104.4 104.4,105,99,99.6 99.6,104.8,99,102.6 102.6,103,96,97', ann: [['zone', 3, null, 103, 105.4, '', 'neg'], ['line', 110, '', 'warn', 1, 6], ['n', 5, 105.6, '1', 'b']], cap: 'The rally stops short: a lower high, sometimes called a failure swing.' }] },
    'ict-rejection': { type: 'candles', title: 'A bearish rejection block', axis: false, h: 300, c: '100,103,99,102 102,106,101,105 105,108,104,107 107,113,106.4,108 108,112.4,107,107.6 107.6,108,103,104 104,105,101,102 102,106,101.6,105.6 105.6,109.6,105,107.4 107.4,108,102,103 103,104,98,99', ann: [['zone', 3, null, 108, 113, 'Wick area', 'neg'], ['n', 3, 113, '1', 'l'], ['n', 8, 109.6, '2']], notes: ['Two candles leave long upper wicks. The zone runs from the highest body, 108, to the highest wick, 113.', 'Price returns into the lower part of the zone and turns away.'] },
    'ict-irl': { type: 'candles', title: 'External and internal liquidity', axis: false, h: 310, c: '101,103,100,102 102,105,101,104 104,112,103.6,111.4 111.4,116,108,115 115,120,114,118 118,119,113,114 114,115,109,110 110,110.6,106.6,109 109,114,108.4,113.6 113.6,119,113,118.4 118.4,122.6,117,121.6', ann: [['line', 120, 'External: range high', 'b', null, null, 'left'], ['line', 100, 'External: range low', 'b', 3, null, 'below'], ['zone', 2, null, 105, 108, 'Internal: FVG', 'acc'], ['n', 7, 106.6, '1', 'b'], ['n', 10, 122.6, '2', 'l']], notes: ['From the high, price rotates back to an imbalance **inside** the range.', 'From there it moves to the liquidity **outside** the range, above the old high.'] },
    'ict-dol': { type: 'table', title: 'Choosing a draw: a worked checklist', head: ['Candidate', 'Why price might go there', 'Why it might not'], rows: [{ cells: ['**Previous day high**, 40 points above', 'Equal highs on the 1-hour chart. Daily structure is rising.', 'Price has already covered most of its average daily range.'], tone: 'pos' }, { cells: ['**Overnight low**, 25 points below', 'It has not been tested. A 1-hour gap sits just under it.', 'It would go against the daily trend.'], tone: 'neg' }], cap: 'Two honest candidates are normal. If you cannot argue for the second one, you have probably stopped looking. The lesson of this table is to name what would change your mind.' },
    'ict-kz': { type: 'line', title: 'Commonly cited kill zones, New York time', h: 230, tag: 'Illustrative price path', dom: [18, 41], y: { min: 94, max: 116 }, yf: () => '', xt: [[18, '6 PM'], [22, '10 PM'], [26, '2 AM'], [30, '6 AM'], [34, '10 AM'], [38, '2 PM'], [41, '5 PM']], series: [{ name: 'Price', tone: 'mute', d: [[18, 102], [19, 102.6], [20, 102], [21, 103], [22, 102.2], [23, 102.8], [24, 101.6], [25, 102], [26, 101], [27, 98.6], [28, 101.6], [29, 104], [30, 103.4], [31, 104], [32, 103.4], [33, 106], [33.5, 104.8], [34, 108], [35, 110.6], [36, 109.4], [37, 110], [38, 108.6], [39, 111], [40, 112], [41, 111.4]] }], ann: [['xband', 20, 24, 'Asia', 'c'], ['xband', 26, 29, 'London', 'a'], ['xband', 32.5, 35, 'NY AM', 'b'], ['xband', 37.5, 40, 'NY PM', 'c']], cap: 'Windows drawn: 8:00 p.m. to midnight, 2:00 to 5:00 a.m., 8:30 to 11:00 a.m. and 1:30 to 4:00 p.m. ICT gives different windows for different markets and has varied them over the years, so check his own lectures for the version you want to study.' },
    'ict-amd': { type: 'grid', title: 'Accumulation, manipulation, distribution', items: [
      { type: 'candles', title: 'Inside the session', axis: false, h: 290, sess: [[0, 5, 'Accumulation', 'mute', 'Acc.'], [6, 8, 'Manip.', 'neg', 'Man.'], [9, 14, 'Distribution', 'pos', 'Dist.']], c: '101,102.6,100.4,102 102,103,101,101.4 101.4,102.8,100.6,102.2 102.2,102.8,100.8,101 101,102.4,100.2,101.8 101.8,102.9,101,102 102,102.4,98.4,98.8 98.8,99.6,96.4,97.8 97.8,101.4,97.4,101 101,105,100.6,104.6 104.6,108.4,103.6,108 108,108.8,106,106.8 106.8,111,106.4,110.6 110.6,113,109.6,112.4 112.4,113,110.8,111.6', cap: 'A quiet range, a push below it, then the larger move up.' },
      { type: 'candles', title: 'The same session as one candle', axis: false, h: 290, range: [94, 116], c: '101,113,96.4,111.6', ann: [['t', 0, 101, 'Open', 'r'], ['t', 0, 96.4, 'Low: manipulation', 'b'], ['t', 0, 113, 'High', 'a'], ['t', 0, 111.6, 'Close', 'r']], cap: 'This is the idea behind the "Power of Three": the lower wick is the manipulation and the body is the distribution.' }] },
    'ict-smt': { type: 'grid', title: 'Two related markets at the same moment', items: [
      { type: 'candles', title: 'NQ: lower low', axis: false, h: 240, c: '120,121,115,116 116,117,110,111 111,115,110.6,114 114,116,112,113 113,113.6,108,109.4 109.4,114,109,113.6 113.6,119,113,118.4', ann: [['seg', 1, 109.4, 4, 107.4, 'neg'], ['t', 4, 107.4, 'LL', 'b']] },
      { type: 'candles', title: 'ES: higher low', axis: false, h: 240, c: '60,60.6,57.6,58 58,58.4,55,55.6 55.6,57.6,55.4,57 57,58,56.2,56.4 56.4,56.8,55.6,56.2 56.2,58.4,56,58.2 58.2,61,58,60.6', ann: [['seg', 1, 54.7, 4, 55.3, 'pos'], ['t', 4, 55.3, 'HL', 'b']] }], cap: 'NQ breaks its earlier low and ES does not. ICT traders read this as a possible sign that the push lower lacks agreement. Always compare the **same time window** on both charts.' },
    'ict-htf': { type: 'grid', title: 'One idea on two timeframes', items: [
      { type: 'candles', title: '1-hour: where', axis: false, h: 260, c: '100,104,99,103 103,105,101,104 104,114,103.4,113 113,118,108,117 117,119,114,115 115,116,110,111 111,112,107,110', ann: [['zone', 2, null, 105, 108, '', 'acc'], ['n', 6, 107, '1', 'b']], cap: 'Structure is up and price returns to a 1-hour gap.' },
      { type: 'candles', title: '5-minute: when', axis: false, h: 260, c: '112,112.4,110.6,111 111,111.4,109.4,109.8 109.8,110.6,109,110.2 110.2,110.4,108,108.2 108.2,109,107.6,108.6 108.6,108.8,107,108 108,109.2,107.8,109 109,111.6,108.9,111.4 111.4,112.4,110.2,112 112,112.2,110,111.2 111.2,113,111,112.8', ann: [['line', 110.6, '', 'warn', 2, 8], ['zone', 7, null, 109.2, 110.2, '', 'acc'], ['n', 5, 107, '1', 'b'], ['n', 7, 111.6, '2']], cap: 'Inside candle 1: a small sweep, then a strong close above the last swing high at 2.' }] },
    'ict-walk': { type: 'candles', title: 'An illustrative NQ morning on the 5-minute chart', h: 380, prec: 0, c: '21040,21046,21030,21034 21034,21040,21022,21026 21026,21036,21020,21032 21032,21038,21018,21020 21020,21024,21002,21006 21006,21018,20996,21014 21014,21028,21010,21022 21022,21026,21008,21012 21012,21016,20998,21002 21002,21004,20978,20998 20998,21010,20990,21006 21006,21042,21004,21038 21038,21050,21020,21046 21046,21050,21030,21034 21034,21036,21016,21026 21026,21048,21022,21044 21044,21062,21040,21058 21058,21060,21046,21050 21050,21074,21048,21070 21070,21086,21064,21080', ann: [['zone', 0, 13, 20970, 20985, '1-hour FVG', 'mute'], ['line', 20996, '', 'warn', 5, 10], ['line', 21028, '', 'warn', 6, 12], ['zone', 11, 15, 21010, 21020, '', 'acc'], ['line', 21082, 'Previous day high', 'b', null, null, 'left'], ['line', 20976, 'Stop 20,976', 'neg', 14, null, 'below'], ['n', 9, 20978, '1', 'l'], ['n', 11, 21042, '2'], ['n', 14, 21016, '3', 'b'], ['n', 19, 21086, '4', 'l']], notes: ['Price trades below the overnight low at 20,996, reaches the 1-hour gap, and closes back above the low.', 'A strong candle closes above the last swing high at 21,028 and leaves a gap from 21,010 to 21,020.', 'Entry at 21,020 as price returns to the gap. Stop at 20,976, just below the sweep.', 'The previous day high at 21,082 is reached.'] }
  });

  A.define('ict', {
'ict-intro': `
GOAL: Know where these ideas come from, what they claim, and how to study them without taking them on faith.
ICT stands for **Inner Circle Trader**, the name used by Michael J. Huddleston. Over many years of free video lectures he has built one of the most widely used vocabularies in retail trading: order blocks, fair value gaps, kill zones, draw on liquidity and many more. Much of what is sold as "smart money concepts" uses his terms.
@box note | Credit and independence
The terminology in this course is credited to ICT. The explanations and charts are written and drawn independently for Tradeprint, which is not affiliated with or endorsed by him. To learn from the source, watch his free lectures on the [official ICT YouTube channel](https://www.youtube.com/@InnerCircleTrader). His 2022 Mentorship series is a common starting point.
@end
## The central claim
ICT's framework says price is delivered toward **liquidity** (places where orders are assumed to rest) and **imbalances** (places it moved through quickly). It often describes this as the work of an algorithm or of "smart money."
Keep two things apart:
- **The observations** are testable. Old highs and lows do attract trading. Fast moves do leave three-candle gaps. You can count what happens next.
- **The explanation** is not established. There is no public evidence that a single algorithm delivers price to these levels on purpose. Exchanges match orders from many competing participants.
You can find the observations useful without accepting the explanation.
## How to read this course
Each lesson gives you a definition precise enough to test, an original chart, and a section on failure. The order matters. Liquidity comes first, then structure, then the zones, then timing. Zones without context are just rectangles.
@visual ict-liq
@box method | A fair starting position
Assume every concept here is a hypothesis. Your job is to write down the rules you would use, log the trades, and let a decent sample tell you whether they help **you**.
@end
@mistakes
- Learning fifteen terms before testing one.
- Paying for a repackaged course when the original lectures are free.
- Treating a named pattern as proof that institutions are acting.
@takeaways
- ICT is a methodology taught by Michael J. Huddleston, not a law of markets.
- The patterns can be defined and tested. The "algorithm" story cannot be verified.
- Start with liquidity and context, and add zones later.
@quiz
? Which statement is the most accurate?
* ICT concepts are a methodology whose value has to be tested
- ICT concepts are proven rules that exchanges have published for traders :: Exchanges publish contract rules. They do not publish these ideas.
- ICT concepts are random and cannot be studied :: Most can be defined clearly enough to test.
> The patterns are definable. Whether they give you an edge is an open question that needs data.
? What is the difference between the observation and the explanation in ICT material?
* The observation can be checked on charts, while the explanation about who moves price cannot
- They are two names for the same thing, and a chart that shows one also proves the other :: A gap on a chart is visible. The reason it formed is a claim.
- The explanation is proven and the observation is not :: It is closer to the reverse.
> Keeping them apart lets you use what is testable without believing what is not.
@sources ict-yt
`,
'ict-liquidity': `
GOAL: Identify buy-side and sell-side liquidity, and understand what is assumed.
In ICT's language, **liquidity** means clusters of resting orders, mainly stops. This is narrower than the everyday meaning in [[fnd-liquidity|volume and liquidity]].
- **Buy-side liquidity (BSL)** sits **above** highs. Traders who are short place buy stops there, and breakout buyers place entry orders there.
- **Sell-side liquidity (SSL)** sits **below** lows. Traders who are long place sell stops there.
@visual ict-liq
## Why anyone would care
A stop becomes a market order when triggered. If a lot of buy stops sit above a high, trading through it releases a burst of market buying. Someone who wants to sell a large amount can sell into that burst with less effect on price. That is the logic behind the idea that price is drawn to these areas.
## Where to look
- **Equal highs and equal lows.** The more obvious the level, the more people have seen it.
- **Previous day, week and session extremes.** See [[ict-levels|reference levels]].
- **Swing points on higher timeframes.**
- **Trendline touches,** where stops trail behind a tidy line.
@box fail | You cannot see the stops
Retail platforms do not show other people's resting stops. The label "liquidity" on a chart is an **inference** from human habit. It is a reasonable one, but a level can hold nothing at all, and an obvious level can break and keep going.
@end
## Which side is likely next?
Mark both sides, always. Then ask which one has more reasons to be reached, using higher-timeframe direction and [[ict-dol|draw on liquidity]]. If you only ever mark the side you want, you have chosen the trade before the analysis.
@mistakes
- Calling every small swing "liquidity." If everything is marked, nothing is.
- Thinking sell-side liquidity means price will bounce there. It means orders may be there.
- Placing your own stop exactly one tick beyond the most obvious low.
@takeaways
- BSL is above highs. SSL is below lows.
- Liquidity in this sense is inferred, not visible.
- Mark both sides before forming a view.
@quiz
? Where would you mark buy-side liquidity?
* Above a set of equal highs
- Below a set of equal lows :: That is sell-side liquidity, where sell stops are assumed.
- At the middle of the range :: Stops tend to gather beyond extremes, not at the center.
> Shorts protect themselves with buy stops above highs, so that is the buy side.
? How do you know that stops are resting above a high?
* You do not. You infer it from how traders usually behave
- Your platform's chart shows them as clusters of resting orders :: Standard charts and order books do not display others' stop orders.
- High volume at the high proves it :: Volume shows trades that already happened.
> Treat liquidity labels as educated guesses.
@sources ict-yt, harris
`,
'ict-sweeps': `
GOAL: Tell a liquidity sweep from a liquidity run using a rule you can apply the same way every time.
Price has just traded through an old high. Two things can follow.
- **Sweep** (also called a raid or stop hunt): price goes beyond the level, fails to hold, and reverses.
- **Run:** price goes beyond the level and continues, using it as a base.
@visual ict-sweep-run
## A definition you can test
"It swept the high" is easy to say afterwards. Make it a rule. For example:
1. Price trades beyond the level by at least one tick.
2. Within a set number of candles, a candle **closes back inside** the level.
3. If no such close happens in time, it is not a sweep.
Choose your own timeframe and number of candles, write them down, and keep them fixed. A sweep on the 1-minute chart can be an ordinary pullback on the 15-minute.
## What tilts the odds?
None of these is certain, but these are the questions ICT traders ask:
- Has a higher-timeframe target already been reached? If so, a sweep makes more sense.
- Is there an opposing zone just beyond the level, such as a higher-timeframe [[ict-fvg|gap]]?
- Is it a time of day when reversals are common, or the middle of a strong trend?
- Did a related market break its own level too? See [[ict-smt|SMT divergence]].
@box scenario | The expensive version
A trader sells the moment NQ trades above the previous day high, because "it is a sweep." The candle closes strongly above. They hold, because price "should" reverse. NQ runs another 90 points. The entry came before the evidence, and nothing defined when the idea was wrong.
@end
@mistakes
- Fading every new high. In a trend, most of them continue.
- Calling it a sweep before any candle closes back inside.
- Changing the timeframe until the chart shows what you hoped for.
@takeaways
- Both start with the same break. What follows separates them.
- Require a close back inside before you use the word sweep.
- Context decides whether a sweep is worth acting on.
@quiz
? Price trades 4 points above the previous day high and the candle closes 6 points above it. Under the rule in this lesson, what do you have so far?
* A break that has not become a sweep
- A confirmed sweep :: A sweep needs a close back inside the level.
- A confirmed failure of the breakout :: Price closed above the level, which is what a run looks like at first.
> Until a candle closes back below the high, there is no sweep.
? Why does the timeframe have to be part of your rule?
* The same move can be a sweep on one timeframe and noise on another
- Higher timeframes update more slowly, so their signals are usually wrong :: They are not wrong. They summarize more time.
- Sweeps only exist on the 1-minute chart :: They can be defined on any timeframe.
> "Close back inside" depends on which candle you are watching.
@sources ict-yt
`,
'ict-levels': `
GOAL: Mark the daily and session reference levels consistently.
Before looking for patterns, ICT traders usually mark a short list of highs and lows. They are objective: two people with the same session settings will draw the same lines.
| Level | Meaning |
| --- | --- |
| **PDH / PDL** | Previous day's high and low |
| **PWH / PWL** | Previous week's high and low |
| **Asia high / low** | Extremes of the Asian session |
| **London high / low** | Extremes of the London session |
| **PMH / PML** | Pre-market high and low, before the 9:30 a.m. open |
| **Midnight open** | The price at 12:00 a.m. New York time, used by ICT as a reference |
@visual ict-levels
## Define your day
For futures, "previous day" can mean the full trading day that starts at 6:00 p.m. ET, or only regular hours from 9:30 a.m. to 4:00 p.m. These give different highs and lows. Pick one and keep it.
## Using them
Each level is a **possible** place for liquidity. By itself it is not a reason to buy or sell. Useful questions:
- Which of these levels has already been traded through today?
- Which one has not been touched yet?
- What happened the first time price arrived?
Some traders give more weight to an extreme formed with a clean reaction from a higher-timeframe zone than to one formed in the middle of nowhere. That is a reasonable hypothesis to track in your own data.
@box fail | On trend days, levels are speed bumps
On a strong trend day price may cut through PDH, the Asia high and the London high in one push. Fading each of them in turn is one of the fastest ways to lose a week of gains.
@end
@tool notes | Write today's levels in a day note before the open. Reviewing which ones reacted is a quick way to build your own data.
@mistakes
- Mixing full-session and regular-hours levels in one plan.
- Marking so many that price is always near one.
- Assuming the first touch will react.
@takeaways
- Reference levels are objective when your session settings are fixed.
- Track which have been reached and which have not.
- A level tells you where to look. It does not tell you which way to trade.
@quiz
? Two traders disagree on today's PDH for NQ. Both read their charts correctly. What explains it?
* One uses the full futures session and the other uses regular hours
- One of them has the wrong time zone, which gives NQ two different highs :: Time zones change labels, not extremes, if the session definition is the same.
- PDH is a matter of opinion :: Once the session is defined, it is a fact.
> The highest price in the full session can be higher than the regular-hours high.
? It is a strong trend day and price reaches the London high from below. What does the level tell you by itself?
* That there may be resting orders there, and nothing about direction
- That a short is favored, because the London high usually turns price :: On trend days, highs are often broken and left behind.
- That the trend is finished :: Reaching a level does not end a trend.
> Direction has to come from context and from what happens after the touch.
@sources ict-yt, cme-mnq
`,
'ict-displacement': `
GOAL: Recognize displacement, and set a minimum standard for it.
**Displacement** is a forceful move in one direction. In ICT's framework it separates a level that was merely touched from one that was broken with intent.
@visual ict-disp
## What traders look for
- Bodies much larger than recent candles.
- Closes near the extreme of the candle, with small wicks on that side.
- Little overlap from one candle to the next.
- Usually, a [[ict-fvg|fair value gap]] left behind.
## Give it a number
"Strong" is a feeling. A rule might be: *the candle's body is at least 1.5 times the average body of the previous ten candles, and it closes in the outer quarter of its range.* The exact values are yours to choose and test. The benefit is that you apply the same standard when you want the trade and when you do not.
@box example | Checking the rule
The last ten bodies on MNQ average 8 points. A candle opens at 21,000, trades between 20,998 and 21,024, and closes at 21,021. The body is 21 points, or 2.6 times the average. The range is 26 points, and the close is 3 points from the high, inside the top quarter. It passes.
@end
@box fail | When force means nothing
News spikes create enormous candles in both directions within minutes. A single huge candle can also mark the **end** of a move, when the last buyers rush in. Displacement describes what just happened. It carries no promise about the next candle.
@end
@mistakes
- Deciding what counts as strong after seeing the outcome.
- Chasing the displacement candle itself, far from any sensible stop.
- Counting a news spike as a normal signal.
@takeaways
- Displacement means large bodies, strong closes and little overlap.
- Define it relative to recent candles, not by eye.
- It supports an idea. It does not complete one.
@quiz
? Which candle shows the clearest displacement?
* A body three times the recent average that closes near its high
- A tiny body with long wicks on both sides :: That shows two-way trade and no net progress.
- An average candle that closes just above an important level :: It crossed the level without unusual force.
> Size relative to recent candles and a close near the extreme are the main signs.
? Why compare a candle's body with recent bodies instead of using a fixed number of points?
* Normal candle size changes with volatility
- Fixed numbers are not allowed on futures charts :: You can use any rule you like. This one just adapts poorly.
- Bodies are always the same size in a trend :: They vary a lot.
> Twenty points can be huge on a quiet day and ordinary on a volatile one.
@sources ict-yt
`,
'ict-mss': `
GOAL: Identify a market structure shift, and separate it from an ordinary break.
A **market structure shift (MSS)** is the first break of the swing point that was holding the last move together. In a decline, that is the most recent lower high. In a rise, it is the most recent higher low.
@visual ict-mss
## The usual sequence
1. Price reaches a level of interest and takes liquidity.
2. It moves away with [[ict-displacement|displacement]].
3. A candle closes beyond the last opposing swing point.
The order matters. A break of a swing point in the middle of nowhere is much weaker evidence than the same break right after a sweep at a higher-timeframe level.
## Names you will see
| Term | Common use |
| --- | --- |
| MSS | Break against the previous move, with displacement |
| CHoCH, "change of character" | Often the same idea, popular in smart money communities |
| BOS, "break of structure" | Break **in the direction** of the trend: a continuation |
Different teachers use these differently. When you read someone's chart, find out what they mean before you judge it.
## Which swing counts?
This is the ambiguous part. A 1-minute chart gives you a "shift" every few minutes. Fix two things in advance: the timeframe, and how many candles on each side make a valid swing.
@box fail | The shift that goes nowhere
Price breaks the lower high, rallies a little, then falls to a new low. This is common when the larger trend is strong, because all you caught was a bounce. A shift on the 1-minute chart against a clear 1-hour trend deserves suspicion.
@end
@mistakes
- Counting a wick through the swing as a shift when your rule says close.
- Looking for shifts everywhere instead of only at levels you marked beforehand.
- Treating an MSS as an entry. It is a condition. Entry, stop and target still need a plan.
@takeaways
- An MSS breaks the last swing that held the previous move.
- It carries most weight after a sweep at a meaningful level.
- Fix your timeframe and swing definition before the session.
@quiz
? In a downtrend, which level has to break for a bullish MSS?
* The most recent lower high
- The most recent lower low :: Breaking that continues the downtrend.
- The previous week's high :: That may be far away. The shift concerns the latest swing in the move.
> The last lower high is what keeps the bearish sequence intact.
? Price breaks a 1-minute lower high while the 1-hour chart is falling sharply. What is the fairest reading?
* It may be only a small bounce within the larger decline
- The 1-hour downtrend is over :: One lower-timeframe break does not change 1-hour structure.
- The break is invalid because it is on the 1-minute chart :: It is valid on its own timeframe. It just says little about the larger one.
> A shift only speaks for the timeframe it appears on.
@sources ict-yt, murphy
`,
'ict-premium': `
GOAL: Divide a price range into premium and discount, and use it as a location filter.
Take a range with a clear low and a clear high. The midpoint is **equilibrium**. The upper half is **premium** and the lower half is **discount**. The idea is plain: prefer to buy in the cheaper half and sell in the more expensive half.
@visual ict-premium
## The calculation
Equilibrium = (high + low) ÷ 2. With a low of 21,000 and a high of 21,200, equilibrium is 21,100.
## The hard part is the range
Everything depends on which high and low you choose. This is often called the **dealing range**. A sensible rule is to use the most recent swing low and swing high on your higher timeframe, where price has taken liquidity on one side and moved away.
Choose a different range and the same price can switch from premium to discount. That is not a flaw you can remove, so state your range before you state your opinion.
## A filter, not a signal
Being in discount does not make price go up. It affects your **location**. Buying at 25% of the range with a stop below it gives you more room to the top and less to the bottom than buying at 80%.
@box example | Same target, same stop, different location
Range 21,000 to 21,200. Stop at 20,990, target 21,200.
- Entry at 21,050 (discount): risk 60, reward 150. That is 1:2.5.
- Entry at 21,150 (premium): risk 160, reward 50. That is about 1:0.3.
@end
@box fail | Trends live in premium
In a strong uptrend, price can stay in the upper half for hours while the range keeps growing. Waiting for discount may mean waiting all day. That is an acceptable cost if it is part of your plan. It becomes a problem if you respond by shorting because price is "expensive."
@end
@mistakes
- Redrawing the range until price lands in the half you want.
- Shorting just because price is in premium.
- Confusing this with option premium, which is the price of a contract.
@takeaways
- Equilibrium is the midpoint of a range you chose.
- Discount and premium describe location, not direction.
- Better location improves risk-to-reward. It does not raise the chance of being right on its own.
@quiz
? A dealing range runs from 5,000 to 5,080. Where is equilibrium?
* 5,040
- 5,020 :: That is one quarter of the way up.
- 5,060 :: That is three quarters of the way up.
> (5,000 + 5,080) ÷ 2 = 5,040.
? Two traders disagree about whether price is in premium. What should they compare first?
* The range each of them is using
- The indicators on their charts :: Premium and discount come from the range only.
- Their account sizes :: Not relevant to location.
> Different ranges give different midpoints, so both can be right.
@sources ict-yt
`,
'ict-ote': `
GOAL: Calculate the Optimal Trade Entry band, and understand what it does and does not claim.
**Optimal Trade Entry (OTE)** is ICT's name for a pullback into roughly the 62% to 79% retracement of a price leg. He highlights 70.5% as the middle of the zone.
@visual ict-ote
## The math
For an up leg: level = high minus (high minus low) × percentage. In the chart, 120 minus 20 × 0.62 = 107.6, and 120 minus 20 × 0.79 = 104.2.
@visual ict-ote-w
## Why this area?
There is a practical reason and a claimed one.
- **Practical:** an entry deep in the leg puts you closer to the invalidation point, so the same stop costs less and the reward is larger. That is arithmetic.
- **Claimed:** that price *prefers* these percentages. The 61.8% figure comes from Fibonacci ratios, which many traders use. Good evidence that these exact numbers are special is lacking.
The practical reason is enough to justify looking there. You do not need the second.
## Building a complete idea
OTE is only a location. Traders usually want something else in the same place: an [[ict-fvg|FVG]], an [[ict-ob|order block]], and a prior [[ict-mss|structure shift]]. The stop normally goes beyond the start of the leg.
@box fail | Deep pullbacks and failed legs look the same
A 75% retracement on its way to continuing looks identical to a 75% retracement on its way to a full reversal. Shallow pullbacks also happen: strong moves may turn at 30% and leave you behind.
@end
@mistakes
- Drawing the leg from whichever swing makes the zone line up.
- Entering only because price touched 70.5%.
- Placing the stop inside the leg, just under the zone, where normal movement reaches it.
@takeaways
- OTE is the 62% to 79% retracement of a leg you define.
- Its solid advantage is a shorter distance to invalidation.
- The percentages themselves are convention, not proven turning points.
@quiz
? A leg runs from 5,000 up to 5,100. Where is the 79% retracement?
* 5,021
- 5,079 :: That measures up from the low instead of down from the high.
- 5,038 :: That is the 62% retracement.
> 5,100 minus 100 × 0.79 = 5,021.
? What is the best-supported reason to prefer a deeper entry?
* The stop is closer, so the potential reward is larger for the same risk
- Algorithms must buy at 70.5% :: There is no public evidence for that.
- Deep pullbacks have been shown to fail less often than shallow pullbacks do :: Not established. Some of them are reversals in progress.
> Shorter distance to invalidation is simple geometry.
@sources ict-yt, murphy
`,
'ict-fvg': `
GOAL: Identify a fair value gap precisely, mark its boundaries, and know what can happen next.
A **fair value gap (FVG)** is a three-candle pattern created when price moves so quickly that the first and third candles do not overlap.
- **Bullish FVG:** the high of candle 1 is **below** the low of candle 3.
- **Bearish FVG:** the low of candle 1 is **above** the high of candle 3.
The gap is the space between those two prices. Only candle 2 traded there.
@visual ict-fvg
## Marking it
1. Wait for candle 3 to close. Before that, its low can still move and erase the gap.
2. Use wicks, not bodies.
3. Mark the midpoint. ICT calls it **consequent encroachment**.
## The idea behind it
Price passed through quickly, so trading there was one-sided. The claim is that price often returns to "rebalance" the area before continuing. A return does happen often, partly because price wanders back over most areas eventually. Whether it then *continues* is the question your testing has to answer.
@visual ict-fvg-spot
## Three outcomes
@visual ict-fvg-fail
@box example | Choosing which gaps deserve attention
A 1-minute NQ chart can show dozens of gaps a day. Filters traders use include: the gap formed during a structure shift; it is on the correct side of [[ict-premium|equilibrium]]; it is larger than a minimum size, such as a quarter of recent ATR; it has not been traded through before.
@end
@mistakes
- Marking the gap from candle bodies.
- Assuming "gaps always fill." Many never do, and that belief leads people to fight strong trends.
- Entering at the first touch with no invalidation.
@takeaways
- Three candles, and the wicks of the first and third do not overlap.
- The gap is confirmed only when candle 3 closes.
- A gap can hold, fail or never be revisited. Plan for all three.
@quiz
? Candle 1 has a high of 5,010. Candle 3 has a low of 5,014. What is the bullish FVG?
* 5,010 to 5,014
- 5,014 to the high of candle 3 :: That area was traded by candle 3, so it is not a gap.
- There is none, because candle 2 traded there :: Candle 2 always trades through the gap. The rule concerns candles 1 and 3.
> The gap sits between the high of candle 1 and the low of candle 3.
? Candle 3 has not closed yet. Is the gap confirmed?
* No. Its low could still trade down and close the gap
- Yes. Two candles are enough :: The definition needs the final low of candle 3.
- Yes, if the second candle was large enough :: Size does not replace the third candle.
> The third candle's extreme can change until it closes.
@sources ict-yt
`,
'ict-ifvg': `
GOAL: Recognize when a fair value gap has failed and may act from the other side.
An **inversion fair value gap (IFVG)** is a gap that did not hold. Price closes through the entire zone, and the zone is then watched for a reaction from the opposite side.
- A **bullish** gap that price closes **below** becomes possible resistance.
- A **bearish** gap that price closes **above** becomes possible support.
@visual ict-ifvg
## Why it might matter
Think about who was involved. Buyers who used the gap as support are now losing. If price returns, some will exit near breakeven, which adds selling. This is the same logic as a [[fnd-sr|role reversal]] in classic support and resistance, applied to a smaller zone.
## Rules to settle first
- **Close or wick?** The common rule requires a candle to close beyond the far edge. A wick is not enough.
- **Which timeframe?** Use the timeframe the gap formed on.
- **How long is it valid?** Decide when you stop watching it.
@box scenario | A clean use
On the 5-minute chart, price sweeps the London high and falls. On the way it closes below a bullish gap that had supported the rally. Price returns to that gap ten minutes later. The trader sees a short idea with three parts: a sweep, a failed zone, and a clear invalidation above the zone's top edge.
@end
@box fail | Chop turns gaps inside out
In a sideways market, price closes back and forth through the same gap several times. Each pass "inverts" it again. When a zone has flipped twice, it no longer tells you anything.
@end
@mistakes
- Calling an inversion on a wick when your rule requires a close.
- Using it alone, without a reason for price to change direction.
- Keeping old inverted zones on the chart for days.
@takeaways
- An IFVG is a failed gap watched from the other side.
- Require a close through the whole zone.
- It works best as one part of a larger idea, and badly in chop.
@quiz
? A bullish FVG runs from 5,010 to 5,014. Which event inverts it under the usual rule?
* A candle closes at 5,008
- A wick trades to 5,009 and the candle closes at 5,012 :: The close is still inside the gap.
- A candle closes at 5,016 :: That is above the gap, so the gap has held.
> The close must be beyond the far edge, below 5,010 in this case.
? What is the closest idea in classic technical analysis?
* Broken support acting as resistance
- A moving average crossing another one :: That involves averages, not a failed zone.
- A head and shoulders pattern :: That is a shape made of several swings.
> Both rest on the idea that a broken area can matter from the other side.
@sources ict-yt
`,
'ict-bpr': `
GOAL: Find a balanced price range and keep it in proportion.
A **balanced price range (BPR)** forms when price leaves a gap in one direction and soon after leaves a gap in the other direction, and the two gaps **overlap**. The overlap is the BPR.
@visual ict-bpr
## Finding it
1. Mark the first gap, for example bearish from 110 down to 106.
2. Mark the second, bullish from 104 up to 107.6.
3. The overlap runs from the **higher of the two bottoms** (106) to the **lower of the two tops** (107.6).
If the higher bottom is above the lower top, there is no overlap and no BPR.
## The idea
Price moved quickly through the same area in both directions. ICT describes the overlap as balanced, meaning both sides have been offered. The later move is usually treated as the one in control, so in this chart the BPR is watched as support.
@box method | Rare and small
True overlaps are uncommon, and the zone is often only a few points wide. That makes it hard to collect enough examples to judge. It is a refinement, not a foundation. If you are new to these concepts, spend your time on the ordinary gap first.
@end
@box fail | Fast in both directions can mean indecision
Two violent moves in opposite directions often happen around news. The market may simply be searching for a price. In that case an overlap reflects disorder, not balance.
@end
@mistakes
- Using the full width of both gaps instead of the overlap.
- Pairing two gaps that formed hours apart.
- Assigning a direction without asking which move was stronger.
@takeaways
- A BPR is the overlap between a bearish and a bullish gap.
- Higher bottom to lower top gives you the zone.
- It is a niche tool. Treat a small sample with care.
@quiz
? A bearish gap runs from 5,020 to 5,030 and a bullish gap from 5,015 to 5,024. Where is the BPR?
* 5,020 to 5,024
- 5,015 to 5,030 :: That is the full span of both gaps.
- 5,024 to 5,030 :: Only the bearish gap covers this part.
> The higher bottom is 5,020 and the lower top is 5,024.
? Why should you be cautious about results from BPR trades?
* They are rare, so you will have few examples to judge from
- They only form on weekly charts, where each candle takes a long time :: They can form on any timeframe.
- They always fail :: Nothing supports that either. The sample is just small.
> A handful of trades cannot show whether a pattern works.
@sources ict-yt
`,
'ict-ob': `
GOAL: Identify an order block with rules strict enough to exclude most candles.
An **order block (OB)** is the last opposite-colored candle before a displacement move.
- **Bullish OB:** the last **down** candle before a strong move **up**.
- **Bearish OB:** the last **up** candle before a strong move **down**.
@visual ict-ob
## What qualifies
Any chart is full of red candles followed by green ones. Conditions that narrow it down:
1. **Displacement follows.** The move away is strong by a rule you set.
2. **Structure breaks.** The move closes beyond a swing point.
3. **It starts from somewhere.** Ideally the block forms while sweeping liquidity or inside a higher-timeframe zone.
4. **It leaves a gap.** Many traders want an FVG next to the block.
## Drawing the zone
Practice differs. Some use the full candle from high to low. Others use only the body. ICT also refers to the midpoint of the block as the **mean threshold**, and treats a close beyond it as a sign of weakness. Pick one version and keep it, because changing the zone changes your entries, your stops and your results.
## About the name
The usual story is that institutions left unfilled orders in that candle. You cannot verify this from a chart. Large traders do split orders over time, so some interest may remain. Many moves have other causes. Treat the block as a **place with a clear invalidation**, which is useful whether or not the story is true.
@box fail | The block that keeps losing
In a strong opposing trend, each bounce creates a new "bullish order block" and price falls through every one. If you have lost on three blocks in a row in the same direction, the trend is telling you something the blocks are not.
@end
@mistakes
- Marking the largest candle instead of the last opposite one.
- Skipping the displacement requirement.
- Trading a block that price has already returned to several times.
@takeaways
- Last opposite candle, then displacement, then a structure break.
- Decide between body and full range once, and stay with it.
- The institutional story is unverified. The invalidation point is real.
@quiz
? Which candle is the bullish order block?
* The last down candle before the strong move up
- The first strong up candle :: That is part of the displacement.
- The lowest candle on the chart, whatever its color :: It may be the same candle, but the rule is about the last opposite candle.
> It is defined by its position just before displacement.
? What is the main reason to require displacement?
* Without it, almost every small pullback would qualify
- It guarantees that the order block will hold when price returns :: Nothing guarantees that.
- It makes the zone wider :: Displacement does not change the size of the block.
> The requirement removes the many red candles that led to nothing.
@sources ict-yt, harris
`,
'ict-breaker': `
GOAL: Identify a breaker block and the sequence that creates it.
A **breaker** is an order block that failed after a sweep. The block launched a move that took liquidity, the move collapsed, and price closed back through the block.
@visual ict-breaker
## The sequence for a bearish breaker
1. An old high exists.
2. Price pulls back to a swing low and forms a block there.
3. It rallies and **sweeps the old high**.
4. It reverses and **closes below** the block.
5. It returns to the block from underneath.
A bullish breaker is the mirror image: an old low is swept, price closes above the block at the swing high, then returns to it from above.
## The logic
Buyers at the swing low were right for a moment. When price falls below them, they are holding losses. A return to their entry price lets them out, and their selling may add to resistance. Meanwhile the sweep took out the shorts who might otherwise have been taking profit.
As always, that is a story about likely behavior. The chart shows the sequence, not the motives.
## Which candle is the breaker?
Descriptions vary. Some traders use the down-close candle that acted as the order block. Others use the up-close candle or candles at the swing low. The zones are usually close together. Choose one version and log it.
@box fail | Return is not guaranteed
Price may never come back to the breaker, or it may come back and trade straight through. The second case often means the sweep was only a pause and the original trend is still active.
@end
@mistakes
- Calling any broken order block a breaker. The sweep is what defines it.
- Entering on the break instead of waiting for a return, then using the breaker as justification.
- Placing the stop inside the zone.
@takeaways
- A breaker is a failed order block with a liquidity sweep in between.
- The sequence matters more than the exact candle.
- Its invalidation is clear: a close back through the zone.
@quiz
? What must happen between the block forming and the block failing?
* Price sweeps an earlier high or low
- Price stays inside a narrow range :: There has to be a move that takes liquidity.
- A news event :: Not part of the definition.
> Without the sweep it is a different pattern: a mitigation block.
? Price returns to a bearish breaker and closes above it. What does that suggest?
* The idea has failed
- The breaker is stronger :: A close through the zone is the opposite of a rejection.
- Nothing, because closes do not matter :: The same logic that made it a breaker applies in reverse.
> The zone was supposed to hold as resistance. It did not.
@sources ict-yt
`,
'ict-mitigation': `
GOAL: Distinguish a mitigation block from a breaker.
A **mitigation block** looks like a breaker with one part missing. The move away from the block **fails to reach** the old high or low, then reverses and breaks through the block.
@visual ict-mitigation
| | Breaker | Mitigation block |
| --- | --- | --- |
| Old high or low | Swept | Not reached |
| Swing formed | Higher high (or lower low) | Lower high (or higher low) |
| Then | Price closes through the block | Price closes through the block |
## The name
"Mitigation" refers to reducing a loss. The idea is that traders holding a losing position use the return to the block to exit at a smaller loss or at breakeven. Whether that is what happens in any single case cannot be seen on a chart.
## Is the difference worth it?
Many traders consider the breaker stronger, because a sweep removes orders on one side first. Others see little difference in their results. This is a good question for your journal: tag the two separately and compare after enough trades. If they perform alike, simplify and use one name.
@box fail | Easy to confuse with a normal pullback
A lower high followed by a break of the swing low is also just the start of an ordinary downtrend. The block adds a zone to watch. It does not add certainty.
@end
@tool strategies | Add "breaker" and "mitigation" as separate confluences on a strategy, and let your logged trades settle the argument.
@mistakes
- Spending more effort on naming the pattern than on managing the trade.
- Missing a one-tick sweep and mislabeling a breaker. Check the exact highs.
@takeaways
- Same structure as a breaker, without the sweep.
- The name implies trapped traders exiting. That is an inference.
- Track them separately before deciding whether the distinction helps you.
@quiz
? Price rallies from a block, stops 3 points below the old high, then falls and closes through the block. What is it?
* A mitigation block
- A breaker block :: A breaker needs the old high to be swept. Price stopped short.
- A balanced price range :: That is the overlap of two gaps.
> The old high was never reached, so there was no sweep.
? What is the best way to decide whether breakers and mitigation blocks deserve different treatment?
* Tag them separately and compare results over many trades
- Ask which name is used more often online :: Popularity does not measure performance.
- Use whichever of the two appears first on the chart you trade :: That avoids the question.
> Your own data answers the question for your market and timeframe.
@sources ict-yt
`,
'ict-rejection': `
GOAL: Mark a rejection block, and understand what the wick is and is not telling you.
A **rejection block** focuses on wicks. When price leaves long wicks at a swing high or low, the zone between the bodies and the tip of the wicks is marked.
- **Bearish:** from the highest **body** at the swing high to the highest **wick**.
- **Bullish:** from the lowest **body** at the swing low to the lowest **wick**.
@visual ict-rejection
## What the wick says
Price traded there and did not hold. On a lower timeframe, the same wick is a complete rise and fall. Open the 1-minute chart under a 15-minute wick and you will usually find a sweep, a shift in structure and one or more gaps. The rejection block is a compact way of marking all of that.
## Using it
Some traders enter as price returns to the start of the zone, with the stop beyond the wick's tip. The stop can be wide, because long wicks are long. That often makes a lower-timeframe zone **inside** the wick more practical.
@box fail | Wicks get filled
A wick shows a rejection at one moment. If price returns soon and starts closing inside the zone, the area is being accepted. Long wicks caused by news or thin overnight trading carry even less information, because few contracts traded there.
@end
@mistakes
- Marking every candle that has a wick. It should be at a swing high or low.
- Ignoring the size of the stop the zone implies.
- Assuming a second visit will react as strongly as the first.
@takeaways
- The zone runs from the bodies to the tip of the wicks at a swing point.
- A long wick is a small reversal on a lower timeframe.
- Closes inside the zone suggest acceptance, not rejection.
@quiz
? At a swing high, the highest body is at 5,050 and the highest wick is at 5,062. Where is the bearish rejection block?
* 5,050 to 5,062
- 5,062 and above :: That is beyond the wick, where nothing has traded recently.
- Below 5,050, across the whole body :: The zone covers the wick, not the body.
> It covers the area that traded but did not hold.
? Price returns to the zone and prints three closes inside it. What does that suggest?
* The market is accepting prices it rejected earlier
- The rejection is getting stronger with each new close :: Repeated closes inside the zone are the opposite.
- The zone needs to be redrawn higher :: Moving the zone to fit price removes its meaning.
> Holding inside the zone shows buyers are now willing to trade there.
@sources ict-yt
`,
'ict-irl': `
GOAL: Separate internal from external range liquidity, and use the pair to think about the next destination.
Choose a dealing range with a clear high and low.
- **External range liquidity (ERL)** sits **outside** it: above the high and below the low.
- **Internal range liquidity (IRL)** sits **inside** it: mainly fair value gaps, plus smaller swing points.
@visual ict-irl
## The rotation idea
ICT's framework describes price as moving between the two. After reaching external liquidity it often returns to something internal. After reaching internal liquidity it often heads for something external.
Used well, this answers a simple question: **what has price done most recently, and what is left?**
| Price just reached | Look next for |
| --- | --- |
| The range high (external) | A gap or swing inside the range (internal) |
| A gap inside the range (internal) | The range high or low (external) |
## Keep it honest
"Price goes from internal to external and back" is nearly always true in hindsight, because the inside and outside of a range cover everything. The framework becomes useful only when you **name the specific level in advance** and say what would prove you wrong.
@box fail | Both directions are external
From an internal gap, the external target could be the high **or** the low. The rotation idea does not choose for you. Higher-timeframe direction and structure have to do that.
@end
@mistakes
- Changing the range after price moves.
- Assuming price must return to an internal gap after taking a high. Trends often continue instead.
- Using it to explain moves that already happened.
@takeaways
- External is outside the range. Internal is inside, mostly gaps.
- Ask what was reached last and what remains.
- Name the level first, or the idea explains everything and predicts nothing.
@quiz
? Which of these is internal range liquidity?
* A fair value gap in the middle of the range
- Stops above the range high :: That is external.
- The previous week's low, below the range :: That is outside the range, so external.
> Internal means inside the chosen range.
? Price has just filled a gap inside the range. What does the framework suggest watching?
* The range high or low
- The same gap again :: It has just been reached.
- Nothing until next week :: The framework looks for the next destination right away.
> After internal, look external. Which side depends on context.
@sources ict-yt
`,
'ict-dol': `
GOAL: Choose a draw on liquidity before looking for an entry, and know when to drop it.
**Draw on liquidity (DOL)** is the level you think price is most likely to reach next. It turns "I am bullish" into "I think price reaches 21,082 before it reaches 20,976."
## Why start with the destination?
- It gives you a target, so you can calculate risk-to-reward before entry.
- It stops you taking a good-looking pattern with nowhere to go.
- It can be wrong in a way you can measure.
@visual ict-dol
## A simple way to choose
1. On the daily or 4-hour chart, mark the nearest obvious high and low that have not been reached.
2. Mark any large, untouched gaps in between.
3. Ask which side structure favors.
4. Check the distance. If today's range is usually 200 points and price has already moved 190, a target 150 points away is ambitious.
5. Write down what would change your mind.
@box scenario | Dropping an idea
Your draw is the previous day high. Price stalls, then closes below the last 15-minute higher low with displacement. The level is still up there and may be reached tomorrow, but your reason for expecting it *next* has gone. Removing the target is not failure. It is the plan working.
@end
@box fail | "The draw" can always be found afterwards
After any move, there was some high or low in that direction. If you only name the draw afterwards, you will feel right every day. Write it down first, and log how often it was reached before the opposite side.
@end
@tool notes | Put "Draw: ___. Wrong if: ___." at the top of your day note. After a month you will know your real hit rate.
@mistakes
- Picking the draw that supports a trade you already want.
- Holding a target that is out of reach for the session.
- Never naming the alternative.
@takeaways
- Destination first, entry second.
- A useful draw has a level, a reason and a condition that cancels it.
- Record it in advance so you can measure it.
@quiz
? Which is the most useful statement of a draw?
* "Previous day high at 5,062, unless price closes below 5,031"
- "I am bullish today, because the market has been strong all week" :: There is no level and nothing that would prove it wrong.
- "Price will take liquidity" :: On which side, and where?
> A level plus a cancel condition can be tested.
? NQ averages a 250-point daily range and has already moved 240 points today. Your draw is 180 points further. What should you consider?
* The target may be out of reach for this session
- The average range guarantees price must stop now :: Averages are not limits. Some days are far larger.
- The target is more likely because momentum is strong :: Possibly, but it would need an unusually large day.
> Distance matters. It can still happen, but plan around what is typical.
@sources ict-yt
`,
'ict-killzones': `
GOAL: Know the main session windows used in ICT models, and why time matters.
A **kill zone** is a window of the day when ICT's models look for setups. The logic is sound even if the name is dramatic: movement and liquidity are not spread evenly across 24 hours.
@visual ict-kz
## Commonly cited windows
| Window | Often quoted (New York time) | What traders watch |
| --- | --- | --- |
| Asian | 8:00 p.m. to midnight | Range that forms before London |
| London open | 2:00 to 5:00 a.m. | Sweep of the Asian range |
| New York morning | 7:00 to 10:00 a.m., or 8:30 to 11:00 a.m. for index futures | News at 8:30 and the stock open at 9:30 |
| New York afternoon | About 1:30 to 4:00 p.m. | Continuation or reversal into the close |
Sources disagree by an hour or more, partly because ICT teaches different windows for currencies and for indices. Always work in **New York time**, and check your platform when clocks change.
## Silver Bullet and macros
ICT also teaches narrower windows. The **Silver Bullet** looks for a gap entry within a single hour, with 10:00 to 11:00 a.m. New York time the best known. **Macros** are short windows around the top of certain hours. The narrower the window, the more trades you need before you can tell a pattern from chance.
@box method | What is well supported
That volume and volatility rise around the New York open is easy to verify in any data set. That specific 20-minute windows contain special algorithmic behavior is a claim you would have to test yourself.
@end
@tool analytics | Your time-of-day breakdown shows which windows have actually worked for you.
@mistakes
- Trading during a kill zone because it is a kill zone. Time is a filter, not a setup.
- Using a chart set to another time zone.
- Ignoring the news calendar. At 8:30 a.m. the event may matter more than the window.
@takeaways
- Time of day affects movement and liquidity. That part is measurable.
- The exact windows vary by source. Fix yours in New York time.
- Narrow windows need large samples.
@quiz
? What is the strongest reason to focus on certain hours?
* Volume and movement are reliably higher at some times than at others
- Price is only able to reverse while one of the kill zones is active :: Reversals happen at any hour.
- Exchanges give better fills in kill zones :: Exchanges treat orders the same. Conditions differ because participation differs.
> Uneven activity through the day is easy to confirm in data.
? You read two different sets of times for the New York kill zone. What should you do?
* Choose one set, write it down, and test it consistently
- Switch between them, depending on which one fits the setup :: That makes your results impossible to interpret.
- Assume one source is lying :: ICT teaches different windows for different markets.
> Consistency is what lets you learn anything from the results.
@sources ict-yt, cme-mnq
`,
'ict-amd': `
GOAL: Describe the accumulation, manipulation, distribution model and spot where it is ambiguous.
**AMD** is a three-part model of a session, which ICT also calls the **Power of Three**:
1. **Accumulation:** price moves sideways in a tight range.
2. **Manipulation:** it breaks the range in the "wrong" direction and reverses. ICT calls the version around the open the **Judas swing**.
3. **Distribution:** the larger move of the session, in the other direction.
@visual ict-amd
## Reading it as a candle
On a bullish day the open is near the low, the manipulation prints the lower wick, and the distribution prints the body. The model tries to buy during the lower wick instead of chasing the body.
## A typical application
Mark the Asian range. If London or New York trades through one side and closes back inside with displacement, treat the opposite side as a possible target. Compare this with [[ict-sweeps|sweeps]]: it is the same idea, placed inside a daily rhythm.
## The weak point
The model is clearest once the day is finished. In real time, "manipulation" and "breakout" look the same at first. Many days do not fit at all:
- **Trend days** leave the range and never return.
- **Range days** poke out of both sides and go nowhere.
- **News days** can produce two or three "manipulations."
@box fail | Fitting the label to the day
You can describe almost any session as AMD afterwards by choosing where the range begins. To test it fairly, fix the start and end of the accumulation window before the session, then count every day, including the ones that do not fit.
@end
@mistakes
- Assuming the first break is always false.
- Calling it manipulation while you are losing on it.
- Leaving the non-AMD days out of your statistics.
@takeaways
- Range, false break, then the real move.
- The model is easy to see afterwards and hard to see live.
- Count the days that do not fit.
@quiz
? On a bullish day under this model, where does manipulation show up on the daily candle?
* The lower wick
- The body :: The body is the distribution phase.
- The upper wick :: On a bullish day, that is where price fell back from the high.
> Price dips below the open first, which leaves a lower wick.
? The Asian range breaks upward at the London open and keeps rising all day. How does this fit AMD?
* It does not fit. The break was a real move
- The manipulation simply lasts longer today :: If any length counts, the model cannot be wrong.
- It proves the model :: The model expects the first break to reverse.
> Days like this belong in your statistics as misses.
@sources ict-yt
`,
'ict-smt': `
GOAL: Identify SMT divergence between two related markets, and avoid common reading errors.
**SMT divergence** (ICT expands it as Smart Money Technique) compares two markets that normally move together. If one breaks a high or low and the other does not, they have diverged.
@visual ict-smt
## Common pairs
| Pair | Relationship |
| --- | --- |
| NQ and ES | Usually strongly positive |
| ES and YM | Usually strongly positive |
| EUR/USD and GBP/USD | Often positive |
| EUR/USD and the dollar index | Usually inverse, so the comparison flips |
## How to read it
At a low, one market makes a **lower low** while the other makes a **higher low**. ICT traders see that as a warning that the decline lacks agreement, and look for longs. At a high, the mirror image is a possible warning for buyers.
Order matters:
1. Price should already be at a level you marked, such as the previous day low.
2. Check both charts over the **same time window**.
3. Look for a [[ict-mss|structure shift]] before acting.
## Why it might happen
NQ holds more technology shares than ES, so sector news can move one without the other. That means a divergence may reflect a real difference in the news, not a hidden signal. On those days the weaker index may simply stay weaker.
@box fail | Divergence can last
Two indices can diverge at three lows in a row while both keep falling. Divergence says "not confirmed." It does not say "reversing now."
@end
@mistakes
- Comparing swings that formed at different times.
- Hunting for divergence in the middle of a range. You will always find some.
- Forgetting to flip the logic for inverse pairs.
@takeaways
- One market breaks a level, its partner does not.
- Use it at a marked level, over the same time window.
- It can be explained by sector differences and it can persist.
@quiz
? ES makes a higher high while NQ makes a lower high over the same period. What is this?
* Possible bearish SMT divergence
- Possible bullish SMT divergence :: Bullish divergence is read at lows.
- Agreement between the two :: They did different things, so they did not agree.
> One market broke its high and the other failed to, so the new high is not confirmed.
? NQ is much weaker than ES because of bad news for large technology companies. How should you treat the divergence?
* With caution, since it has an ordinary explanation
- As a stronger signal, since the difference is larger :: A real difference in fundamentals makes it less likely to be a hidden clue.
- As a data error :: The two indices hold different companies in different weights.
> When there is a plain reason for the gap, the weaker index may just stay weaker.
@sources ict-yt, cme-eq
`,
'ict-htf': `
GOAL: Use a higher timeframe for context and a lower one for execution, without letting them argue.
Give each timeframe one job:
- **Higher timeframe (HTF): where and which way.** Structure, the draw on liquidity, the zones that matter.
- **Lower timeframe (LTF): when and how much.** The entry, the stop, the size.
@visual ict-htf
## Pairings that work together
| Style | Context | Execution |
| --- | --- | --- |
| Intraday | 1-hour or 15-minute | 5-minute or 1-minute |
| Session swing | 4-hour | 15-minute |
| Multi-day | Daily | 1-hour |
A ratio of roughly 1:4 to 1:15 between the two is common. If they are too close, they say the same thing. If they are too far apart, the lower one has no relation to the higher.
## A top-down routine
1. HTF: is structure up, down or sideways?
2. HTF: what is the draw, and what cancels it?
3. HTF: which zone would I trade from?
4. **Wait** until price is there.
5. LTF: is there a sweep and a shift?
6. LTF: entry, stop, size. Check that the HTF target gives acceptable risk-to-reward.
Step 4 is where most of the work is. Many sessions end there, with no trade.
@box fail | Too much agreement required
You can keep adding conditions until almost nothing qualifies. Every extra confluence shrinks your sample, and several are often the same fact stated twice. Choose the two or three that do different jobs.
@end
@mistakes
- Starting on the 1-minute chart, then searching higher timeframes for support.
- Managing the trade on a lower timeframe than the plan, and being shaken out by noise.
- Letting the LTF overrule a clear HTF invalidation.
@takeaways
- HTF decides where and which way. LTF decides when and how much.
- Waiting for price to reach the HTF zone is most of the job.
- Two or three independent conditions beat eight overlapping ones.
@quiz
? A perfect-looking 1-minute setup forms, but price is in the middle of the 1-hour range, away from any zone. What does a top-down plan say?
* Wait, because the "where" condition is not met
- Take it, because the entry timeframe matters most :: Execution without location gives you patterns with no destination.
- Look for a 4-hour reason to support it :: That is starting from the answer.
> Location comes first. The same pattern at a marked zone is a different trade.
? Why can adding more confluences hurt?
* It leaves too few trades to judge, and many conditions overlap
- Each extra condition always lowers the win rate of the original setup :: They may raise it, but you will struggle to know with so few trades.
- Platforms limit how many you can draw :: Not the issue.
> A rule that triggers four times a year cannot be evaluated.
@sources ict-yt, murphy
`,
'ict-walkthrough': `
GOAL: Follow one illustrative trade from preparation to review, including the decisions that could have gone the other way.
This example is invented to show how the pieces connect. It works out because it was drawn to. Read it for the **process**.
@visual ict-walk
## Before the open
- **Structure:** the 1-hour chart is making higher highs and higher lows.
- **Draw:** the previous day high at 21,082. Cancelled if price closes below 20,970, the bottom of the 1-hour gap.
- **Interest:** a 1-hour gap from 20,970 to 20,985, just below the overnight low at 20,996.
- **Calendar:** no major release this morning.
## The decisions
**Price sweeps 20,996 and enters the gap.** Nothing to do yet. A touch is not an entry.
**A 5-minute candle closes above 21,028.** That is the shift, with displacement and a gap from 21,010 to 21,020. Now there is a plan: buy 21,020, stop 20,976, target 21,082.
**Check the numbers.** Risk is 44 points and reward is 62, or about **1:1.4**. On MNQ, 44 points is $88 per contract. With a $200 limit, the size is 2 contracts and the risk is $176 before fees.
Some traders would pass, because their rules need 1:2. That is a legitimate choice. The trade is only right or wrong relative to your own tested rules.
**Entry fills, price reaches 21,016, then moves up.** The target is reached at 21,082 for +62 points: $248 on 2 MNQ, before fees.
## Three ways it could have failed
1. **No return.** Price leaves from 21,046 without filling the order. No trade, and no chasing.
2. **Full loss.** Price falls through the gap and hits 20,976. Loss of $176 plus fees, exactly as planned.
3. **No shift.** Price keeps falling from the 1-hour gap. No trade, because the condition never happened.
A tested version of this plan would tell you how often each of these occurs. One example cannot.
@tool strategies | Log trades like this under one strategy, with the conditions saved as confluences, so you can compare them later.
@mistakes
- Judging a method by a handful of well-chosen charts, including this one.
- Skipping the arithmetic because the chart looks good.
- Forgetting to record the setups that never triggered.
@takeaways
- Context, condition, plan, numbers, then order. In that order.
- Know your response to each outcome before entry.
- One good example proves nothing. A log of fifty might.
@quiz
? In the example, what was the first moment a trade could be planned?
* After the candle closed above the last swing high
- When price touched the 1-hour gap :: The touch met the location condition only.
- When price first traded below the overnight low :: At that point it could have been a run lower.
> The plan required location first and a confirmed shift second.
? The trade risks 44 points to make 62. What win rate would be needed to break even, before costs?
* About 41.5%
- About 58.5% :: That is the loss rate it could survive.
- 50% :: That applies when risk and reward are equal.
> Risk ÷ (risk + reward) = 44 ÷ 106 = 41.5%.
@sources ict-yt, cme-mnq
`,
'ict-limits': `
GOAL: Understand what is unproven about these concepts, and design a fair test.
You have now seen every major ICT concept. Here is the balanced view.
## What can be said in favor
- It gives a consistent way to read price: levels, then reaction, then plan.
- Every setup has a clear invalidation point.
- Many ideas overlap with older, widely used concepts: failed breakouts, support turned resistance, gaps, session effects.
## What should make you careful
- **Little independent evidence.** While preparing this course we found no peer-reviewed research showing that these setups are profitable for the traders who use them.
- **Flexible definitions.** Which swing, which range, which gap? With enough choices, almost any chart can be explained afterwards.
- **Hindsight and selection.** Social media shows the setups that worked.
- **An unverified story.** Claims about a single price-delivery algorithm or deliberate manipulation cannot be checked with public data.
None of this shows the methods do not work. It means the burden of proof sits with your own data.
## A fair test in six steps
1. **Write one setup** with no judgment words. Replace "strong" with a number.
2. **Fix the market, timeframe and hours.**
3. **Decide the sample size first.** Fifty is a start. A hundred or more is better.
4. **Record every valid signal,** including the ugly ones and the ones you missed.
5. **Include costs** and realistic fills.
6. **Then test it on fresh data** you did not use to build the rules.
The [[edge-idea|strategy course]] covers each step.
@box example | From vague to testable
**Vague:** "Buy a good FVG after a sweep in discount."
**Testable:** "MNQ, 5-minute, 9:30 to 11:00 a.m. After a candle trades below the overnight low and closes back above it within three candles, wait for a close above the last swing high (two candles each side). Buy the top of the first bullish FVG that forms. Stop one tick below the sweep low. Target 2R. Cancel at 11:00."
@end
@tool simulator | Once you have your real win rate and payoff, the Monte Carlo tool shows the range of results those numbers can produce.
@mistakes
- Changing the rules halfway through the test.
- Stopping the test early because the first ten trades won.
- Deciding it "does not work" after a normal losing streak.
@takeaways
- Useful vocabulary, limited independent evidence.
- Vague words hide the problem. Numbers expose it.
- Test one setup on enough trades, then confirm it on new data.
@quiz
? Which rule is ready to be tested?
* "Enter at the top of the first 5-minute FVG after a close above the last swing high"
- "Enter as soon as price shows strong displacement away from an important price level" :: "Strong" has no definition.
- "Enter when smart money is accumulating" :: There is no way to observe that on a chart.
> Two people could apply the first rule and take the same trades.
? You tested 12 trades and 9 won. What is the best conclusion?
* The sample is too small to trust the 75% win rate
- The setup wins 75% of the time :: A setup that truly wins 60% would still show nine or more wins in twelve about 23% of the time.
- The setup is too good to be true, so it will fail :: Twelve trades cannot show that either.
> Small samples swing widely. Keep the rules fixed and keep collecting.
@sources ict-yt, bailey2, chague
`
  });
})();
