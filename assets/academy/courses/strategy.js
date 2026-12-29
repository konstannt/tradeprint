/* Tradeprint Academy · Strategy Development and Performance */
(function () {
  const A = window.TPAcademy;
  const half = (p, n) => 196 * Math.sqrt(p * (1 - p) / n);
  A.figures({
    'edge-path': { type: 'flow', title: 'From idea to live trading', tag: false, steps: [['Idea', 'Something you noticed.'], ['Hypothesis', 'A claim that can be wrong.'], ['Rules', 'Written, without judgment words.'], ['Backtest', 'Old data, with costs.'], ['Forward test', 'New data, small or simulated.'], ['Live', 'Small size, growing by rule.']] },
    'edge-rules-t': { type: 'table', title: 'A complete rule set on one screen (example)', head: ['Part', 'Rule'], rows: [['Market and hours', 'MNQ, 9:45 to 11:30 a.m. ET, no trades within 5 minutes of listed news'], ['Context', 'Price above the 15-minute 20-bar average and above VWAP'], ['Setup', 'Pullback that touches VWAP within 4 points'], ['Trigger', '1-minute candle closes above the previous candle high'], ['Stop', '2 ticks below the pullback low, at least 10 and at most 30 points'], ['Target', '2R, or flat at 11:55'], ['Size', '$80 risk, rounded down'], ['Limits', 'Two trades a day, one per direction']] },
    'edge-log-t': { type: 'table', title: 'A backtest log', head: ['Date', 'Direction', 'Stop (pts)', 'Result', 'After costs', 'Note'], rows: [['Mar 3', 'Long', '18', '+2R', '+1.91R', ''], ['Mar 3', 'Short', '14', '-1R', '-1.11R', ''], ['Mar 4', 'Long', '22', '-1R', '-1.07R', 'Second touch'], ['Mar 5', 'None', '', '', '', 'No signal'], ['Mar 6', 'Long', '16', '+0.4R', '+0.30R', 'Closed by time']], cap: 'Days without a signal are listed as well. They tell you how often the strategy trades. Costs here are 1.6 points per round trip on MNQ (1 point of slippage plus fees), so tight stops pay more in R.' },
    'edge-overfit': { type: 'line', title: 'A strategy tuned to the past', tag: 'Illustrative', yf: 'r', xl: 'Groups of 10 trades', h: 280, y: { min: -5, max: 52 }, series: [{ name: 'Tuned version', tone: 'b', d: [0, 3, 7, 9, 14, 17, 21, 24, 29, 33, 36, 41, 44, 43, 44, 41, 42, 38, 39, 36, 37, 33, 34, 31] }, { name: 'Simple version', tone: 'a', d: [0, 1, 3, 2, 5, 6, 5, 8, 10, 9, 12, 13, 15, 14, 16, 18, 17, 19, 21, 20, 22, 23, 25, 26] }], ann: [['v', 12, 'New data starts here', 'warn'], ['n', 12, 44, '1', 'l'], ['n', 23, 31, '2', 'b']], notes: ['With 14 adjusted settings, the past looks excellent.', 'On data it has never seen, the edge is gone. The simple version looked less impressive and kept working.'] },
    'edge-luck': { type: 'bars', dir: 'v', title: 'Best win rate you should expect by pure chance', f: 'pct', tag: 'Theoretical', h: 230, items: [['1 idea', 50, 'a'], ['10 ideas', 57.7, 'a'], ['100 ideas', 62.5, 'b'], ['1,000 ideas', 66.2, 'b']], cap: 'Every idea is a coin toss tested on 100 trades. Try enough of them and the best one looks brilliant. The number of attempts is part of the result.' },
    'edge-ci': { type: 'line', title: 'You measured a 55% win rate. Where might the true one be?', yf: 'pct', xl: 'Number of trades', dom: [10, 500], h: 280, y: { min: 20, max: 90 }, series: [{ name: 'Upper end', tone: 'mute', dash: true, fn: n => 55 + half(0.55, n) }, { name: 'Measured', tone: 'a', fn: () => 55 }, { name: 'Lower end', tone: 'mute', dash: true, fn: n => 55 - half(0.55, n) }], ann: [['h', 50, 'Coin toss', 'warn', 'rb'], ['n', 30, 55 - half(0.55, 30), '1', 'r'], ['n', 100, 55 - half(0.55, 100), '2', 'b'], ['n', 385, 55 - half(0.55, 385), '3', 'b']], notes: ['30 trades: anywhere from about 37% to 73%.', '100 trades: about 45% to 65%.', 'It takes around 380 trades before the lower end rises above 50%.'] },
    'edge-stages-t': { type: 'table', title: 'Conditions for moving up (example)', head: ['Stage', 'Size', 'Move on when', 'Go back when'], rows: [['Simulator', 'Planned size, not real', '30 trades with at least 90% following the rules', ''], ['Minimum size', '1 micro', '50 trades, average above 0R after costs', 'Rule-following drops below 80%'], ['Half size', '50% of planned risk', '50 more trades, similar to the backtest', 'Drawdown beyond the worst in testing'], ['Full size', 'Planned risk', 'Review every month', 'Same as above']] },
    'edge-journal-t': { type: 'table', title: 'What to record', head: ['Field', 'Example', 'Question it answers later'], rows: [['Strategy', 'VWAP pullback', 'Which setups make money?'], ['Setup grade, before entry', 'B', 'Are weaker setups worth taking?'], ['Planned risk', '$80', 'What is each result in R?'], ['Confluences', 'Above VWAP, SMT', 'Which conditions really help?'], ['Mistakes', 'Entered early', 'What do my errors cost?'], ['Rules followed', 'Yes', 'Is it the strategy or me?'], ['Screenshot', 'At entry and exit', 'What did I actually see?'], ['One sentence', 'Hesitated and paid 4 points more', 'What should I repeat or fix?']] },
    'edge-metrics-t': { type: 'table', cls: 'is-num', title: 'Two traders after 100 trades', head: ['', 'Trader A', 'Trader B'], rows: [['Net result', '+$3,000', '+$3,000'], ['Win rate', '68%', '41%'], ['Average win', '$110', '$250'], ['Average loss', '-$140', '-$123'], ['Profit factor', '1.67', '1.41'], ['Expectancy', '+$30', '+$30'], ['Maximum drawdown', '-$2,600', '-$1,300'], ['Largest win as a share of net', '71%', '14%']], cap: 'Same profit. Trader A has a higher win rate and profit factor. Trader A also depends on a single trade and went through twice the drawdown.' },
    'edge-hours': { type: 'bars', title: 'Average result by hour of entry', f: v => `${v > 0 ? '+' : ''}${v.toFixed(2)}R`, items: [['9:30', 0.12, 'pos', '64 trades'], ['10:00', 0.41, 'pos', '58 trades'], ['11:00', 0.18, 'pos', '31 trades'], ['12:00', -0.36, 'neg', '27 trades'], ['1:00', -0.29, 'neg', '22 trades'], ['2:00', 0.55, 'pos', '6 trades'], ['3:00', 0.05, 'pos', '19 trades']], cap: 'The best bar, 2:00 p.m., rests on only 6 trades. The useful finding is midday: 49 trades that lost money as a group.' },
    'edge-review-f': { type: 'flow', title: 'A 40-minute weekly review', tag: false, steps: [['Complete', '5 min. All trades logged and tagged?'], ['Numbers', '10 min. Result in R, rules followed, by setup.'], ['Trades', '15 min. Look at the best, the worst and one average trade.'], ['One change', '5 min. A single rule for next week.'], ['Last week', '5 min. Did I keep the previous change?']] }
  });
  A.define('strategy', {
'edge-idea': `
GOAL: Turn an observation into a hypothesis that could be proven wrong.
An **edge** is a reason why your trades should make money on average after costs. It is not a pattern, an indicator or a feeling. It is a claim about how the market behaves.
@visual edge-path
## Where edges can come from
- **Behavior.** People overreact, chase or exit in a panic.
- **Structure.** Funds rebalance, contracts roll, hedgers must act at certain times.
- **Risk.** You are paid to accept something others avoid.
- **Speed or information.** Realistic for specialized firms, not for individuals.
You do not have to prove the reason. Having one protects you: a pattern with a plausible cause is less likely to be a coincidence.
## Idea against hypothesis
| Idea | Hypothesis |
| --- | --- |
| "NQ likes to bounce at VWAP" | "When MNQ is above its 15-minute average and touches VWAP for the first time between 9:45 and 11:30, buying with a 2R target averages more than 0R after costs" |
| "Sweeps work" | "After price trades below the overnight low and closes back above it within three 5-minute candles, the next 20 points are more often up than down" |
The right side can be **false**. That is its strength. If no result could prove you wrong, you are not testing anything.
@box example | Asking for the opposite
Your hypothesis: gaps down are bought during the first hour. Ask what you would see if it were wrong: about half of the gaps continue lower, and the average result is close to zero. Decide on that before you look at the data, or you will find a way to be right.
@end
@tool strategies | Save the hypothesis in the strategy's Playbook notes, so you can compare it with your results later.
@mistakes
- Looking for a perfect setup instead of a small average advantage.
- Starting with ten conditions. Begin with two or three.
- Changing the claim after seeing the result.
@takeaways
- An edge is an average advantage with a reason behind it.
- A good hypothesis could fail.
- Decide in advance what failure looks like.
@quiz
? Which statement is a testable hypothesis?
* "Buying the first VWAP touch before 11:00 averages above 0R after costs"
- "Institutions care about VWAP, so price should react strongly when it gets there" :: You cannot measure a result with this.
- "The market respects my levels" :: "Respects" is not defined.
> It names the condition, the time and the measurable result.
? Why is it useful to have a reason for an edge?
* A pattern with a plausible cause is less likely to be a coincidence
- It guarantees that the edge will continue to work in future markets :: Nothing guarantees that.
- It makes testing unnecessary :: You still need data.
> Random patterns are common. Those with a cause are more likely to last.
@sources bailey2, harris
`,
'edge-rules': `
GOAL: Write rules so clear that two people would take the same trades.
@visual edge-rules-t
## Remove words that need judgment
| Vague | Testable |
| --- | --- |
| "Strong candle" | Body at least 1.5 times the average of the last 10 |
| "Near VWAP" | Within 4 points of VWAP |
| "Clean structure" | Three swings, each with two lower or higher bars on both sides |
| "High volume" | At least 1.5 times the average for that time of day |
| "Let it breathe" | Move the stop only after a close above +1R |
## The six questions
1. **Where and when?** Market, hours, days to avoid.
2. **What has to be true first?** Context.
3. **What exactly triggers the entry?**
4. **Where am I wrong?** Stop.
5. **Where do I get out if I am right?** Target, time limit, trailing.
6. **How much?** Size and daily limits.
If one of them is missing, you will decide it in the middle of a trade.
## Does that mean no discretion?
No. Many good traders use judgment. But judgment can only be improved when you know what it adds. Start with a fixed version and record separately where you deviated. After fifty trades you will know whether your judgment helps.
@box scenario | The two-person test
Give your rules and ten charts to a friend who trades. Compare results. You agree on 6 of 10. The four differences show exactly which rules are still vague. This takes an hour and saves months.
@end
@tool dashboard | The Execution Checklist lets you mark conditions as required, optional or disqualifying and check them live.
@mistakes
- Writing rules for entries and none for exits.
- Rules with "usually" and "maybe."
- Twenty conditions that leave four trades a year.
@takeaways
- Replace each judgment word with a number.
- Cover context, trigger, stop, target, size and time.
- Track your discretion separately.
@quiz
? Which exit rule is ready for testing?
* "Target 2R, or close at 11:55 a.m., whichever comes first"
- "Exit as soon as momentum clearly begins to fade away" :: "Fades" can mean anything.
- "Take profit when it feels right" :: Nobody else could repeat this.
> It leaves no room for interpretation.
? Your rules produce 5 trades a year. What is the problem?
* It would take decades to collect a useful sample
- Setups that are this rare tend to lose money :: Not known. You simply cannot find out.
- Brokers close inactive accounts :: That may happen, but it is not the main point.
> Without enough trades you cannot tell skill from luck.
@sources bailey2, murphy
`,
'edge-backtest': `
GOAL: Run a backtest that gives you useful information.
A **backtest** applies your rules to past data. It answers one question: would this have worked **then**, after costs?
## Two methods
| | By hand (bar replay) | By code |
| --- | --- | --- |
| Speed | Slow, 20 to 50 trades an hour | Thousands in seconds |
| You learn | How the setup looks and feels | Statistics on large samples |
| Typical problem | Unintended cheating | Bugs and unrealistic fills |
Doing both is best. Hand testing shows whether the rules make sense. Code shows whether the result holds up over time.
@visual edge-log-t
## Steps for testing by hand
1. Choose the period **before** you look, with rising, falling and sideways markets.
2. Hide the future with bar replay and move one candle at a time.
3. Record **every** valid signal, including the bad ones.
4. Use realistic fills. If the target was touched by only one tick, count it as not filled.
5. Subtract fees and slippage on every trade.
6. Do not change a rule halfway. Write the idea down and test it separately later.
@box fail | Both inside one candle
Your stop is 10 points away and your target 10 points in the other direction. One 5-minute candle covers both. Which came first? The chart does not say. Use a lower timeframe or count it as a **loss**. Tests that assume a win here can look excellent for this reason alone.
@end
## How much data?
Aim for at least 100 trades across different conditions. More on that in [[edge-sample|sample size]].
@tool simulator | What-If applies changes to your logged trades, and Monte Carlo shows the range of results your numbers can produce.
@mistakes
- Testing only the months you remember as good.
- Leaving out costs.
- Assuming perfect limit fills.
@takeaways
- Fix the rules and the period first.
- Record every signal, with realistic fills and costs.
- When unsure what came first, assume the worse result.
@quiz
? Stop and target both lie within the same candle, and you have no lower-timeframe data. How should you count it?
* As a loss
- As a win :: That systematically improves your results.
- Skip the trade :: That removes unfavorable cases and distorts the test.
> The conservative assumption protects you from fooling yourself.
? Why should you fix the test period before looking at charts?
* So that you do not choose a period that suits the strategy
- Because older price data is expensive and harder to obtain :: Sometimes true, but not the reason.
- Because platforms limit bar replay :: Not relevant.
> Choosing afterwards is a form of selection bias.
@sources bailey, bailey2, harris
`,
'edge-bias': `
GOAL: Recognize five ways a backtest can look good for the wrong reasons.
### 1. Overfitting
You adjust settings until the past looks perfect. The strategy has memorized noise.
@visual edge-overfit
### 2. Testing many ideas
Test enough ideas and one will look good by luck. Bailey, Borwein, López de Prado and Zhu showed that high simulated performance is easy to reach after trying a fairly small number of variations, and that the results tend to disappoint on new data.
@visual edge-luck
### 3. Look-ahead bias
The test uses information you would not have had. Classic cases: entering at the open based on that candle's close, or using a swing high that is only confirmed two bars later.
### 4. Survivorship bias
Testing on today's index members ignores companies that failed. For stock strategies, this makes results too good. In index futures it matters much less.
### 5. Unrealistic execution
No costs, perfect limit fills, no slippage at 8:30.
## Protect yourself
- **Keep data aside.** Build on 70%, then test **once** on the remaining 30%.
- **Prefer few settings.** Each one is another chance to fit noise.
- **Check the neighbors.** If a 20-point stop works and 18 and 22 do not, it was probably luck.
- **Count your attempts** and write the number next to the result.
@box example | The neighbor test
Average result by stop size: 16 points +0.14R, 18 points +0.16R, 20 points +0.17R, 22 points +0.15R. A smooth plateau is a good sign. Now compare: -0.05R, -0.02R, **+0.38R**, -0.04R. The spike at 20 points is almost certainly chance.
@end
@mistakes
- Testing on the reserved data, adjusting, and testing on it again. It is no longer unseen.
- Reporting only the best version.
- Trusting a smooth equity curve more than a rough one.
@takeaways
- The more you try, the better your best result looks by luck.
- Reserve data and use it once.
- Look for a plateau, not a spike.
@quiz
? You tested 200 variations and the best has a 64% win rate over 100 trades. What should you consider first?
* Something close to this could be the luckiest of 200 random ideas
- It is proven, since 64% is far above 50% :: Not after 200 attempts.
- The other 199 variations are irrelevant, since you will not trade them :: Their number is central to judging this one.
> The best of many attempts is expected to look good.
? Your strategy works with a 14-period setting and fails with 13 and 15. What does it suggest?
* The result is probably a coincidence
- 14 is the correct setting for this market :: A real effect would not vanish one step away.
- You should trade it with larger size :: The evidence is weak.
> Real effects usually hold for similar settings.
@sources bailey, bailey2
`,
'edge-sample': `
GOAL: Estimate how much you can trust a win rate from a given number of trades.
Toss a fair coin 20 times and you may get 13 heads. That does not make it a special coin. Trading results contain the same kind of chance.
@visual edge-ci
## A quick rule
For win rates near 50%, the 95% range is roughly **±100% ÷ √n**.
| Trades | Uncertainty |
| --- | --- |
| 25 | ±20 points |
| 100 | ±10 points |
| 400 | ±5 points |
| 1,000 | ±3 points |
Four times as many trades cut the uncertainty in half.
## What this means in practice
- After 20 trades you know almost nothing about the strategy. You do know whether you followed the rules.
- Comparing two setups with 15 trades each is guesswork.
- Large targets need even larger samples, because a few big wins dominate the result.
## Conditions count too
200 trades from one quiet month are not the same as 200 trades from a year. If all of them come from an uptrend, you have tested one environment.
@box example | Is Tuesday bad for me?
Tuesday: 9 trades, 22% wins. Other days: 140 trades, 48% wins. It looks clear. But with a true 48% win rate, 2 or fewer wins in nine trades happens about one time in nine, and you looked at five weekdays, so one of them had to be the worst. Keep collecting. Do not make a rule yet.
@end
@tool analytics | Performance breakdown shows the number of trades behind each figure. Check it before you believe the figure.
@mistakes
- Judging after 10 trades, in either direction.
- Slicing data into small groups until something stands out.
- Ignoring that all trades came from one market environment.
@takeaways
- Uncertainty is about 100 ÷ √n percentage points.
- 100 trades is a start, not a proof.
- Small groups produce false patterns.
@quiz
? You have 64 trades and a 50% win rate. What is the approximate 95% range?
* 37.5% to 62.5%
- 49% to 51% :: That would need thousands of trades.
- 45% to 55% :: That would need about 400 trades.
> 100 ÷ √64 = 12.5 points in each direction.
? You want to cut your uncertainty in half. How many more trades do you need?
* Four times as many in total
- About twice as many in total :: That reduces it by only about 30%.
- Ten more trades :: Far too few to matter.
> Uncertainty shrinks with the square root of the number of trades.
@sources bailey2, bailey
`,
'edge-forward': `
GOAL: Move from testing to live trading in controlled steps.
A backtest tells you about the past and about the rules. It does not tell you how **you** will trade them.
@visual edge-stages-t
## What forward testing adds
- Real spreads, delays and missed fills.
- Your own hesitation and mistakes.
- Data that could not have influenced the rules.
## Simulator or minimum size?
A simulator tests the process. Very small real money tests your behavior too. Many people trade a simulator perfectly and change as soon as money is involved. Starting with one micro contract is usually worth its cost.
## Compare with the backtest
After 50 forward trades, place the numbers side by side: win rate, average win and loss, trades per week, slippage. Small differences are normal. If the average win is much smaller, you are probably exiting early. If there are fewer trades, you are skipping signals.
@box scenario | Where the edge went
Backtest: 46% wins, 1.9R average win. Forward: 47% wins, **1.2R** average win. The entries work. The trader closes winners early out of nervousness. A new entry technique would not solve that. Placing the target order at entry would.
@end
## Decide in advance when to stop
For example: "I stop and review if the drawdown is 1.5 times the largest one in testing, or if the average after 60 trades is below -0.1R." Without that sentence, you will either stop too early or never.
@mistakes
- Going from a backtest straight to full size.
- Restarting the count after each bad week.
- Letting a good simulator month replace a live test.
@takeaways
- Increase size in steps that depend on execution and results.
- Forward results reveal your behavior.
- Define the stopping point before you start.
@quiz
? Your forward win rate matches the backtest, but the average win is much smaller. What is the most likely cause?
* You close winning trades before the target
- The backtest had too many trades :: That does not explain smaller wins.
- The strategy has lost the edge it once had :: The win rate suggests the entries still work.
> The difference points to exits, which you control.
? Why move to a small live size instead of staying in the simulator?
* Real money reveals behavior a simulator cannot show
- Simulators are always inaccurate and cannot be trusted :: They are useful. They just leave out emotion.
- Live trades are more profitable :: Usually the opposite, because of costs and errors.
> Even a small real loss feels different.
@sources bailey2, cftc-retail
`,
'edge-journal': `
GOAL: Design a journal that answers questions instead of collecting data.
Most journals fail in one of two ways: too little to learn anything from, or so much that they are abandoned after two weeks.
@visual edge-journal-t
## Start with the questions
Write down three questions you want answered in two months. For example:
1. Are my B setups worth taking?
2. What do my mistakes cost in total?
3. Am I better before or after 11 a.m.?
Then record exactly what those questions need. The rest is optional.
## Two moments matter
**Before entry:** strategy, grade, planned risk. If you grade afterwards, winners become A setups by magic.
**Within an hour after exit:** result, mistakes, one sentence. Later you will remember a tidier version of events.
## Tags beat long text
Text is good for thinking. Tags are good for counting. "Entered early" selected from a list can be added up after 100 trades. Five different ways of writing it cannot.
@box example | One good sentence
**Weak:** "Bad trade, should have waited."
**Useful:** "Entered 6 points early because the last one ran without me. Stopped by 2 points. With the planned entry it would have been a win."
It names the cause, the cost and the correction.
@end
@tool trades | A trade can store the strategy, confluences, setup grade, mistakes, chart images and notes, all of which feed your analytics.
@mistakes
- Grading setups after the result.
- Creating 40 mistake tags. Six to ten are enough.
- Logging only losing days, or only winning ones.
@takeaways
- Begin with questions, then choose fields.
- Grade before, reflect right after.
- Use tags for anything you want to count.
@quiz
? Why should a setup be graded before entry?
* Knowing the result changes how you see the setup
- The platform requires a grade before each order :: You can grade at any time. The timing affects honesty.
- Grades improve the fill :: They have no effect on execution.
> This is hindsight bias. An early grade is an honest one.
? You want to know what early entries cost you. What do you need?
* A consistent mistake tag on every such trade
- A long daily essay :: Hard to count later.
- Only a screenshot of the worst example of the month :: One case shows nothing about the total.
> Consistent tags can be filtered and added up.
@sources kahneman, bailey2
`,
'edge-metrics': `
GOAL: Read performance metrics as a group.
| Metric | Formula | Tells you | Hides |
| --- | --- | --- | --- |
| **Win rate** | Wins ÷ all trades | How often you are right | How much you win or lose |
| **Average win / loss** | Totals ÷ count | Typical size | Outliers |
| **Profit factor** | Gross profit ÷ gross loss | Dollars won per dollar lost | Number of trades, drawdown |
| **Expectancy** | Net result ÷ trades | Value of an average trade | The path |
| **Maximum drawdown** | Largest fall from a peak | The worst period so far | How long it lasted |
@visual edge-metrics-t
## Look for contradictions
- **High win rate, negative result:** losses are too large.
- **Good profit factor, few trades:** might be luck.
- **One trade makes up most of the profit:** remove it and recalculate.
- **Expectancy fine, drawdown huge:** size too large, or results depend on one environment.
@box example | Doing the arithmetic
Trader B: 41 wins × $250 = $10,250. 59 losses × $122.88 = $7,250. Net **$3,000**. Profit factor 10,250 ÷ 7,250 = **1.41**. Expectancy 3,000 ÷ 100 = **$30**.
@end
## What is a good number?
It depends on the style, and there is no universal threshold. As a rough guide, a profit factor below 1 loses money, 1.2 to 1.5 is respectable after costs, and above 2 over many trades is rare enough to check for errors. Compare with your **own** earlier results rather than with claims online.
@tool analytics | The Overview shows these metrics together, with a note on how each one is calculated.
@mistakes
- Quoting win rate alone.
- Comparing dollar results across different sizes. Use R.
- Celebrating a profit factor of 4 after 12 trades.
@takeaways
- No single metric is enough.
- Check how much depends on your best trade.
- Compare with yourself over time.
@quiz
? Gross profit is $6,000 and gross loss is $4,000. What is the profit factor?
* 1.5
- 2,000 :: That is the net profit in dollars.
- 0.67 :: That is loss divided by profit.
> 6,000 ÷ 4,000 = 1.5.
? A trader made $2,000 in 80 trades, and one trade made $2,400. What should they conclude?
* Without that trade, the other 79 lost money
- The strategy is reliable, since it ended in profit :: The result rests on a single trade.
- They should size up on every trade :: The typical trade is losing.
> 2,000 minus 2,400 = -400 for the remaining 79 trades.
@sources harris, bailey2
`,
'edge-analytics': `
GOAL: Turn Tradeprint's analytics into one or two decisions a month.
Analytics are only as good as the log. If half of your trades have no strategy or planned risk, the first task is to complete them.
## A reading order
**1. Overview: am I making money, and how rough is the path?** Net P&L, expectancy, profit factor and drawdown together.
**2. Edge: where does it come from?** Use Performance breakdown to compare strategies, confluences and instruments, and Weekday and hour for timing.
**3. Execution: what costs me money?** Tagged mistakes, trades taken in a day, time to re-enter after a loss, and rules.
**4. Insights: what stands out?** Treat each one as a question to look into, not as an order.
@visual edge-hours
## From finding to decision
| Finding | Weak response | Better response |
| --- | --- | --- |
| Midday loses money (49 trades) | "Be careful at midday" | No trades from 12:00 to 2:00 for four weeks, then compare |
| 2:00 p.m. is best (6 trades) | "Trade more at 2:00" | Collect more data. Change nothing |
| The fourth trade of the day loses | "Be more selective" | Maximum of three trades a day |
| Average loss is 1.4R | "Respect the stop" | Place the stop with the entry, and check slippage |
@box scenario | Confluence can mislead
Trades with "above VWAP" average +0.4R and those without +0.1R. Does VWAP help? Perhaps. Or perhaps most of the first group were in a strong month. Filter by period and see whether the difference holds in both halves of your data. If it does, you can trust it more.
@end
## Correlation in your own data
You will always find a best and a worst weekday. Ask whether there is a reason, whether there are enough trades, and whether it held in an earlier period. Two out of three is a good threshold for acting.
@tool analytics | Start with the last 90 days, then compare with the 90 days before.
@mistakes
- Changing five things after one review.
- Acting on a category with fewer than 20 trades.
- Looking at analytics during the trading session.
@takeaways
- Overview, Edge, Execution, Insights: in that order.
- Check trade counts before drawing conclusions.
- Turn a finding into one rule with an end date.
@quiz
? Your best hour averages +0.55R from 6 trades. What should you do?
* Continue collecting data before changing anything
- Move all of your trading to that hour from now on :: Six trades can easily be luck.
- Double your size in that hour :: The evidence is far too thin.
> A small group can look excellent by chance.
? Which decision follows best from "49 midday trades averaged -0.33R"?
* No midday trades for four weeks, then review
- Continue trading midday, but with larger targets :: That adds a new, untested idea.
- Ignore it, since 49 is under 100 :: The cost is clear enough for a reversible test.
> It is specific, limited in time and easy to measure.
@sources bailey2, harris
`,
'edge-review': `
GOAL: Run a review that ends with one clear change.
Without a review, a journal is an archive. The review is where improvement happens.
@visual edge-review-f
## Monthly: the bigger picture
Once a month, add these questions:
- Is the result in line with my expectancy and its normal variation?
- Which strategy earned its place, and which did not?
- What did my mistakes cost in total?
- Did my size change, and was there a rule for it?
- What did I spend on fees, data and evaluations?
## One change
Improvement is easier to measure when you change one thing. Write it as a rule with an end date: "Until March 31, no entries within two minutes after a loss." Afterwards, compare.
@box example | A compact monthly note
**Result:** +4.2R in 38 trades. Expected about +6R, within normal range.
**Best:** VWAP pullback, +7.1R in 21 trades.
**Costly:** early entries, -3.4R in 6 trades.
**Kept last change?** Yes, on 17 of 20 days.
**Next change:** enter only after the candle closes, until the end of next month.
Five lines. It took 20 minutes, and it is enough.
@end
## Keep what works
Reviews tend to focus on mistakes. Look at your three best-executed trades as well, whatever their result, and describe what you did right. You want more of it.
@tool calendar | Open the week in the Calendar for a quick look at your days, then open the trades that need attention.
@mistakes
- Reviewing only after bad weeks.
- Leaving with seven resolutions.
- Never checking whether the previous change helped.
@takeaways
- Weekly for execution, monthly for strategy.
- One change at a time, with an end date.
- Check the last change before choosing the next.
@quiz
? Why change only one thing at a time?
* You can tell what caused a difference
- Changing more is not allowed by prop firms :: Not a general rule.
- One change always improves results :: It may not, but you will be able to see it.
> With five changes at once, you cannot separate their effects.
? What should you check first when choosing next week's change?
* Whether you kept the last one and whether it helped
- What other traders are changing :: Their problems may not be yours.
- Which indicator had the best results in the past week :: That leads to constant switching.
> Finishing one experiment comes before starting another.
@sources kahneman, bailey2
`
  });
})();
