/* Tradeprint Academy · Prop Firm Trading. All accounts, fees and rules in examples are invented. */
(function () {
  const A = window.TPAcademy;
  const EQ = [50000, 50600, 50300, 51200, 50900, 51900, 51400, 50900, 50400, 49950, 49800];
  const TR = [48000, 48600, 48600, 49200, 49200, 49900, 49900, 49900, 49900, 49900, 49900];

  A.figures({
    'prop-stages': { type: 'flow', title: 'A common path (names and steps differ by firm)', steps: [['Evaluation', 'You pay a fee. Simulated account. Reach the target within the rules.'], ['Funded, simulated', 'Still simulated orders at many firms. Payouts are real money.'], ['Payout', 'Request a share of profits once conditions are met.'], ['Live account', 'Some firms move selected traders to real orders.']] },
    'prop-fees': { type: 'bars', title: 'What one trader actually spent before a first payout', f: 'usd', items: [['Evaluation, 3 months at $90', 270, 'a'], ['Two resets at $80', 160, 'b'], ['Second evaluation', 90, 'a'], ['Activation fee', 130, 'c'], ['Data and platform', 60, 'mute']], cap: 'Total: **$710**. The advertised price was $90 a month.' },
    'prop-odds': { type: 'bars', title: 'Chance of passing with no edge at all: $3,000 target, $2,000 drawdown', f: 'pct', tag: 'Theoretical', items: [['Static drawdown', 40, 'a'], ['Trailing, stops at start balance', 24.5, 'c'], ['Trailing, never stops', 22.3, 'b']], cap: 'Assumes random results with zero average, very small steps, no costs and no time limit. Real trading has costs, which lowers all three.' },
    'prop-real-size': { type: 'table', cls: 'is-num', title: 'The same headline size, very different accounts', head: ['Advertised', 'Maximum drawdown', '1% of advertised', '1% of drawdown'], rows: [['$50,000', '$2,000', '$500', '$20'], ['$50,000', '$2,500', '$500', '$25'], ['$100,000', '$3,000', '$1,000', '$30'], ['$150,000', '$4,500', '$1,500', '$45']], cap: 'Risking "1% of $50,000" is $500, or a quarter of the $2,000 you can really lose. Four losses and the account is gone.' },
    'prop-static-trail': { type: 'grid', title: 'The same balance under two rules', items: [
      { type: 'line', title: 'Static', h: 230, y: { min: 47400, max: 52600 }, yf: 'usd', xl: 'Days', series: [{ name: 'Balance', tone: 'a', d: EQ }, { name: 'Floor', tone: 'neg', step: true, d: EQ.map(() => 48000) }], cap: 'After ten days the floor is still $48,000. Room left: $1,800.' },
      { type: 'line', title: 'Trailing', h: 230, y: { min: 47400, max: 52600 }, yf: 'usd', xl: 'Days', series: [{ name: 'Balance', tone: 'a', d: EQ }, { name: 'Floor', tone: 'neg', step: true, d: TR }], ann: [['n', 10, 49800, '1', 'l']], cap: 'The floor followed the peak of $51,900 up to $49,900. At 1 the balance touches it. Failed, down only $200 overall.' }] },
    'prop-dd-w': { type: 'widget', w: 'drawdown', title: 'Drawdown explorer: same trades, different rules' },
    'prop-intraday': { type: 'line', title: 'One day, one trade: up $1,800, then back', h: 290, yf: 'usd', y: { min: 47500, max: 52300 }, xt: [[0, '9:30'], [2, '10:00'], [4, '10:30'], [6, '11:00'], [8, '11:30'], [10, '12:00']], series: [{ name: 'Equity including the open trade', tone: 'a', d: [50000, 50400, 50900, 51500, 51800, 51300, 50700, 50200, 49750, 50050, 50200] }, { name: 'Intraday trailing floor', tone: 'neg', step: true, d: [48000, 48400, 48900, 49500, 49800, 49800, 49800, 49800, 49800, 49800, 49800] }, { name: 'End-of-day floor', tone: 'c', dash: true, d: [48000, 48000, 48000, 48000, 48000, 48000, 48000, 48000, 48000, 48000, 48000] }], ann: [['n', 4, 51800, '1'], ['n', 8, 49750, '2', 'b']], notes: ['The open trade is up $1,800. Under the intraday rule the floor has already risen to $49,800, although nothing has been closed.', 'Price pulls back. Equity touches $49,750 and the intraday account **fails**. The end-of-day account is still $1,750 above its floor, and the trade goes on to close at +$200.'] },
    'prop-dll': { type: 'line', title: 'A $1,000 daily loss limit in action', h: 250, yf: 'usd', y: { min: -1400, max: 500 }, xt: [[0, 'Open'], [2, '10:00'], [4, '11:00'], [6, '12:00'], [8, '1:00']], series: [{ name: 'Daily P&L, including open trades', tone: 'a', d: [0, 220, -80, -380, -300, -620, -560, -840, -1000] }], ann: [['h', -1000, 'Firm limit -$1,000', 'neg', 'below'], ['h', -600, 'Your own limit -$600', 'warn', 'right'], ['n', 5, -620, '1', 'b'], ['n', 8, -1000, '2', 'r']], notes: ['A personal limit would have ended the day here.', "The firm's limit closes the position. Depending on the firm this means a pause until tomorrow or a failed account."] },
    'prop-cons-w': { type: 'widget', w: 'consistency', title: 'Consistency calculator' },
    'prop-payout': { type: 'bars', title: 'From account profit to money received', f: 'usd', items: [['Profit in the account', 4200, 'a'], ['Must stay as a buffer', -2100, 'mute'], ['Available to request', 2100, 'a'], ['Firm keeps 10%', -210, 'mute'], ['Paid to you', 1890, 'pos']], cap: 'Example conditions: a $2,100 buffer and a 90/10 split. Taxes come afterwards.' },
    'prop-fail': { type: 'table', title: 'Five common endings', head: ['Pattern', 'What it looks like', 'What would have changed it'], rows: [['One big trade', 'A single trade risks half of the drawdown', 'Risk 5% to 10% of the drawdown per trade'], ['Rushing the target', 'Large size on day one to "get it done"', 'A daily profit goal and a schedule'], ['Giving back a peak', 'A trailing floor rises, then normal losses reach it', 'Smaller size after new highs'], ['Revenge after a loss', 'Three trades in ten minutes', 'A personal daily limit below the firm limit'], ['Missing a rule', 'Holding past the cutoff or trading during restricted news', 'A checklist from your own agreement']] },
    'prop-cost': { type: 'flow', title: 'Expected cost of one payout (example)', steps: [['Pass rate 20%', '1 ÷ 0.20 = 5 attempts on average.'], ['Attempts', '5 × $100 = $500.'], ['Activation', '$500 + $130 = $630 per funded account.'], ['Payout rate 30%', '$630 ÷ 0.30 = $2,100 per payout.']] },
    'prop-multi': { type: 'table', cls: 'is-num', title: 'One idea copied to five accounts: 2 MNQ each, 25-point stop', head: ['Accounts', 'Loss per account', 'Total loss', 'Share of each $2,000 drawdown'], rows: [['1', '$100', '$100', '5%'], ['3', '$100', '$300', '5%'], ['5', '$100', '$500', '5%']], cap: 'Each account looks calm. Together it is one trade with 10 contracts. A bad week hits all five on the same day.' },
    'prop-check': { type: 'table', title: 'Before you pay', tag: false, head: ['Ask', 'A good sign', 'A warning sign'], rows: [['Where are the full rules?', 'Public, dated and readable before purchase', 'Only visible after you pay'], ['Who is behind it?', 'Named company and people, with a history', 'No address, or it changes often'], ['How are payouts handled?', 'Clear conditions and timeline', '"At our discretion" with no detail'], ['What happens when rules change?', 'Notice, and old accounts keep old terms', 'Changes apply at once to everyone'], ['What does the marketing promise?', 'Mentions that most people fail', 'Guaranteed income or pressure to buy today']] }
  });

  A.define('propfirm', {
'prop-how': `
GOAL: Explain what a retail prop firm sells and how it earns money.
Traditional **proprietary trading firms** hire traders, pay them and trade the firm's own capital. The firms advertised to individuals are a different business. They sell access to an **evaluation**: you pay a fee, trade a simulated account under strict rules, and may earn the right to receive payouts.
@visual prop-stages
## What you get
- Access to size you could not afford yourself.
- A loss limited to the fees you pay, not to the account's losses.
- A structure that punishes poor risk control.
## What you do not get
- A job, a salary or, in most cases, a guarantee that your orders reach the market.
- The money. The advertised $50,000 is not in an account with your name on it.
## How the firm makes money
Fees from evaluations and resets, the share it keeps from profitable traders and, at some firms, trading results from live accounts. Many customers fail, and those fees help fund the payouts of the ones who succeed. This is not a secret, and it does not make the model dishonest. It does mean that the firm can do well when most customers do not.
@box scenario | Read the offer again
"Trade a $100,000 account for $150." A more accurate version: "Pay $150 to take a test in a simulator. You may lose at most $3,000 before failing. If you gain $6,000 under these rules, you can trade another account that may lead to payouts." Both describe the same product. Only one helps you decide.
@end
@tool prop | Track every account against its own rules, and record what you have really spent.
@mistakes
- Thinking of the advertised size as your capital.
- Comparing firms by price only.
- Treating a passed evaluation as income.
@takeaways
- Retail prop firms sell evaluations and share profits with those who qualify.
- Your loss is limited to fees. Those fees can add up.
- Read the rules as the product. The account size is marketing.
@quiz
? You buy a "$50,000 evaluation" for $100. What have you bought?
* The chance to qualify for payouts by trading a simulated account under rules
- $50,000 of trading capital that you can use as you like once the fee is paid :: No capital has been given to you.
- A share in the firm :: You are a customer, not an owner.
> The product is the test and its conditions.
? Why can a prop firm be profitable even if most of its customers fail?
* It earns fees from evaluations and resets
- It profits from selling customers' personal data :: That is not the standard model.
- Failed customers have to repay their losses :: Losses in the simulated account are not your debt.
> Fees come in whether or not customers succeed.
@sources top-what, top-tc, cftc-ny
`,
'prop-stages': `
GOAL: Compare the goals and rules of an evaluation and a funded account.
| | Evaluation | Funded account |
| --- | --- | --- |
| Purpose | Reach a target without breaking rules | Earn payouts without breaking rules |
| Starting balance | Often shown as the full size | Sometimes shown as $0 with a negative floor |
| Profit target | Yes | Usually none, but payout conditions apply |
| Drawdown | Yes | Yes, sometimes calculated differently |
| Position limits | Usually fixed | Sometimes start lower and grow |
| Consistency rule | Sometimes | Often tied to payouts |
| Ongoing fee | Monthly or one-time | Often none after activation |
## The goal changes
In an evaluation, every attempt has a known cost, so some traders accept more risk. In a funded account, the most valuable thing is the account itself, because it can pay out repeatedly. Behavior that passes a test quickly can end a funded account in a day.
@box scenario | Passed on Tuesday, failed on Wednesday
A trader passes in three days risking $600 per trade against a $2,000 drawdown. In the funded account, the first two trades lose. $1,200 of the $2,000 is gone. The third loses too. The method was never sustainable. The evaluation only failed to reveal it.
@end
## Trade the evaluation as if it were funded
If you use the same size and rules in both stages, passing tells you something useful. If you gamble to pass, it tells you only that you were lucky once.
@mistakes
- Assuming the funded rules match the evaluation rules.
- Changing your size the day after passing.
- Not noticing that position limits start lower in the funded stage.
@takeaways
- The two stages have different goals and often different rules.
- The funded account's value is its future payouts.
- Trade the test the way you will trade the account.
@quiz
? What usually changes after moving from evaluation to funded?
* The profit target is replaced by payout conditions
- All loss limits are removed once you are funded :: Drawdown rules normally continue.
- You trade your own money :: You trade the firm's simulated or live account.
> There is no final score to reach, but there are conditions for getting paid.
? Why is passing by taking huge risks a bad sign?
* The same behavior is likely to end the funded account quickly
- Firms never make payouts to traders who passed an evaluation quickly :: That depends on the rules, not on speed alone.
- It is always against the rules :: It may be allowed. It is just not repeatable.
> A lucky pass does not show a sustainable method.
@sources top-tc, top-xfa, top-what
`,
'prop-sim-live': `
GOAL: Find out whether a "funded" account is simulated or live, and why it matters.
At many firms, "funded" means a **simulated** account whose profits can be paid out in real money. Your orders are not sent to the exchange. The firm pays you from its own funds. Other accounts, often called **live funded**, send real orders.
For example, Topstep describes its Express Funded Account as simulated trading with real payouts, and has a separate Live Funded Account. Other firms use other names for similar ideas.
| | Simulated funded | Live funded |
| --- | --- | --- |
| Orders reach the exchange | No | Yes |
| Fills | Modeled, often generous | Real, with queue and slippage |
| Who pays you | The firm | Trading profits, shared with the firm |
| Your payouts depend on | The firm's rules and financial health | Market results and the firm's rules |
| Typical path | After an evaluation | By selection or after several payouts |
## Why simulated fills matter
A simulator may fill your limit order as soon as price touches it. In a real market you wait in a queue and may not fill at all. A scalping method that depends on being filled at the exact price can look excellent in simulation and fail live.
@box fail | What if the firm has a problem?
In a simulated program your payout is a promise by a company. If it changes its terms or runs out of money, no exchange guarantees your balance. This is a business risk, separate from the trading risk. See [[prop-diligence|choosing a firm carefully]].
@end
@mistakes
- Assuming that funded means live.
- Building a strategy around perfect simulated fills.
- Letting a large unpaid balance build up when a payout is available.
@takeaways
- Many funded accounts are simulated and still pay real money.
- Live fills are less generous.
- In simulated programs you depend on the firm to pay.
@quiz
? A funded account is simulated and shows $3,000 in profit. What stands behind that amount?
* The firm's agreement and ability to pay you
- The clearinghouse of the exchange where you trade :: No trades reached the exchange.
- Deposit insurance :: This is not a bank account.
> The balance is a figure in the firm's system until a payout is approved.
? Which strategy is most likely to look better in simulation than live?
* Scalping one or two ticks with limit orders
- Holding for 80 points with market entries :: Small fill differences matter much less.
- Trading once a week on daily levels :: Fill quality barely affects it.
> Very small targets depend heavily on being filled exactly.
@sources top-what, top-xfa, top-live
`,
'prop-fees': `
GOAL: Add up the full cost of a program before you start.
The advertised price is rarely the total. Possible charges:
- **Evaluation fee:** once, or every month until you pass.
- **Reset fee:** to restart after breaking a rule.
- **Activation fee:** when you move to a funded account.
- **Market data and platform fees.**
- **Payout fees** or minimum payout amounts.
- **Professional data fees** in some live accounts.
@visual prop-fees
## Monthly or one-time?
A cheap monthly plan can cost more than an expensive one-time fee if you need several months. Calculate both for the time you realistically expect.
| | Month 1 | Month 2 | Month 3 | Month 4 |
| --- | --- | --- | --- | --- |
| $75 per month + $150 activation | $225 | $300 | $375 | $450 |
| $250 one-time, no activation | $250 | $250 | $250 | $250 |
The subscription is cheaper only if you pass in the first month.
## Discounts
Permanent "80% off" sales are common. The original price is mostly a marketing figure. Compare what you pay and what you get.
@box note | Treat it as a business expense
Set a yearly budget for evaluations and write down every fee, including the ones you would rather forget. Decide in advance when you will stop buying new attempts. Without that number, "one more reset" has no end.
@end
@tool prop | The Financial Overview adds up fees, resets, payouts and refunds across all of your firms.
@mistakes
- Letting a monthly subscription renew on an account you no longer trade.
- Counting payouts and ignoring costs.
- Buying several evaluations at once because of a sale.
@takeaways
- Add evaluation, resets, activation, data and payout costs.
- Compare plans over a realistic number of months.
- Set a yearly limit before you begin.
@quiz
? A plan costs $80 a month with a $140 activation fee. You pass in the third month without resets. What is the total?
* $380
- $220 :: That is one month plus activation.
- $240 :: That leaves out activation.
> 3 × 80 + 140 = 380.
? What is the most useful way to view a "70% off" banner?
* Ignore the discount and compare the final price and the rules
- Buy quickly, since offers like this one are rare and usually end soon :: They are usually always available in some form.
- Assume the firm has financial problems :: Discounts are a common marketing method, not proof of trouble.
> What matters is what you pay and what you get for it.
@sources top-tc, top-xfa, top-what
`,
'prop-target': `
GOAL: Judge a profit target by comparing it with the drawdown.
The **profit target** is what you must earn to pass. By itself it means little. Compare it with the maximum drawdown.
**Target ÷ drawdown** is a quick measure of difficulty. A $3,000 target with a $2,000 drawdown is 1.5. A $6,000 target with the same drawdown is 3.
## A useful baseline
Suppose your trading had **no edge at all**, like a coin toss with no costs. How often would you still pass?
@visual prop-odds
Two lessons follow from this:
1. **Some people pass by luck.** With enough attempts, many will. Passing once does not prove skill.
2. **The type of drawdown matters as much as the target.** Moving from static to trailing cuts the baseline from 40% to between 22% and 25% with no change in the target.
## Planning the path
With a $3,000 target and $2,000 drawdown, risking $100 per trade means 20 losses in a row to fail and a net gain of 30R to pass. At an average of +0.2R per trade, that is about **150 trades**. If you want to finish in two days, only much larger risk can do it, and the odds move back toward luck.
@box scenario | No time limit means time is on your side
Many programs no longer have a deadline. If your method has an edge, more trades at small size help you, because the average has time to show. If it does not, no amount of patience helps, and it is much cheaper to learn that in a free simulator.
@end
@tool simulator | The prop firm evaluation simulation runs your own win rate and payoff against a target and drawdown.
@mistakes
- Looking at the target and not at the drawdown.
- Trying to pass quickly to save one month of fees.
- Seeing one pass as proof of an edge.
@takeaways
- Difficulty depends on target relative to drawdown, and on the drawdown type.
- Even random trading passes sometimes.
- Small size and time favor traders who have an edge.
@quiz
? Program A: $3,000 target, $2,500 drawdown. Program B: $2,500 target, $1,500 drawdown. Both static. Which has the easier ratio?
* Program A, at 1.2
- Program B, because the target is lower :: Its ratio is about 1.67.
- They are equal :: The ratios are different.
> 3,000 ÷ 2,500 = 1.2 and 2,500 ÷ 1,500 = 1.67.
? A friend passed an evaluation on the first attempt in one day. What can you conclude?
* Very little about skill, because luck can produce this result
- That the strategy has an edge, since a pass in one day is rare :: One quick result cannot show that.
- That the firm's rules are easy :: One case says little about the rules either.
> The baseline shows that random trading passes a meaningful share of the time.
@sources top-tc, top-xfa
`,
'prop-maxdd': `
GOAL: Treat the maximum drawdown, not the advertised size, as your account.
The **maximum drawdown**, also called maximum loss limit, is the amount you can lose before the account is closed. It is the only number that behaves like capital.
@visual prop-real-size
## Convert everything
A "$50,000 account" with a $2,000 drawdown is, for risk purposes, a **$2,000 account with extra buying power**. Rules of thumb such as "risk 1%" need to be applied to the $2,000.
| Risk per trade | Share of a $2,000 drawdown | Full losses until failure |
| --- | --- | --- |
| $50 | 2.5% | 40 |
| $100 | 5% | 20 |
| $200 | 10% | 10 |
| $400 | 20% | 5 |
Losing streaks of 5 or 6 are ordinary over a hundred trades. See [[risk-streaks|losing streaks]]. That makes the last row a plan to fail.
## Details to look up
- Is it measured on **closed balance** or on **equity**, including open trades?
- Does touching the level count, or only going below it?
- Is it [[prop-trailing|static or trailing]]?
- If trailing, is it [[prop-intraday|intraday or end of day]]?
- Does it ever stop moving?
- Are commissions included?
@box example | Room left
Balance $50,650. Floor $48,900. Room left: **$1,750**. That is the number to look at every morning, not the balance.
@end
@tool prop | The Prop Firm Center shows the distance to each account's own floor.
@mistakes
- Sizing from the advertised balance.
- Thinking only closed losses count.
- Checking the balance every day and the floor never.
@takeaways
- Your real account is the drawdown.
- Risking 5% to 10% of the drawdown per trade is already aggressive.
- Track the distance to the floor daily.
@quiz
? A $100,000 account has a $3,000 maximum drawdown. You risk $300 per trade. How many full losses in a row end it?
* 10
- 333 :: That uses the advertised size.
- 3 :: That would be $1,000 per trade.
> 3,000 ÷ 300 = 10.
? Your balance is $51,200 and the floor is $49,400. Which figure should guide today's size?
* $1,800
- $51,200 :: Most of that is not available to lose.
- $1,200 :: That is your profit, not your room.
> The distance to the floor is what you can lose.
@sources top-tc, top-xfa, top-live
`,
'prop-trailing': `
GOAL: Calculate a floor under static and trailing rules, and see how the difference affects you.
- **Static drawdown:** the floor is set once and never moves.
- **Trailing drawdown:** the floor follows your highest point upward and never comes back down.
@visual prop-static-trail
## The key consequence
With a trailing drawdown, **profit does not add room** until the floor stops moving. If you gain $1,500, the floor rises by $1,500 as well. You are still $2,000 from failure, as you were on the first day.
## Where the trailing stops
Many programs stop the floor at some point, often when it reaches the **starting balance**. After that, it behaves like a static floor and every further gain is real room. Reaching that point is a milestone worth planning for.
@box example | Floor with a stop at the starting balance
Start $50,000, drawdown $2,000.
| Highest balance | Floor |
| --- | --- |
| $50,000 | $48,000 |
| $50,900 | $48,900 |
| $52,000 | $50,000: stops here |
| $54,500 | $50,000 |
At a balance of $54,500 you have $4,500 of room.
@end
@visual prop-dd-w
Try "Strong start, then a slump" and switch between the rules. The trades are identical every time.
@mistakes
- Increasing size after a good start, when a trailing floor has given you no extra room.
- Not knowing whether, or where, the floor stops.
- Assuming that a loss moves the floor back down.
@takeaways
- A static floor stays. A trailing floor follows your peak.
- Under trailing rules, early profit does not buy safety.
- Find out exactly where the trailing ends.
@quiz
? Start $50,000 with a $2,500 trailing drawdown that never stops. Your highest balance was $53,000 and you are now at $51,400. Where is the floor?
* $50,500
- $47,500 :: That is the starting floor.
- $48,900 :: That trails your current balance instead of your peak.
> 53,000 minus 2,500 = 50,500. You have $900 left.
? You are up $1,000 on day one. In which case do you have more room than at the start?
* When the drawdown is static
- When the drawdown is trailing and has not stopped :: The floor rose with you.
- In both cases :: Only the static floor stayed where it was.
> Static floors let profit become a cushion.
@sources top-tc, top-xfa, top-what
`,
'prop-intraday': `
GOAL: See how the timing of a trailing drawdown can end an account that was never really losing.
Two accounts can both have a "$2,000 trailing drawdown" and behave completely differently. The question is **when** the peak is measured.
- **End of day (EOD):** the floor updates once, using your closing balance.
- **Intraday:** the floor updates constantly, using your highest **equity**, including open trades that you have not closed.
@visual prop-intraday
## Why this is so important
Under an intraday rule, an open profit that you did not take still raises the floor. Giving back a winner costs you twice: you lose the profit and you lose the room.
| | Intraday trailing | End-of-day trailing |
| --- | --- | --- |
| Peak uses | Highest equity at any moment | Highest closing balance |
| Open profit raises the floor | Yes | No |
| Holding for large targets | Punished if price pulls back | Possible |
| Suits | Quick exits, fixed targets | Most styles |
## Watch the floor in both cases
An end-of-day trailing rule describes how the floor **moves**. At many firms, *touching* the floor during the day still ends the account, even on open losses. EOD does not mean that intraday losses are ignored.
@visual prop-dd-w
Select "Big open profit, given back" and compare the three rules.
@box scenario | Adjusting to an intraday rule
You usually hold for 3R and accept deep pullbacks. Under an intraday rule, reaching +2.5R and falling back to +0.5R moves the floor up by 2.5R while you earn 0.5R. Repeat that a few times and the account fails without a losing week. Either take profits earlier or choose a different kind of account.
@end
@mistakes
- Reading "trailing" and not asking which type.
- Assuming EOD accounts cannot fail during the day.
- Using a runner strategy on an intraday trailing account.
@takeaways
- Intraday rules count open profits. End-of-day rules use the close.
- Giving back open profit is expensive under intraday rules.
- Match the account type to how you exit.
@quiz
? Start $50,000 with a $2,000 intraday trailing drawdown. An open trade reaches +$1,500, then you close it at +$300. Where is the floor?
* $49,500
- $48,300 :: That is the end-of-day result.
- $48,000 :: That is the starting floor. The peak has moved it.
> Peak equity was 51,500, minus 2,000 is 49,500.
? In that example, how much room do you have after closing at $50,300?
* $800
- $2,000 :: That ignores the higher floor.
- $2,300 :: That would be a static floor.
> 50,300 minus 49,500 = 800. You made money and lost most of your room.
@sources top-tc, top-xfa, top-what
`,
'prop-dll': `
GOAL: Work with a daily loss limit without letting it surprise you.
A **daily loss limit (DLL)** is the most an account can lose in one trading day.
- **Soft breach:** positions are closed and you are locked out until the next session.
- **Hard breach:** the account fails.
Some firms have no daily limit. Others make it optional.
@visual prop-dll
## Details that matter
- **What counts?** Usually closed plus open losses, and often fees.
- **What is the reference?** The day's starting balance, or the day's highest point. The second is stricter.
- **When does the day start?** In futures, usually at 6:00 p.m. ET. An evening loss counts toward tomorrow.
- **How is it enforced?** Automatic liquidation uses market orders, so the final loss can be larger than the limit.
## Set your own, tighter limit
The firm's limit protects the firm. Yours should protect **your judgment**. A common approach is to stop at 50% to 60% of the firm's limit, or after two or three full losses.
@box example | Building it from the drawdown
Drawdown $2,000. You want to survive at least 6 bad days: 2,000 ÷ 6 = $333. With $110 of risk per trade, that is a maximum of **3 full losses a day**. The firm's $1,000 limit would have allowed only two bad days.
@end
@tool rules | Add your own daily loss limit as a Playbook Rule for this account. It checks the trades you log.
@mistakes
- Trading up to the limit because it is allowed.
- Forgetting open losses and fees.
- Opening a trade when you are $50 away from the limit. Normal movement will close it.
@takeaways
- Know whether a breach is soft or hard.
- Find out what counts and when the day resets.
- Set your own limit well inside the firm's.
@quiz
? Your DLL is $1,000. You have closed losses of $700 and an open loss of $250. What is your position, if both count?
* $50 from the limit
- $300 from the limit :: That ignores the open loss.
- Already in breach :: The total is $950.
> 700 + 250 = 950.
? Why might your actual loss exceed the DLL?
* Automatic liquidation uses market orders, which can slip
- Firms add a fixed penalty amount to each breach of the limit :: Some have fees, but slippage is the usual cause.
- The DLL only applies to profits :: It is a loss limit.
> The limit is a trigger, not a guaranteed price.
@sources top-live, top-xfa, top-tc
`,
'prop-consistency': `
GOAL: Calculate a consistency requirement and plan around it.
A **consistency rule** limits how much of your profit may come from a single day. A typical version: your best day must be no more than X% of total profit when you pass or request a payout.
**Total profit needed = best day ÷ maximum share.**
@visual prop-cons-w
## An example
The limit is 40% and your best day is $1,200. You need $1,200 ÷ 0.40 = **$3,000** in total. If you are at $2,000, you still have $1,000 to earn, and no day may be larger than $1,200, or the requirement grows again.
## Why firms use it
They want to pay for repeatable trading, not for one lucky trade. It also delays payouts, which helps the firm financially. Both are true.
## Living with it
- **Know your number before the session.** With $3,000 as the target and a 50% limit, a day above $1,500 creates more work.
- **Consider stopping early on a very good day.** It is an unusual reason to stop, but the rule makes it rational.
- **Do not chase small days.** Taking poor trades to "dilute" a big day is how people give it back.
@box fail | Failing by winning
A trader needs $3,000 and earns $2,600 on Monday. With a 50% rule, the total needed becomes $5,200. They now take low-quality trades to reach it, lose $1,500, and hit the trailing drawdown on Thursday. The rule did not fail the account. The reaction to it did.
@end
Check which version your firm uses. Some measure over the whole evaluation, some per payout period, and some have no such rule.
@tool prop | Consistency is tracked per account in the Prop Firm Center when you enter the firm's percentage.
@mistakes
- Discovering the rule when a payout is rejected.
- Thinking a large day breaks the account. It usually only raises the total required.
- Trading more to fix the ratio.
@takeaways
- Total needed = best day ÷ allowed share.
- A big day delays you. It normally does not fail you.
- Know the limit before the session, not after it.
@quiz
? Best day $900, limit 30%. What total profit do you need?
* $3,000
- $1,170 :: That adds 30% to the best day.
- $270 :: That is 30% of the best day.
> 900 ÷ 0.30 = 3,000.
? Your total is $4,000 and your best day is $1,800. Does this satisfy a 40% limit?
* No, because the best day is 45% of the total
- Yes, because $4,000 is above most targets :: The rule compares the two numbers.
- Yes, because 45% is close enough :: Rules are applied exactly.
> 1,800 ÷ 4,000 = 45%. You would need $4,500 in total.
@sources top-tc, top-xfa
`,
'prop-payouts': `
GOAL: List the usual payout conditions and calculate what you would actually receive.
Passing is not the goal. Getting paid is. Before money moves, several conditions often have to be met:
| Condition | Typical form |
| --- | --- |
| Minimum trading days | For example, at least 5 days traded |
| Winning days | A number of days above a minimum profit, such as $150 |
| Consistency | Best day below a percentage of profit |
| Buffer | A minimum balance that must stay in the account |
| Maximum per request | A cap, or a percentage of profit |
| Profit split | For example 90/10 or 80/20 |
| Identity checks | Documents and tax forms |
@visual prop-payout
## After a payout
Taking money out **reduces your balance**. If the floor does not move with it, your room shrinks. Some firms also change the drawdown after the first payout. Find out what happens to the floor before you make the request.
@box example | A payout that left no room
Balance $54,000, floor $50,000: $4,000 of room. You withdraw $3,500. Balance $50,500, floor $50,000: **$500 of room**. One ordinary loss could end the account. Withdrawing less, or trading very small until the room is rebuilt, are both reasonable choices.
@end
## How often should you withdraw?
In a simulated funded account, your balance exists only on the firm's books. Many traders withdraw as soon as it is reasonable, once enough room remains. Balance two risks: leaving too little room, and leaving too much money with the firm.
@tool prop | Log each payout to see your real profit after fees across all firms.
@mistakes
- Assuming everything above the starting balance can be withdrawn.
- Forgetting that a payout reduces your distance to the floor.
- Trading extra, low-quality days only to reach a minimum count.
@takeaways
- Know every condition before you trade the funded account.
- Calculate room left after a payout, not only the payout.
- Payout after split and costs is what counts.
@quiz
? You can request $2,400 and the split is 80/20 in your favor. What do you receive, before taxes?
* $1,920
- $2,400 :: That ignores the split.
- $480 :: That is the firm's share.
> 2,400 × 0.80 = 1,920.
? Balance $53,000, floor $50,000. You withdraw $2,000 and the floor stays. How much room is left?
* $1,000
- $3,000 :: That is the room before the withdrawal.
- $2,000 :: That is the amount withdrawn.
> 51,000 minus 50,000 = 1,000.
@sources top-xfa, top-live, top-tc
`,
'prop-fail': `
GOAL: Identify the behaviors that end most accounts, and change one of them.
People rarely fail because they cannot read a chart. They fail because the rules punish certain habits.
@visual prop-fail
## The numbers behind oversizing
Drawdown $2,000, win rate 50%.
| Risk per trade | Losses in a row to fail | Chance of that streak within 50 trades |
| --- | --- | --- |
| $100 | 20 | Almost none |
| $250 | 8 | About 8% |
| $400 | 5 | About 55% |
| $500 | 4 | About 83% |
The strategy is the same in all four rows. Only the size changes. An account can also fail without a perfect streak, so the real risk is higher than shown.
## The psychology of someone else's money
Fees feel small compared with the advertised size, so people take risks they would never take with savings. After several failed attempts, the pressure grows and the next one is traded worse. If you have failed three times in the same way, a fourth purchase will not fix it. A month in a free simulator might.
@box scenario | An honest review
After failing, write down: the trade that did the most damage, its size as a percentage of the drawdown, what happened in the hour before it, and which rule would have prevented it. After three reviews you will usually see the same answer three times.
@end
@tool notes | Keep these reviews together. The pattern is easier to see on one page.
@mistakes
- Blaming the rules, then buying the same account again.
- Changing the strategy when size was the problem.
- Resetting on the same day as a failure.
@takeaways
- Oversizing is the most common cause of failure.
- Risk per trade should be a small share of the drawdown.
- Review each failure before paying for another attempt.
@quiz
? A trader fails four evaluations, each time after one trade worth 40% of the drawdown. What should change first?
* Position size
- The entry pattern :: The same loss would still end the account.
- The firm :: The behavior would follow them.
> The size of the largest loss is the common factor.
? Why is it unwise to buy a reset right after failing?
* Decisions made while upset tend to repeat the mistake
- Firms do not allow it :: Many make it very easy.
- Resets are always more expensive when bought on the same day :: Price is not the issue.
> A pause lets you find the cause before paying again.
@sources cftc-retail, cftc-ny, barber
`,
'prop-resets': `
GOAL: Estimate the expected cost of a payout using your own history.
A reset feels cheap because you see one price at a time. Look at the whole series.
@visual prop-cost
**Cost per funded account = (cost per attempt ÷ pass rate) + activation.**
**Cost per payout = cost per funded account ÷ share of funded accounts that pay out.**
## How sensitive is it?
| Pass rate | Payout rate | Cost per payout |
| --- | --- | --- |
| 40% | 50% | $760 |
| 20% | 30% | $2,100 |
| 10% | 20% | $5,650 |
Same fees: $100 per attempt and $130 activation. If your average payout is $1,500, the first row is profitable, the second is not, and the third is far from it.
## Use your real numbers
After a few attempts, calculate your own pass rate and payout rate. If you have none yet, assume low ones. Being pleasantly surprised costs nothing.
@box example | When a reset makes sense
You were 80% of the way to the target, followed your plan, and hit a normal losing streak. The reset costs less than a new evaluation. That can be reasonable.
**When it does not:** you broke your own rules, you are angry, or it is the third reset this month.
@end
## The alternative
Compare the total with other uses of the same money. $2,100 spread over a year of evaluations could also be a small personal futures account trading one micro, with no target, no trailing floor and no approval needed for withdrawals. Neither is automatically better. Compare them honestly.
@tool simulator | Run the evaluation simulation with your logged win rate to estimate a realistic pass rate.
@mistakes
- Treating each fee as separate and small.
- Using the pass rate you hope for instead of the one you have.
- Ignoring the funded accounts that never paid out.
@takeaways
- Divide cost by success rate to see what a result really costs.
- Pass rate and payout rate both matter.
- Reset only when you followed your plan.
@quiz
? $80 per attempt, 25% pass rate, $100 activation. What is the expected cost per funded account?
* $420
- $180 :: That assumes you pass on the first attempt.
- $320 :: That leaves out activation.
> 80 ÷ 0.25 = 320, plus 100.
? If half of those funded accounts produce a payout, what is the cost per payout?
* $840
- $210 :: That divides the wrong way.
- $420 :: That assumes every funded account pays.
> 420 ÷ 0.5 = 840.
@sources top-tc, top-xfa, cftc-ny
`,
'prop-multi': `
GOAL: Understand the real exposure of several accounts, and set limits for the group.
Firms often allow several accounts at once, and copy trading tools send one trade to all of them. This can multiply payouts. It multiplies everything else in the same way.
@visual prop-multi
## You do not have five chances
Five accounts trading the same idea are **one bet repeated five times**. They will usually pass together and fail together. That is not diversification.
Real independence needs different strategies, markets or times. Even then, results are often related.
## Copy trading risks
- **Different fills.** One account reaches the target and another misses it by a tick.
- **Different floors.** A loss that is fine for one can end another.
- **Technical failures.** A connection drops and one account keeps an open position.
- **Rules.** Some firms prohibit copying between traders, between firms, or opposite positions across accounts. Read the agreement.
@box example | Size for the weakest account
Account A has $2,000 of room, B has $1,400 and C has $500. If you copy the same size to all three, C decides it. Either trade a size that C can survive, or leave C out.
@end
## Group limits
1. A maximum total loss per day, across all accounts.
2. A maximum number of accounts in the same trade.
3. A rule to remove any account below a minimum room.
4. A check that every account is flat at the end of the day.
@tool prop | See the room left in all accounts side by side before you choose a size.
@mistakes
- Adding accounts to escape a losing period.
- Copying the same size regardless of each account's floor.
- Hedging one account against another to game the rules. Many firms prohibit it and refuse payouts.
@takeaways
- Copied accounts are one position.
- Size for the account with the least room.
- Set a daily limit for the group.
@quiz
? You copy a trade risking $150 to six accounts. What is your real risk on the idea?
* $900
- $150 :: That is one account.
- $25 :: That divides instead of multiplying.
> 6 × 150 = 900, all won or lost together.
? Why do copied accounts often fail in the same week?
* They hold the same trades, so they take the same losses
- Firms usually close several accounts at once as a standard policy :: The common cause is the shared trades.
- Copy tools always create errors :: Errors happen, but they are not the main reason.
> Identical trades lead to identical results.
@sources top-xfa, top-tc
`,
'prop-diligence': `
GOAL: Research a firm before giving it money or time.
Retail prop trading grew quickly and rules for it are still developing. Quality varies. Some firms have paid reliably for years. Others have closed suddenly, changed conditions or refused payouts.
@visual prop-check
## A short research routine
1. **Read the full terms.** Search for "discretion," "inactivity," "prohibited" and "payout."
2. **Find independent reports of payouts**, over months, not only recent posts. Remember that affiliates earn commission for recommending firms.
3. **Search for the company** in regulator warnings. In the US, start with cftc.gov and the NFA.
4. **Ask support a specific question** and see whether you get a clear answer in writing.
5. **Start small.** One account, one payout, then decide.
## About regulation
A firm that only offers simulated accounts may not be registered in the way a futures broker is. That does not make it illegitimate. It does mean fewer protections. The CFTC's general advice to check who you are dealing with before sending money applies here too.
@box warn | Pressure is a signal
"Only today," "guaranteed payouts" or "our traders earn $10,000 a month" tell you about the marketing, not the product. Take a screenshot of the rules on the day you buy. Terms change, and you want proof of what you agreed to.
@end
## Questions about yourself
- Do I have a tested strategy, or am I hoping to find one here?
- Do these rules suit how I exit trades?
- What is my yearly limit for fees?
- Would I be better off practicing for free for another month?
@mistakes
- Choosing a firm from an influencer's discount code.
- Buying the largest account available.
- Reading only the summary page and not the terms.
@takeaways
- Read the full rules before you pay.
- Prefer long, independent payout histories.
- Start with one account and one payout.
@quiz
? Which source is the most reliable for a firm's rules?
* The firm's current terms, saved on the day you buy
- A recent video review that comes with a discount code :: It may be outdated, and the reviewer may be paid.
- A comparison website :: Useful for a first overview, but it can contain errors.
> Your agreement is with the firm, so its terms decide.
? A firm offers a guaranteed monthly income from funded trading. What is the right reaction?
* Treat it as a serious warning sign
- Check whether the income is enough for you :: The promise itself is the problem.
- Buy several accounts :: That increases your exposure to a doubtful offer.
> Nobody can guarantee trading income.
@sources cftc-ny, cftc-lev, top-what
`
  });
})();
