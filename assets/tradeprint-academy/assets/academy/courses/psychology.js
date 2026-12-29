/* Tradeprint Academy · Trading Psychology and Discipline */
(function () {
  const A = window.TPAcademy;
  A.figures({
    'psy-grid': { type: 'table', title: 'Judge the decision and the outcome separately', tag: false, head: ['', 'Made money', 'Lost money'], rows: [['**Followed the plan**', 'Deserved result. Repeat it.', 'Cost of doing business. Repeat it.'], ['**Broke the plan**', 'Dangerous. It rewards a bad habit.', 'Expensive lesson. Fix the behavior.']], cap: 'The most dangerous box is the bottom left one: breaking a rule and being paid for it.' },
    'psy-value': { type: 'line', title: 'How gains and losses feel', yf: () => '', xf: v => v === 0 ? '0' : `${v > 0 ? '+' : '-'}$${Math.abs(v)}`, xl: 'Result · height shows how strongly it is felt', dom: [-200, 200], h: 280, series: [{ name: 'Felt value', tone: 'a', fn: x => x >= 0 ? Math.pow(x, 0.88) : -2.25 * Math.pow(-x, 0.88) }], ann: [['v', 0, ''], ['h', 0, ''], ['n', 100, 57.5, '1'], ['n', -100, -129.5, '2', 'r']], tag: 'Model from Tversky and Kahneman (1992)', notes: ['Winning $100 feels good.', 'Losing $100 feels more than twice as strong. The curve is also flatter further out: losing another $100 when already down $100 hurts less than the first, which makes holding on easier.'] },
    'psy-loop': { type: 'flow', title: 'How one loss becomes five', tag: false, steps: [['Loss', 'Normal and planned.'], ['Discomfort', 'It feels wrong and personal.'], ['Urge', '"One quick trade fixes this."'], ['Impulsive trade', 'Weaker setup, larger size.'], ['Larger loss', 'The loop starts again, with less money.']] },
    'psy-over': { type: 'bars', title: 'Annual return by trading activity, 1991 to 1996', f: 'pct', tag: 'Barber and Odean (2000)', items: [['Overall market', 17.9, 'mute'], ['Average household', 16.4, 'a'], ['Most active 20%', 11.4, 'b']], cap: 'US households at a large discount broker, after costs. The most active traders earned the least. Costs explained most of the difference.' },
    'psy-ifthen': { type: 'table', title: 'From goals to if-then rules', head: ['Weak goal', 'Stronger rule'], rows: [['"Be more patient"', 'If price is not at one of my three levels, then I do not open an order ticket.'], ['"Stop revenge trading"', 'If I take two losses in a row, then I stand up for ten minutes.'], ['"Let winners run"', 'If the trade reaches +1R, then I leave the stop alone until +1.5R.'], ['"Do not overtrade"', 'If I have made four trades, then I close the platform.']] },
    'psy-day': { type: 'flow', title: 'A trading day with clear edges', tag: false, steps: [['Prepare', '20 minutes: calendar, levels, plan, risk.'], ['Check yourself', 'Sleep, mood, distractions. Decide size.'], ['Trade', 'Only your hours and setups.'], ['Close', 'Flat, platform shut.'], ['Review', '15 minutes: log, tag, one lesson.']] },
    'psy-dd': { type: 'line', title: 'A drawdown handled in steps', yf: 'r', xl: 'Trades', h: 270, y: { min: -4, max: 24 }, series: [{ name: 'Account in R', tone: 'a', d: [0, 2, 1, 4, 6, 5, 8, 11, 10, 13, 12, 11, 9, 10, 8, 6, 7, 5.5, 5, 5.5, 5.2, 6, 5.8, 6.6, 7.4, 7, 8.4, 9.6, 11, 10.4, 12.6, 14] }], ann: [['n', 9, 13, '1'], ['n', 15, 6, '2', 'b'], ['n', 24, 7.4, '3']], notes: ['Peak. Nobody knows it at the time.', 'Down 7R. The plan says: half size and a review of the last 20 trades.', 'Smaller swings for a while. Full size returns only after ten trades executed according to plan.'] }
  });
  A.define('psychology', {
'psy-decisions': `
GOAL: Separate the quality of a decision from its result.
In chess, a bad move usually gets punished. In trading, a bad decision can make money and a good one can lose it. The feedback you get from a single trade is mostly noise.
@visual psy-grid
Poker players call the mistake of judging decisions by their results **resulting**. It is especially harmful here, because a rule you broke successfully once is much easier to break again.
## What one trade can tell you
Very little about the strategy. Quite a lot about **you**: whether you waited, sized correctly, used the stop, and left at the planned point. Those are facts you can check today.
@box scenario | The worst trade of the month
Maya removes her stop because "it is about to turn." It turns. She makes $600, the best trade of her month. In the following weeks she does it four more times. Three work. The fourth costs $2,900. Which was the worst trade? The first one. It taught her the habit.
@end
## A better daily question
Replace "Did I make money?" with "Would I be happy to take the same trades 100 more times?" If the answer is yes on a losing day, it was a good day. If it is no on a winning day, note why.
@tool notes | End each day note with two lines: "Followed plan: yes or no" and "One thing to repeat or fix."
@mistakes
- Changing a tested strategy because of one loss.
- Celebrating a win that broke three rules.
- Reviewing only losing trades.
@takeaways
- One outcome says little. Many outcomes say something.
- Rewarded rule-breaking is the most expensive kind.
- Grade execution daily and strategy over many trades.
@quiz
? You ignored your plan and made $400. How should you record it?
* As a mistake that happened to pay
- As a success, since the result was good :: That teaches you to repeat it.
- As a new strategy :: One result is not a tested idea.
> The process was poor. The outcome does not change that.
? What can you judge reliably after a single trade?
* Whether you followed your rules
- Whether your strategy has an edge :: That needs a large sample.
- Whether the market is efficient :: Not from one trade.
> Execution can be checked right away.
@sources kahneman, bailey2
`,
'psy-loss': `
GOAL: Explain why traders cut winners and hold losers, and design around it.
In 1979, Daniel Kahneman and Amos Tversky described how people really judge risk. Two findings from **prospect theory** matter for traders:
1. **Losses weigh more than gains.** Their later estimate was a little more than twice as much.
2. **We take more risk when losing.** Facing a sure loss, people often prefer a gamble that might avoid it.
@visual psy-value
## The disposition effect
In 1998, Terrance Odean studied 10,000 accounts at a US broker and found that investors were clearly more likely to sell winning positions than losing ones. This is called the **disposition effect**. The winners they sold went on to do **better** on average than the losers they kept.
In daily trading it looks like this:
- Taking +0.6R because "a profit is a profit."
- Holding past -1R because "it is not a loss until I close it."
The result is small wins and large losses, which can turn a good strategy into a losing one.
## Design around it
You cannot remove the feeling. You can take away its power to act.
- **Place stop and target with the entry.** Then doing nothing is the plan.
- **Change what you look at.** Hide the P&L in dollars and show it in R or ticks.
- **Ask the fresh question:** "If I had no position, would I open this one now, at this price?" If not, why hold it?
@box note | Not a character flaw
These patterns appear in professionals and beginners, in many countries. Feeling them is normal. Relying on willpower to beat them is the mistake.
@end
@tool analytics | Compare your average win with your average loss, and your planned target with where you really exited.
@mistakes
- Moving a stop to avoid "making the loss real."
- Celebrating a high win rate built on tiny winners.
- Thinking that knowing about the bias makes you immune.
@takeaways
- Losses feel about twice as strong as equal gains.
- That pushes us to sell winners early and hold losers.
- Automated exits work better than willpower.
@quiz
? What does the disposition effect describe?
* Selling winners too soon and holding losers too long
- Trading too often after a win :: That is closer to overconfidence.
- Copying the trades that other people seem to be making :: That is herding.
> Odean documented it in thousands of real accounts.
? Your trade is at -0.9R and you want to remove the stop. Which question helps most?
* "Would I open this trade now, at this price?"
- "How much have I lost so far?" :: That focuses on the past and feeds the bias.
- "What if it turns around right after I exit?" :: It always might. That is the feeling, not evidence.
> It removes the entry price from the decision.
@sources kt79, odean98, kahneman
`,
'psy-fomo': `
GOAL: Recognize FOMO and revenge trading early, and interrupt them.
**FOMO**, the fear of missing out, happens when price moves without you. **Revenge trading** happens after a loss that feels unfair. One is about a gain you did not get and the other about a loss you did. Both lead to the same trade: no plan, poor location, too much size.
@visual psy-loop
## Early signs
| FOMO | Revenge |
| --- | --- |
| Entering after three or four large candles | A new order within a minute of a loss |
| "I will just take a small one" | Larger size than usual |
| Checking social media during trading | Switching to a faster chart |
| No clear stop | The words "get it back" |
## Interrupt the loop
- **Friction.** Require a written line before each entry: setup, stop, target. If you cannot fill it in, there is no trade.
- **Distance.** Stand up after every loss. Two minutes is often enough for the first urge to weaken.
- **A maximum.** After two losses, a break. After three, the day is over.
- **Accept missed trades in advance.** Log them. Over a month you will see how many there are, and that you do not need all of them.
@box scenario | The missed move
NQ runs 90 points without you. You buy near the top "to catch the rest," risk 40 points because the nearest structure is far away, and lose. The original move cost you nothing. The reaction to it cost 1R. Missing a trade is free. Chasing one is not.
@end
@tool trades | Tag impulsive trades with a mistake tag. After a month, look at what that tag has cost you.
@mistakes
- Trying to solve it by staring harder at the screen.
- Following other people's live profits while trading.
- Treating a missed trade as a loss.
@takeaways
- FOMO and revenge both skip the plan.
- Friction and distance work better than willpower.
- A missed trade costs zero.
@quiz
? Price has moved 80 points without you and there is no setup in your plan. What does missing it cost?
* Nothing
- 80 points :: You had no position, so there was nothing to lose.
- One R :: You only lose that if you chase and get stopped.
> It feels like a loss, and your account is unchanged.
? Which measure is most likely to prevent revenge trading?
* A mandatory break after two losses in a row
- A firm promise to yourself to stay calm next time :: Promises tend to fail exactly when they are needed.
- A larger account :: The urge does not depend on size.
> A rule that starts automatically does not rely on your mood.
@sources kahneman, cftc-retail, bo2000
`,
'psy-over': `
GOAL: Notice overconfidence, and keep winning periods from damaging your account.
Losing streaks get all the attention. Many large drawdowns actually start after a **winning** streak: size goes up, standards go down, and the usual loss arrives at the largest size.
@visual psy-over
Brad Barber and Terrance Odean studied more than 66,000 households at a US discount broker from 1991 to 1996. The most active fifth earned 11.4% a year when the market returned 17.9%. Their paper is titled *Trading Is Hazardous to Your Wealth*. Its explanation is overconfidence: people trade more than their information justifies.
## How it shows up
- "I am reading the market perfectly this week."
- Taking setups you would normally grade B or C.
- Raising size without a rule for it.
- Stopping the journal because things are going well.
- Looking only for information that supports your position. This is **confirmation bias**.
## Keep it in check
1. **Tie size to a rule**, such as 50 trades above a set expectancy.
2. **Argue the other side.** Before each trade, write one good reason why it might fail.
3. **Grade setups before entry.** Then compare A and C setups after a month.
4. **Keep reviewing in good weeks.** That is when standards slip unnoticed.
@box example | What a C setup costs
Over 80 trades: 30 graded A averaged +0.45R (+13.5R). 50 graded B or C averaged -0.15R (-7.5R). Total +6R. Removing the weaker trades would have more than doubled the result, with less than half the work.
@end
@tool analytics | Filter by setup grade to see whether your lower-graded trades are worth taking.
@mistakes
- Reading a lucky month as a new skill level.
- Doubling size after five wins.
- Measuring effort by the number of trades.
@takeaways
- Overconfidence costs more than most losing setups.
- More trades generally meant lower returns in the research.
- Size and standards should follow rules, not mood.
@quiz
? What did Barber and Odean find about the most active households?
* They earned lower net returns than less active ones
- They earned the highest returns, thanks to more experience :: The opposite.
- Activity made no difference :: There was a clear gap.
> Trading costs were the main cause.
? You have just had your best week ever. What is the greatest risk now?
* Increasing size and accepting weaker setups
- The market will punish you to balance things out :: Independent results do not balance out.
- Your strategy has stopped working :: One good week does not suggest that.
> Confidence tends to grow faster than evidence.
@sources bo2000, barber, kahneman
`,
'psy-process': `
GOAL: Turn vague intentions into rules that work under pressure.
"I need more discipline" is not a plan. Discipline is limited, and it is weakest when you need it. A better approach is to make the decision **in advance**, so that little is left to decide.
@visual psy-ifthen
## Why if-then rules work
They connect a specific situation with a specific action. Psychologists call these **implementation intentions**. You do not have to notice that you are being impulsive. You only have to notice that you have lost twice.
## Process goals and outcome goals
| Outcome goal | Process goal |
| --- | --- |
| Make $500 this week | Take only A setups, at most 4 trades a day |
| Pass the evaluation by Friday | Risk no more than $100 on every trade |
| 60% win rate | Log every trade within an hour |
You control the right side completely. You control the left side only partly, and trying to force it leads to bad trades late on Friday.
## Change one thing at a time
Choose the habit that costs you the most. Write one rule. Track it for 20 trading days as yes or no. When it holds, add the next one.
@box example | Measuring discipline
"Rule followed" on 14 of 20 days is 70%. Average result on days when it was followed: +0.8R. On other days: -2.1R. That comparison is worth more than any motivational quote, because it is about you.
@end
@tool rules | Playbook Rules measures adherence automatically for limits that can be checked from your trades, and lets you check in on the others.
@mistakes
- Setting ten new rules on a Sunday night.
- Writing rules that cannot be checked, such as "trade better."
- Punishing yourself for a slip instead of studying what caused it.
@takeaways
- Decide in advance, in the form "if this, then that."
- Focus on what you fully control.
- One habit at a time, measured for a month.
@quiz
? Which is the best process goal?
* Never risk more than $80 on any trade this month
- Earn $1,000 this month :: You do not control the result.
- Trade with more confidence and less hesitation :: It cannot be measured.
> It is specific, checkable and entirely in your control.
? Why does "after two losses, then I take a ten-minute break" work better than "stay calm"?
* The trigger is clear and does not depend on noticing your mood
- Ten minutes is a scientifically proven length for calming down :: The length is just an example.
- Breaks raise the win rate of the setup :: They change your behavior, not the setup.
> You can count two losses even when you are upset.
@sources kahneman
`,
'psy-routine': `
GOAL: Build a short routine before, during and after trading.
Routines save decisions. When preparation is the same every day, your attention is free for the few things that are different.
@visual psy-day
## Before the open
- What is on the [[macro-plan|calendar]] today?
- Which two or three levels matter?
- What is the main scenario, and what is the alternative?
- What is my maximum loss today, in dollars?
## Check yourself
Rate sleep, stress and focus from 1 to 5. If the total is low, trade half size or not at all. Many traders find a clear link between these scores and their results after a few weeks. If you do not, drop it.
## During
- Trade only in your chosen hours.
- No new markets, no new indicators.
- One short break every hour.
## After
- Log trades while you still remember why you took them.
- Take a screenshot at entry and at exit.
- Write one sentence about what to repeat or fix.
- Then stop. Reviewing for three hours after a loss is another way of not letting go.
@box note | Trading should have an end
Futures are open nearly 24 hours a day. Without a fixed end, trading expands into dinner and sleep. If you notice that it affects your sleep, your relationships or money you need for living, take that seriously, and talk to someone you trust or a professional.
@end
@tool dashboard | The Execution Checklist can be used as your pre-trade routine, and it opens in its own window beside your charts.
@mistakes
- Building a two-hour routine that lasts three days.
- Skipping the review on good days.
- Trading when tired because "the setup will not wait."
@takeaways
- Same steps, same order, every day.
- Adjust size to your condition.
- Give the trading day a clear end.
@quiz
? What is the main benefit of a fixed routine?
* It leaves more attention for the decisions that matter
- It helps you predict the direction the day will take :: Preparation does not forecast.
- It removes the need for a stop :: Risk control is still necessary.
> Repeated steps become automatic.
? You slept four hours and feel stressed. Which response is the most sensible?
* Trade smaller, or take the day off
- Trade larger to finish faster :: Poor condition and large size are a bad combination.
- Trade as usual, because feelings are irrelevant :: Condition affects decisions.
> Reducing size on bad days costs little and prevents a lot.
@sources kahneman, cme-posrisk
`,
'psy-drawdown': `
GOAL: Follow a prepared plan during a drawdown instead of improvising.
Every trader with enough trades goes through a drawdown. What matters is whether you have a plan for it **before** it arrives.
@visual psy-dd
## Step 1: Is this normal?
Compare it with what your numbers predict. If your strategy wins 45% and you have lost 7 in a row, that is ordinary. See [[risk-streaks|losing streaks]]. If the drawdown is twice as large as anything in your testing, take a closer look.
## Step 2: Is it the strategy or the execution?
Go through the last 20 trades and mark each as "followed the plan" or "did not."
- **Mostly followed:** it may be variance or a change in conditions. Reduce size and continue collecting data.
- **Mostly not followed:** the strategy is not being tested. Fix behavior first.
## Step 3: Reduce size
Half size does two things. It slows the damage and lowers the emotional pressure. You still practice every day.
## Step 4: Define the way back
Decide in advance what ends the reduced phase, for example ten trades in a row executed according to plan. Notice that it does **not** say ten winners.
@box scenario | The system change trap
After 9R of losses, Leo buys a new indicator. After 4R more, he switches to a different market. After another 5R, he starts a new course. Six months later he has used four methods for 25 trades each and knows nothing about any of them. A drawdown is the worst time to choose a new strategy, because everything new looks better than what just hurt.
@end
## If it stops being about trading
Money pressure is hard on people. If you are trading with money you need, hiding losses, or feel unable to stop, step back completely and talk to someone. In the US, the [National Problem Gambling Helpline](https://www.ncpgambling.org/help-treatment/national-helpline-1-800-522-4700/) offers free support by phone, text and chat at 1-800-MY-RESET. Asking for help is a good decision, not a failure.
@mistakes
- Increasing size to recover faster.
- Changing strategy in the middle of a normal losing run.
- Isolating yourself and trading longer hours.
@takeaways
- Expect drawdowns, and write the plan now.
- Separate strategy problems from execution problems.
- Cut size, collect data, and return according to a rule.
@quiz
? In a drawdown, 16 of your last 20 trades broke your plan. What should you work on first?
* Execution, because the strategy has not really been tested
- Finding a new strategy, because this one has clearly stopped working :: You would probably break that plan as well.
- Trading more often to recover :: That adds more unplanned trades.
> The results reflect your behavior, not the method.
? What is a good condition for returning to full size?
* Ten trades in a row executed according to plan
- One large winning trade :: One result says little.
- Feeling confident and motivated about trading again :: Mood is not a reliable measure.
> It is based on what you control and can check.
@sources kahneman, odean98, cftc-ny
`
  });
})();
