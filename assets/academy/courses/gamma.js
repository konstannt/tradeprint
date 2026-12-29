/* Tradeprint Academy · Gamma Exposure and Options Positioning */
(function () {
  const A = window.TPAcademy;
  const S = ['6,050', '6,040', '6,030', '6,020', '6,010', '6,000', '5,990', '5,980', '5,970', '5,960', '5,950'];
  const T = ['9:30', '10:30', '11:30', '12:30', '1:30', '2:30', '3:30'];

  A.figures({
    'gex-hedge-flow': { type: 'flow', title: 'One customer trade and the hedge behind it', tag: false, steps: [['Customer buys calls', 'They want upside.'], ['Dealer sells them', 'The dealer now loses if price rises.'], ['Dealer buys stock', 'Just enough to cancel the directional risk.'], ['Price moves', 'Delta changes, so the hedge is wrong again.'], ['Dealer adjusts', 'Buys or sells more to return to neutral.']] },
    'gex-hedge-table': { type: 'table', cls: 'is-num', title: 'A dealer who sold 100 calls (delta 0.50, gamma 0.05)', head: ['Stock price', 'Call delta', 'Shares needed', 'Shares held', 'Trade'], rows: [['$98', '0.40', '4,000', '5,000', 'Sell 1,000'], ['$99', '0.45', '4,500', '5,000', 'Sell 500'], { cells: ['**$100**', '**0.50**', '**5,000**', '**5,000**', 'None'], tone: 'hl' }, ['$101', '0.55', '5,500', '5,000', 'Buy 500'], ['$102', '0.60', '6,000', '5,000', 'Buy 1,000']], cap: 'Each row starts from the hedged position at $100. The dealer **buys after price rises and sells after it falls**. That is what being short gamma means. Gamma is held constant to keep the arithmetic simple.' },
    'gex-hedge-w': { type: 'widget', w: 'hedge', title: 'Try it: which way does the hedge trade?' },
    'gex-regimes': { type: 'grid', title: 'The same sequence of news, two hedging environments', items: [
      { type: 'line', title: 'Positive gamma', h: 210, y: { min: 5940, max: 6060 }, yf: 'num', xt: [], series: [{ name: 'Index', tone: 'a', d: [6000, 6008, 6002, 6011, 6004, 5996, 6003, 5998, 6007, 6001, 5995, 6002, 6006, 6000] }], cap: 'Dealers sell strength and buy weakness. Moves tend to be absorbed.' },
      { type: 'line', title: 'Negative gamma', h: 210, y: { min: 5940, max: 6060 }, yf: 'num', xt: [], series: [{ name: 'Index', tone: 'b', d: [6000, 6018, 6004, 6028, 6010, 5984, 6002, 5978, 6006, 5982, 5956, 5974, 5994, 5964] }], cap: 'Dealers buy strength and sell weakness. Moves tend to travel further.' }], cap: 'This shows the **theory**, simplified. Real days are driven by much more than hedging.' },
    'gex-formula': { type: 'flow', title: 'Building one strike: 10,000 calls at 6,000, index at 6,000', steps: [['Gamma', '0.002 delta per point, from a pricing model.'], ['× Open interest', '0.002 × 10,000 = 20.'], ['× Multiplier', '20 × 100 = 2,000 deltas per point.'], ['× Price', '2,000 × $6,000 = $12 million per point.'], ['× 1% move', '60 points × $12 million = $720 million.']] },
    'gex-assume': { type: 'grid', title: 'The same open interest under two assumptions ($ millions per 1% move)', items: [
      { type: 'bars', title: 'Assume dealers are long calls, short puts', f: v => `${v > 0 ? '+' : ''}${v}`, items: [['6,040', 100, 'ep'], ['6,020', 220, 'ep'], ['6,000', 80, 'ep'], ['5,980', -170, 'en'], ['5,960', -280, 'en'], ['5,940', -170, 'en']], cap: 'Net: **-220**. Reads as negative gamma.' },
      { type: 'bars', title: 'Assume the opposite', f: v => `${v > 0 ? '+' : ''}${v}`, items: [['6,040', -100, 'en'], ['6,020', -220, 'en'], ['6,000', -80, 'en'], ['5,980', 170, 'ep'], ['5,960', 280, 'ep'], ['5,940', 170, 'ep']], cap: 'Net: **+220**. Reads as positive gamma.' }], cap: 'Nothing about the market changed. Only the guess about who holds which side did.' },
    'gex-flip': { type: 'line', title: 'Estimated net gamma at different index prices', yf: v => `${v > 0 ? '+' : ''}${v}`, xf: 'num', xl: 'S&P 500 index price · vertical axis in $ billions per 1% move', dom: [5850, 6100], y: { min: -4, max: 4 }, series: [{ name: 'Net GEX', tone: 'a', fn: x => +(3.4 * Math.tanh((x - 5975) / 70)).toFixed(2) }], ann: [['xband', 5850, 5975, 'Negative gamma', 'en'], ['xband', 5975, 6100, 'Positive gamma', 'ep'], ['v', 5975, 'Flip 5,975', 'text', 20], ['n', 6020, 1.94, '1', 'r'], ['n', 5930, -1.92, '2', 'l']], notes: ['Index at 6,020: the model estimates that hedging would lean against moves.', 'A fall to 5,930 would put the same positions on the other side of the flip, where hedging would add to moves.'] },
    'gex-walls': { type: 'bars', title: 'Net gamma by strike, index near 6,010 ($ millions)', f: v => `${v > 0 ? '+' : ''}${v}`, items: [['6,100', 140, 'ep'], ['6,075', 210, 'ep'], ['6,050', 620, 'ep', 'Largest positive: "call wall"', 1], ['6,025', 260, 'ep'], ['6,000', 180, 'ep'], ['5,975', -60, 'en'], ['5,950', -210, 'en'], ['5,925', -150, 'en'], ['5,900', -540, 'en', '', 1], ['5,875', -120, 'en']], cap: 'The bar at 6,050 stands out above price and 5,900 stands out below it, the "put wall" in this convention. The names come from vendors. The bars rest on the assumptions in the previous lessons.' },
    'gex-wall-outcomes': { type: 'grid', title: 'Reaching a wall: two outcomes', items: [
      { type: 'candles', title: 'Stalls near it', axis: false, h: 220, c: '6010,6018,6006,6016 6016,6026,6014,6024 6024,6036,6022,6034 6034,6046,6032,6044 6044,6051,6040,6046 6046,6052,6041,6043 6043,6050,6038,6047 6047,6051,6040,6042 6042,6048,6036,6045', ann: [['line', 6050, '6,050', 'acc', null, null, 'left']], cap: 'Repeated tests, small progress. This is what hedging against the move would look like.' },
      { type: 'candles', title: 'Goes through', axis: false, h: 220, c: '6010,6018,6006,6016 6016,6026,6014,6024 6024,6036,6022,6034 6034,6046,6032,6044 6044,6051,6040,6046 6046,6058,6044,6056 6056,6068,6052,6066 6066,6072,6058,6061 6061,6078,6059,6076', ann: [['line', 6050, '6,050', 'acc', null, null, 'left']], cap: 'Other flows were larger. A wall is an estimate of hedging interest, not a barrier.' }] },
    'gex-vanna': { type: 'line', title: "A put's delta moves when volatility moves", yf: 'd2', xf: 'pct', xl: 'Implied volatility', dom: [10, 50], h: 240, series: [{ name: 'Delta of a put 5% below price, 30 days left', tone: 'b', fn: x => A.bs('put', 100, 95, 30, x / 100).delta }], ann: [['n', 20, A.bs('put', 100, 95, 30, 0.2).delta, '1'], ['n', 40, A.bs('put', 100, 95, 30, 0.4).delta, '2']], notes: ['At 20% volatility this put has a small negative delta.', 'At 40% volatility its delta is much more negative, although the stock has not moved. Anyone hedging it has to trade.'] },
    'gex-charm': { type: 'line', title: 'Delta drifts as expiration approaches, with price unchanged at 100', yf: 'd2', xl: 'Days passed out of 30', dom: [0, 29.5], h: 250, y: { min: 0, max: 1 }, series: [{ name: '97 call (in the money)', tone: 'a', fn: x => A.bs('call', 100, 97, 30 - x, 0.2).delta }, { name: '103 call (out of the money)', tone: 'b', fn: x => A.bs('call', 100, 103, 30 - x, 0.2).delta }], ann: [['n', 27.5, A.bs('call', 100, 97, 2.5, 0.2).delta, '1', 'l'], ['n', 27.5, A.bs('call', 100, 103, 2.5, 0.2).delta, '2', 'b']], notes: ['The in-the-money call moves toward a delta of 1.', 'The out-of-the-money call moves toward 0. Most of the change happens at the end, which is why the effect is discussed so much for same-day options.'] },
    'gex-heat': { type: 'heat', title: 'Exposure by strike and expiration ($ millions)', rows: S, cols: ['Today', 'Tue', 'Wed', 'Fri', 'Next Fri', 'Month end'], short: ['0d', '1d', '2d', '4d', '11d', '21d'], v: [[38, 22, 16, 64, 30, 72], [24, 12, 10, 36, 18, 30], [66, 30, 18, 52, 22, 34], [94, 41, 26, 70, 25, 40], [58, 26, 20, 48, 16, 26], [212, 74, 52, 160, 61, 148], [-22, -8, -4, -20, 10, 12], [-64, -28, -16, -48, -18, -20], [-41, -20, -14, -40, -16, -24], [-52, -26, -19, -58, -28, -36], [-118, -48, -36, -132, -64, -110]], tags: [[5, 0, 'largest']], tagName: 'Largest node', cap: 'Rows are strikes and columns are expirations. Read **across** 6,000: many expirations are concentrated there. Read **down** the first column: today has its own shape. Colors show sign, and strength shows size.' },
    'gex-king': { type: 'heat', title: 'A King Node with a gatekeeper on the way', rows: S, cols: T, v: [[42, 44, 46, 50, 48, 44, 40], [300, 312, 326, 335, 342, 330, 318], [62, 60, 58, 60, 56, 52, 50], [168, 172, 160, 131, 92, 70, 58], [40, 38, 36, 34, 30, 28, 26], [88, 84, 80, 72, 60, 52, 44], [-20, -18, -16, -14, -12, -10, -8], [-60, -56, -50, -44, -38, -30, -24], [-34, -30, -28, -24, -20, -16, -12], [-48, -44, -40, -34, -28, -22, -18], [-90, -84, -78, -70, -60, -48, -36]], price: [6004, 6012, 6019, 6018, 6024, 6033, 6039], tags: T.map((t, i) => [1, i, i ? '' : 'King']), tagName: 'King Node', cap: 'The largest exposure sits at 6,040 all day. The node at 6,020 stands between price and the King, so in Skylit terms it is a gatekeeper. Price stalls near it, the node fades after 12:30, and price moves on. It could just as easily have turned back.' },
    'gex-floors': { type: 'candles', title: 'A session between a floor and a ceiling', h: 310, prec: 0, c: '6004,6012,5998,6010 6010,6022,6006,6019 6019,6031,6016,6028 6028,6041,6024,6034 6034,6039,6022,6025 6025,6028,6008,6011 6011,6014,5992,5996 5996,6001,5981,5992 5992,6006,5988,6004 6004,6018,6001,6015 6015,6027,6012,6024 6024,6038,6020,6035 6035,6040,6026,6029', ann: [['line', 6040, 'Ceiling 6,040', 'en', null, null, 'left'], ['line', 5980, 'Floor 5,980', 'ep', null, null, 'leftb'], ['n', 3, 6041, '1'], ['n', 7, 5981, '2', 'b']], notes: ['Price reaches the large node above and turns away.', 'Price reaches the large node below and turns back up. A tidy day like this is the exception, so do not expect the edges to hold to the point.'] },
    'gex-rolls': { type: 'grid', cols: 2, title: 'Four ways the boundaries can move', items: [
      { type: 'line', title: 'Ceiling rolls up', h: 190, y: { min: 5970, max: 6070 }, yf: 'num', xt: [], series: [{ name: 'Price', tone: 'mute', d: [6000, 6008, 6016, 6022, 6018, 6026, 6034, 6040, 6046] }, { name: 'Ceiling', tone: 'b', step: true, d: [6030, 6030, 6030, 6030, 6030, 6060, 6060, 6060, 6060] }], cap: 'The large node above moves from 6,030 to 6,060. Room above has increased.' },
      { type: 'line', title: 'Ceiling rolls down', h: 190, y: { min: 5970, max: 6070 }, yf: 'num', xt: [], series: [{ name: 'Price', tone: 'mute', d: [6020, 6030, 6038, 6034, 6026, 6022, 6016, 6018, 6012] }, { name: 'Ceiling', tone: 'b', step: true, d: [6060, 6060, 6060, 6060, 6030, 6030, 6030, 6030, 6030] }], cap: 'The upper boundary drops from 6,060 to 6,030. The expected range narrows from above.' },
      { type: 'line', title: 'Floor rolls up', h: 190, y: { min: 5970, max: 6070 }, yf: 'num', xt: [], series: [{ name: 'Price', tone: 'mute', d: [6000, 6006, 6014, 6022, 6030, 6026, 6034, 6040, 6038] }, { name: 'Floor', tone: 'a', step: true, d: [5980, 5980, 5980, 5980, 6010, 6010, 6010, 6010, 6010] }], cap: 'The large node below follows price from 5,980 to 6,010.' },
      { type: 'line', title: 'Floor rolls down', h: 190, y: { min: 5970, max: 6070 }, yf: 'num', xt: [], series: [{ name: 'Price', tone: 'mute', d: [6040, 6034, 6026, 6020, 6014, 6016, 6004, 5998, 5992] }, { name: 'Floor', tone: 'a', step: true, d: [6010, 6010, 6010, 6010, 5980, 5980, 5980, 5980, 5980] }], cap: 'The lower boundary drops from 6,010 to 5,980. Less estimated support nearby.' }] },
    'gex-session': { type: 'heat', title: 'One day of changing exposure', rows: S, cols: T, v: [[30, 32, 40, 62, 104, 160, 210], [52, 50, 54, 70, 96, 118, 122], [180, 176, 150, 120, 84, 60, 40], [70, 68, 62, 54, 44, 36, 28], [50, 48, 44, 40, 32, 26, 20], [240, 232, 206, 168, 120, 74, 38], [-12, -12, -10, -8, -8, -6, -4], [-70, -66, -58, -46, -36, -26, -16], [-30, -28, -24, -20, -16, -12, -8], [-44, -40, -34, -28, -22, -16, -10], [-126, -112, -90, -66, -46, -30, -18]], price: [6002, 6009, 6016, 6028, 6034, 6041, 6047], tags: [[5, 0, ''], [5, 1, ''], [5, 2, ''], [5, 3, ''], [5, 4, ''], [0, 5, ''], [0, 6, '']], tagName: 'Largest node at that time', cap: 'In the morning the largest node is 6,000. By 2:30 it has faded and 6,050 has grown to replace it. A plan built on the 9:30 map would have been out of date by lunch.' },
    'gex-price': { type: 'grid', title: 'Same floor, two reactions', items: [
      { type: 'candles', title: 'Accepted as support', axis: false, h: 230, c: '6030,6034,6018,6020 6020,6024,6006,6008 6008,6012,5992,5996 5996,6000,5976,5988 5988,5996,5982,5994 5994,6012,5990,6010 6010,6014,5998,6002 6002,6024,6000,6022', ann: [['line', 5980, 'Floor', 'ep', null, null, 'leftb'], ['n', 3, 5976, '1', 'b'], ['n', 5, 6012, '2']], cap: '1: price dips through and closes back above. 2: it breaks the last small high. Now there is a reason and a stop.' },
      { type: 'candles', title: 'Rejected', axis: false, h: 230, c: '6030,6034,6018,6020 6020,6024,6006,6008 6008,6012,5992,5996 5996,6000,5976,5978 5978,5988,5970,5974 5974,5979,5956,5960 5960,5966,5946,5950 5950,5958,5936,5940', ann: [['line', 5980, 'Floor', 'ep', null, null, 'leftb'], ['n', 3, 5976, '1', 'l']], cap: '1: price closes below, the retest fails and it keeps falling. A buyer who acted on the level alone is trapped.' }] },
    'gex-evidence': { type: 'table', title: 'What published work supports', tag: false, head: ['Source', 'What it examined', 'What it found'], rows: [['Baltussen, Da, Lammers and Martens (2021)', 'Intraday returns on more than 60 futures, 1974 to 2020', 'Returns earlier in the day help predict the last half hour, and the paper links this to hedging of short gamma. The effect reverses over the following days.'], ['Cboe (2023)', 'Market maker positions in same-day SPX options', 'Average net gamma was only 0.04% to 0.17% of daily S&P futures liquidity, because customer flow was balanced.'], ['Cboe (2025)', 'The same question with newer data', 'Net hedging from same-day options was still minor: at most about 0.2% of daily liquidity.']] }
  });

  A.define('gamma', {
'gex-why': `
GOAL: Explain why option dealers trade the underlying, and what "delta neutral" means.
When you buy an option, someone sells it to you. Often that is a **market maker**, also called a dealer: a firm that quotes both sides all day. Dealers do not want to bet on direction. They want to earn the difference between buying and selling prices thousands of times.
To do that, they remove the directional risk each trade leaves behind.
@visual gex-hedge-flow
## Delta hedging, with numbers
**Delta** is how much an option moves for a $1 move in the stock. A call with a delta of 0.50 behaves like 50 shares per contract.
A dealer sells 100 calls with a delta of 0.50. They are now short the equivalent of 100 × 100 × 0.50 = 5,000 shares. To cancel that, they **buy 5,000 shares**. If the stock rises a little, the loss on the calls and the gain on the shares roughly offset. That state is **delta neutral**.
In index options, dealers usually hedge with futures such as ES instead of buying hundreds of stocks.
## Why you should care
The hedge is a real order in the market you trade. It happens because of a rule, not an opinion. If you could estimate when and which way those orders will come, you would know something about the flow. That is the entire idea behind gamma exposure analysis.
@box note | Established and estimated
Delta hedging is standard practice and is covered in every options textbook. **How much** hedging will happen today, and in which direction, is not published anywhere. From here on, keep asking whether you are reading about mechanics or an estimate.
@end
@mistakes
- Thinking dealers are betting against you. Most aim to have no directional view.
- Assuming every option trade involves a dealer. Customers also trade with each other.
- Forgetting that dealers combine thousands of positions, so many hedges cancel out.
@takeaways
- Dealers hedge to stay neutral and earn the spread.
- A hedge creates real orders in the underlying.
- The practice is certain. The size and direction on a given day are estimated.
@quiz
? A dealer sells 200 calls with a delta of 0.30. What is the initial hedge?
* Buy 6,000 shares
- Sell 6,000 shares :: Short calls lose when price rises, so the hedge has to gain when price rises.
- Buy 20,000 shares :: That ignores delta and hedges as if it were 1.00.
> 200 × 100 × 0.30 = 6,000 share equivalents. Selling calls makes the dealer short, so they buy.
? What is the goal of delta hedging?
* To remove most of the risk from small moves in the underlying
- To earn a profit by predicting the next direction of the market :: The hedge exists to avoid that bet.
- To push price toward a strike :: Any effect on price is a by-product.
> Neutral means small price changes have little effect on the total position.
@sources hull, bs73, oic-hedge
`,
'gex-primer': `
GOAL: Understand why a dealer's hedge must keep changing, and how gamma controls it.
A hedge is right for one moment. When price moves, the option's delta changes, and the hedge no longer matches. **Gamma** measures how quickly that happens: the change in delta for a $1 move.
@visual gex-hedge-table
## Long gamma and short gamma
- **Buying** any option, call or put, makes you **long gamma**.
- **Selling** any option makes you **short gamma**.
This is where many people go wrong. The sign of gamma does not depend on call or put. It depends on whether you bought or sold.
| Position | When price rises, the hedger | When price falls, the hedger |
| --- | --- | --- |
| Long gamma | Sells | Buys |
| Short gamma | Buys | Sells |
@visual gex-hedge-w
## Where gamma is largest
Gamma is highest for options **near the current price** and **close to expiration**. A same-day option at the money can go from a delta of 0.50 to 0.80 on a small move. A six-month option barely changes. So the location and expiration date of open positions matter as much as their number. See [[opt-gamma|gamma in the options course]].
@mistakes
- Believing calls have positive gamma and puts have negative gamma. Both are positive for the buyer.
- Ignoring expiration. The same strike can matter a lot today and very little next month.
- Assuming dealers re-hedge on every tick. They choose how often, because each adjustment costs money.
@takeaways
- Gamma is the speed at which a hedge goes out of date.
- Long gamma hedgers sell strength and buy weakness. Short gamma hedgers do the reverse.
- Near the money and near expiration is where it matters most.
@quiz
? A dealer has bought a large number of puts from customers and hedges them. What is the dealer's gamma?
* Positive, because the dealer bought options
- Negative, because they are puts :: The option type does not set the sign. Buying does.
- Zero, because the position has been fully hedged :: Hedging with shares removes delta, not gamma.
> Any long option position is long gamma.
? Which option has the most gamma?
* An at-the-money option expiring today
- An at-the-money option expiring in one year :: Its delta changes slowly because there is a lot of time left.
- A deep in-the-money option expiring today :: Its delta is already near 1, so there is little left to change.
> Gamma concentrates near the strike as expiration approaches.
@sources hull, oic-greeks, cboe-0dte
`,
'gex-regimes': `
GOAL: Describe how hedging may dampen or amplify moves, and keep the conclusion in proportion.
Now combine many dealers and many strikes. If dealers as a group are **long gamma**, their hedges lean against price. If they are **short gamma**, their hedges push in the same direction as price.
@visual gex-regimes
| | Positive gamma | Negative gamma |
| --- | --- | --- |
| Dealer hedge after a rally | Sell | Buy |
| Dealer hedge after a drop | Buy | Sell |
| Expected effect | Dampens moves | Amplifies moves |
| Often described as | Mean-reverting, narrow ranges | Trending, wide ranges, faster moves |
| Common setting | Calm markets | Stressed markets |
## What it does not say
Positive gamma does **not** mean "price goes up." Negative gamma does **not** mean "price goes down." Both describe the **size and character** of movement. In a negative gamma environment, a rally can be amplified just as easily as a decline.
## Cause or coincidence?
Calm markets tend to have positive estimated gamma, and falling markets tend to have negative. So when a study finds that volatility is higher in negative gamma, part of the link may simply be that both appear when markets fall. Good research tries to separate the two. Many social media charts do not.
@box scenario | Using a regime sensibly
Estimated gamma is strongly negative this morning. That is not a reason to short. It is a reason to expect a wider range: use a wider stop with a smaller size, be careful about fading strong moves, and do not expect the first pullback to hold just because it did last week.
@end
@mistakes
- Treating a regime label as a direction.
- Ignoring a real catalyst. A surprise from the Fed overwhelms hedging flows.
- Using a regime reading from last night as if it were current.
@takeaways
- Positive gamma: hedging leans against moves. Negative gamma: hedging adds to them.
- It speaks to volatility, not direction.
- Correlation between gamma and calm markets is not proof of cause.
@quiz
? Estimated dealer gamma is negative and the market starts to rally. What does the theory predict about hedging?
* Dealers buy, which can add to the rally
- Dealers sell, which stops the rally :: That is the positive gamma case.
- The rally must fail, because negative gamma is bearish :: Negative gamma has no direction.
> Short gamma hedgers buy as price rises.
? Which adjustment follows most sensibly from a negative gamma reading?
* Plan for larger swings, with smaller size and wider stops
- Take only short trades :: The regime does not give a direction.
- Use tighter stops, because moves are likely to be small :: The theory predicts larger moves.
> The useful information is about expected movement.
@sources balt, cboe-0dte, sg-gex
`,
'gex-calc': `
GOAL: Calculate gamma exposure for one strike, and know what each input assumes.
**Gamma exposure (GEX)** estimates how many dollars of the underlying dealers would need to trade for a given move, in order to stay hedged.
A common version for one strike is:
**GEX = gamma × open interest × 100 × price × (price × 1%)**
The result is dollars per 1% move. Some providers report per $1 or per point instead, so numbers from two tools may not be comparable.
@visual gex-formula
## Adding up the strikes
Do the same for every strike and expiration, give calls and puts a **sign**, and add them together. That gives a net number for the whole market. The sign is the difficult part, and the [[gex-assume|next lesson]] is about it.
## What each input assumes
| Input | Where it comes from | Weak point |
| --- | --- | --- |
| Gamma | A pricing model such as Black-Scholes | Depends on the volatility and rate used |
| Open interest | Published once a day by the clearinghouse | Misses positions opened and closed today |
| Multiplier | Contract terms | None: it is a fact |
| Price | The market | Changes all the time, so GEX does too |
| Sign | **An assumption** | Nobody outside the firms can verify it |
## Volume-based versions
Because open interest is a day old, some tools add today's volume and try to classify each trade as bought or sold. That makes the figure more current, and adds another estimate on top.
@box warn | Bigger is not automatically meaningful
"$3 billion of GEX" sounds huge. Compare it with the market: S&P 500 futures alone regularly trade hundreds of billions of dollars in notional value per day. Scale matters.
@end
@mistakes
- Comparing GEX figures from two providers without checking units.
- Treating the output as data. It is a model result.
- Forgetting that gamma itself changes when price or volatility moves.
@takeaways
- GEX = gamma × open interest × multiplier × price, scaled to a move.
- Most inputs are solid. The sign is assumed.
- Check the units before you compare anything.
@quiz
? Gamma is 0.001, open interest is 5,000 and the multiplier is 100. How many deltas change per point?
* 500
- 5 :: That leaves out the 100 multiplier.
- 50,000 :: That is too large by a factor of 100.
> 0.001 × 5,000 × 100 = 500.
? Which input is a fact and not an estimate?
* The contract multiplier
- Gamma :: It comes from a model.
- The sign of the dealer :: It is an assumption.
> The multiplier is written in the contract specification.
@sources hull, sg-gex, cboe-0dte
`,
'gex-assume': `
GOAL: Identify the assumption that drives every aggregate GEX chart.
To give exposure a sign, you must know whether dealers **bought** or **sold** each contract. That information is not public. Open interest tells you a contract exists. It does not tell you who is on which side.
## The common shortcut
A simple and widely used rule says:
- Customers mostly **sell calls** (covered calls), so dealers are **long** calls: positive gamma.
- Customers mostly **buy puts** (protection), so dealers are **short** puts: negative gamma.
For S&P 500 index options, this has some logic, since many institutions do exactly these things. For a popular stock where individuals are buying calls, it can be **backwards**.
@visual gex-assume
## Better estimates are still estimates
Some providers classify individual trades by whether they occurred at the bid or the ask, or use exchange data on customer and firm activity. This can improve the estimate. Problems remain:
- A trade in the middle of the spread is ambiguous.
- Spreads and multi-leg orders look like several unrelated trades.
- Customers sometimes trade with other customers.
- A dealer's offsetting positions in other products are invisible.
## Why two good tools disagree
Differences in signs, expirations included, volatility inputs, update frequency and units can produce opposite maps of the same market. Neither has to be broken.
@box method | One question to ask any provider
"How do you decide whether dealers are long or short each contract?" A clear answer is a good sign. "It is proprietary" is common, and means you cannot check the most important input.
@end
@mistakes
- Assuming all GEX charts use the same rule.
- Applying an index assumption to single stocks.
- Being more certain than the model is.
@takeaways
- Dealer positioning is inferred, not reported.
- The common shortcut suits index options better than single stocks.
- When tools disagree, assumptions are the usual reason.
@quiz
? What does open interest tell you about dealers?
* Only how many contracts exist, not which side dealers hold
- That dealers are short every open contract :: Dealers can be on either side, or on neither.
- That dealers bought all of the calls and sold all of the puts :: That is the common assumption, not a fact in the data.
> Each open contract has one long and one short. Open interest does not name them.
? Individual traders are buying huge amounts of calls in one stock. How reliable is the "dealers are long calls" shortcut there?
* Poor, since dealers are probably short many of those calls
- Fully reliable, since the rule always applies :: It is a generalization that fits index options better.
- Irrelevant, since dealers are not required to hedge single stocks :: They do.
> When customers are the buyers, dealers are more likely to be the sellers.
@sources sg-gex, cboe-0dte2, sec-2021
`,
'gex-flip': `
GOAL: Read a gamma flip level and avoid treating it as a precise line.
Because gamma depends on where price is, the same set of positions can produce positive net gamma at one price and negative at another. The estimated crossing point is the **gamma flip**, also called zero gamma.
@visual gex-flip
## How it is found
The model reprices every option at many hypothetical index levels, adds up net gamma at each, and marks where the total crosses zero. All the assumptions from the last two lessons are included.
## How traders use it
- **Above the flip:** expect hedging to dampen moves. Ranges and mean reversion may work better.
- **Below the flip:** expect hedging to add to moves. Give trades more room, or use less size.
- **Near the flip:** the regime is uncertain. This is the least informative place to have a strong opinion.
@box example | A sensible sentence
"Index at 6,020, estimated flip 5,975. While we hold above it, I will be careful about chasing breakouts. If we trade below it, I will cut size by half and stop fading drops." This uses the level to adjust **behavior**, not to choose a direction.
@end
@box fail | False precision
A tool may display a flip of 5,974.62. The inputs do not support that accuracy. A small change in volatility or in the sign assumption can shift it by dozens of points. Think of a zone. It also moves during the day as positions and time change.
@end
@mistakes
- Buying because price crossed above the flip.
- Expecting behavior to change exactly at the line.
- Using a level calculated before the open without checking for an update.
@takeaways
- The flip is where estimated net gamma changes sign.
- It is a zone with wide error, not a line.
- Use it to adjust size and expectations.
@quiz
? What does crossing below the gamma flip suggest under the model?
* Hedging may start to add to price moves
- Price will keep falling until the session ends :: The flip concerns the character of moves, not direction.
- Dealers stop hedging :: They continue. The direction of their hedges changes.
> Below the flip, estimated net gamma is negative.
? Two providers show flips 40 points apart. What is the best response?
* Treat the area between them as uncertain
- Average the two of them to find the exact level :: An average of two estimates is still an estimate.
- Assume that the newer tool is right :: Age does not tell you about its assumptions.
> The gap itself shows how uncertain the figure is.
@sources sg-gex, sg-levels
`,
'gex-walls': `
GOAL: Understand what a gamma wall is, where the names come from, and what may happen near one.
A **gamma wall** is a strike where estimated exposure is much larger than at the strikes around it.
@visual gex-walls
## Terminology
**Call wall** and **put wall** were popularized by the data provider SpotGamma. It defines them as the strikes with the largest net call gamma and the largest net put gamma. Other vendors use other names and other calculations. Nothing in finance textbooks is officially called a gamma wall.
## Why price might react
Suppose dealers really are long a large number of calls at 6,050. As price rises toward it, their delta grows and they sell futures to stay neutral. That selling leans against the rally. Near expiration the effect can be stronger, because gamma near the strike is larger. This is one explanation for **pinning**, where price stays close to a heavily traded strike into the close.
If the assumption is wrong and dealers are short those calls, they **buy** as price rises. The same strike then speeds the move up.
@visual gex-wall-outcomes
@box scenario | A wall and a round number
The call wall is at 6,050 and price stalls there. Was it hedging? Also at 6,050: a round number, yesterday's high, and plenty of resting orders. Several explanations fit. You cannot isolate one from the chart, so do not claim you can.
@end
@mistakes
- Shorting a wall blindly. Strong markets break them, and a new wall forms higher.
- Assuming a wall has the same meaning at every provider.
- Ignoring the expiration date. If most of the wall expires today, it is gone tomorrow.
@takeaways
- A wall is a strike with outsized estimated exposure.
- The names and exact definitions belong to vendors.
- It can slow price, speed it up or do nothing.
@quiz
? Under the common assumption that dealers are long the calls at a wall above price, what do they do as price rises toward it?
* Sell the underlying
- Buy the underlying :: That would be the hedge if they were short the calls.
- Close the calls :: Hedging does not require closing the options.
> Long calls gain delta as price rises, so dealers sell to stay neutral.
? Most of today's largest wall is in options that expire at 4:00 p.m. What about tomorrow?
* That exposure disappears, and the map has to be read again
- The wall stays in place until price finally trades through it :: Expired options need no hedging.
- It doubles, because dealers roll everything :: Nothing says positions are renewed at the same strike.
> Exposure belongs to open contracts. When they expire, it ends.
@sources sg-call, sg-levels, hull
`,
'gex-vex': `
GOAL: Explain vanna, and how VEX extends the idea of GEX to changes in volatility.
An option's delta changes when price moves. That is gamma. It also changes when **implied volatility** moves. That is **vanna**.
@visual gex-vanna
**VEX**, or vanna exposure, applies the same accounting: how much would dealers need to trade if implied volatility changed? Some providers use the letters VEX for *vega* exposure instead. Vega concerns the option's **value**, not its delta. Check which one your tool means.
## An example with numbers
Dealers are short 1,000 puts below the market, each with a delta of -0.20. Being short a put means positive delta, so they hold **+20,000** share equivalents and hedge by **selling 20,000**.
Implied volatility falls. The put's delta shrinks to -0.15, although price has not moved. The dealers now need a hedge of only 15,000, so they **buy back 5,000**.
In reverse: if volatility jumps, those puts gain delta, and the same dealers must **sell more**.
## Why traders talk about it
After a feared event passes quietly, implied volatility often falls. If dealers are short many puts, falling volatility means buying. Traders call this a **vanna rally**. The mechanism is real. Whether it caused a particular rally is nearly impossible to prove, because relief itself also makes people buy.
## GEX and VEX together
| | GEX | VEX (vanna) |
| --- | --- | --- |
| Trigger | Price moves | Implied volatility moves |
| Most relevant for | Short-dated, near the money | Longer-dated, away from the money |
| Often used for | Intraday levels | Multi-day context, volatile days |
Skylit's guide, for example, suggests GEX for the day's levels and VEX for multi-day bias and volatile days. That is the vendor's guidance, not an established rule.
@mistakes
- Mixing up vanna exposure with vega exposure.
- Explaining every rise as a vanna rally afterwards.
- Forgetting that VEX rests on the same guess about dealer positions.
@takeaways
- Vanna is the change in delta when implied volatility changes.
- VEX estimates the hedging this would require.
- The mechanism is standard. The size and sign are model-based.
@quiz
? Dealers are short out-of-the-money puts and implied volatility falls sharply. Price is unchanged. What happens to their hedge?
* They buy back part of their short hedge
- They sell more :: That would follow a rise in volatility.
- Nothing at all, because price did not move :: Delta also depends on volatility.
> The puts lose delta, so a smaller short hedge is needed.
? What should you check first when a platform shows "VEX"?
* Whether it means vanna or vega exposure
- Whether it is above 50 :: There is no universal scale.
- Whether it matches the current VIX level :: They measure different things.
> The abbreviation is not standardized.
@sources hull, sky-guide, oic-vega
`,
'gex-charm': `
GOAL: Explain charm, and why time alone can create hedging flows.
Hold price and volatility still and let the clock run. Delta still changes. That drift is **charm**, or delta decay.
@visual gex-charm
Out-of-the-money options lose delta as time passes, because they are running out of time to matter. In-the-money options gain it, because they are becoming certain to be exercised. A hedger has to adjust for both.
## The supportive story, and its limits
If dealers are short out-of-the-money puts, they hold short futures as a hedge. As each day passes with price steady, those puts lose delta and the dealers buy back some of that hedge. Traders use this to explain slow upward drifts into expiration. It depends on the assumption that dealers are short those puts, and on nothing larger happening.
## Same-day options
**0DTE** options compress everything into hours. Gamma and charm are extreme near the strike, and the entire position is gone at the close. Cboe reports that same-day contracts have become more than half of SPX option volume.
It is tempting to conclude that 0DTE hedging runs the market. Cboe's own studies suggest otherwise. In 2023 it measured average net market maker gamma from these options at **0.04% to 0.17%** of daily S&P futures liquidity, because customers buy and sell in roughly equal amounts. More on this in [[gex-evidence|what the research says]].
## Expiration dates
Large expirations, such as the third Friday of March, June, September and December, remove a big block of positions at once. Traders often expect different behavior afterwards. The removal is a fact. The size and direction of any effect are not reliable.
@mistakes
- Confusing volume with net exposure. A million contracts bought and a million sold can leave dealers nearly flat.
- Expecting charm flows to dominate on a news day.
- Holding same-day levels as if they applied to tomorrow.
@takeaways
- Charm is the change in delta from time passing.
- It is strongest near expiration.
- High 0DTE volume does not mean high net dealer exposure.
@quiz
? Price and volatility do not change. What happens to the delta of an out-of-the-money call as expiration nears?
* It falls toward zero
- It rises toward one :: That is an in-the-money call.
- It stays the same :: Time alone changes delta.
> With less time, it is less likely to finish in the money.
? Same-day options are more than half of SPX volume. Why might their net hedging impact still be small?
* Customer buying and selling largely offset each other
- Dealers are not allowed to hedge options that expire today :: They hedge them actively.
- Same-day options have no gamma :: They have the most, near the strike.
> Dealers only need to hedge the difference between the two sides.
@sources cboe-0dte, cboe-0dte2, sg-gex
`,
'gex-heatmaps': `
GOAL: Read an exposure heatmap one dimension at a time.
A positioning heatmap shows estimated exposure as a grid. One axis is **strike**. The other is either **expiration** or **time of day**. Color shows the sign, and intensity shows the size.
@visual gex-heat
## Read it in this order
1. **What is measured?** GEX or VEX, and in what units.
2. **What is the other axis?** Expirations, or snapshots through the day.
3. **Where is price now?** Find the row nearest the current price.
4. **What stands out above and below?** Only a few cells matter. Ignore the pale ones.
5. **Is the column relevant?** A large node expiring in three weeks acts differently from one expiring today.
## Color is a choice
There is no standard. One provider may use yellow for positive and purple for negative, and another green and red. Tradeprint's illustrations use indigo and orange. Always read the legend, and be wary of green and red: they suggest "up" and "down," which is not what exposure means.
## Intensity can mislead
Many tools scale colors relative to the largest value **currently on screen**. On a quiet day, a small node can look as bright as a huge one did yesterday. Look at the number, not only the color.
@box note | Terms you will meet
The words used for features of these maps, such as nodes, King Nodes, gatekeepers, floors and ceilings, come from software providers and their communities. In this course they are labeled **vendor-specific**.
@end
@mistakes
- Reading color as direction.
- Comparing brightness between days without checking values.
- Reacting to every cell. A useful map has three to five features worth noting.
@takeaways
- Know the measure, the axes and the units first.
- Look for a few outliers near price.
- Brightness is relative. Numbers are not.
@quiz
? A heatmap cell is bright and negative at a strike above price. What do you know?
* The model estimates large negative exposure at that strike
- Price will fall from there :: Sign describes hedging, not direction.
- Customers are bearish at that strike and expect it to hold :: The map estimates dealer exposure and does not show anyone's opinion.
> A cell reports size and sign under the provider's assumptions.
? Why might a small node look very bright today?
* Colors are often scaled to the largest value on the screen
- Small nodes are always displayed brighter :: There is no such convention.
- Brightness usually shows how recently the last trade occurred :: Usually it shows size.
> If everything is small, the largest of the small values gets the strongest color.
@sources sky-read, sky-guide, sg-gex
`,
'gex-king': `
GOAL: Define King Node and gatekeeper as their provider does, and use them with care.
These terms come from **Skylit**, whose Heatseeker tool popularized them. They are not standard financial terminology.
- **King Node:** the strike with the largest **absolute** exposure on the board, positive or negative.
- **Gatekeeper:** a large node **between** current price and the King Node.
@visual gex-king
## How they are interpreted
Skylit describes the King as the center of gravity of the map: price may be drawn to it, and stay near it into the close. A gatekeeper decides how easily price can get there. If it holds, price tends to stay where it is. If price passes it, the way to the next node is described as open.
Areas with little exposure are called **air pockets**. The idea is that price can move through them quickly, because little hedging stands in the way.
## Questions to ask before relying on it
- Is the King **much** larger than the second largest node, or only slightly?
- Is it positive or negative? The provider's own material describes different behavior for each.
- Does it expire today?
- How far away is it compared with a normal day's range?
- Has it been growing or shrinking?
@box fail | A magnet that does not pull
The King can sit 80 points away all day while price goes nowhere near it. It can also change: a new strike grows, and the old target means nothing by lunch. If you count only the days when price reached it, it will look magical. Count every day.
@end
@mistakes
- Setting a target at the King Node with no reason from price itself.
- Assuming the biggest node must be support or resistance. Its sign and location matter.
- Presenting these terms as if every trader used them.
@takeaways
- King Node and gatekeeper are Skylit terms.
- The King is the largest absolute exposure. The gatekeeper stands in the way.
- Size, sign, expiration and distance all matter before you use it.
@quiz
? Exposure is +$180M at 6,020 and -$260M at 5,950. Which is the King Node under Skylit's definition?
* 5,950
- 6,020 :: It is positive, but smaller in absolute size.
- Neither, because one is negative :: The definition uses absolute size, so sign does not matter.
> The largest absolute value is 260.
? Price is 6,000, the King is 6,050, and there is a large node at 6,025. What is 6,025 called?
* A gatekeeper
- An air pocket :: That is an area with little exposure.
- A floor :: A floor is below price.
> It is a prominent node between price and the King.
@sources sky-read, sky-guide, sky-life
`,
'gex-floors': `
GOAL: Identify floors and ceilings on a map, and understand how providers differ.
In heatmap language:
- A **floor** is a large node **below** price that may slow a decline.
- A **ceiling** is a large node **above** price that may slow a rise.
Skylit's material adds a useful detail: the strongest floor is the **largest** node below price, not the nearest one.
@visual gex-floors
## The expected mechanism
At a floor, the assumption is that hedging produces buying as price falls into it. At a ceiling, it is assumed to produce selling as price rises. Both depend on the sign being right.
## Providers do not agree
This is where it pays to read carefully:
- Under SpotGamma's convention, the call wall above price is a **positive** gamma concentration that acts as resistance, and the put wall below holds large put gamma and acts as support.
- Skylit's articles describe a common case where **positive** exposure below price acts as the floor and **negative** exposure above acts as the ceiling.
They define things differently and use different models. If you switch tools without relearning the vocabulary, you can read a map exactly backwards.
## Range days and trend days
Floors and ceilings are most useful when the environment is calm. Price moves between them, and the edges offer locations with clear invalidation. When price leaves the band and exposure outside it is thin, the same map says the opposite: nothing nearby is expected to slow it.
@box fail | It was a floor until it was not
A floor failed in the morning and price fell another 60 points. That is not a broken tool. It is an estimate that other sellers outweighed. This is why every trade at a floor needs a stop below it.
@end
@mistakes
- Marking the nearest node instead of the largest.
- Carrying one provider's rules over to another's map.
- Buying a floor with no stop because "dealers will defend it." Nobody has to.
@takeaways
- Floor: large node below. Ceiling: large node above.
- Providers define the signs differently. Learn your tool's version.
- They suit calm, range-bound conditions best.
@quiz
? Below price there is a small node 10 points away and a very large node 35 points away. Which is the main floor in Skylit's description?
* The large node 35 points away
- The nearest one :: The provider's guidance is to use size, not distance.
- Both of them equally :: Size separates them.
> The strongest floor is described as the largest node below price.
? You move from one provider to another. What should you do first?
* Learn how the new tool defines signs, floors and ceilings
- Use the same rules as before, since GEX is a standardized measure :: It is not. Definitions and signs differ.
- Invert everything :: Not every provider is reversed. Read the documentation.
> The vocabulary overlaps while the definitions do not.
@sources sky-read, sg-levels, sg-call
`,
'gex-rolls': `
GOAL: Recognize the four kinds of roll and interpret them without overreaching.
Floors and ceilings move. When the dominant node above or below price shifts to a different strike, traders say it has **rolled**.
@visual gex-rolls
| Movement | What changed | Common interpretation |
| --- | --- | --- |
| **Ceiling rolls up** | Largest node above moved higher | More room above, often read as constructive |
| **Ceiling rolls down** | Largest node above moved lower | Less room above, often read as cautious |
| **Floor rolls up** | Largest node below moved higher | Estimated support is following price up |
| **Floor rolls down** | Largest node below moved lower | Less support nearby, downside opening |
Two together are clearer than one. Floor **and** ceiling rolling up suggests the whole band is shifting higher. Ceiling down and floor up means the range is being squeezed.
@box note | A note on sources
"Roll-up" and "roll-down" are common among traders who use heatmaps. When we prepared this course, the public Skylit glossary and guides we checked said that floors and ceilings change through the day, but gave no formal definition of these four terms. SpotGamma makes a similar point about its call wall, noting that an upward shift from one day to the next is often a bullish sign. Treat this lesson as describing common usage, not an official standard.
@end
## Cause or effect?
Often the roll **follows** price. Price rises, traders buy higher strikes, and the ceiling moves. In that case the roll confirms what you can already see. It is more interesting when it happens **before** price moves, or when it disagrees with price.
@box fail | Flicker
When two nodes are nearly equal, a small change makes the "largest" one switch back and forth. That is not a roll. Require the new node to be clearly larger, and to stay that way through several updates.
@end
@mistakes
- Trading each flicker as a signal.
- Treating a roll-up as a buy signal when price is already at the new ceiling.
- Forgetting that expiring positions can make a node vanish without anyone changing their mind.
@takeaways
- A roll is a shift of the dominant node to a new strike.
- Read floor and ceiling together.
- Ask whether it led price or followed it.
@quiz
? The largest node above price moves from 6,050 to 6,080 and stays there. What is this called?
* Ceiling roll-up
- Floor roll-up :: The floor is below price.
- Ceiling roll-down :: The strike moved higher, not lower.
> The upper boundary moved to a higher strike.
? The ceiling switches between 6,040 and 6,050 every few minutes. What is the most sensible reading?
* The two nodes are similar in size, so there is no clear roll
- Dealers are repeatedly changing their positions :: Small changes in a model can cause this by themselves.
- Price is building pressure and must break out within the next hour :: Nothing in the flicker implies that.
> When two values are close, the label can switch without a meaningful change.
@sources sky-read, sky-life, sg-levels
`,
'gex-session': `
GOAL: Follow how exposure changes during a session and update a plan accordingly.
A map is a snapshot. Four things change it during the day:
1. **Price moves.** Gamma is highest near the money, so nodes strengthen as price approaches and weaken as it leaves.
2. **Time passes.** Same-day options become more sensitive near their strike and irrelevant elsewhere.
3. **Volatility changes.** This changes every delta and gamma in the model.
4. **People trade.** New positions open and old ones close.
@visual gex-session
## A practical rhythm
| Time (ET) | Question |
| --- | --- |
| Before 9:30 | Where are the largest nodes, the floor and the ceiling? |
| About 10:00 | Has the opening volume changed the picture? |
| Around midday | Which nodes are growing, and which are fading? |
| After 2:00 p.m. | What is concentrated in today's expiration near price? |
## Growth and decay
Skylit's guide reads a node that keeps growing as a sign of real interest, and a shrinking one as losing relevance. It also says these ideas are rules of thumb, not measured hit rates. Remember that a node can grow for a mechanical reason: price came closer.
@box scenario | Changing the plan at noon
At 9:30 your plan was "range between 5,980 and 6,030." By 12:30 the 6,030 node has faded by a third, 6,050 is growing, and price has closed above 6,030 twice. The evidence for the old range is weaker. A sensible update is to stop fading 6,030, not to reverse into an aggressive long.
@end
@mistakes
- Printing the morning map and trading it all day.
- Rewriting the plan at every update, which is just as harmful.
- Reading growth as a signal without checking whether price simply moved closer.
@takeaways
- Price, time, volatility and new trades all reshape the map.
- Check at planned times instead of constantly.
- Growth can be mechanical. Compare it with price.
@quiz
? A node at 6,040 doubles in size as price moves from 6,000 to 6,035. What should you consider first?
* Gamma rises near the money, so part of the growth is mechanical
- Institutions have just doubled the size of their position at that strike :: That is possible, but the move in price explains much of it.
- The node is now guaranteed to stop price :: No node offers a guarantee.
> The same open interest has more gamma when price is close to the strike.
? How often should you update your plan from the map?
* At a few set times, or when price and the map both change clearly
- Every time the screen refreshes, so that you never miss a change in it :: This leads to constant changes based on noise.
- Never, once the session has started :: The map can become outdated within hours.
> Scheduled checks balance staying current with staying consistent.
@sources sky-life, sky-read, cboe-0dte
`,
'gex-price': `
GOAL: Combine exposure levels with price action so that neither has to be right alone.
A level from a model tells you **where** something might happen. Only price tells you **whether** it is happening.
@visual gex-price
## A four-part routine
1. **Context.** Is estimated gamma positive or negative? Is this a normal day, or is there a major release?
2. **Location.** Which one or two exposure levels are within reach today? Do they line up with levels you already have, such as the previous day high, [[flow-vwap|VWAP]] or a value area edge?
3. **Reaction.** Wait. Does price reject the level, or close through it?
4. **Risk.** Stop beyond the level, target at the next meaningful area, size from the stop.
## Converting levels
If you trade NQ or ES and your map shows QQQ or SPX, the prices differ.
- **SPX to ES:** ES trades at a premium or discount to the index, called the **basis**. Add the current difference between ES and SPX. It changes over the life of the contract.
- **SPY or QQQ to futures:** the ratio is only approximate and drifts with dividends and expenses. Recalculate it each day.
A level converted with yesterday's difference can be off by several points.
@box example | Agreement that means something
A floor on the map, the previous day low and the lower edge of yesterday's value area are all within 6 points. These come from three different methods. Compare that with three GEX tools agreeing: they use the same open interest, so it is closer to one opinion than to three.
@end
@mistakes
- Entering at a level before price reacts, then calling it confirmation.
- Counting several exposure tools as independent evidence.
- Using an ETF level on a futures chart without converting it.
@takeaways
- Map for location, price for the decision.
- Independent methods agreeing is worth more than similar tools agreeing.
- Convert between SPX, SPY, QQQ and futures every day.
@quiz
? SPX is 6,000 and ES is 6,028. Your map shows a floor at SPX 5,980. Where is that on ES, roughly?
* 6,008
- 5,980 :: That ignores the difference between the index and the future.
- 5,952 :: The difference should be added, because ES trades above SPX here.
> ES is 28 points above SPX, so 5,980 + 28 = 6,008.
? Which combination is the best example of independent confluence?
* An exposure level, the previous day low and a price rejection
- Three GEX charts from different websites :: They rely on the same underlying data.
- GEX by volume and GEX by open interest, both from the same tool :: Two versions of one model.
> Each part comes from a different source of information.
@sources sg-gex, cme-eq, sky-guide
`,
'gex-evidence': `
GOAL: Summarize what research supports about dealer hedging, and where the evidence is limited.
You will meet two extreme claims: "gamma controls the market" and "gamma is a myth." Published work supports neither.
@visual gex-evidence
## What can be said fairly
- **Hedging demand can matter.** Academic research links hedging of short gamma positions, including leveraged ETFs, to momentum late in the day. This appears across many markets and several decades.
- **It is one force among many.** Even large options positions compete with economic news, fund flows and ordinary buying and selling.
- **Popular claims about 0DTE are overstated.** Cboe found that customer flow in same-day SPX options is balanced, which leaves dealers with little net exposure most of the time.
Keep in mind that Cboe runs the exchange where these options trade, so it has an interest in the answer. Its data on who is buying and selling is also better than anyone else's. Both facts are worth knowing.
## What has much less support
- That a **specific strike** on a retail heatmap will stop price today.
- That a King Node "pulls" price reliably.
- That gamma regimes predict **direction**.
These are vendor or community claims. They may contain something useful, but we did not find independent, peer-reviewed tests of them while preparing this course.
## How to read a claim
1. Who is saying it, and do they sell the tool?
2. Is there a full list of results, or only screenshots?
3. How many days were studied, and were they chosen in advance?
4. Could something simpler explain it, such as volatility being high because prices fell?
@mistakes
- Quoting an academic paper to support a claim it did not test.
- Dismissing the topic because some people exaggerate it.
- Ignoring the size of an effect. "Statistically significant" can still be too small to trade.
@takeaways
- Hedging effects are real and documented on average.
- Same-day option exposure appears smaller than commonly claimed.
- Claims about specific nodes and levels are largely untested in public.
@quiz
? What did the 2021 study by Baltussen and co-authors connect to gamma hedging?
* Momentum in the last half hour of trading
- The exact strike where the market closes each day :: It did not test individual strikes.
- The direction of the market next month :: The effect was within the day and reversed in the days after.
> Returns earlier in the day helped predict the final half hour.
? Why does Cboe say 0DTE options have limited effect despite huge volume?
* Buying and selling by customers are close to balanced
- Dealers are not required to hedge options on their last day :: They do, but the net amount is small.
- Very few people trade them :: They are more than half of SPX option volume.
> What dealers must hedge is the net position, not the total volume.
@sources balt, cboe-0dte, cboe-0dte2
`,
'gex-myths': `
GOAL: Spot seven common misconceptions about gamma exposure.
### 1. "Positive gamma is bullish"
It suggests smaller moves. Markets often drift up in calm conditions, which is why the two get confused.
### 2. "Dealers will defend that level"
Dealers hedge to control their own risk. They have no duty and no plan to protect a price.
### 3. "The data shows what dealers hold"
It shows open contracts and trades. The dealer side is inferred.
### 4. "Calls have positive gamma, puts have negative gamma"
Any option is positive gamma for whoever owns it. The plus and minus signs on a GEX chart come from assuming who owns what.
### 5. "Huge volume means huge exposure"
Balanced buying and selling leave little to hedge.
### 6. "If price reached the node, the model was right"
Price reaches many levels every day. The fair question is whether it reaches these **more often** than other levels at a similar distance.
### 7. "This works on any ticker"
Index options have deep, active markets. A small stock with thin options gives unreliable numbers.
@box scenario | Checking a claim yourself
For the next 40 sessions, write down the map's ceiling and floor at 9:45 a.m. Then mark two other levels at the same distances from price. At the close, record which ones price touched and where it turned. If the map's levels did no better than the others, you have learned something valuable at no cost.
@end
## Remaining limitations
- Open interest is updated once a day.
- Models use assumed volatility and rates.
- Positions held outside listed options are invisible.
- Dealers can hedge with other options, not only with futures.
- Your screen may lag behind the market.
@tool notes | A short daily note with the 9:45 levels and the outcome is enough to run the test above.
@mistakes
- Replacing one unquestioned belief ("support holds") with another ("nodes hold").
- Explaining failures by saying dealers "repositioned." That can explain anything.
@takeaways
- Gamma describes how prices may move, not where they will go.
- Dealer positions are inferred, and dealers defend nothing.
- Compare node levels with ordinary levels before you trust them.
@quiz
? What is the fairest way to test whether nodes matter?
* Compare them with other levels at similar distances from price
- Count how many times price reached a node during the past month :: Without a comparison, a high number means little.
- Ask other users of the tool :: They are likely to remember the successes.
> Only a comparison shows whether the level added information.
? A trader says a floor failed because dealers "must have repositioned." What is wrong with that explanation?
* It can explain any result, so it cannot be tested
- Dealers never change their positions during the trading day :: They change all the time.
- Floors cannot fail :: They fail regularly.
> An explanation that fits every outcome teaches you nothing.
@sources cboe-0dte2, balt, sg-gex
`,
'gex-tools': `
GOAL: Choose an exposure tool with clear criteria and know what to learn next.
If you want to explore positioning, you will need software. Calculating it yourself requires a full options data feed and a pricing model.
## What to compare
| Question | Why it matters |
| --- | --- |
| How are dealer signs decided? | It is the biggest assumption in the model |
| How often does it update? | Same-day options change within minutes |
| Which products are covered? | SPX, SPY, QQQ and single stocks differ in quality |
| Is the methodology documented? | You need to know what each term means |
| Can you see past maps? | Without history you cannot test anything |
| What does it cost against your account size? | A subscription is a fixed cost your trading has to earn back |
@box note | A personal recommendation
Kon, founder of Tradeprint, recommends Skylit.AI for traders interested in exploring gamma exposure and options positioning.
Visit the official website: [Skylit.AI](https://www.skylit.ai/)
This is a personal recommendation. It is not an official partnership, and it does not promise any result. Skylit is a separate company with its own terms and pricing. Its site states that it is not a registered investment adviser and that most traders lose money.
@end
## Before you pay for anything
1. Trade your existing plan for a month and write down where a map would have helped.
2. Use a trial or the lowest plan first.
3. Run the comparison test from the [[gex-myths|previous lesson]].
4. Decide in advance what result would make you cancel.
## Where to go next
- [[vix-term|Volatility term structure]] explains the volatility side of positioning.
- [[flow-profile|Volume profile]] gives you independent levels to compare with nodes.
- [[edge-rules|Writing rules you can test]] turns an observation into something measurable.
@mistakes
- Buying a tool to fix a problem with discipline or size.
- Subscribing to three tools that all use the same open interest.
- Trading a live account on a map you have watched for two days.
@takeaways
- Ask how dealer signs are assigned before anything else.
- Judge the cost against your account and your results.
- Test the levels before you trade them.
@quiz
? Which question reveals the most about an exposure tool?
* How it decides whether dealers are long or short
- How many different colors its heatmap can display :: That is presentation.
- How many followers it has :: Popularity does not measure accuracy.
> The sign assumption determines what the whole map says.
? You have a small account and a tool costs $150 a month. What is the sensible way to look at it?
* As a fixed cost that your results must cover before you profit
- As an investment that pays for itself after a few good trades :: Nothing guarantees that.
- As irrelevant, because information is priceless :: The cost is certain. The benefit is not.
> On a $3,000 account, $150 a month is 5% every month before you make anything.
@sources sky-home, sky-guide, sg-gex
`
  });
})();
