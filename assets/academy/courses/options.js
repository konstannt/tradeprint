/* Tradeprint Academy · Options Trading
   Prices in examples come from a Black-Scholes model: stock $100, 25% volatility, 4% rate, no dividends, unless stated. */
(function () {
  const A = window.TPAcademy;
  const g = (k, d, iv, t = 'call', S = 100) => A.bs(t, S, k, d, iv);

  A.figures({
    'opt-sides': { type: 'table', title: 'Four basic positions', tag: false, head: ['', 'Buyer (long)', 'Seller (short)'], rows: [['**Call**', 'Pays a premium. **May** buy at the strike.', 'Receives the premium. **Must** sell at the strike if assigned.'], ['**Put**', 'Pays a premium. **May** sell at the strike.', 'Receives the premium. **Must** buy at the strike if assigned.'], ['**Maximum loss**', 'The premium paid', 'Call: unlimited if uncovered. Put: strike minus premium']] },
    'opt-call-pay': { type: 'payoff', title: 'Long call: strike $100, premium $3.02', legs: [['call', 100, 1, 3.02]], dom: [85, 120], cap: 'Profit and loss at expiration for one contract (100 shares), before fees. The line stays flat below $100 because the buyer can simply let the option expire.' },
    'opt-put-pay': { type: 'payoff', title: 'Long put: strike $100, premium $2.69', legs: [['put', 100, 1, 2.69]], dom: [80, 115], cap: 'The mirror image. It gains below the breakeven of $97.31.' },
    'opt-strikes': { type: 'table', cls: 'is-num', title: 'Call premiums by strike: stock at $100, 30 days left', head: ['Strike', 'Premium', 'Cost for one contract', 'Breakeven', 'Move needed'], rows: [['$90', '$10.49', '$1,049', '$100.49', '+0.5%'], ['$95', '$6.21', '$621', '$101.21', '+1.2%'], { cells: ['**$100**', '$3.02', '$302', '$103.02', '+3.0%'], tone: 'hl' }, ['$105', '$1.17', '$117', '$106.17', '+6.2%'], ['$110', '$0.35', '$35', '$110.35', '+10.4%']], cap: 'Cheaper is not better value. The $110 call costs only $35, and it needs the stock to rise more than 10% in a month just to break even at expiration.' },
    'opt-value': { type: 'line', title: 'A $100 call with 30 days left', yf: 'usd', xf: 'usd', xl: 'Stock price', dom: [85, 115], h: 270, series: [{ name: 'Option price', tone: 'a', fn: x => g(100, 30, 0.25, 'call', x).price }, { name: 'Intrinsic value', tone: 'b', fn: x => Math.max(0, x - 100) }], ann: [['v', 100, 'Strike'], ['n', 100, 3.02, '1', 'l'], ['n', 112, 12.45, '2', 'l']], notes: ['At $100 there is no intrinsic value. The whole $3.02 is extrinsic, and extrinsic value is largest here.', 'Far above the strike, most of the price is intrinsic and the two lines nearly meet.'] },
    'opt-money': { type: 'table', title: 'Stock at $100', head: ['Strike', 'Call', 'Put'], rows: [['$90', '**ITM** by $10', 'OTM'], ['$95', '**ITM** by $5', 'OTM'], { cells: ['**$100**', 'ATM', 'ATM'], tone: 'hl' }, ['$105', 'OTM', '**ITM** by $5'], ['$110', 'OTM', '**ITM** by $10']] },
    'opt-greeks-delta': { type: 'widget', w: 'greeks', show: 'delta', title: 'Greeks explorer: $100 strike' },
    'opt-gamma-time': { type: 'line', title: 'Gamma by stock price at three expirations', yf: 'd2', xf: 'usd', xl: 'Stock price · strike $100', dom: [88, 112], h: 270, series: [{ name: '30 days', tone: 'a', fn: x => g(100, 30, 0.25, 'call', x).gamma }, { name: '7 days', tone: 'b', fn: x => g(100, 7, 0.25, 'call', x).gamma }, { name: '1 day', tone: 'c', fn: x => g(100, 1, 0.25, 'call', x).gamma }], cap: 'With one day left, gamma is tall and narrow. Close to the strike, a small move changes the option completely. A few dollars away, almost nothing happens.' },
    'opt-theta-curve': { type: 'line', title: 'An at-the-money option losing value, stock unchanged', yf: 'usd', xl: 'Days passed out of 60', dom: [0, 59.9], y: { min: 0, max: 5 }, h: 260, series: [{ name: 'Option price', tone: 'b', area: true, fn: x => g(100, 60 - x, 0.25).price }], ann: [['n', 0, 4.36, '1', 'r'], ['n', 30, 3.02, '2'], ['n', 53, 1.42, '3']], notes: ['60 days left: $4.36.', '30 days left: $3.02. The first 30 days cost $1.34.', '7 days left: $1.42. The remaining week will take all of that if the stock stays put.'] },
    'opt-vega-lines': { type: 'line', title: 'Same strike, two expirations, changing volatility', yf: 'usd', xf: 'pct', xl: 'Implied volatility', dom: [10, 60], h: 260, series: [{ name: '180 days left', tone: 'a', fn: x => g(100, 180, x / 100).price }, { name: '30 days left', tone: 'b', fn: x => g(100, 30, x / 100).price }], cap: 'The longer option is steeper. One extra point of volatility adds about $0.28 per share to the 180-day call and about $0.11 to the 30-day call.' },
    'opt-dashboard': { type: 'table', cls: 'is-num', title: 'Long 5 calls: strike $100, 30 days, stock at $100', head: ['Greek', 'Per share', 'Whole position', 'Meaning'], rows: [['Delta', '0.53', '+266', 'Behaves like about 266 shares'], ['Gamma', '0.055', '+28', 'Delta grows by about 28 if the stock rises $1'], ['Theta', '-0.053', '-$26', 'Loses about $26 per day'], ['Vega', '0.114', '+$57', 'Gains about $57 if volatility rises one point']], cap: 'Multiply the per-share figure by 100 shares and 5 contracts. This is how to read a position: in dollars, not in decimals.' },
    'opt-skew': { type: 'line', title: 'Implied volatility by strike', yf: 'pct', xf: 'num', xl: 'Strike · price at 100', dom: [80, 120], y: { min: 10, max: 40 }, h: 240, series: [{ name: 'Typical index skew', tone: 'a', fn: x => 18 + (100 - x) * 0.55 + Math.max(0, x - 100) * 0.42 + Math.pow((x - 100) / 14, 2) }, { name: 'Typical smile around an event', tone: 'b', fn: x => 24 + Math.pow((x - 100) / 6.2, 2) }], cap: 'Index options usually charge more volatility for low strikes, because investors want crash protection. Shapes here are illustrative.' },
    'opt-crush': { type: 'table', cls: 'is-num', title: 'A $100 call bought the day before earnings', head: ['', 'Stock', 'Implied volatility', 'Option price', 'Result per contract'], rows: [['Before the report', '$100', '90%', '$5.01', ''], { cells: ['After: stock unchanged', '$100', '40%', '$2.08', '**-$293**'], tone: 'neg' }, { cells: ['After: stock up 4%', '$104', '40%', '$4.72', '**-$29**'], tone: 'neg' }, { cells: ['After: stock up 8%', '$108', '40%', '$8.22', '**+$321**'], tone: 'pos' }], cap: 'Seven days to expiration before the report and six after. The stock rose 4% and the call buyer still lost money.' },
    'opt-oi-table': { type: 'table', title: 'How the two numbers change', head: ['Trade', 'Volume', 'Open interest'], rows: [['A buys 10 to open, B sells 10 to open', '+10', '+10: new contracts exist'], ['A sells 10 to close, C buys 10 to open', '+10', 'No change: a contract changed hands'], ['A sells 10 to close, B buys 10 to close', '+10', '-10: contracts are gone']] },
    'opt-chain': { type: 'table', cls: 'is-chain', title: 'A simplified chain: stock at $100, 30 days left', head: ['Call bid / ask', 'Delta', 'OI', 'Strike', 'OI', 'Delta', 'Put bid / ask'], rows: [{ cells: ['10.35 / 10.65', '0.94', '310', '**90**', '4,120', '-0.06', '0.17 / 0.21'], tone: 'itm' }, { cells: ['6.10 / 6.30', '0.79', '980', '**95**', '6,540', '-0.21', '0.87 / 0.92'], tone: 'itm' }, { cells: ['2.99 / 3.05', '0.53', '8,870', '**100**', '7,960', '-0.47', '2.66 / 2.72'], tone: 'hl' }, ['1.14 / 1.19', '0.28', '9,430', '**105**', '1,210', '-0.72', '5.70 / 5.95'], ['0.33 / 0.38', '0.11', '5,280', '**110**', '240', '-0.89', '9.80 / 10.20']], cap: 'Start in the middle column. Calls are on the left, puts on the right. The lightly shaded rows are calls in the money. Notice how the spreads widen where open interest is low.' },
    'opt-spread-cost': { type: 'table', cls: 'is-num', title: 'What it costs to enter and exit immediately', head: ['Option', 'Bid / ask', 'Middle', 'Cost per contract', 'Share of price'], rows: [['Active index ETF', '3.10 / 3.12', '3.11', '$2', '0.6%'], ['Large stock', '2.95 / 3.05', '3.00', '$10', '3.3%'], ['Small stock', '1.10 / 1.60', '1.35', '$50', '37%']], cap: 'Buying at the ask and selling at the bid, with no change in the stock. The third trade needs a large gain before it reaches zero.' },
    'opt-expiry': { type: 'flow', title: 'Four ways a stock option can end', tag: false, alt: true, steps: [['Close it', 'Sell what you bought, or buy back what you sold. Most common.'], ['Exercise', 'The holder uses the right. Shares change hands at the strike.'], ['Assignment', 'A seller is selected and must deliver or buy the shares.'], ['Expire', 'Out of the money at the end: worthless.']] },
    'opt-0dte': { type: 'line', title: 'An at-the-money SPX option on its last day, index unchanged', yf: 'num', xl: 'Hours since 9:30 a.m. · price in index points', dom: [0, 6.5], y: { min: 0, max: 12 }, h: 250, series: [{ name: 'Option price', tone: 'b', area: true, fn: x => g(6000, (6.5 - x) / 24, 0.15, 'call', 6000).price }], ann: [['n', 0, 9.9, '1', 'r'], ['n', 4.5, 5.45, '2'], ['n', 6, 2.7, '3']], notes: ['9:30 a.m.: about 9.9 points, or $990 per contract.', '2:00 p.m.: about 5.5 points. Nearly half is gone with no move in the index.', '3:30 p.m.: about 2.7 points. A 10-point move now changes everything. No move means it is almost worthless.'] },
    'opt-vert-w': { type: 'widget', w: 'payoff', start: 'bullcall', only: ['bullcall', 'bearput', 'bullput', 'longcall'], title: 'Vertical spreads: compare them with a single call' },
    'opt-multi-w': { type: 'widget', w: 'payoff', start: 'condor', only: ['condor', 'straddle', 'covered', 'csp', 'shortcall'], title: 'Explore other structures' },
    'opt-risk-size': { type: 'table', cls: 'is-num', title: 'Sizing by maximum loss: $300 limit', head: ['Position', 'Maximum loss per contract', 'Contracts at $300'], rows: [['Long $105 call at $1.17', '$117', '2'], ['$100/$110 bull call spread at $2.67', '$267', '1'], ['$95/$90 bull put spread, $0.70 credit', '$430', '0'], ['Uncovered $105 call', 'No limit', 'Cannot be sized this way']] }
  });

  A.define('options', {
'opt-calls-puts': `
GOAL: Explain what the buyer and the seller of a call and a put each agree to.
An option is a contract about a **possible** future trade.
- A **call** gives its buyer the right to **buy** at a fixed price.
- A **put** gives its buyer the right to **sell** at a fixed price.
The fixed price is the **strike**. The right ends on the **expiration date**. For this right, the buyer pays the seller a **premium**.
@visual opt-sides
## Rights and obligations
This is the most important point in the course. The buyer has a **choice**. The seller, also called the writer, has given up that choice in exchange for the premium. If a holder exercises, an assigned seller must perform.
@visual opt-call-pay
## A plain comparison
- A put on a stock you own works like insurance. You pay a premium, and if the price collapses you can still sell at the strike.
- A call works like a reservation. You pay to lock in a price. If you no longer want it, you lose only the fee.
One standard US stock option covers **100 shares**. A premium quoted at $3.02 costs $302.
@visual opt-put-pay
@box warn | Selling is not the opposite of a small risk
A call buyer risks the premium. The seller of an **uncovered** call takes on a loss with no upper limit, because a stock can rise without limit. The same contract has very different risks on its two sides.
@end
@mistakes
- Thinking that selling a call is the same as buying a put. Both are bearish, but the risks differ greatly.
- Forgetting the 100 multiplier.
- Assuming you must exercise to profit. Most traders simply sell the option.
@takeaways
- Calls are the right to buy. Puts are the right to sell.
- Buyers have rights. Sellers have obligations.
- A buyer's loss is limited to the premium. A seller's may not be.
@quiz
? You buy one put with a $50 strike for $1.40. What is the most you can lose, before fees?
* $140
- $5,000 :: That is the value of the shares, which you are not required to buy.
- $1.40 :: The premium is quoted per share, and the contract covers 100.
> 1.40 × 100 = $140, the premium paid.
? Who can be required to buy shares at the strike price?
* The seller of a put
- The buyer of a put :: They have the right to sell.
- The buyer of a call :: They may buy, but nobody can require it.
> The put seller accepted that obligation in return for the premium.
@sources occ-odd, oic-overview, finra-options
`,
'opt-strike': `
GOAL: Compare strikes by total cost, breakeven and the move they need.
Every option trade involves two prices: the **strike**, which is fixed, and the **premium**, which changes constantly.
@visual opt-strikes
## Breakeven at expiration
- Call: strike **plus** premium.
- Put: strike **minus** premium.
For the $100 call at $3.02, the stock has to finish above $103.02 for a profit at expiration. Being right about direction is not enough. A finish at $102 is a loss of $1.02 per share, or $102.
Before expiration you can profit without reaching breakeven, because the option still holds time value.
## What sets the premium
| Input | If it rises, calls | If it rises, puts |
| --- | --- | --- |
| Stock price | Gain | Lose |
| Strike | Cheaper | More expensive |
| Time left | Gain | Usually gain |
| Implied volatility | Gain | Gain |
| Interest rates | Slight gain | Slight loss |
| Expected dividends | Lose | Gain |
@box example | Three ways to use $300
- One $100 call for $302. Needs +3.0% by expiration.
- Two $105 calls for $234. Need +6.2%.
- Eight $110 calls for $280. Need +10.4%.
If the stock rises 5% to $105 at expiration, the first makes $198, the second loses all $234, and the third loses all $280.
@end
@mistakes
- Choosing the cheapest strike because you can afford more contracts.
- Reading breakeven as the price where the option starts to gain value today.
- Comparing premiums between stocks with very different prices.
@takeaways
- Call breakeven = strike + premium. Put breakeven = strike minus premium.
- Lower premium usually means a bigger move is needed.
- Think in total cost and required move, not in price per contract.
@quiz
? You buy a $60 put for $2.50. Where is your breakeven at expiration?
* $57.50
- $62.50 :: That adds the premium, which is the formula for calls.
- $60.00 :: That ignores what you paid.
> 60 minus 2.50 = 57.50.
? The stock ends exactly at your call's strike. What is your result at expiration?
* You lose the full premium
- You break even :: The option has no value, and you paid for it.
- You make a small profit :: It needs to finish above strike plus premium.
> At the strike the option has no intrinsic value.
@sources oic-overview, occ-odd, hull
`,
'opt-value': `
GOAL: Split any premium into intrinsic and extrinsic value.
**Premium = intrinsic value + extrinsic value.**
- **Intrinsic** is what the option would be worth if exercised right now. For a call: stock price minus strike, never below zero. For a put: strike minus stock price, never below zero.
- **Extrinsic** is everything else. It pays for time and uncertainty. It is often called **time value**.
@visual opt-value
@box example | Two calls on a $100 stock
- **$95 call at $6.21.** Intrinsic $5.00. Extrinsic $1.21.
- **$105 call at $1.17.** Intrinsic $0. Extrinsic $1.17.
If the stock is still at $100 at expiration, the first is worth $5.00 and the second is worth nothing. The first loses 19% and the second loses 100%.
@end
## The rule that never changes
**Extrinsic value is zero at expiration.** Whatever extrinsic value you paid for will disappear. A buyer needs a gain in intrinsic value that is larger than that loss.
## Where extrinsic value is highest
At the money. That is where the outcome is most uncertain. Deep in-the-money options behave almost like the stock, and far out-of-the-money ones are cheap because they will probably expire worthless.
## Why exercising early usually wastes money
Exercising captures only intrinsic value. Selling the option captures intrinsic **and** whatever extrinsic value remains. A common exception involves dividends. See [[opt-assignment|exercise and assignment]].
@mistakes
- Exercising a profitable option when selling it would bring in more.
- Buying options that are entirely extrinsic without realizing it.
- Thinking an option is cheap because its price is low.
@takeaways
- Intrinsic is real now. Extrinsic pays for possibility.
- Extrinsic goes to zero at expiration.
- It is largest at the money.
@quiz
? A stock is at $82. A $80 call trades at $3.60. How much is extrinsic?
* $1.60
- $2.00 :: That is the intrinsic value.
- $3.60 :: Part of the premium is intrinsic, since the strike is below the stock price.
> 3.60 minus (82 minus 80) = 1.60.
? What is an option's extrinsic value at the moment it expires?
* Zero
- Whatever you paid for it :: It has decayed away by then.
- Half of the premium :: No fixed share remains.
> With no time left, only intrinsic value counts.
@sources oic-overview, hull
`,
'opt-expiration': `
GOAL: Choose expirations deliberately, and know the settlement details that catch people out.
Every option has an end date. Time is what an option buyer pays for, so this choice matters as much as the strike.
| Type | Time to expiration | Character |
| --- | --- | --- |
| 0DTE | Same day | Extreme sensitivity, almost no time value |
| Weekly | Days to a few weeks | Fast decay |
| Monthly | Third Friday of the month | Usually the most activity |
| LEAPS | More than a year | Slow decay, high volatility exposure |
## American and European
This is about **when** an option can be exercised, not where it trades.
- **American-style:** any time up to expiration. US stock and ETF options.
- **European-style:** only at expiration. Many index options, including SPX.
## Settlement
- **Physical:** shares change hands. Stock and ETF options.
- **Cash:** only the difference is paid. SPX and other index options.
SPX has two kinds of settlement time. The traditional monthly contract settles to an **opening** value on expiration morning and stops trading the day before. The weekly contracts (SPXW) settle at the **close**. Holding the wrong one overnight has surprised many traders.
@box scenario | How much time to buy
You expect a move within two weeks. A two-week option gives you no room for error. If the move comes a day late, you lose everything. A six-week option costs more and loses value more slowly while you wait. Many traders buy more time than they think they need and sell before the final weeks.
@end
@mistakes
- Buying the shortest expiration because it is cheapest.
- Not checking whether an index option settles in the morning or at the close.
- Holding stock options into expiration without the money to take the shares.
@takeaways
- Time costs money. Too little of it is the more common mistake.
- American-style can be exercised early. European-style cannot.
- Check the settlement type before holding into expiration.
@quiz
? You are short an SPX option, which is European-style. Can you be assigned early?
* No, exercise is only possible at expiration
- Yes, at any time :: That applies to American-style options.
- Yes, but only on the days around a dividend payment :: That concerns American-style stock options.
> European-style options cannot be exercised before expiration.
? You expect a move "sometime in the next month." Which choice gives you the least room to be late?
* A 7-day option
- A 60-day option :: It leaves plenty of time after the expected window.
- A 45-day option :: It covers the month and some extra time.
> The option can expire before the move you are waiting for.
@sources occ-odd, oic-early, finra-options
`,
'opt-moneyness': `
GOAL: Classify any option as ITM, ATM or OTM, and know what each choice trades away.
**Moneyness** describes where the stock is relative to the strike.
- **In the money (ITM):** the option has intrinsic value.
- **At the money (ATM):** the strike is about equal to the stock price.
- **Out of the money (OTM):** no intrinsic value.
@visual opt-money
## It says nothing about your profit
An option can be in the money while you are losing. If you paid $6.21 for a $95 call and the stock ends at $99, the option is worth $4.00. It is $4 in the money, and you are down $2.21 per share.
## Trade-offs
| | ITM | ATM | OTM |
| --- | --- | --- | --- |
| Cost | Highest | Medium | Lowest |
| Share that is extrinsic | Small | Large | All of it |
| Reaction to a $1 move (delta) | High | About 0.50 | Low |
| Move needed | Small | Medium | Large |
| Chance of expiring worthless | Lower | About half | Higher |
OTM options appeal to people because the losses are small and the winners look spectacular. Most of them expire worthless, and the price reflects that. A low price is not a mistake the market made.
@box note | Delta as a rough probability
Traders often read delta as an approximate chance of finishing in the money. A 0.28 delta call has roughly a 28% chance. It is a convenient shortcut from the pricing model, not a measured frequency.
@end
@mistakes
- Saying "it is in the money" to mean "it is profitable."
- Buying far OTM options repeatedly without tracking the total cost.
- Forgetting that ITM and OTM are reversed for puts.
@takeaways
- ITM has intrinsic value. OTM does not.
- Moneyness and profit are different things.
- Cheap OTM options are cheap because they usually expire worthless.
@quiz
? A stock is at $47. Which option is in the money?
* A $50 put
- A $50 call :: The right to buy at $50 has no value when the stock is $47.
- A $45 put :: The right to sell at $45 has no value when the stock is $47.
> The right to sell at $50 is worth at least $3 when the stock is $47.
? You bought an option for $4.00. It is $3.00 in the money at expiration. What is your result?
* A loss of $1.00 per share
- A gain of $3.00 per share :: That leaves out what you paid.
- Breakeven :: You receive less than your cost.
> 3.00 minus 4.00 = -1.00.
@sources oic-overview, oic-together, hull
`,
'opt-delta': `
GOAL: Use delta to estimate price changes and total exposure.
**Delta** estimates how much an option's price changes when the stock moves $1.
- Calls have delta between **0 and 1**.
- Puts have delta between **0 and -1**.
A call with a delta of 0.53 gains about $0.53 per share, or $53 per contract, if the stock rises $1.
@visual opt-greeks-delta
## Three uses
1. **Estimate a change.** Stock +$2 and delta 0.40 means about +$0.80 per share.
2. **Measure exposure.** 10 contracts × 100 × 0.40 = 400 **share equivalents**. You have roughly the risk of 400 shares.
3. **Rough probability.** A 0.25 delta is often read as about a 25% chance of finishing in the money.
## Delta moves
Deep ITM options approach 1.00 and behave like stock. Far OTM options approach 0. The rate of change is [[opt-gamma|gamma]], the next lesson. Because of it, delta estimates are good for small moves and poor for large ones.
@box example | "Only $1,000"
You buy 30 contracts of a $0.35 call with a delta of 0.11. It costs $1,050. Your exposure is 30 × 100 × 0.11 = 330 shares of a $100 stock, about $33,000 worth. If the stock rises and delta grows to 0.40, you hold the equivalent of 1,200 shares. The same position has nearly four times the exposure.
@end
@mistakes
- Using today's delta to estimate a 10% move.
- Adding contracts without checking total share equivalents.
- Forgetting that short options reverse the sign.
@takeaways
- Delta is the change per $1 move in the stock.
- Contracts × 100 × delta gives share equivalents.
- It changes as price, time and volatility change.
@quiz
? You own 5 puts with a delta of -0.40. What is your exposure in share equivalents?
* Short 200 shares
- Long 200 shares :: Long puts gain when the stock falls, so exposure is negative.
- Short 2 shares :: That leaves out the 100 multiplier.
> 5 × 100 × -0.40 = -200.
? A call with a delta of 0.60 is priced at $4.00. The stock rises $1. What is the best estimate of the new price?
* About $4.60
- $5.00 :: That assumes the option moves one for one.
- $4.00 :: Delta says it will change.
> 4.00 + 0.60 = 4.60, and slightly more once gamma is included.
@sources oic-greeks, oic-together, hull
`,
'opt-gamma': `
GOAL: Explain gamma, and why it makes short-dated options behave so differently.
**Gamma** is how much delta changes when the stock moves $1. If delta is 0.50 and gamma is 0.055, then after a $1 rise delta is about 0.555.
@visual opt-gamma-time
## Good for buyers, dangerous for sellers
If you **own** options, gamma works for you. When you are right, your exposure grows. When you are wrong, it shrinks. If you are **short** options, the opposite holds: losses speed up as the move continues.
Nothing is free. Buyers pay for gamma through [[opt-theta|time decay]]. Sellers collect that decay in return for accepting the risk.
## Where it concentrates
- **Near the strike.** That is where the outcome is most uncertain.
- **Near expiration.** An ATM option with one day left has more than five times the gamma of one with 30 days left (0.305 against 0.055 in our example).
@box example | A better estimate
Delta 0.50, gamma 0.055, stock rises $3. Delta alone gives 3 × 0.50 = $1.50. Add half of gamma × move²: 0.5 × 0.055 × 9 = $0.25. Better estimate: **$1.75**. The gap grows quickly with the size of the move.
@end
## Pin risk
Close to expiration with the stock near your strike, delta can swing from almost 0 to almost 1 on a tiny move. Short option holders may not know whether they will be assigned. This is called **pin risk**, and it is a good reason to close short options before the final hour.
@mistakes
- Selling short-dated options for income without thinking about a sudden move.
- Assuming gamma is a separate thing from delta. It explains how delta behaves.
@takeaways
- Gamma is the change in delta per $1.
- It is highest at the money and near expiration.
- Buyers own it and pay in theta. Sellers owe it and collect theta.
@quiz
? Delta is 0.30 and gamma is 0.04. The stock rises $2. What is the new delta, roughly?
* 0.38
- 0.34 :: That is a $1 move.
- 0.30 :: Gamma means it changes.
> 0.30 + 2 × 0.04 = 0.38.
? Which position is hurt most by a sudden large move?
* A short at-the-money option expiring tomorrow
- A long at-the-money option expiring tomorrow :: High gamma helps the owner.
- A long at-the-money option expiring in a year :: Low gamma and long the option, so the risk is limited to the premium.
> It is short a lot of gamma, so losses accelerate.
@sources oic-greeks, oic-16, hull
`,
'opt-theta': `
GOAL: Estimate time decay, and understand why it speeds up.
**Theta** estimates how much an option loses as one day passes, if nothing else changes. A theta of -0.053 means about $0.053 per share, or $5.30 per contract, per day.
@visual opt-theta-curve
## Why it accelerates
At-the-money time value shrinks roughly with the **square root** of the time left. Going from 60 to 30 days cuts time by half, but value only by about 30%. The last days carry the steepest daily loss.
| Days left | Daily theta (ATM, stock at $100) |
| --- | --- |
| 60 | -$0.039 |
| 30 | -$0.053 |
| 7 | -$0.104 |
| 1 | -$0.266 |
This pattern is for ATM options. Far OTM options often lose most of their value **earlier**, since there is little left to lose at the end.
## Decay is not income
Sellers "collect theta," but not as a wage. They are paid for taking the risk of a large move. Over many trades, theta gains and losses from moves tend to be set against each other. Whether selling makes money depends on whether volatility was overpriced. See [[vix-iv-rv|implied versus realized]].
## Weekends
Options do lose value over a weekend, but the market usually prices it in ahead of time. Selling on Friday to "collect two free days" is not free.
@box scenario | Right, but late
You buy a 30-day ATM call for $3.02. The stock does nothing for three weeks, then rises $1.50. Your option has about nine days left. The rise adds value, but three weeks of decay have already taken roughly half of what you paid. You were right about direction and wrong about timing.
@end
@mistakes
- Believing decay is the same every day.
- Holding a losing long option in the final week, waiting for a miracle.
- Treating theta as guaranteed income.
@takeaways
- Theta is the daily cost of holding, all else equal.
- ATM decay accelerates near expiration.
- Theta is payment for gamma risk, not free income.
@quiz
? You own 4 contracts with a theta of -0.08. About how much do they lose per day, if nothing else changes?
* $32
- $0.32 :: That leaves out the 100 multiplier.
- $8 :: That is one contract.
> 4 × 100 × 0.08 = $32.
? Which at-the-money option loses value fastest per day?
* One with 3 days left
- One with 30 days left :: Decay is slower with more time.
- One with 300 days left :: Slowest of the three.
> ATM decay accelerates as expiration approaches.
@sources oic-greeks, oic-16, hull
`,
'opt-vega': `
GOAL: Measure an option's sensitivity to implied volatility.
**Vega** estimates how much an option's price changes when implied volatility changes by one percentage point.
A vega of 0.114 means that if IV goes from 25% to 26%, the option gains about $0.114 per share, or $11.40 per contract. If IV falls one point, it loses the same.
@visual opt-vega-lines
## Key facts
- **All long options have positive vega**, calls and puts alike. Buyers gain when IV rises. Sellers gain when it falls.
- **Longer options have more vega.** There is more time for volatility to matter.
- **ATM options have the most** for a given expiration.
That creates a pattern worth remembering. Short-dated options are mostly about **gamma**. Long-dated options are mostly about **vega**.
@box example | Direction right, volatility wrong
You buy a 180-day ATM call after a sharp market drop, with IV at 40%. The stock rises 3% over the next two weeks. At the same time, IV falls to 28% as things calm down. With a vega of about 0.28, twelve points of IV cost about **$3.36** per share. A 3% rise in a $100 stock gives back only about half of that. You were right and you lost.
@end
@box note | Not a Greek letter
Vega is not in the Greek alphabet. Also, "VEX" sometimes refers to vega exposure and sometimes to vanna exposure. See [[gex-vex|VEX and vanna]].
@end
@mistakes
- Buying long-dated options after a volatility spike without considering vega.
- Assuming puts gain when volatility falls because "fear is lower." They lose value from vega.
- Ignoring IV when a trade loses money and you cannot see why.
@takeaways
- Vega is the change per one point of implied volatility.
- Buyers are long vega. Sellers are short.
- Short-dated means gamma. Long-dated means vega.
@quiz
? You are short 2 puts with a vega of 0.15 each. IV rises 5 points. What is the effect from vega?
* A loss of $150
- A gain of $150 :: Sellers lose when IV rises.
- A loss of $1.50 :: That leaves out the 100 multiplier.
> 2 × 100 × 0.15 × 5 = $150, and short options lose when volatility rises.
? Which option is most sensitive to a change in implied volatility?
* At the money with one year left
- At the money with one day left :: It has almost no time for volatility to matter.
- Far out of the money with one week left :: Very little vega.
> Vega grows with time and is highest near the strike.
@sources oic-vega, oic-greeks, hull
`,
'opt-rho': `
GOAL: Know when interest rates matter, and read all the Greeks as one picture.
**Rho** estimates how much an option's price changes when interest rates change by one percentage point. Calls gain when rates rise. Puts lose.
For options with weeks to live, rho is usually tiny compared with the others. For options lasting a year or more, it can matter, especially when rates are changing.
## The Greeks as a dashboard
No Greek works alone. Together they describe what your position needs.
@visual opt-dashboard
Read this position in one sentence: "I have the exposure of about 266 shares, growing if I am right, and I pay $26 a day for it. I also want volatility to rise."
| You want | Position | You pay with |
| --- | --- | --- |
| A large move soon | Long gamma | Theta |
| Nothing to happen | Short gamma | Risk of a large loss |
| Volatility to rise | Long vega | Theta, slowly |
| Direction with less decay | Deep ITM option or a spread | More capital, or a capped gain |
## Their limits
- Each Greek assumes that **everything else stays fixed**. That never happens.
- They are correct for small changes and drift for large ones.
- They come from a model. Another model gives slightly different values.
- In a crash, price, volatility and liquidity all move at once.
@box example | What actually happened today?
A position gained $140. Delta explains +$230 (the stock rose). Theta explains -$26. Vega explains -$60 (volatility fell). The sum is +$144, close to the actual result. Doing this now and then teaches you more than any definition.
@end
@mistakes
- Looking only at delta.
- Expecting the Greeks to add up perfectly on large moves.
- Ignoring rho on LEAPS.
@takeaways
- Rho is small for short-dated options and larger for long-dated ones.
- Convert Greeks to dollars for your whole position.
- They describe small changes, one at a time.
@quiz
? You are long options with a short time left. Which pair best describes your position?
* Positive gamma, negative theta
- Negative gamma, positive theta :: That is the seller's side.
- Positive gamma, positive theta :: Owning gamma generally costs theta.
> Buyers gain from movement and pay for time.
? For which option does rho matter most?
* A call with two years to expiration
- A call at the same strike that expires this Friday :: Rates have almost no time to matter.
- A put that expires tomorrow :: Same reason.
> The effect of interest rates grows with time.
@sources oic-greeks, oic-together, hull
`,
'opt-iv': `
GOAL: Interpret implied volatility, IV rank and skew.
Every pricing input except one can be looked up. **Implied volatility** is the value that makes the model match the market price. It tells you how much movement the option is charging for.
It is quoted per year. An IV of 32% on a $100 stock implies a daily move of roughly 32 ÷ 16 = 2%, or $2.
## High compared with what?
A 60% IV is normal for a small biotech company and extreme for a utility. Two common comparisons:
- **IV rank:** where today's IV sits between the lowest and highest of the past year. (Today minus low) ÷ (high minus low).
- **IV percentile:** the share of days in the past year when IV was lower than today.
@box example | Same data, two answers
Over a year, IV was between 20% and 30% on almost every day, with one spike to 80%. Today it is 32%. **IV rank** = (32 minus 20) ÷ (80 minus 20) = 20%. That looks low. **IV percentile** might be 97%, because nearly every day was lower. One spike distorted the rank. Check both.
@end
## Skew
Different strikes have different IVs. This contradicts the basic model, which assumes one volatility for all.
@visual opt-skew
In stock indexes, low strikes usually have **higher** IV. Investors want protection against sharp declines, and markets fall faster than they rise.
@box method | A price, not a prophecy
IV tells you what the market charges. It is not a guarantee, and it is often wrong in both directions. Your question should be whether the price is fair for the risk you are taking.
@end
@mistakes
- Selling options just because IV is "high." It is often high for a reason.
- Comparing IV between different companies directly.
- Assuming one IV applies to the entire chain.
@takeaways
- IV is the option's price expressed as volatility.
- Compare it with the same product's own history.
- Skew means that different strikes have different IVs.
@quiz
? IV ranged from 15% to 45% over the past year and is now 30%. What is the IV rank?
* 50%
- 30% :: That is the IV itself.
- 67% :: That divides 30 by 45 and ignores the low.
> (30 minus 15) ÷ (45 minus 15) = 50%.
? Why do lower-strike index puts often have higher implied volatility?
* Investors pay extra for protection against sharp declines
- The exchange adds a fee to low strikes :: There is no such fee in IV.
- Lower strikes always have more time left until they expire :: Skew compares strikes with the same expiration.
> Steady demand for crash protection raises the price of those puts.
@sources oic-vega, hull, cboe-method
`,
'opt-crush': `
GOAL: Understand IV crush, and check whether an expected move is already priced in.
Before a known event such as earnings, nobody knows the result, so options become expensive. After the announcement, the uncertainty is gone and implied volatility drops at once. That drop is **IV crush**.
@visual opt-crush
## The expected move
You can estimate what the market is pricing. A quick method: take the price of the ATM **straddle** (call plus put) for the expiration right after the event. In this example it costs about $9.93 on a $100 stock, so the market is pricing a move of up to about 10% by expiration. A tighter rule of thumb uses around 85% of the straddle.
To profit from buying the straddle, the stock has to move **more** than that. "It is going to move a lot" is not enough. The question is whether it moves more than everyone already expects.
## Who is on the other side
Sellers collect the inflated premium and hope for a smaller move. They are paid for a real risk. A 20% gap overnight can cost many times the premium.
## Ways traders reduce the effect
- Use **spreads**. The option you sell also loses value in the crush.
- Choose **longer expirations**, where the event is a smaller part of the price.
- Wait until **after** the event to take a position.
None of these removes the risk. They change its shape.
@box scenario | The celebration that did not come
A trader buys calls before earnings. The report is excellent and the stock opens 4% higher. The calls open **lower** than yesterday's price. Nothing is broken. The option had priced a move of about 10% in either direction and got 4%.
@end
@mistakes
- Buying short-dated options right before earnings without checking the expected move.
- Selling uncovered options into an event because IV is high.
- Thinking the crush can be avoided by choosing puts instead of calls.
@takeaways
- IV rises ahead of known events and collapses afterwards.
- Compare your expectation with the move already priced in.
- Being right on direction is not enough.
@quiz
? A straddle around earnings costs $6 on a $100 stock. The stock moves 4%. How does a buyer who holds it to expiration at that price do?
* Loses about $2 per share
- Gains about $4 per share :: That leaves out the $6 cost.
- Breaks even :: It would need a $6 move.
> A $4 move returns $4 against a $6 cost.
? Why does implied volatility fall right after an earnings report?
* The main uncertainty has been resolved
- Traders are not allowed to buy options after earnings :: Trading continues as usual.
- The stock always moves less than expected :: Sometimes it moves more. IV still tends to fall.
> Once the news is known, there is less left to insure against.
@sources oic-crush, oic-vega, hull
`,
'opt-oi': `
GOAL: Read open interest and volume without drawing false conclusions.
- **Volume** is the number of contracts traded **today**. It resets every day.
- **Open interest (OI)** is the number of contracts that **exist**. It is updated once a day, after clearing.
@visual opt-oi-table
## What they are good for
**Liquidity.** Strikes with high OI and volume usually have tighter spreads.
**Activity.** If today's volume is larger than open interest, some of it must be new positions. That is often described as "unusual activity."
**Context.** High OI at certain strikes shows where many contracts sit. It is an input to [[gex-calc|gamma exposure]].
## What they cannot tell you
Neither number tells you:
- whether the trader **bought or sold** to open,
- whether it is a **hedge** against another position,
- whether it is one part of a **spread**,
- whether the person is well informed or simply has a lot of money.
@box scenario | "Someone knows something"
5,000 calls trade in a quiet stock and social media calls it a bullish bet. Possible explanations include a fund selling calls against shares it owns (neutral to slightly bearish), a hedge for a short position, one leg of a spread, or a real bullish bet. The screen shows the same number for all of them.
@end
## Put/call ratio
Put volume divided by call volume is used as a sentiment measure. Since puts are often bought as protection by people who own stocks, a high ratio does not simply mean "bearish."
@mistakes
- Following "unusual activity" alerts without knowing which side opened.
- Expecting open interest to update during the day.
- Assuming high open interest at a strike will attract price.
@takeaways
- Volume is today's trades. Open interest is contracts that exist.
- Both help you judge liquidity.
- Neither shows direction or intent.
@quiz
? A strike has open interest of 200 and today's volume is 1,500. What must be true?
* At least some of today's trades opened new contracts
- Tomorrow's open interest will be exactly 1,700 contracts :: Many trades may open and close on the same day.
- Buyers were more aggressive than sellers :: Volume does not show that.
> Only 200 existed, so 1,500 trades cannot all be closing trades.
? A large trader sells 3,000 calls against stock they own. How does it appear in open interest?
* As an increase of up to 3,000, with no sign that it was a covered sale
- As a decrease of 3,000, because the trader sold the contracts instead of buying :: Selling to open creates contracts.
- As a bearish flag on the chain :: Chains do not display intent.
> Open interest counts contracts. It does not explain them.
@sources oic-overview, sec-2021, finra-options
`,
'opt-chain': `
GOAL: Find strike, price, spread, Greeks and liquidity in an options chain quickly.
An options chain lists every strike for one expiration. It looks crowded, but you need only a few columns.
@visual opt-chain
## Reading order
1. **Expiration.** Make sure you are on the date you want. This is a common and costly error.
2. **Strike.** Find the ATM row first, then move up or down.
3. **Side.** Calls and puts. Check twice.
4. **Bid and ask.** What you would really pay or receive.
5. **Delta.** How much exposure this strike gives you.
6. **Open interest and volume.** Can you get out easily?
7. **IV.** Is this strike or expiration priced differently from its neighbors?
## A worked choice
You want bullish exposure of about 50 shares with limited risk.
- The $100 call has a delta of 0.53, a spread of 0.06 and strong open interest. It costs about $305 at the ask.
- The $95 call has a delta of 0.79 and a spread of 0.20. It costs $630, with less of the price in time value.
- The $110 call costs $38. Its exposure is only about 11 shares. It is cheap because it probably expires worthless.
If you want 50 shares of exposure, the first fits directly. Cost alone would have pointed you to the last.
@box warn | The last price can be old
The "last" column shows the most recent trade, which could be from yesterday. Use bid and ask to judge value.
@end
@mistakes
- Choosing the wrong expiration, or buying a put instead of a call by accident.
- Judging by the last price.
- Ignoring the spread because the option looks cheap.
@takeaways
- Expiration, strike, side, then price.
- Bid and ask matter. Last price often does not.
- Delta and open interest help you compare strikes.
@quiz
? A chain shows bid 1.14, ask 1.19, last 1.45. Roughly what is the option worth now?
* Between 1.14 and 1.19
- 1.45, the last traded price :: The last trade may be hours or days old.
- 2.33 :: Bid and ask are not added together.
> Current quotes describe the market. The last price describes the past.
? You want exposure similar to about 80 shares from one contract. Which delta fits?
* 0.80
- 0.08 :: That is about 8 shares.
- 8.0 :: Delta for a single option does not go above 1.
> One contract × 100 × 0.80 = 80 share equivalents.
@sources oic-overview, oic-greeks, finra-options
`,
'opt-liquidity': `
GOAL: Measure the cost of illiquidity, and use order types that reduce it.
In stocks, a poor fill might cost a penny. In options it can cost more than a third of the position.
@visual opt-spread-cost
## Why options are less liquid
One stock has one market. Its options have hundreds: every strike and every expiration, for calls and puts. Trading is spread thinly across them. Activity concentrates in near-term, near-the-money contracts on popular names.
## Practical habits
1. **Use limit orders.** A market order in a wide market can fill far from fair value.
2. **Start near the middle.** With a market of 1.10 by 1.60, try 1.35 and adjust slowly.
3. **Check the spread as a percentage**, not in cents. $0.10 is nothing on a $12 option and a lot on a $0.30 one.
4. **Avoid the first minutes** after the open, when quotes are widest.
5. **Think about the exit first.** Getting in is easy. Getting out in a panic is not.
6. **Enter spreads as one order.** Doing the legs separately leaves you exposed if only one fills.
@box scenario | A winning trade that lost
You buy an option at the ask of 1.60, when the middle is 1.35. The stock moves in your favor and the middle rises 15% to 1.55. The bid is now 1.30. You sell at 1.30. The option went up 15% and you lost 19%.
@end
## Stops on options
A stop order on an option can trigger because the **quote** widened for a moment, not because the stock moved. Many traders base their exit on the stock price instead and close the option with a limit order.
@mistakes
- Market orders on anything with a wide spread.
- Trading far OTM strikes with no open interest.
- Ignoring that a four-leg position pays four spreads, twice.
@takeaways
- Judge spreads as a percentage of price.
- Use limit orders and start near the middle.
- Plan the exit before the entry.
@quiz
? An option is 0.40 bid, 0.60 ask. Roughly what share of the middle price do you lose by buying at the ask and selling at the bid?
* 40%
- 20% :: That is one side only.
- 0.20% :: The spread is $0.20 on a $0.50 middle price.
> 0.20 ÷ 0.50 = 40%.
? Why might a stop order on an option fire when the stock has not moved?
* The option's quotes can widen briefly and touch the stop
- Options are repriced only once an hour, so stops lag behind :: Quotes update constantly.
- Stops on options are illegal :: They are allowed at many brokers. They just have this weakness.
> Thin quotes make option stops unreliable.
@sources sec-2021, inv-orders, harris
`,
'opt-assignment': `
GOAL: Know what exercise and assignment do to your account, and when early assignment is likely.
**Exercise** is the holder using the right. **Assignment** is a seller being told to perform.
@visual opt-expiry
| You hold | On exercise or assignment |
| --- | --- |
| Long call, you exercise | You **buy** 100 shares at the strike |
| Long put, you exercise | You **sell** 100 shares at the strike |
| Short call, assigned | You must **sell** 100 shares at the strike |
| Short put, assigned | You must **buy** 100 shares at the strike |
## Automatic exercise
In the US, stock options that finish at least **$0.01 in the money** are exercised automatically by default unless the holder gives other instructions. Brokers can have their own thresholds and may close positions you cannot afford. One long $100 call that finishes in the money can leave you owning $10,000 of stock on Monday.
## Early assignment
American-style options can be assigned any day. It is uncommon while much extrinsic value remains, because the holder would be throwing it away. It becomes more likely when:
- a **call** is deep ITM and a **dividend** is due that is larger than the remaining extrinsic value,
- an option is deep ITM and close to expiration.
Assignment is allocated randomly among sellers and is processed after the market closes.
@box scenario | A spread that came apart
You are short a $95 put and long a $90 put, a [[opt-verticals|bull put spread]]. On expiration day the stock closes at $93. You are assigned and buy 100 shares at $95. Your $90 put expires worthless. Over the weekend, bad news comes out and the stock opens at $84. The spread was supposed to cap your loss. After expiration, it no longer did.
@end
@mistakes
- Letting positions run to expiration to save a small commission.
- Assuming a spread protects you after one leg expires.
- Forgetting ex-dividend dates on short calls.
@takeaways
- Holders choose. Sellers can be assigned.
- Options $0.01 in the money are normally exercised at expiration.
- Close or roll before expiration to avoid unwanted shares.
@quiz
? You are short one $50 put and are assigned. The stock is at $44. What happens?
* You buy 100 shares at $50
- You sell 100 shares at $50 :: That would be a short call.
- You receive $600 :: You take a position currently worth $600 less than you paid.
> The put holder sells to you at the strike.
? When is early assignment on a short call most likely?
* Just before a dividend, when little extrinsic value is left
- Right after the option is opened, with months left :: The holder would lose a lot of time value.
- When the option is far out of the money and close to expiration :: There would be no reason to exercise.
> The holder may exercise to own the shares in time for the dividend.
@sources oic-assign, oic-exercise, oic-early, oic-crush, occ-odd
`,
'opt-0dte': `
GOAL: Understand what makes same-day options different, and decide whether they belong in your trading.
**0DTE** options expire today. Any option becomes one on its last day. SPX, SPY and QQQ now have expirations on every trading day.
@visual opt-0dte
## Everything is faster
| | 30 days left | Last day |
| --- | --- | --- |
| Gamma near the strike | Moderate | Very high |
| Time decay | Days | Hours |
| Vega | Meaningful | Almost none |
| Overnight risk | Yes | None, if closed or expired |
| Room for error | Some | Almost none |
## For buyers
The loss is limited to the premium. The catch is frequency: most OTM options bought on the last day expire worthless, and small losses taken several times a day add up. A trader who buys $200 of 0DTE options twice a day spends about $8,400 a month before counting any winners.
## For sellers
Premium decays within hours, which looks like easy income. A 1% move in 20 minutes, which happens, can turn a small credit into the full loss on a spread, or an enormous one if the position is uncovered.
@box warn | High leverage, little time to react
With 30 minutes left, an option can go from $0.50 to $5.00 or to zero on a move that would be ordinary on any chart. Stops slip. Decisions are rushed. Any size that feels comfortable on longer options is probably too large here.
@end
## Do they move the market?
They account for more than half of SPX option volume. Cboe's studies found that market makers' **net** exposure from them is small. See [[gex-charm|charm and 0DTE]].
@tool rules | If you trade them, a daily loss limit and a maximum number of trades are worth setting before the open.
@mistakes
- Trading 0DTE to win back a loss from the same morning.
- Selling uncovered 0DTE options.
- Counting winning days without adding up the total premium spent.
@takeaways
- Gamma and decay are at their extremes on the last day.
- Buyers face frequent total losses. Sellers face rare, severe ones.
- Size by maximum loss, and keep it small.
@quiz
? Why can a 0DTE option go from nearly worthless to very valuable in minutes?
* High gamma changes its delta quickly near the strike
- High vega amplifies volatility :: Same-day options have very little vega.
- The exchange resets the price of the option every hour :: Prices update continuously.
> A small move decides whether the option finishes in or out of the money.
? A trader wins on 80% of days selling 0DTE spreads. What do you need to know before calling it profitable?
* The size of the losses on the other 20% of days
- Whether the VIX was above 20 on most of those days :: Relevant context, but not the key number.
- How many contracts were open interest :: Not related to their result.
> One full loss can be several times larger than a typical gain.
@sources finra-options, oic-16, cboe-0dte, sg-gex
`,
'opt-verticals': `
GOAL: Build a vertical spread and calculate its maximum profit, loss and breakeven.
A **vertical spread** combines two options of the same type and expiration with different strikes. You buy one and sell the other. The sold option pays for part of the bought one, and in return it caps the outcome.
@visual opt-vert-w
## Debit spreads: you pay to open
**Bull call spread.** Buy the $100 call at $3.02 and sell the $110 call at $0.35. Cost: $2.67.
- Maximum loss: $2.67, or $267.
- Maximum profit: width minus cost = 10 minus 2.67 = $7.33, or $733.
- Breakeven: 100 + 2.67 = $102.67.
A **bear put spread** is the same idea for a decline.
## Credit spreads: you are paid to open
**Bull put spread.** Sell the $95 put at $0.90 and buy the $90 put at $0.19. Credit: about $0.70.
- Maximum profit: the credit, $70.
- Maximum loss: width minus credit = 5 minus 0.70 = $4.30, or $430.
- Breakeven: 95 minus 0.70 = $94.30.
You keep the credit if the stock merely stays above $95. You are risking $430 to make $70, which needs a win rate of about **86%** to break even. A high win rate is built into the price. It is not an edge.
## Why use them?
| Compared with a single long option | Effect |
| --- | --- |
| Cost | Lower |
| Time decay | Partly offset |
| Volatility sensitivity | Partly offset |
| Maximum gain | Capped |
@box fail | The maximum may not come early
If the stock jumps above both strikes with weeks left, a debit spread will not show its full profit yet, because the sold option still has time value. You usually have to wait until close to expiration.
@end
@mistakes
- Admiring the win rate of credit spreads without looking at the size of the loss.
- Choosing strikes so close together that costs take most of the profit.
- Holding through expiration with the stock between the strikes.
@takeaways
- Two strikes, one expiration, defined maximum loss.
- Debit: maximum gain = width minus cost. Credit: maximum loss = width minus credit.
- Check the break-even win rate before you celebrate a high one.
@quiz
? You buy a $50 call for $2.00 and sell a $55 call for $0.80. What is the maximum profit per spread?
* $380
- $500 :: That is the width and ignores the cost.
- $120 :: That is the cost, which is the maximum loss.
> Cost 1.20. Width 5.00 minus 1.20 = 3.80 × 100 = $380.
? A credit spread risks $400 to make $100. What win rate breaks even, before fees, if every result is a full win or a full loss?
* 80%
- 25% :: That is the reward divided by the risk.
- 50% :: That holds only for equal amounts.
> 400 ÷ (400 + 100) = 80%.
@sources oic-crush, occ-odd, hull
`,
'opt-multi': `
GOAL: Recognize common multi-part positions and state what each one needs to work.
Combining options lets you trade the **size** of a move, the passage of time or volatility, not only direction.
@visual opt-multi-w
| Structure | Built from | Needs | Main risk |
| --- | --- | --- | --- |
| **Straddle** | Buy ATM call and ATM put | A big move either way | Decay and falling volatility |
| **Strangle** | Buy OTM call and OTM put | A bigger move, costs less | Same |
| **Iron condor** | Sell an OTM call spread and an OTM put spread | Price stays in a range | A large move. Loss usually exceeds the credit |
| **Butterfly** | Buy one, sell two, buy one at three evenly spaced strikes | Price ends near the middle | Low chance of the best result |
| **Calendar** | Sell a near expiration, buy a later one | Price near the strike, steady or rising volatility | A large move |
| **Covered call** | Own 100 shares, sell a call | Flat to slightly higher price | The full downside of the stock, minus the premium |
| **Cash-secured put** | Sell a put with cash set aside | Price above the strike | Buying a stock that has fallen a lot |
## "Income" strategies
Covered calls and cash-secured puts are often marketed as safe income. Their payoff at expiration is nearly the same: limited gain and most of the stock's downside. If a $100 stock falls to $70, a $1.17 premium barely helps.
@box example | Choosing by view
- "It will move a lot, but I do not know which way": a straddle, if the move priced in looks too small.
- "It will stay between 95 and 105": an iron condor, accepting a large loss if you are wrong.
- "I own the stock and would sell at 105 anyway": a covered call at 105.
The structure should follow from your view. Starting with a favorite structure and looking for a place to use it works the other way around.
@end
@mistakes
- Adding legs to feel sophisticated. Each one adds costs and complexity.
- Turning a losing condor into a larger position instead of accepting the loss.
- Calling a covered call "protected."
@takeaways
- Start with your view, then pick the structure.
- Range strategies win often and lose big. Movement strategies do the reverse.
- Covered calls and cash-secured puts keep most of the stock's downside.
@quiz
? You expect very little movement over the next month. Which structure matches that view?
* An iron condor
- A long straddle :: It needs a large move.
- A long strangle :: It needs an even larger move.
> A condor profits if price stays between the sold strikes.
? A stock you own drops 30%. You had sold a covered call for 1% of its value. How protected were you?
* Barely. The premium offset about 1% of the 30% drop
- Fully, because the call was covered by the shares you owned :: "Covered" protects against a rise, not a fall.
- By half :: The premium was only 1%.
> Covered means you already own the shares you might have to deliver.
@sources occ-odd, oic-overview, hull
`,
'opt-risk': `
GOAL: Size option positions by maximum loss, and avoid the losses that surprise people.
Percentages mislead in options. "I risk 50% of the premium" says little if the premium is a tenth of your account.
## Size from the worst case
**Contracts = dollars at risk ÷ maximum loss per contract, rounded down.**
@visual opt-risk-size
For long options and debit spreads, assume you can lose **everything** you paid. Price gaps, and stops on options are unreliable. If losing the whole premium would hurt, the position is too large.
## Five losses that catch people
1. **Several small total losses.** Ten lottery tickets at 2% of the account each is 20%.
2. **IV crush.** Right on direction, still a loss. See [[opt-crush|IV crush]].
3. **Assignment.** Waking up with shares you cannot afford.
4. **Correlated positions.** Calls on five technology stocks are one bet.
5. **Uncovered short options.** Losses can exceed the account.
## Before you enter
- What is my maximum loss in dollars?
- What move do I need, and by when?
- What does the market already expect?
- What happens if volatility falls 10 points?
- How wide is the spread, and how will I get out?
- What will I do the day before expiration?
@box note | Approval levels exist for a reason
Brokers approve customers for different option strategies depending on experience and finances. Being asked to start with basic strategies is a safeguard. FINRA and the OCC also publish a disclosure document, *Characteristics and Risks of Standardized Options*, which you should read before trading.
@end
@tool rules | Set a maximum loss per trade in Playbook Rules. For long options, enter the full premium as the risk when you log the trade.
@mistakes
- Averaging down on a long option as it decays.
- Counting "probability of profit" without the size of the loss.
- Selling uncovered options because it has worked so far.
@takeaways
- Size by maximum loss, in dollars.
- Assume long premium can go to zero.
- If the loss has no defined limit, you cannot size it properly.
@quiz
? Your limit is $250 per trade. A spread has a maximum loss of $180. How many can you open?
* 1
- 2 :: That would risk $360.
- None :: One spread fits within the limit.
> 250 ÷ 180 = 1.39, rounded down to 1.
? You hold calls on four large technology companies. Each risks 1% of your account. What is a realistic view of total risk?
* Close to 4%, because they tend to fall together
- 1%, because only one can lose at a time :: They can all lose on the same day.
- 0.25%, because the risk is spread over four stocks :: Diversification is small when the stocks move together.
> Highly correlated positions act like one larger trade.
@sources occ-odd, finra-options, oic-overview
`
  });
})();
