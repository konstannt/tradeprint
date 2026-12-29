/* Tradeprint Academy · Risk Management */
(function () {
  const A = window.TPAcademy;
  A.figures({
    'risk-recover-w': { type: 'widget', w: 'recover', title: 'How much you need to get back to even' },
    'risk-r-bars': { type: 'bars', title: 'Five trades in dollars look unrelated. In R they can be compared', f: 'r', items: [['+$300 (risked $100)', 3, 'pos'], ['+$300 (risked $300)', 1, 'pos'], ['-$150 (risked $150)', -1, 'neg'], ['+$90 (risked $180)', 0.5, 'pos'], ['-$400 (risked $200)', -2, 'neg']], cap: 'The first two trades made the same amount. One was three times as efficient. The last one lost twice what was planned, which means a rule was broken or the fill was poor.' },
    'risk-expect-w': { type: 'widget', w: 'expect', title: 'Expectancy and the paths it can take' },
    'risk-streak-w': { type: 'widget', w: 'streak', title: 'Chance of a losing streak' },
    'risk-ruin-t': { type: 'table', cls: 'is-num', title: 'Chance of eventually losing everything: 55% win rate, wins equal losses', tag: 'Theoretical', head: ['Risk per trade', 'Losses the account can take', 'Risk of ruin'], rows: [['20%', '5', '37%'], ['10%', '10', '13%'], ['5%', '20', '1.8%'], ['2%', '50', 'Below 0.01%']], cap: 'Same edge in every row. Formula for equal wins and losses: (loss rate ÷ win rate) raised to the number of losses the account can take. It assumes a fixed dollar risk and an edge that never changes.' },
    'risk-kelly': { type: 'line', title: 'Average growth per trade at different bet sizes: 45% wins, 1.8R average win', yf: v => `${v.toFixed(1)}%`, xf: 'pct', xl: 'Share of the account risked per trade', dom: [0, 36], h: 280, y: { min: -3.5, max: 2.6 }, series: [{ name: 'Growth per trade', tone: 'a', fn: x => (0.45 * Math.log(1 + 1.8 * x / 100) + 0.55 * Math.log(1 - x / 100)) * 100 }], ann: [['n', 14.4, 1.82, '1'], ['n', 7.2, 1.37, '2', 'b'], ['n', 34, -1.37, '3', 'l']], notes: ['Full Kelly, about 14%. Highest theoretical growth, with drawdowns few people could stand.', 'Half Kelly gives about three quarters of the growth with far smaller swings.', 'Past roughly 30%, a strategy with a real edge loses money over time. Too much size turns a winner into a loser.'] },
    'risk-corr': { type: 'line', title: 'NQ and ES on one day, both starting at 100', yf: 'num', y: { min: 98.4, max: 101.2 }, xt: [[0, '9:30'], [4, '11:00'], [8, '12:30'], [12, '2:00'], [16, '3:30']], h: 250, series: [{ name: 'NQ', tone: 'a', d: [100, 100.4, 100.7, 100.5, 100.9, 100.6, 100.1, 100.3, 99.9, 99.5, 99.7, 99.2, 98.9, 99.2, 98.8, 99, 98.7] }, { name: 'ES', tone: 'b', d: [100, 100.2, 100.45, 100.3, 100.6, 100.4, 100.1, 100.2, 99.95, 99.7, 99.8, 99.5, 99.3, 99.5, 99.25, 99.35, 99.2] }], cap: 'Different indexes, nearly the same path. Long both at 11:00 is one large position, not two ideas.' },
    'risk-limit': { type: 'line', title: 'The same bad morning with and without a daily limit', yf: 'r', xl: 'Trades taken', y: { min: -11, max: 1.5 }, h: 260, series: [{ name: 'Stops at -3R', tone: 'a', d: [0, -1, -0.5, -1.5, -2.5, -3, -3, -3, -3, -3, -3] }, { name: 'Keeps trading, size rising', tone: 'b', d: [0, -1, -0.5, -1.5, -2.5, -3, -5, -4, -6, -8, -10] }], ann: [['h', -3, 'Limit', 'warn', 'right'], ['n', 5, -3, '1', 'b']], notes: ['From here on, the second trader is no longer following a strategy. The last five trades cost more than twice as much as the first five.'] },
    'risk-plan-t': { type: 'table', title: 'A one-page risk plan (example for a $10,000 account)', head: ['Question', 'Answer'], rows: [['Risk per trade', '0.75%, or $75'], ['Maximum contracts', '4 MNQ, whatever the calculation says'], ['Daily limit', '-2.5R, or 3 losing trades, whichever comes first'], ['Weekly limit', '-6R. Then review and trade the simulator until Monday'], ['Drawdown rule', 'Down 8% from the peak: cut risk to 0.4%. Down 15%: stop and review'], ['Correlated positions', 'NQ and ES count as one position'], ['News', 'Flat 5 minutes before listed releases'], ['Increasing size', 'Only after 50 trades above +0.15R average, by one step']] }
  });
  A.define('risk', {
'risk-recovery': `
GOAL: Understand why large losses are disproportionately hard to repair.
Lose 10% and you need 11.1% to get back. Lose 50% and you need 100%. After a loss you are working with less money, so each percentage point of gain is worth fewer dollars.
@visual risk-recover-w
**Gain needed = loss ÷ (1 minus loss).**
| Loss | Gain needed |
| --- | --- |
| 5% | 5.3% |
| 10% | 11.1% |
| 20% | 25% |
| 33% | 50% |
| 50% | 100% |
| 75% | 300% |
## The curve is gentle, then steep
Up to about 10% to 15%, the difference is small. Beyond 30% it becomes a serious problem. That is the reason for hard limits: they keep you on the gentle part of the curve.
## Time matters too
Suppose you make 2% in a good month. Recovering from a 10% loss takes about 5 to 6 months. Recovering from a 40% loss takes about 26 months. Many people try to shorten that by increasing risk, which usually moves them further along the curve.
@box scenario | Two years, two styles
**A** gains 25%, then loses 5%: 1.25 × 0.95 = +18.8%.
**B** gains 60%, then loses 40%: 1.60 × 0.60 = **-4%**.
B's average yearly return is +10%, the same as A's. B lost money anyway. Compounding cares about the size of losses, not only about the average.
@end
@mistakes
- Averaging percentage returns to judge performance.
- Raising risk to recover faster.
- Seeing a 40% drawdown as "only a bit worse" than 20%.
@takeaways
- Required recovery grows faster than the loss.
- Keep drawdowns in the range where recovery is realistic.
- Avoiding large losses improves long-run growth more than chasing large gains.
@quiz
? Your account falls from $8,000 to $6,000. What gain brings it back?
* 33.3%
- 25% :: That is the loss as a percentage of $8,000.
- 20% :: That would bring you to $7,200.
> 2,000 ÷ 6,000 = 33.3%.
? You gain 50% and then lose 50%. Where are you?
* Down 25%
- Breakeven :: The loss applies to a larger amount than the gain did.
- Down 50% :: The earlier gain offsets part of it.
> 1.5 × 0.5 = 0.75.
@sources cme-posrisk, kelly
`,
'risk-r': `
GOAL: Express every trade in R, so results can be compared.
**R** is the amount you planned to lose if your stop was hit. If you risk $120, then 1R = $120. A gain of $300 is +2.5R. A planned loss is -1R.
@visual risk-r-bars
## Why it helps
- **Different sizes become comparable.** A $90 win can be better trading than a $900 win.
- **Problems show up.** A loss of -1.8R means that your stop did not work, you moved it, or you slipped.
- **Emotion cools down.** "I am down 2R" is easier to think about clearly than "I lost $600."
- **Growth is simpler.** When your account changes, 1R changes. Your statistics stay valid.
## Record the planned risk before entry
R only works if it is fixed **before** the trade. If you calculate it afterwards from the stop you ended up using, every loss becomes -1R and the most useful information disappears.
@box example | A week in R
Trades: -1, +2.2, -1, -1, +0.4, +3.1, -1.6, -1. Total: **+0.1R** from 8 trades.
What does this tell you? The week was about flat. Without the -1.6R trade behaving like a planned loss (-1R), it would have been +0.7R. The first thing to improve is execution on that one trade, not the strategy.
@end
@tool trades | Enter your planned stop when you log a trade, so its result can be compared with the risk you took.
@mistakes
- Defining R after the trade.
- Changing 1R every day according to mood.
- Leaving out slippage and fees, which can make a "1R" loss into 1.15R.
@takeaways
- 1R is the planned loss, fixed before entry.
- Results in R compare trades of any size.
- Losses larger than 1R deserve a closer look.
@quiz
? You planned to risk $200 and lost $340. What is the result in R?
* -1.7R
- -1R :: That would be the planned $200.
- -0.6R :: That inverts the calculation.
> -340 ÷ 200 = -1.7.
? Why is it better to record results in R when your account grows?
* Results stay comparable even though dollar risk changes
- Brokers report in R :: They report in dollars.
- Using R removes the need for a stop loss on each trade :: R depends on having a stop.
> 1R grows with the account while its meaning stays the same.
@sources cme-posrisk
`,
'risk-expectancy': `
GOAL: Calculate expectancy and use it to judge a strategy.
**Expectancy** is your average result per trade, in R:
**Expectancy = (win rate × average win) minus (loss rate × average loss)**
@box example | Three profiles
| | Win rate | Avg win | Avg loss | Expectancy |
| --- | --- | --- | --- | --- |
| Scalper | 65% | 0.7R | 1R | 0.455 - 0.35 = **+0.105R** |
| Balanced | 45% | 1.8R | 1R | 0.81 - 0.55 = **+0.26R** |
| Trend | 30% | 3.5R | 1R | 1.05 - 0.70 = **+0.35R** |
| Trap | 80% | 0.3R | 1.6R | 0.24 - 0.32 = **-0.08R** |
The trader who wins 80% of the time is the only one losing money.
@end
@visual risk-expect-w
Set the win rate to 45% and the average win to 1.8R, then press the button several times. The expectancy never changes. The paths do. Some look like failure for 50 trades in a row.
## From expectancy to income
Expected result = expectancy × number of trades × 1R. At +0.26R, 40 trades a month and $75 risk, the average is 0.26 × 40 × 75 = **$780 a month**. In any single month it could easily be negative.
## Costs belong inside
If fees and slippage cost 0.08R per trade, the scalper's +0.105R becomes +0.025R. Most of the edge is gone. The trend trader hardly notices. Strategies with small targets depend heavily on [[fut-costs|costs]].
@mistakes
- Quoting win rate without average win and loss.
- Calculating expectancy from 15 trades and trusting it.
- Assuming that expectancy stays constant when the market changes.
@takeaways
- Expectancy combines how often and how much.
- A high win rate can hide a losing strategy.
- Positive expectancy still produces long losing periods.
@quiz
? 40% wins averaging 2.2R, and 60% losses averaging 1R. What is the expectancy?
* +0.28R
- -0.28R :: Check the signs: 0.88 minus 0.60 is positive.
- +1.20R :: That subtracts average loss from average win and ignores how often each occurs.
> 0.4 × 2.2 = 0.88, minus 0.6 × 1 = 0.60.
? A strategy has +0.2R expectancy and lost 3R this week over 10 trades. What is the best interpretation?
* This is well within normal variation
- The edge has disappeared :: Ten trades cannot show that.
- The expectancy was calculated wrong :: Possible, but one week is not evidence of it.
> Short periods are dominated by chance.
@sources harris, kelly, bailey2
`,
'risk-streaks': `
GOAL: Estimate the losing streaks to expect and size so that you survive them.
People expect losses to be spread out evenly. Chance does not work that way. It produces clusters.
@visual risk-streak-w
With a 50% win rate and 100 trades, there is about an **81%** chance of at least one run of 5 losses, and about a **32%** chance of a run of 7. At a 40% win rate, a run of 8 is close to a coin toss.
## Risk of ruin
**Risk of ruin** is the chance that a losing period ends your trading. It depends on your edge and, even more, on your size.
@visual risk-ruin-t
At 20% risk per trade, a trader with a real edge still goes broke more than a third of the time. At 5%, almost never.
## Real life is worse than the formula
These calculations assume independent trades and a constant edge. In reality:
- Losses cluster when market conditions stop suiting your strategy.
- People trade worse during a losing run.
- Positions taken at the same time often lose together.
Treat the results as **best cases** and leave extra room.
@box example | Working backwards
You could accept a 15% drawdown without changing how you trade. You expect that a run of 10 losses will happen at some point. 15% ÷ 10 = **1.5% per trade** at most. To allow for several bad runs close together, use half: 0.75%.
@end
@tool simulator | The Monte Carlo tool runs thousands of sequences from your own win rate and payoff.
@mistakes
- Believing that a win is "due" after five losses. Independent trades have no memory.
- Abandoning a tested strategy after a run it was always going to have.
- Using a size that only works if streaks never happen.
@takeaways
- Runs of 5 or more losses are normal, even with a good strategy.
- Size determines whether a streak is unpleasant or final.
- Plan for the streak before it starts.
@quiz
? With a 50% win rate, how likely is at least one run of 5 losses in 100 trades?
* Around 81%
- Around 3% :: That is the chance that a particular set of 5 trades all lose.
- Around 25% :: Considerably too low.
> There are many places in 100 trades where such a run could start.
? After six losses in a row, what is the chance that the next trade wins, if the true win rate is 50% and trades are independent?
* 50%
- More than 50%, because a win is due :: Past results do not affect independent trades.
- Less than 50%, because of momentum :: Independence means there is no carry-over.
> Each trade has the same chance as before.
@sources kelly, harris
`,
'risk-sizing': `
GOAL: Compare four sizing methods and choose one you can explain.
| Method | Rule | Good | Weak point |
| --- | --- | --- | --- |
| **Fixed dollar** | Always risk $100 | Simple, predictable | Does not adapt as the account changes |
| **Fixed percentage** | Always risk 1% of the account | Shrinks in drawdowns, grows with profits | Recovery is slower, small accounts round to zero |
| **Volatility-based** | Stop from ATR, size from the stop | Adjusts to conditions | ATR can jump |
| **Kelly** | Calculated from win rate and payoff | Highest theoretical growth | Very sensitive to errors in your estimates |
## Percentage risk has a built-in brake
At 1% per trade, ten losses in a row leave you at 90.4% of the start, not 90%. Each loss is slightly smaller than the last. This is a small benefit at 1% and a large one at higher levels.
## Kelly, and why nobody uses all of it
**Kelly fraction = win rate minus (loss rate ÷ payoff ratio).** For 45% wins at 1.8R: 0.45 minus 0.55 ÷ 1.8 = **14.4%**.
@visual risk-kelly
Risking 14.4% of an account on each trade means five losses in a row cost 54%. And the formula assumes you **know** your win rate exactly. If your true win rate is 38% instead of 45%, Kelly is about 3.6%, and 14.4% is far over the edge.
Kelly's practical value is as a **ceiling** and a warning: beyond a certain size, more risk reduces growth. Most professionals who use it at all use a quarter or a half.
@box note | Combine them
Many traders use a mix: fixed percentage for the dollars, volatility for the stop, and a hard limit on contracts for days when the calculation gives a surprisingly large number.
@end
@tool calculator | Enter your risk and stop, and let the position sizer do the rounding.
@mistakes
- Calculating Kelly from 30 trades and using the result.
- Changing method during a drawdown.
- Increasing risk percentage because the last month was good.
@takeaways
- Fixed percentage with a volatility-based stop suits most people.
- Too much size makes a winning strategy lose.
- Keep the method simple enough to follow under pressure.
@quiz
? Win rate 50%, payoff ratio 2. What is the full Kelly fraction?
* 25%
- 50% :: That is the win rate.
- 100% :: That would risk ruin on the first loss.
> 0.50 minus 0.50 ÷ 2 = 0.25.
? Why do experienced traders risk far less than full Kelly?
* Estimates are uncertain and the drawdowns are severe
- Kelly is illegal for individuals :: It is only a formula.
- The formula has a negative expectancy at its full size :: At full Kelly growth is highest in theory.
> Overestimating your edge pushes you past the peak, where growth falls quickly.
@sources kelly, harris
`,
'risk-correlation': `
GOAL: Recognize when several positions are really one.
**Correlation** describes how closely two markets move together, from -1 (opposite) through 0 (unrelated) to +1 (identical).
@visual risk-corr
## Where concentration hides
- **NQ and ES.** They share their largest companies.
- **Five technology stocks.** One sector, one bet.
- **Long NQ and short VIX futures.** Both profit from calm.
- **Several accounts with the same trade.** See [[prop-multi|multiple prop accounts]].
- **Two strategies on the same signal.** If both buy pullbacks in the same market, they fail together.
## A simple rule
Add up the risk of all positions that would lose **for the same reason**. If you risk 1% on NQ and 1% on ES, treat it as close to 2% on "US stocks up." If your limit is 1% per idea, use 0.5% on each or pick one.
## Correlation changes at the worst time
In calm markets, different assets move fairly independently. In a crisis many fall together, because investors sell what they can. Diversification that looked good for a year can disappear within days.
@box example | Same limit, two weeks
Your limit is 3% open risk. **Week 1:** 1% each on ES, NQ and a semiconductor ETF. One bad headline costs almost 3%. **Week 2:** 1% on ES, 1% on gold and 1% on a grain future. A bad headline for stocks costs about 1%. Both weeks obey the same rule. Only the second respects its purpose.
@end
@mistakes
- Counting positions instead of ideas.
- Trusting last year's correlation during a crisis.
- Hedging NQ with ES and expecting a perfect offset.
@takeaways
- Positions that lose for the same reason are one position.
- Limit risk per idea, not only per trade.
- Correlations rise in stressed markets.
@quiz
? You risk 1% on long NQ and 1% on long ES at the same time. What is a realistic view of your total risk?
* Close to 2% on one idea
- 1%, because they offset each other :: They usually move in the same direction.
- 0.5%, because of diversification :: There is very little here.
> Highly correlated positions add up.
? When is diversification between assets least reliable?
* During a market-wide panic
- During quiet summer trading :: Correlations are often lower in calm periods.
- When you hold only two positions :: The number is not the point.
> When investors sell broadly, many assets fall together.
@sources harris, cme-eq
`,
'risk-limits': `
GOAL: Set daily and weekly limits that act before your judgment fails.
A limit is a decision made by the calm version of you, for the version that has just lost three times.
@visual risk-limit
## Why limits work
After several losses, most people become more willing to take risk, not less. See [[psy-loss|loss aversion]]. A daily limit does not improve your strategy. It removes the hours in which you are no longer using it.
## Choosing the numbers
| Limit | Common starting point | Reason |
| --- | --- | --- |
| Daily loss | 2 to 3R | Ordinary bad day, not a disaster |
| Losing trades in a row | 3 | A break before frustration builds |
| Trades per day | Your average plus 2 | Catches overtrading |
| Weekly loss | About twice the daily limit | Forces a review |
| Drawdown | Two or three steps that cut size | Slows the decline |
Look at your own data. If your results after the fourth trade of the day are clearly worse, set the maximum at four.
## Make them hard to break
- Use your platform's daily loss lockout if it has one.
- Tell someone your limit.
- Close the platform, not only the position.
- Write down what you will do instead: review, walk, study.
@box fail | "I will just watch"
Staying at the screen after hitting your limit nearly always ends in one more trade. The rule is not finished until the platform is closed.
@end
## What about profit limits?
Stopping after a good day can protect against overconfidence, and it also cuts off your best days. The evidence is mixed. Check your own numbers before adopting one.
@tool rules | Daily loss limit, maximum trades and loss streak limits can be tracked for all accounts or for a specific one.
@mistakes
- Setting the limit so far away that you never reach it.
- Making an exception for a "perfect" setup.
- Resetting the count after lunch.
@takeaways
- Limits protect you from your own worst hours.
- Base them on R and on your own data.
- Close the platform when a limit is reached.
@quiz
? What is the main purpose of a daily loss limit?
* To stop trading before poor decisions make it worse
- To improve the win rate of the setups that you trade :: It does not change the setup.
- To guarantee a profitable month :: Nothing can guarantee that.
> It cuts off the part of the day where judgment is weakest.
? You hit your limit at 10:15 and a perfect setup appears at 10:40. What should you do?
* Skip it, and note it in your journal
- Take it at half size :: The rule is then negotiable, and it will be negotiated again.
- Take it, because the setup is good :: Every exception feels justified at the time.
> A limit with exceptions is only a suggestion.
@sources kt79, cme-posrisk
`,
'risk-plan': `
GOAL: Write a one-page risk plan you can follow tomorrow.
You now have all the parts. A plan puts them on one page, so that nothing important has to be decided during trading.
@visual risk-plan-t
## Build yours
1. **Start from the drawdown you can accept.** Be honest. What loss would make you change your behavior?
2. **Work back to risk per trade.** Divide by at least 15 to 20.
3. **Set daily and weekly limits** in R.
4. **Add a ceiling** on contracts.
5. **Define ideas,** not only positions. Which markets count together?
6. **Write the exceptions now:** news, holidays, low energy.
7. **Write the rule for increasing size.** Most plans only cover losses. Growing too quickly after a good month is just as common.
@box example | From drawdown to dollars
Account $6,000. Acceptable drawdown 12%, or $720. Divided by 18: **$40 per trade**, about 0.67%. Daily limit 3R = $120. Weekly limit 6R = $240. On MNQ with a 20-point stop, that is exactly 1 contract. That may feel small. It is what the account supports.
@end
## Test it on the past
Apply the plan to your last 50 trades. How many would not have been allowed? What would the result have been? This is often the most convincing argument for following it.
## Review it on a schedule
Once a month, and never during a session. If you want to change a rule on a bad day, write the idea down and decide at the next review.
@tool rules | Put the limits into Playbook Rules so that they are checked against the trades you log.
@mistakes
- Writing ten pages that nobody will read.
- Copying someone else's numbers.
- Changing the plan while in a trade.
@takeaways
- Start with acceptable drawdown and work backwards.
- One page, specific numbers, scheduled reviews.
- Include rules for increasing size.
@quiz
? You can accept a 10% drawdown on $15,000 and divide by 20. What is the risk per trade?
* $75
- $150 :: That divides by 10.
- $1,500 :: That is the entire acceptable drawdown.
> 15,000 × 0.10 ÷ 20 = 75.
? When should you change a rule in your risk plan?
* At a scheduled review, away from trading
- Right after it stops you from taking a winner :: One result is a poor reason.
- During a trade that the rule would close :: That is the moment the rule was written for.
> Changes made calmly are more likely to be improvements.
@sources cme-posrisk, cftc-retail
`
  });
})();
