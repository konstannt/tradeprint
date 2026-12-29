/* Tradeprint Academy · Order Flow, Volume Profile and VWAP */
(function () {
  const A = window.TPAcademy;
  const P = [[5988, 6], [5990, 9], [5992, 14], [5994, 22], [5996, 34], [5998, 47], [6000, 68], [6002, 82], [6004, 74], [6006, 58], [6008, 39], [6010, 25], [6012, 17], [6014, 11], [6016, 7]];
  A.figures({
    'flow-orders-w': { type: 'widget', w: 'orders', title: 'Send an order into the book' },
    'flow-foot': { type: 'table', cls: 'is-num', title: 'One candle, opened up: volume at the bid and at the ask', head: ['Price', 'Sold at the bid', 'Bought at the ask', 'Delta'], rows: [['5,002.00', '12', '41', '+29'], ['5,001.75', '88', '143', '+55'], ['5,001.50', '164', '171', '+7'], ['5,001.25', '205', '96', '-109'], { cells: ['5,001.00', '**612**', '58', '**-554**'], tone: 'hl' }, ['**Total**', '1,081', '509', '**-572**']], cap: 'Sellers hit the bid with 612 contracts at 5,001.00 and price did not trade lower. Someone was willing to buy all of it with limit orders. Order flow traders call this **absorption**.' },
    'flow-cvd': { type: 'grid', cols: 1, title: 'Price and cumulative delta disagree', items: [
      { type: 'line', title: 'Price', h: 160, yf: 'num', xt: [], series: [{ name: 'Price', tone: 'a', d: [5000, 5003, 5001, 5006, 5004, 5009, 5007, 5011, 5010, 5013, 5011, 5008, 5005, 5002] }], ann: [['n', 5, 5009, '1'], ['n', 9, 5013, '2']] },
      { type: 'line', title: 'Cumulative delta', h: 160, yf: 'num', xt: [], series: [{ name: 'Cumulative delta', tone: 'c', d: [0, 420, 310, 760, 640, 1180, 960, 1090, 880, 940, 610, 240, -80, -390] }], ann: [['n', 5, 1180, '1'], ['n', 9, 940, '2', 'b']] }], notes: ['Price and delta reach a high together.', 'Price makes a new high with less aggressive buying than before. Here price later fell. In strong trends, the same divergence can last for hours without consequence.'] },
    'flow-vwap-c': { type: 'line', title: 'A session with VWAP and its upper band', h: 290, yf: 'num', xt: [[0, '9:30'], [4, '10:30'], [8, '11:30'], [12, '12:30'], [16, '1:30'], [20, '2:30'], [24, '3:30']], y: { min: 5984, max: 6034 }, series: [{ name: 'Price', tone: 'a', d: [6000, 6006, 6003, 6010, 6014, 6011, 6007, 6009, 6015, 6019, 6016, 6018, 6014, 6011, 6013, 6012, 6017, 6021, 6024, 6020, 6023, 6027, 6025, 6028, 6026, 6029] }, { name: 'VWAP', tone: 'b', d: [6000, 6002.6, 6003, 6004.6, 6006.4, 6007.2, 6007.2, 6007.4, 6008.2, 6009.2, 6009.8, 6010.4, 6010.7, 6010.7, 6010.8, 6010.9, 6011.2, 6011.8, 6012.6, 6013.1, 6013.7, 6014.5, 6015.1, 6015.8, 6016.4, 6017.1] }, { name: 'Upper band (one standard deviation)', tone: 'mute', dash: true, d: [6001, 6005.4, 6005.8, 6008, 6010.7, 6011.6, 6011.5, 6011.6, 6012.8, 6014.2, 6014.9, 6015.6, 6015.8, 6015.7, 6015.8, 6015.8, 6016.3, 6017.3, 6018.7, 6019.3, 6020.2, 6021.5, 6022.2, 6023.2, 6023.9, 6024.9] }], ann: [['n', 6, 6007, '1', 'b'], ['n', 13, 6011, '2', 'b']], notes: ['Price returns to VWAP and holds above it.', 'VWAP is now nearly flat. Late in the day it reacts slowly, because so much volume is already included.'] },
    'flow-profile-c': { type: 'candles', title: 'The same session by time (candles) and by price (bars)', h: 340, prec: 0, c: '5996,6001,5992,5999 5999,6005,5996,6003 6003,6010,6001,6008 6008,6016,6005,6011 6011,6013,6003,6004 6004,6006,5998,6000 6000,6003,5993,5995 5995,5999,5988,5997 5997,6004,5995,6002 6002,6006,5999,6004 6004,6007,6000,6001 6001,6005,5998,6003', room: 5, prof: { p: P, step: 2, va: [5998, 6008] }, ann: [['line', 6002, 'POC 6,002', 'b', null, null, 'left'], ['line', 6009, 'VAH 6,009', 'mute', null, null, 'left'], ['line', 5997, 'VAL 5,997', 'mute', null, null, 'leftb']], cap: 'Long bars show prices where many contracts traded. The orange bar is the **point of control**. The stronger bars form the **value area**, which holds about 70% of the volume.' },
    'flow-auction-c': { type: 'grid', title: 'Balance and imbalance', items: [
      { type: 'candles', title: 'Balance: both sides agree', axis: false, h: 230, c: '100,103,98,102 102,105,100,104 104,106,101,102 102,104,98,99 99,102,97,101 101,105,100,104 104,106,102,103 103,104,99,100 100,103,98,102 102,105,101,103', ann: [['zone', 0, null, 99, 104.6, 'Value', 'acc']], cap: 'Price rotates around an area. Edges get tested and rejected.' },
      { type: 'candles', title: 'Imbalance: price searches for new value', axis: false, h: 230, c: '100,103,98,102 102,105,100,103 103,104,99,101 101,108,100,107 107,113,106,112 112,117,111,116 116,120,114,118 118,121,115,116 116,119,114,118 118,121,115,117', ann: [['zone', 0, 3, 99, 104.6, 'Old value', 'mute'], ['zone', 6, null, 114.4, 120.4, 'New value', 'acc']], cap: 'One side takes over, price moves away quickly, then a new balance forms.' }] },
    'flow-accept': { type: 'grid', title: 'Leaving yesterday\'s value area', items: [
      { type: 'candles', title: 'Accepted', axis: false, h: 220, c: '103,106,102,105 105,109,104,108 108,111,107,110 110,112,108,109 109,112,108,111 111,113,109,110 110,114,109,113 113,115,111,114', ann: [['line', 107, 'Value area high', 'b', null, null, 'below']], cap: 'Price spends time above and builds volume there.' },
      { type: 'candles', title: 'Rejected', axis: false, h: 220, c: '103,106,102,105 105,109,104,108 108,111,106,106.6 106.6,107.6,103,104 104,105,101,102 102,103,99,100 100,102,98,99 99,101,97,100', ann: [['line', 107, 'Value area high', 'b']], cap: 'A quick look above, then back inside. Some traders target the other side of value.' }] },
    'flow-days-c': { type: 'grid', cols: 3, title: 'Three common shapes', items: [
      { type: 'candles', title: 'Range day', axis: false, h: 210, c: '100,106,98,104 104,107,101,102 102,104,98,99 99,103,97,102 102,106,100,105 105,107,102,103 103,105,99,100 100,104,98,102', ann: [['v', 2, '', 'warn']], cap: 'The first hour sets most of the range.' },
      { type: 'candles', title: 'Trend day', axis: false, h: 210, c: '100,103,99,102 102,105,101,104 104,109,103,108 108,112,107,111 111,113,109,112 112,117,111,116 116,120,115,119 119,123,118,122', ann: [['v', 2, '', 'warn']], cap: 'Closes near the extreme. Few pullbacks.' },
      { type: 'candles', title: 'Double distribution', axis: false, h: 210, c: '100,104,98,102 102,105,99,100 100,103,98,102 102,112,101,111 111,115,109,113 113,116,110,111 111,115,109,114 114,116,111,113', ann: [['v', 2, '', 'warn']], cap: 'Balance, a sudden move, then a second balance.' }], cap: 'The dotted line marks the end of the first hour, which this terminology calls the **initial balance**.' },
    'flow-combine-t': { type: 'flow', title: 'One question per tool', tag: false, steps: [['Auction', 'Are we in balance or moving?'], ['Profile', 'Where is value? Which edges matter?'], ['VWAP', 'Who is ahead today, buyers or sellers?'], ['Price action', 'Is the level holding?'], ['Delta', 'Is anyone defending it?'], ['Plan', 'Stop, target, size.']] },
    'flow-limits-t': { type: 'table', title: 'What you see and what you do not', tag: false, head: ['Tool', 'Shows', 'Does not show'], rows: [['Order book', 'Visible limit orders right now', 'Hidden size, stop orders, intentions'], ['Delta', 'Which side crossed the spread', 'Whether it opened or closed a position'], ['Volume profile', 'Where trades happened', 'Who still holds a position'], ['VWAP', 'The average price paid', 'What large traders plan next']] }
  });
  A.define('orderflow', {
'flow-book': `
GOAL: Read an order book, and know why it is less reliable than it looks.
The **order book**, also shown as **depth of market (DOM)** or Level 2, lists resting limit orders at each price. Bids are below, asks are above.
@visual flow-orders-w
## What moves price
Resting orders do not move price. They wait. Price moves when **market orders** use up everything at one level. If 120 contracts are offered at 5,000.25 and someone buys 200, the price goes to 5,000.50 or higher.
So there are two groups:
- **Passive** traders place limit orders and provide liquidity.
- **Aggressive** traders use market orders and take it.
## Waiting in line
At one price, orders are generally filled in the order they arrived. If 300 contracts are ahead of you, price has to trade at least 300 there before you get filled. When your limit order fills immediately in a fast market, it is often because price is moving straight through it.
## Why the book can mislead
- **Orders can be canceled** at any moment. A "wall" of 800 contracts may disappear as price gets close.
- **Iceberg orders** show only part of their size.
- **Spoofing**, placing orders with the intention of canceling them, is illegal in US futures and still occurs.
- **Stops are not displayed.**
CME Group's own research warns against using visible depth as the only measure of liquidity. It suggests looking at how much price really moves when trades take place.
@box scenario | A wall that was not there
You see 900 contracts bid at 5,000.00 and buy at 5,000.75, "protected by the wall." Price falls to 5,000.25 and the 900 become 60. Your protection was somebody else's order, and they owed you nothing.
@end
@mistakes
- Treating large resting orders as support.
- Trying to read the entire book at once in a market as fast as NQ.
- Forgetting that a different platform may show different depth.
@takeaways
- Market orders move price. Limit orders wait.
- Visible size can be canceled, hidden or misleading.
- Use the book to judge conditions, not to predict direction.
@quiz
? 150 contracts are offered at the best ask and an order to buy 200 at market arrives. What happens?
* It takes all 150, then fills the rest at higher prices
- It waits in line until all 200 contracts are available :: Market orders do not wait.
- It is rejected :: It fills as well as it can.
> The order moves up through the levels until it is complete.
? Why is a very large bid not reliable support?
* It can be canceled before price reaches it
- Bids are always fake :: Most are real. They just carry no obligation to stay.
- Large bids are always executed before all other orders :: Order size does not usually give priority.
> Nobody has to leave a resting order in place.
@sources cme-depth, cme-liq, harris
`,
'flow-delta': `
GOAL: Define delta and use it without overinterpreting it.
Every trade has a buyer and a seller. **Delta** asks which of them was in a hurry.
- A trade at the **ask**: the buyer crossed the spread.
- A trade at the **bid**: the seller crossed the spread.
**Delta = volume at the ask minus volume at the bid.** Positive delta means more aggressive buying. (This has nothing to do with [[opt-delta|option delta]].)
@visual flow-foot
A **footprint chart** shows these numbers inside each candle. **Cumulative delta** adds them up over the session.
## Two ideas traders look for
**Absorption.** Heavy aggressive selling and price does not fall. Someone is buying it with limit orders. At an important low, this can be interesting.
**Divergence.** Price makes a new high and cumulative delta does not.
@visual flow-cvd
## Why it is not a crystal ball
- A large buyer can work entirely with **limit orders**. Delta then looks negative while they are accumulating.
- An aggressive buy may be a short seller **closing** a position, not a new long.
- Delta depends on the data feed. Aggregated trades can be classified differently.
- Divergences happen all the time in trends.
@box example | Context decides
Delta of -554 at one price, in the middle of a range: noise. The same number at yesterday's low, followed by two candles that close higher: evidence that sellers tried and failed. The number did not change. The location did.
@end
@mistakes
- Buying whenever delta is positive.
- Treating every divergence as a reversal.
- Watching delta without marking levels first.
@takeaways
- Delta measures urgency, not the number of buyers and sellers.
- Absorption means effort without result.
- Use it at levels you marked in advance.
@quiz
? Delta is strongly negative for five minutes and price does not fall. What might be happening?
* Aggressive selling is being absorbed by limit buyers
- There are more sellers than buyers in the market right now :: The number of contracts sold and bought is equal.
- The data must be wrong :: This is a normal and often discussed situation.
> Sellers are crossing the spread, and someone is taking the other side.
? A large fund buys with limit orders over an hour. What could delta show?
* Negative values, although the fund is buying
- Positive values, because the fund is buying :: Its orders are passive, so sellers cross the spread.
- Zero :: Trades still occur, mostly at the bid.
> Delta shows who was aggressive, not who was right or large.
@sources harris, cme-depth
`,
'flow-vwap': `
GOAL: Explain VWAP, what professionals use it for, and how to use it as context.
**VWAP** is the volume-weighted average price. It adds up price × volume for each trade and divides by total volume. A trade of 500 contracts counts 500 times as much as a trade of one.
@visual flow-vwap-c
@box example | By hand
100 contracts at 6,000 and 300 at 6,004.
VWAP = (100 × 6,000 + 300 × 6,004) ÷ 400 = **6,003**.
The simple average would be 6,002. VWAP leans toward where more was traded.
@end
## Where it comes from
Institutions use VWAP as a **benchmark**. If a fund wants to buy 5,000 contracts during the day, it can compare its average price with VWAP. Execution algorithms are built to stay close to it. CME's educational material describes them as sending more orders when volume is higher.
## How traders use it
- **Reference.** Above VWAP, the average buyer today is in profit. Below it, in a loss.
- **Location.** In a trend, pullbacks to VWAP are watched. In a range, price crosses it repeatedly.
- **Distance.** Bands based on standard deviation show how far price has stretched.
- **Anchored VWAP** starts at an event you choose, such as a news release or a major low.
## Its limits
VWAP resets every session. Early on it changes quickly, and late in the day it barely moves. It looks back. Whether the VWAP on your chart starts at 6:00 p.m. or at 9:30 a.m. makes a real difference, so check your settings.
@box fail | On a flat day, VWAP is noise
In a balanced market price may cross VWAP 15 times. Buying each touch from above and selling each touch from below produces mostly fees. A flat VWAP is a message: there is no direction to follow.
@end
@mistakes
- Treating VWAP as automatic support.
- Comparing VWAP with someone who uses a different session start.
- Shorting only because price is "too far" above it on a trend day.
@takeaways
- VWAP is the average price, weighted by volume.
- It is an execution benchmark that traders use as a reference.
- Slope and context matter more than a single touch.
@quiz
? 200 contracts trade at 5,000 and 200 at 5,010. What is VWAP?
* 5,005
- 5,010 :: That is only the last price.
- 5,002.50 :: Both volumes are equal, so it lies in the middle.
> With equal volume, VWAP equals the simple average.
? Two traders see different VWAP values for ES at 10:00 a.m. What is the most likely reason?
* One starts at 6:00 p.m. and the other at 9:30 a.m.
- ES has a different official VWAP at each broker and platform :: The calculation is the same for the same data and session.
- VWAP is calculated only once an hour :: It updates with each trade.
> The starting point determines which trades are included.
@sources cme-tca, harris
`,
'flow-profile': `
GOAL: Read a volume profile and identify POC, value area and low-volume areas.
A normal volume chart shows **when** contracts traded. A **volume profile** shows **at which price**.
@visual flow-profile-c
| Term | Meaning |
| --- | --- |
| **POC** (point of control) | The price with the most volume |
| **Value area** | The range containing about 70% of the volume |
| **VAH / VAL** | The upper and lower edge of the value area |
| **HVN** (high volume node) | A price area with a lot of trading |
| **LVN** (low volume node) | A price area with little trading |
The 70% comes from the normal distribution, where about 68% lies within one standard deviation. It is a convention.
## How it is interpreted
- **High volume areas** are where both sides found prices acceptable. Price often slows and rotates there.
- **Low volume areas** were passed quickly. When price returns, it may pass quickly again or turn at the edge.
- **The previous day's POC, VAH and VAL** are common reference levels.
## Which period?
Session, week, or a **composite** of several weeks. Longer profiles give stronger, wider areas. Use the period that matches how long you hold trades.
@box note | Volume profile and Market Profile
**Market Profile** was developed by J. Peter Steidlmayer at the Chicago Board of Trade in the 1980s. It uses **time** at price, shown as letters (TPOs). Volume profile uses contracts. The two often look alike and share much of their vocabulary.
@end
@box fail | POC is not a magnet
The POC can move several times during the session. A level that was "the POC" at 11:00 may mean nothing by 3:00. Yesterday's POC is fixed, which makes it easier to test.
@end
@mistakes
- Confusing volume at a price with buying at a price.
- Drawing profiles over random periods until a level fits.
- Expecting exact reactions at the value area edges.
@takeaways
- The profile shows where trading was accepted.
- POC is the most traded price. The value area holds about 70%.
- Completed profiles give fixed levels, developing ones move.
@quiz
? What does the point of control show?
* The price where the most contracts traded
- The price where the most buyers entered positions :: Each trade has a buyer and a seller.
- The average price of the session :: That is closer to VWAP.
> It is the longest bar in the profile.
? Price returns to an area with very little volume in the profile. What do traders often expect?
* It may move through quickly or turn at the edge
- It must stop there and trade sideways for a long time :: That is more typical of high-volume areas.
- Volume will be low forever :: New trading can build there.
> Little trading took place there, so few participants accepted those prices before.
@sources dalton, harris
`,
'flow-auction': `
GOAL: Use auction market theory to describe what the market is trying to do.
**Auction market theory** sees the market as a continuous auction. Price moves up until buyers lose interest and down until sellers do. Its purpose is to find prices where trade can happen.
@visual flow-auction-c
## Two states
**Balance.** Buyers and sellers agree roughly on value. Price rotates. The profile looks like a bell.
**Imbalance.** One side is more urgent. Price leaves the area and searches for a new one. The profile is stretched and thin.
Markets switch between the two. More time is usually spent in balance.
## Acceptance and rejection
When price leaves value, ask whether the new prices are **accepted**.
@visual flow-accept
| | Acceptance | Rejection |
| --- | --- | --- |
| Time outside | Several candles or more | Brief |
| Volume | Builds at new prices | Little |
| Pullback | Holds outside value | Falls back inside |
| Common plan | Trade in the direction of the move | Target the other side of value |
One popular rule says that if price opens outside yesterday's value area, returns and is accepted inside it, there is an increased chance of crossing to the other side. Traders know it as the **80% rule**. The name suggests a precision that public evidence does not support. Test it before you use it.
@box scenario | Describing the morning
"Opened inside yesterday's value. Tried above at 10:05, two candles, low volume, back inside. Now in the middle." This describes a balanced market with a rejected attempt upward. It suggests patience in the middle and interest at the lower edge. No prediction was needed.
@end
@mistakes
- Calling the first tick outside value a breakout.
- Expecting balance to continue because it has lasted a long time.
- Using the theory to explain every move afterwards.
@takeaways
- Balance rotates, imbalance travels.
- Time and volume outside value show acceptance.
- Describe the state first, and choose a plan second.
@quiz
? Price trades above yesterday's value area for 40 minutes and builds volume there. What does this suggest?
* Acceptance of higher prices
- Rejection :: That would be a short visit followed by a return.
- A balanced market around yesterday's POC :: Price has moved away from it.
> Time and volume at new prices are signs of acceptance.
? You are in the middle of a balanced range. What does this framework say about new trades?
* Location is poor, so waiting for an edge makes sense
- Buy, because a balanced market usually leads to higher prices :: Balance has no direction.
- Sell at the POC :: The POC is the middle, where there is the least information.
> In balance, the edges offer better risk-to-reward.
@sources dalton, harris
`,
'flow-days': `
GOAL: Recognize common day structures early enough to adapt your plan.
No two days are the same, but many follow a few basic shapes.
@visual flow-days-c
## The first hour
The range of the first hour of regular trading, 9:30 to 10:30 a.m. ET, is called the **initial balance (IB)**. Its width gives a first hint:
- **Wide IB:** much of the day's range may already be done. Extensions are often limited.
- **Narrow IB:** there is more room for a break and a larger move.
These are tendencies. Measure them for your market.
## Opening range
Many traders use a shorter window: the first 5, 15 or 30 minutes. An **opening range breakout** enters when price leaves it. It is easy to define and to test. It also has many false breaks, so results depend heavily on filters and exits.
## Signs of a trend day
- An early drive with little overlap.
- Pullbacks that stay above VWAP (or below, on the way down).
- Profile thin and stretched instead of round.
- New extremes in both the morning and the afternoon.
Trend days are a small share of all days. They cause outsized losses for traders who keep fading them.
@box scenario | When to change your mind
Your plan is to sell the upper edge of the range. At 10:40 price breaks the IB on strong volume, pulls back to VWAP and holds. A second attempt to sell fails. That is enough evidence: stop fading for today. You do not have to go long. You only have to stop being wrong.
@end
@tool analytics | Weekday and hour shows how you do in the first hour compared with the rest of the day.
@mistakes
- Deciding on the day type at 9:35.
- Fading a trend day three times.
- Expecting a trend day because yesterday was quiet.
@takeaways
- Most days rotate. A few trend.
- The width of the first hour gives a hint about what is left.
- When evidence for a trend day builds up, stop fading.
@quiz
? What is the initial balance?
* The range of the first hour of regular trading
- The balance of your account at the market open :: The word balance refers to price here.
- The overnight range :: That comes before the regular session.
> It comes from Market Profile terminology.
? You have sold the high twice and lost both times. Price stays above VWAP and keeps making new highs. What should you do?
* Stop fading and accept that this may be a trend day
- Sell again with larger size :: This is how trend days create large losses.
- Keep the position and move your stops further away :: That increases the loss without new evidence.
> The market has repeatedly shown that the idea is not working today.
@sources dalton
`,
'flow-combine': `
GOAL: Combine order flow tools without counting the same evidence twice.
@visual flow-combine-t
## Order matters
Begin with the widest question and end with the narrowest. If you start with delta, you will see "signals" all day. If you start with the state of the market, you will look at delta only at two or three places.
## A complete example
1. **Auction:** yesterday was balanced. Today opened inside its value area.
2. **Profile:** yesterday's VAL is at 5,984. Below it lies a thin area down to 5,972.
3. **VWAP:** flat. No side in control.
4. **Plan before arrival:** buy at 5,984 if it is rejected, target the POC at 5,996, wrong below 5,979.
5. **Arrival:** price reaches 5,982. Heavy selling at the bid, but it does not go lower. A 5-minute candle closes at 5,987.
6. **Numbers:** entry 5,987, stop 5,979 (8 points), target 5,996 (9 points). That is about 1:1.1.
Many traders would **pass** here. The idea was right and the entry came too late for a good ratio. Preparing a limit order at 5,984 would have improved it, at the risk of buying into a real break.
## Independent evidence
| Combination | Really independent? |
| --- | --- |
| VAL + absorption + news calendar | Yes, different sources |
| VWAP + volume profile POC | Partly. Both use today's volume |
| Delta + cumulative delta + footprint | No. The same data three times |
@box fail | Too many panels
A DOM, a footprint, a profile, delta and three timeframes on one screen feel professional and slow you down. Remove one tool per week and see whether your decisions get worse. If not, leave it off.
@end
@mistakes
- Entering on delta away from any level.
- Counting three versions of the same data as confirmation.
- Ignoring the ratio because the evidence looks convincing.
@takeaways
- State, location, reaction, numbers: in that order.
- Look for evidence from different sources.
- A correct idea can still be a poor trade.
@quiz
? Which combination gives the most independent evidence?
* Yesterday's value area low, a price rejection and no scheduled news
- Delta, cumulative delta and a footprint chart, all in agreement :: All of them come from the same trades.
- VWAP on three timeframes :: Session VWAP is the same on all of them.
> Each element comes from a different kind of information.
? The setup is good, but the ratio after the signal is only 1:0.6. What is the sensible decision?
* Pass, unless your win rate at that ratio is proven to be high enough
- Take it anyway, because strong evidence matters more than the payoff :: Strong evidence does not fix a poor payoff.
- Tighten the stop until the ratio is 1:2 :: The stop would no longer be where the idea is wrong.
> At 1:0.6 you need to win about 62.5% just to break even.
@sources dalton, harris, cme-depth
`,
'flow-limits': `
GOAL: Know what order flow data cannot tell you.
@visual flow-limits-t
## Structural limits
**1. Fragmented markets.** US stocks trade on more than a dozen exchanges and in private venues. A feed from one exchange shows only a part. Futures are better in this respect: ES trades on one central exchange.
**2. Related markets.** ES is linked to SPY, SPX options and hundreds of stocks. A large seller in ES may be buying somewhere else at the same time. Seen alone, it looks like pressure. Seen as a whole, it is a hedge.
**3. Speed.** Professional systems react in millionths of a second. If your strategy needs to be first, you will not be. Look for ideas that still work a few seconds or minutes later.
**4. Interpretation.** Terms such as "trapped traders," "absorption" and "initiative buying" describe intentions. The data shows trades. The story is yours.
@box method | How much evidence is there?
VWAP as an execution benchmark is standard practice. The value of order imbalance for **very** short-term price moves is well documented in academic work on market microstructure. That a retail trader can profit from a footprint pattern after costs is a much bigger claim, and public evidence for it is limited.
@end
## Is it worth learning?
For many traders, yes, for two reasons. It teaches how trades really take place, which makes execution better. And it gives a language for location that does not depend on indicators. Judge anything beyond that with your own [[edge-backtest|tests]].
@box scenario | A cheap experiment
Trade your existing setup for 30 trades and write down "delta agreed" or "delta disagreed" for each one, without acting on it. Then compare the two groups. If there is no difference, you have saved yourself a subscription.
@end
@mistakes
- Paying for data before knowing which question it answers.
- Copying a scalping style that depends on extremely low costs.
- Seeing intentions in every number.
@takeaways
- Data shows trades. Intentions are a guess.
- Related markets can explain what looks like pressure.
- Test whether a tool changes your results before paying for it.
@quiz
? Heavy selling appears in ES. Why might it not be bearish?
* The seller may be hedging purchases in a related market
- Selling in ES always comes from hedging and never from opinion :: Some of it is directional.
- Futures volume does not affect price :: It does.
> One market shows only part of a larger position.
? What is the best way to find out whether delta helps you?
* Record it on your normal trades and compare the results
- Trade only by delta for one full day and see how it goes :: One day is too short, and it changes your strategy.
- Ask in a trading chat :: Other people's experience does not measure yours.
> It isolates the tool's contribution without extra risk.
@sources harris, cme-depth, cme-liq
`
  });
})();
