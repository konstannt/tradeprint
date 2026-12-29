/* Tradeprint Academy · Futures Trading */
(function () {
  const A = window.TPAcademy;

  A.figures({
    'fut-mtm': { type: 'table', cls: 'is-num', title: 'Long 1 MES from 6,000: how money moves each day', head: ['Day', 'Settlement', 'Change', 'Cash moved ($5 per point)', 'Running total'], rows: [['Monday', '6,012', '+12', '+$60', '+$60'], ['Tuesday', '5,990', '-22', '-$110', '-$50'], ['Wednesday', '6,018', '+28', '+$140', '+$90']], cap: 'Gains and losses are paid in cash each day, not only when you close the trade. This is called marking to market.' },
    'fut-symbol': { type: 'flow', title: 'Reading a futures symbol: MNQH7', tag: false, steps: [['MNQ', 'The product: Micro E-mini Nasdaq-100.'], ['H', 'The month: March. June is M, September is U, December is Z.'], ['7', 'The last digit of the year: 2027.']] },
    'fut-ladder': { type: 'table', cls: 'is-num', title: 'What one step is worth', tag: false, head: ['Contract', 'Tick', 'Tick value', 'Ticks per point', 'Point value'], rows: [['ES', '0.25', '$12.50', '4', '$50'], ['MES', '0.25', '$1.25', '4', '$5'], ['NQ', '0.25', '$5.00', '4', '$20'], ['MNQ', '0.25', '$0.50', '4', '$2']] },
    'fut-micro': { type: 'bars', title: 'What a 40-point move is worth', f: 'usd', items: [['1 MES', 200, 'a'], ['1 ES', 2000, 'a'], ['1 MNQ', 80, 'c'], ['1 NQ', 800, 'c']], cap: 'Forty points is an ordinary intraday move in both markets. It is $80 on one MNQ and $2,000 on one ES.' },
    'fut-markets': { type: 'table', cls: 'is-num', title: 'Common contracts', tag: 'Verify with the exchange', head: ['Contract', 'Tracks', 'Point value', 'Tick', 'Micro version'], rows: [['**ES**', 'S&P 500', '$50', '0.25 = $12.50', 'MES, $5'], ['**NQ**', 'Nasdaq-100', '$20', '0.25 = $5.00', 'MNQ, $2'], ['**YM**', 'Dow Jones Industrial Average', '$5', '1 = $5.00', 'MYM, $0.50'], ['**RTY**', 'Russell 2000', '$50', '0.10 = $5.00', 'M2K, $5'], ['**GC**', 'Gold, 100 oz', '$100', '0.10 = $10.00', 'MGC, $10'], ['**CL**', 'Crude oil, 1,000 barrels', '$1,000 per $1', '0.01 = $10.00', 'MCL, $100 per $1']] },
    'fut-leverage': { type: 'bars', title: 'One ES contract with the index at 6,000', f: 'usd', items: [['Value controlled', 300000, 'a'], ['Exchange margin at 7% (example)', 21000, 'c'], ['Day margin at some brokers (example)', 500, 'b']], cap: 'A 1% move is $3,000 whichever deposit you made. Against a $500 deposit, that is six times the money you put down.' },
    'fut-roll': { type: 'bars', dir: 'v', vals: false, title: 'Volume moving from the March to the June contract', f: v => `${v}%`, h: 210, items: [['Thu', 4, 'c'], ['Fri', 7, 'c'], ['Mon', 42, 'c'], ['Tue', 66, 'c'], ['Wed', 81, 'c'], ['Thu', 93, 'c'], ['Fri', 99, 'c']], cap: 'Bars show the share of volume in the **next** contract during the days before expiration. Traders move when activity does. The exact days vary.' },
    'fut-day': { type: 'flow', title: 'One trading day in equity index futures (New York time)', tag: false, steps: [['6:00 p.m.', 'New trading day opens.'], ['Overnight', 'Asia, then Europe. Usually thinner.'], ['9:30 a.m.', 'US stocks open. Volume jumps.'], ['4:00 p.m.', 'US stocks close.'], ['5:00 p.m.', 'One-hour maintenance break.']] },
    'fut-pnl-w': { type: 'widget', w: 'pnl', title: 'Futures P&L calculator' },
    'fut-size-w': { type: 'widget', w: 'size', title: 'Position size calculator' },
    'fut-costs': { type: 'bars', title: 'Cost of a round trip as a share of a 5-point target (example fees)', f: 'pct', items: [['1 ES: $4.50 on $250', 1.8, 'a'], ['1 MES: $1.40 on $25', 5.6, 'b'], ['1 NQ: $4.50 on $100', 4.5, 'a'], ['1 MNQ: $1.20 on $10', 12, 'b']], cap: 'Micros cost less in dollars and more in proportion. On a 5-point MNQ target, fees alone take 12% before any slippage.' },
    'fut-slip': { type: 'candles', title: 'A stop that filled below its price', axis: true, prec: 0, h: 290, c: '21040,21048,21034,21044 21044,21050,21036,21038 21038,21042,21026,21030 21030,21034,21022,21028 21010,21014,20986,20992 20992,21004,20984,21000', ann: [['line', 21020, 'Stop 21,020', 'warn', null, null, 'left'], ['line', 21010, 'Fill 21,010', 'neg', 3, null, 'below'], ['n', 4, 21014, '1', 'r']], notes: ['Price jumped from 21,028 to 21,010 on a headline. No trade happened at 21,020, so the stop filled at the next available price: 10 points worse. On 2 NQ that is $400 more than planned.'] },
    'fut-limits': { type: 'table', title: 'What stops you, and what does not', tag: false, head: ['Mechanism', 'What it does', 'Does it cap your loss?'], rows: [['Your stop order', 'Sends a market order at your level', 'Usually close. Not guaranteed'], ['Exchange price limits', 'Pause or restrict trading after very large moves', 'No. You can be stuck in the position'], ['Broker liquidation', 'Closes positions when margin runs out', 'No. You can still owe money'], ['Your position size', 'Decides what each point costs', '**This one is in your control**']] }
  });

  A.define('futures', {
'fut-how': `
GOAL: Explain what a futures contract is, who guarantees it, and how gains and losses are paid.
A **futures contract** is a standard agreement to buy or sell something at a set price on a future date. Futures began with farmers and buyers who wanted certainty about grain prices. Today the largest markets are in interest rates and stock indexes.
## What makes it different from a private agreement
- **Standard terms.** Every MES contract is identical, so you can close it with anyone.
- **A clearinghouse in the middle.** You do not depend on the person on the other side.
- **Daily settlement.** Gains and losses are paid every day.
@visual fut-mtm
## You will probably never take delivery
Index futures such as ES and NQ are **financially settled**: at expiration, only cash changes hands. Some contracts, like crude oil (CL), can lead to physical delivery. Most traders close or roll well before that, and most brokers require it.
## Why the future differs from the index
The difference between a future and the index it tracks is called the **basis**. For stock indexes it depends mainly on interest rates and dividends until expiration. When rates are higher than dividend yields, the future normally trades **above** the index. The gap closes as expiration approaches.
@box note | Hedgers and speculators
A pension fund may sell ES to reduce its stock exposure for a week. A trader may buy ES expecting a rise. Both are normal uses, and the market needs both. The fund's selling does not mean it has a negative opinion.
@end
@mistakes
- Thinking the higher price of a future is a bullish signal. It is mostly interest rates.
- Assuming a loss is not real until you close. It is taken from your account daily.
- Holding a physically delivered contract into its delivery period.
@takeaways
- Futures are standard contracts with a clearinghouse in the middle.
- Gains and losses move in cash every day.
- The basis reflects interest rates and dividends and shrinks to zero at expiration.
@quiz
? You are long 1 MES at 5,950. Today's settlement is 5,938. What happens?
* $60 is taken from your account
- Nothing until you close the trade :: Futures settle in cash each day.
- $600 is taken from your account :: That is the amount for one ES.
> 12 points × $5 = $60.
? ES trades 25 points above the S&P 500 index. What is the most likely reason?
* Interest rates are higher than dividend yields until expiration
- Traders expect the index to rally before the contract expires :: The basis comes mainly from financing costs.
- The exchange adds a fee to the price :: Fees are charged separately.
> Holding the future avoids tying up cash, and the price reflects that.
@sources cme-guide, cme-margin, cme-why
`,
'fut-specs': `
GOAL: Find and interpret the key fields of a contract specification.
Every contract has a specification page on the exchange's website. It answers most questions you will see argued about in forums.
| Field | MNQ example | Why it matters |
| --- | --- | --- |
| Contract unit | $2 × Nasdaq-100 | Dollar value of one point |
| Minimum price fluctuation | 0.25 points = $0.50 | Smallest step and its value |
| Trading hours | Sunday 6:00 p.m. to Friday 5:00 p.m. ET, with a daily break from 5:00 to 6:00 p.m. | When you can enter and exit |
| Listed contracts | March, June, September, December | Which months exist |
| Settlement method | Financially settled | Cash, not delivery |
| Last trading | 9:30 a.m. ET on the third Friday of the contract month | When it ends |
## Reading the symbol
@visual fut-symbol
Quarterly index futures use four letters: **H** (March), **M** (June), **U** (September) and **Z** (December). Other products use all twelve months. Platforms format symbols differently, for example MNQH27 or MNQ 03-27.
## Notional value
Multiply price by the contract unit to see what you control. With the index at 21,000:
- MNQ: 21,000 × $2 = $42,000.
- NQ: 21,000 × $20 = $420,000.
Keep that number in mind when you look at how small the required deposit is.
@tool calculator | The Calculator already has tick and point values for MNQ, NQ, MES, ES, MGC and GC.
@mistakes
- Trusting a screenshot for contract terms. Specifications can change.
- Trading an old month by accident after the market has rolled.
- Confusing the multiplier of a micro with that of the full contract.
@takeaways
- The specification page is the final authority.
- Contract unit × price = notional value.
- H, M, U, Z are the quarterly month codes.
@quiz
? What does ESU7 refer to?
* The September 2027 E-mini S&P 500 contract
- The June 2027 contract :: June is M.
- The current United States dollar version of ES :: The U is a month code.
> ES is the product, U is September, and 7 is the year.
? MES is $5 × the S&P 500. With the index at 6,000, how much exposure does one contract have?
* $30,000
- $5 :: That is the value of one point.
- $300,000 :: That is one ES.
> 6,000 × $5 = $30,000.
@sources cme-mnq, cme-mes, cme-eq
`,
'fut-ticks': `
GOAL: Convert between points, ticks and dollars without hesitation.
- A **point** is a whole number change in price: 21,000 to 21,001.
- A **tick** is the smallest change allowed. In ES, NQ and their micros it is 0.25 points, so there are **4 ticks in a point**.
@visual fut-ladder
## Two formulas
- Dollars = points × point value × contracts.
- Dollars = ticks × tick value × contracts.
Both give the same answer. Use whichever your platform shows.
@box example | Three conversions
**1.** 3 MNQ, 18-point stop: 18 × $2 × 3 = **$108**.
**2.** 1 ES, 9 ticks: 9 × $12.50 = **$112.50**.
**3.** A move from 5,987.25 to 5,993.50 on 2 MES: 6.25 points × $5 × 2 = **$62.50**.
@end
## Why traders mix them up
Some platforms set stops in ticks by default. If you mean 20 points and enter "20," you may get 20 **ticks**, which is only 5 points. That stop is a quarter of the size you planned and will probably be hit at once. Check the unit every time you change platforms.
@mistakes
- Entering points in a field that expects ticks.
- Using the NQ value for MNQ, or the other way around.
- Assuming every market has 4 ticks per point. Gold has 10. Crude oil has 100 per dollar.
@takeaways
- ES, MES, NQ and MNQ: 4 ticks per point.
- Dollars = points × point value × contracts.
- Always check whether a platform field means ticks or points.
@quiz
? You risk 12 points on 2 NQ contracts. What is the dollar risk?
* $480
- $48 :: That is 2 MNQ.
- $120 :: That uses the $5 tick value as if it were the point value.
> 12 × $20 × 2 = $480.
? You want a 15-point stop on ES and your platform uses ticks. What do you enter?
* 60
- 15 :: That is only 3.75 points.
- 4 :: That is one point.
> 15 points × 4 ticks = 60 ticks.
@sources cme-mnq, cme-mes, cme-guide
`,
'fut-micro': `
GOAL: Decide between E-mini and Micro contracts based on risk, not on ambition.
Micro E-mini contracts are **one tenth** of the size of the E-minis. They track the same index, trade the same hours and use the same tick size.
@visual fut-micro
| | E-mini | Micro |
| --- | --- | --- |
| S&P 500 | ES: $50 per point | MES: $5 per point |
| Nasdaq-100 | NQ: $20 per point | MNQ: $2 per point |
| Fees in dollars | Higher per contract | Lower per contract |
| Fees relative to size | Lower | Higher |
| Control over size | Coarse | Fine |
## Why micros are more than training wheels
**Precision.** With a $250 limit and a 20-point stop on NQ, one contract risks $400. That is too much, and you cannot trade 0.6 of a contract. On MNQ the risk is $40 each, so you can trade 6 for $240.
**Scaling out.** You cannot take half off a single NQ. You can take 5 off 10 MNQ.
## When the larger contract makes sense
Ten micros replace one E-mini but usually cost more in total fees. If your plan consistently calls for ten or more micros, check whether the larger contract is cheaper.
@box warn | The number on your screen looks small
"Only 10 contracts of MNQ" is the same exposure as one full NQ: about $420,000 with the index at 21,000. Judge size in dollars per point, not in number of contracts.
@end
@mistakes
- Moving to E-minis to feel like a "real" trader.
- Trading 30 micros without noticing that it is three E-minis.
- Ignoring fees when taking many small trades in micros.
@takeaways
- Micros are one tenth of the size, in the same market.
- They allow accurate sizing and partial exits.
- Compare total fees once you trade ten or more.
@quiz
? Your risk limit is $150 and your stop is 25 points on the Nasdaq-100. What is the largest position?
* 3 MNQ
- 1 NQ :: That risks $500.
- 4 MNQ :: That risks $200.
> 25 × $2 = $50 per MNQ. $150 ÷ $50 = 3.
? How many MES contracts have the same exposure as 2 ES?
* 20
- 2 :: One MES is a tenth of an ES.
- 200 :: That is ten times too many.
> Each ES equals 10 MES.
@sources cme-micro, cme-eq, cme-mnq, cme-mes
`,
'fut-markets': `
GOAL: Compare the major contracts and choose one that suits your account and schedule.
@visual fut-markets
## Different personalities
- **ES** has the deepest book of the stock index futures. Moves are smaller in percentage terms.
- **NQ** is concentrated in large technology companies. It usually moves more than ES, and faster.
- **RTY** tracks smaller US companies. It often behaves differently from ES and has a thinner book.
- **GC** reacts to interest rates, the dollar and geopolitical news.
- **CL** reacts to supply news and weekly inventory reports. It can move very fast.
## Compare dollars, not points
"NQ moves 250 points a day and ES moves 60." Multiply: 250 × $20 = $5,000 and 60 × $50 = $3,000. Now you can compare what a normal day means for each contract. These ranges are examples and change all the time, so use current ones.
@box scenario | Choosing with a $4,000 account
You want to risk 1%, or $40 per trade.
- MNQ with a 20-point stop: $40. One contract fits.
- MES with an 8-point stop: $40. One contract fits.
- MCL with a $0.40 stop: $40. One contract fits.
- Any full-size contract: does not fit with a realistic stop.
The account, not the preference, has made the choice.
@end
## Master one first
Each market has its own rhythm, news and typical range. Knowing one well is worth more than watching six. NQ and ES are also highly related, so holding both is close to [[risk-correlation|doubling one position]].
@mistakes
- Comparing markets by points.
- Trading crude oil through the weekly inventory report without knowing it is scheduled.
- Holding NQ and ES in the same direction and calling it diversification.
@takeaways
- Point values differ, so compare average daily range in dollars.
- Each market has its own drivers.
- Learn one market well before adding another.
@quiz
? Gold moves from 2,400.0 to 2,406.5. What did 1 MGC gain on a long position?
* $65
- $650 :: That is the full-size GC contract.
- $6.50 :: The micro has a value of $10 per dollar of price.
> 6.5 × $10 = $65.
? Which comparison is the most useful for risk?
* Average daily range multiplied by the point value
- Average daily range of each contract, measured in points :: A point is worth a different amount in each contract.
- The price of each contract :: Price alone does not show movement or value per point.
> Converting to dollars puts markets on the same scale.
@sources cme-eq, cme-micro, cme-guide
`,
'fut-margin': `
GOAL: Explain futures margin, and calculate your real leverage.
In stocks, margin is a **loan**. In futures, it is a **deposit** that shows you can cover losses. You are not borrowing and you pay no interest on it.
| Type | Meaning |
| --- | --- |
| **Initial margin** | Needed to open a position and hold it overnight |
| **Maintenance margin** | Minimum to keep it open. CME describes it as typically 80% to 90% of initial |
| **Day trading margin** | A lower amount some **brokers** allow during the day |
The exchange's clearinghouse sets the first two and changes them when volatility changes. CME says margin usually ranges from about 3% to 12% of contract value. Day trading margin is the broker's own decision.
@visual fut-leverage
## Leverage is a choice
Real leverage = value controlled ÷ account size. One MES at 6,000 controls $30,000.
- $30,000 account: 1 to 1. Similar to owning the stocks.
- $3,000 account: 10 to 1. A 1% move changes your account by 10%.
- $600 account: 50 to 1. A 2% move wipes it out.
The broker allows all three. That does not make them equally sensible.
## Margin calls
If your balance falls below maintenance, you must add money or reduce the position. Many brokers do not call. They close your position automatically, at the current price, and may charge a fee. **You can lose more than you deposited**, and you owe the difference.
@box warn | Low day margin is not a benefit
"Trade ES with $500" is advertising. With $500 in the account, a 10-point move, which can take less than a minute, ends your trading day.
@end
@mistakes
- Dividing the account by the margin to decide how many contracts to trade.
- Forgetting that margin requirements rise when markets are stressed.
- Holding a day-margin position past the broker's cutoff time.
@takeaways
- Futures margin is a deposit, not a loan and not a limit on losses.
- Leverage = value controlled ÷ account size.
- Size from your stop and risk limit, never from margin.
@quiz
? You have $5,000 and trade 2 MNQ at 21,000. What is your approximate leverage?
* 17 to 1
- 2 to 1 :: That counts contracts, not their value.
- 84 to 1 :: That is the value of 2 contracts divided by $1,000.
> 2 × $42,000 = $84,000. Divided by $5,000 is about 16.8.
? Your broker requires $100 of day margin for MNQ and you have $1,000. What does this tell you about a safe size?
* Very little. Safe size depends on your stop and risk limit
- That 10 contracts is a safe size for your account balance :: It is the most you are allowed to open.
- That you can lose at most $1,000 :: A fast move can cost more.
> Margin is a minimum deposit set by the broker, not advice.
@sources cme-margin, cme-posrisk, cme-hedge, cftc-lev
`,
'fut-roll': `
GOAL: Know when a contract expires, what rollover is, and how it affects charts.
Futures end. Index futures expire four times a year: on the third Friday of March, June, September and December. For ES, NQ and their micros, trading in the expiring contract stops at 9:30 a.m. ET that day.
## Rollover
Activity moves to the next contract shortly **before** expiration, usually during the week leading up to it. **Rolling** means closing the old month and opening the new one.
@visual fut-roll
Day traders have less to do. Start trading the new month when most of the volume is there. If you stay in the old one, you will see wider spreads and thinner markets.
## The price difference is not profit
The new contract trades at a different price, because its [[fut-how|basis]] covers a longer period. If March is 6,010 and June is 6,062, rolling a long position does **not** gain or lose 52 points. You sell one and buy the other at their own prices.
## What happens to your chart
Continuous charts join contracts together, in one of two ways:
- **Unadjusted:** shows real traded prices, with a jump at each roll.
- **Back-adjusted:** removes the jump by shifting older prices. Moves are accurate, but old price **levels** are not the ones that actually traded.
If your "all-time high" differs from someone else's by 100 points, this is often why.
@box scenario | A level that never existed
A trader marks support at 5,712 on a back-adjusted chart from a year ago. At the time, the contract actually traded near 5,540. The market has no memory of 5,712 as a price. For old levels, use an unadjusted chart or the index itself.
@end
@tool calendar | Mark roll week, so that a change in volume or price does not surprise you.
@mistakes
- Trading the old contract after volume has moved.
- Backtesting on unadjusted data and counting roll gaps as profits.
- Leaving a position open into the last trading morning.
@takeaways
- ES and NQ expire on the third Friday of March, June, September and December.
- Switch when volume switches.
- Know whether your chart is adjusted.
@quiz
? It is the Wednesday before expiration and most volume is now in the next month. What should a day trader do?
* Trade the next month's contract
- Stay in the old one until it expires :: Liquidity there is falling.
- Stop trading until after expiration :: The new contract trades normally.
> Liquidity has moved, and so should you.
? You roll a long position from 6,010 (old) to 6,062 (new). What did you gain from the difference?
* Nothing. The two contracts simply have different prices
- 52 points :: You paid 6,062 for the new one, so there is no gain.
- You lost 52 points, because the new contract costs more :: You also sold the old one at its market price.
> The gap mainly reflects financing cost for the extra three months.
@sources cme-mnq, cme-mes, cme-why
`,
'fut-hours': `
GOAL: Know when index futures trade, and plan for breaks, holidays and thin periods.
CME equity index futures trade from **Sunday 6:00 p.m. to Friday 5:00 p.m. ET**, with a break from 5:00 to 6:00 p.m. every day.
@visual fut-day
## The trading day begins the evening before
At 6:00 p.m. on Monday, Tuesday's session starts. A trade at 8:00 p.m. on Monday counts toward **Tuesday** for settlement and, at many prop firms, for daily loss limits. If you keep a journal, decide which date you use and stay with it.
## Regular and overnight hours
**RTH** normally means 9:30 a.m. to 4:00 p.m. ET, when US stocks trade. Everything else is overnight or extended trading. Overnight markets are open and usually thinner: wider spreads, less depth, and larger effects from single orders.
## Holidays
Futures and stock exchanges do not always close together. On some US holidays, stocks are closed while futures trade until an early halt. Contracts for metals or energy may follow different times from indexes.
@box scenario | A quiet Monday
It is Presidents' Day. The stock market is closed, and ES is open until an early halt at 1:00 p.m. ET. Volume is a fraction of normal. A setup appears on your 5-minute chart. The pattern looks the same, but the market behind it does not. Staying flat is a reasonable decision.
@end
@tool calendar | Tradeprint's Calendar shows full closures, early closes and changed sessions for both stocks and CME futures.
@mistakes
- Holding a position into the 5:00 p.m. break by accident.
- Trading holiday sessions at normal size.
- Counting an evening trade toward the wrong day.
@takeaways
- Nearly 24 hours, five days a week, with a daily one-hour break.
- A new trading day begins at 6:00 p.m. ET.
- Check holiday hours for your specific product.
@quiz
? You lose $200 on a trade at 7:30 p.m. ET on Tuesday. Which trading day does it normally count toward?
* Wednesday
- Tuesday :: Tuesday's session ended at 5:00 p.m.
- Neither, because it is after hours :: Futures trade in the evening as part of the next session.
> The session that opens at 6:00 p.m. belongs to the next day.
? Why should you reduce size during a holiday session?
* Fewer participants usually mean thinner markets and worse fills
- Tick values are different on holidays :: Contract terms do not change.
- Profits and losses are not credited to accounts on exchange holidays :: They are settled as usual, though timing can shift.
> Liquidity is the main difference.
@sources cme-mnq, cme-mes, cme-eq
`,
'fut-pnl': `
GOAL: Calculate gross and net P&L for any futures trade.
**Gross P&L = points gained × point value × contracts**
**Net P&L = gross P&L minus commissions and fees**
Points gained means exit minus entry for a **long**, and entry minus exit for a **short**.
@visual fut-pnl-w
@box example | Three trades
**1. Long 2 MNQ,** 21,010.00 to 21,034.50. Points: +24.50. Gross: 24.5 × $2 × 2 = $98. Fees at $1.20 each: $2.40. **Net: $95.60.**
**2. Short 1 ES,** 6,012.50 to 6,018.25. Points: -5.75. Gross: -5.75 × $50 = -$287.50. Fees $4.50. **Net: -$292.**
**3. Long 4 MES, scaling out.** Entry 5,990. Sell 2 at 5,996 and 2 at 6,004. First half: 6 × $5 × 2 = $60. Second half: 14 × $5 × 2 = $140. Gross $200. Fees at $1.40 each: $5.60. **Net: $194.40.**
@end
## Expectations in dollars and in R
If trade 1 had a 12-point stop, the risk was 12 × $2 × 2 = $48. A gross gain of $98 is a little over **2R**. Dollar results change with size. R lets you compare trades fairly. See [[risk-r|thinking in R]].
@tool trades | Log entry, exit and contracts, and compare Tradeprint's figure with your broker's statement. Differences are usually fees.
@mistakes
- Reversing the sign on shorts.
- Leaving out fees, which matters most for frequent small trades.
- Averaging scaled exits without weighting them by contracts.
@takeaways
- Points × point value × contracts, then subtract fees.
- Calculate partial exits separately.
- Keep results both in dollars and in R.
@quiz
? Short 3 MNQ from 21,100 to 21,070. Gross P&L?
* +$180
- -$180 :: A short gains when price falls.
- +$1,800 :: That is 3 NQ.
> 30 × $2 × 3 = $180.
? Long 1 NQ gains 8 points, with $4.50 in fees. Net P&L?
* $155.50
- $160.00 :: That is gross.
- $11.50 :: That uses the MNQ point value.
> 8 × $20 = $160, minus $4.50.
@sources cme-guide, cme-mnq, cme-mes
`,
'fut-sizing': `
GOAL: Size futures positions correctly when contracts cannot be divided.
The formula from [[fnd-sizing|position sizing]] still applies: contracts = dollars at risk ÷ (stop in points × point value). In futures, the answer must be a whole number, **rounded down**.
@visual fut-size-w
## A process you can repeat
1. Write down your maximum loss in dollars. Subtract estimated fees and a little slippage.
2. Find the stop on the chart.
3. Multiply stop by point value to get risk per contract.
4. Divide and round down.
5. If the result is zero, use a micro or skip the trade.
@box example | Including the real costs
Limit $200. Stop 18 points on MNQ. Allow 1 point of slippage and $1.20 in fees.
Risk per contract: 19 × $2 + $1.20 = $39.20.
$200 ÷ $39.20 = 5.1, so **5 contracts**, for about $196 of realistic risk.
Without costs you would have calculated 5.5 and also traded 5. With a tighter stop or a smaller limit, the difference can change the answer.
@end
## Size changes with the day
A 15-point stop on a quiet day might need to be 45 on a volatile one. Same dollars, one third of the contracts. Traders who always trade "my usual 5" are taking a very different risk each day without deciding to.
@tool calculator | Tradeprint's position sizer uses the same formula with your own numbers.
@mistakes
- Choosing contracts first, then finding a stop that fits.
- Adding a contract because "the last three won."
- Ignoring slippage on tight stops, where it matters most.
@takeaways
- Round down, always.
- Include fees and some slippage.
- Let the number of contracts vary with the stop.
@quiz
? Limit $400, stop 22 points on ES. What is the correct action?
* Do not trade ES. Use MES, or skip the trade
- Trade 1 ES and tighten the stop to 8 points :: The stop belongs where the idea is wrong, not where the budget ends.
- Trade 1 ES anyway :: That risks $1,100.
> 22 × $50 = $1,100 per ES. On MES it is $110 each, so 3 contracts fit.
? Your stop doubles because volatility doubled, and you keep the same contract count. What happened to your risk?
* It doubled
- It stayed the same :: Contracts × a wider stop costs more.
- It halved :: That would need a quarter of the contracts.
> Risk is proportional to stop distance.
@sources cme-posrisk, cme-mnq, cme-mes
`,
'fut-costs': `
GOAL: List every cost of a futures trade and see how it affects your strategy.
A round trip (one entry and one exit) includes:
- **Broker commission.**
- **Exchange and clearing fees.**
- **A small regulatory fee** charged by the NFA.
- **Platform or routing fees**, at some brokers.
- **Market data**, usually a monthly subscription.
- **The spread and slippage**, which never appear on a statement.
@visual fut-costs
## Costs scale with activity
| Trades per day | Contracts | Fees at $1.20 each | Per month (21 days) |
| --- | --- | --- | --- |
| 3 | 4 MNQ | $14.40 | $302 |
| 10 | 4 MNQ | $48.00 | $1,008 |
| 25 | 4 MNQ | $120.00 | $2,520 |
The last trader must earn $2,520 a month before making the first dollar.
## The hidden half
If you enter and exit with market orders, you typically pay the spread once per round trip. One tick on MNQ is $0.50 per contract. Add one tick of slippage and you have paid another $1.00, nearly as much again as the fees.
@box example | The target is too small
A strategy targets 4 points on MNQ and stops at 4. It wins 55% of the time.
Gross per contract: 0.55 × $8 minus 0.45 × $8 = **+$0.80** per trade.
Fees: **$1.20**.
The strategy is right more often than wrong and loses $0.40 on every contract.
@end
## Lowering costs
Trade less often, aim for larger moves, use limit orders where the risk of missing the trade is acceptable, and compare total fees between brokers. The first one is usually the most effective.
@mistakes
- Testing a strategy without costs.
- Looking at the commission only and ignoring exchange fees.
- Forgetting monthly data and platform charges.
@takeaways
- Fees, spread and slippage all count.
- Small targets and high frequency suffer the most.
- Include costs in every test and every plan.
@quiz
? 8 round trips a day with 2 contracts at $1.40 each. What are the monthly fees, for 21 days?
* $470.40
- $22.40 :: That is one day.
- $235.20 :: That is one contract.
> 8 × 2 × 1.40 = $22.40 × 21 = $470.40.
? Which strategy is hurt the most by costs?
* 30 trades a day with a 3-point target
- 1 trade a day with a 60-point target :: Costs are a small share of the target.
- 2 trades a week with a 150-point target :: Costs are almost negligible.
> Cost as a share of the target is what matters.
@sources cme-guide, cme-tca, harris
`,
'fut-slippage': `
GOAL: Explain slippage, estimate it, and reduce it.
**Slippage** is the difference between the price you expected and the price you got. It can go in your favor. With stop orders it usually does not.
@visual fut-slip
## Three causes
1. **Speed.** Price moves between your decision and the fill.
2. **Size.** Your order is larger than what is available at the best price, so it takes the next level too.
3. **Gaps.** No trades happen at your price at all.
## When it is worst
- The seconds around scheduled news.
- The first minute after 9:30 a.m.
- Overnight and on holidays.
- Reopenings after a break, especially Sunday at 6:00 p.m.
- When a widely watched level breaks and many stops trigger together.
CME Group studied the volatility of March 2020 and found that, although visible depth fell by about 90%, average fills held up better than depth suggested. The worst cases were still several ticks off. Averages look fine. The tail is what hurts.
## Reducing it
- Use smaller size in fast markets.
- Close or reduce before major releases.
- Use limit orders for targets, where missing the fill is acceptable.
- Avoid placing a stop exactly at the level where everyone has one.
@box scenario | Know your own number
For one month, record the expected and actual price on every stop. If you average 0.75 points on MNQ, add 0.75 to every risk calculation. If three trades slipped by more than 8 points and all were at 8:30 a.m., the solution is obvious.
@end
@mistakes
- Believing the backtest that assumes perfect fills.
- Blaming the broker for normal market behavior.
- Using a stop-limit to avoid slippage, then not getting out at all.
@takeaways
- Stops become market orders, so the fill can be worse.
- News, the open, thin sessions and crowded levels make it worse.
- Measure your own slippage and include it.
@quiz
? Your sell stop is at 6,000. Price jumps from 6,002 to 5,996 on news. Where is the most likely fill?
* Near 5,996
- 6,000 :: Nothing traded there.
- 6,002 :: The stop had not been triggered yet.
> The stop triggers, then fills at the next available price.
? What most reliably reduces slippage?
* Trading smaller size in liquid hours
- Using a wider monitor :: That changes nothing about execution.
- Moving the stop further away after entry :: That raises risk. It does not improve the fill.
> Size relative to liquidity is the main factor you control.
@sources cme-liq, cme-depth, inv-stops, harris
`,
'fut-risk': `
GOAL: Combine size, stops and daily limits into a plan for leveraged products.
Futures are efficient. That works in both directions. The controls below matter more here than in almost any other product available to individuals.
@visual fut-limits
## Price limits and halts
CME equity index futures have price limits that are linked to the stock market's circuit breakers, with levels at 7%, 13% and 20% below the reference price during US stock hours. Overnight there are limits in both directions. These rules are updated from time to time, so check the exchange. A halt does not protect you. It means you cannot get out.
## Overnight risk
Your stop works overnight in futures, but markets are thinner. The largest gaps occur between Friday's close and Sunday's open, when nothing trades. If a position would worry you over a weekend, that is useful information about its size.
## A simple structure
| Control | Example |
| --- | --- |
| Risk per trade | 0.5% to 1% of the account |
| Daily loss limit | 2 to 3 times the risk per trade |
| Maximum contracts | A fixed ceiling, however good the setup looks |
| Weekly limit | Stop and review after losing a set amount |
| News rule | Flat 5 minutes before listed events |
@box scenario | Two traders, one bad morning
Both lose their first three trades. **Dana** risks 0.5% each and stops for the day at 1.5%: down $150 on $10,000. **Eli** has no limit and increases size to recover. By noon he is down $1,900. Tomorrow Dana needs a 1.5% gain to recover. Eli needs about 23%.
@end
The CFTC reports that most retail self-directed futures traders lose money. A plan like this does not give you an edge. It keeps you in the game long enough to find out whether you have one.
@tool rules | Daily loss limits, maximum trades and maximum contracts can all be tracked as Playbook Rules, per account.
@mistakes
- Counting on a price limit or the broker to stop your losses.
- Holding oversized positions through a weekend.
- Setting a daily limit and then negotiating with it.
@takeaways
- Size is the only control that always works.
- Halts can trap you. They do not save you.
- Decide daily and weekly limits before the session.
@quiz
? The market falls so quickly that futures trading is halted while you are long. What is your situation?
* You remain exposed and cannot exit until trading resumes
- Your loss is capped at the halt price :: It may reopen lower.
- Your broker closes the position at the stop price you had set :: No trades can take place during a halt.
> Limits protect the market's functioning, not your position.
? With 1% risk per trade and a daily limit of 3%, how many full losses in a row end your day?
* 3
- 1 :: One loss uses a third of the limit.
- 10 :: That would be 10%.
> 3 × 1% reaches the limit.
@sources cftc-ny, cftc-retail, cme-posrisk, cme-margin
`
  });
})();
