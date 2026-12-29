/* Tradeprint Academy · Economic News and Macro */
(function () {
  const A = window.TPAcademy;
  A.figures({
    'macro-chain': { type: 'flow', title: 'From a data release to your chart', tag: false, steps: [['New data', 'Inflation comes in higher than expected.'], ['Fed expectations', 'Rate cuts now look less likely.'], ['Yields', 'Treasury yields rise.'], ['Valuations', 'Future profits are worth less today.'], ['Index futures', 'NQ and ES reprice within seconds.']] },
    'macro-fomc': { type: 'line', title: 'A typical FOMC afternoon', h: 280, yf: 'num', y: { min: 5950, max: 6070 }, xt: [[0, '1:30'], [3, '2:00'], [6, '2:30'], [9, '3:00'], [12, '3:30'], [15, '4:00']], series: [{ name: 'ES', tone: 'a', d: [6010, 6011, 6009, 6010, 6034, 6012, 6018, 6040, 6052, 6031, 6008, 5996, 5984, 5990, 5978, 5982] }], ann: [['v', 3, 'Statement', 'warn'], ['v', 6, 'Press conference', 'warn'], ['n', 4, 6034, '1'], ['n', 8, 6052, '2', 'r'], ['n', 14, 5978, '3', 'b']], notes: ['First reaction to the statement, reversed within minutes.', 'Second move during the press conference, in the same direction as the first.', 'By the close, price is well below where it began. The first two moves were up. The result was down.'] },
    'macro-infl-t': { type: 'table', title: 'Three inflation reports', tag: false, head: ['Report', 'Measures', 'Publisher', 'Why traders care'], rows: [['**CPI**', 'Prices paid by consumers in cities', 'Bureau of Labor Statistics', 'First major monthly reading'], ['**PPI**', 'Prices received by producers', 'Bureau of Labor Statistics', 'Early cost pressure. Parts feed into PCE'], ['**PCE**', 'Prices of what households consume', 'Bureau of Economic Analysis', "The basis for the Fed's 2% goal"]] },
    'macro-infl': { type: 'bars', dir: 'v', title: 'Monthly core CPI: forecast 0.3%', f: v => `${v.toFixed(1)}%`, h: 220, items: [['Jan', 0.4, 'b'], ['Feb', 0.3, 'mute'], ['Mar', 0.3, 'mute'], ['Apr', 0.2, 'c'], ['May', 0.3, 'mute'], ['Jun', 0.4, 'b']], cap: 'Orange is above forecast and teal is below. A tenth of a percentage point sounds trivial. At 0.4% every month, prices rise about 4.9% a year. At 0.2%, about 2.4%.' },
    'macro-jobs-t': { type: 'table', title: 'The labor market calendar', tag: false, head: ['Report', 'Usually released (ET)', 'What to look at'], rows: [['**Employment Situation**', 'Monthly, often the first Friday, 8:30 a.m.', 'Payrolls, unemployment rate, wages, revisions'], ['**Jobless claims**', 'Thursdays, 8:30 a.m.', 'New applications for benefits. Fast but noisy'], ['**JOLTS**', 'Monthly, 10:00 a.m.', 'Job openings and people quitting. Older data'], ['**Employment Cost Index**', 'Quarterly, 8:30 a.m.', 'Broad measure of pay']] },
    'macro-growth-t': { type: 'table', title: 'Growth and spending', tag: false, head: ['Report', 'Type', 'How to read it'], rows: [['**GDP**', 'Total output, quarterly', 'Looks back. Three estimates, revised each time'], ['**Retail Sales**', 'Consumer spending on goods, monthly', 'Compare the version without cars and gas'], ['**ISM surveys**', 'Business survey, monthly', 'Above 50 means expansion, below 50 contraction'], ['**Consumer sentiment**', 'Household survey', 'How people feel. Not the same as what they spend']] },
    'macro-surprise': { type: 'grid', title: 'Both reports showed inflation at 3.1%', items: [
      { type: 'candles', title: 'Forecast was 3.3%', axis: false, h: 220, c: '100,101,99.4,100.4 100.4,101,99.8,100.2 100.2,100.8,99.6,100.4 100.4,107,100,106.4 106.4,108,104.6,107.4 107.4,109,106.4,108.6 108.6,109.4,107,108', ann: [['v', 3, '8:30', 'warn']], cap: 'Lower than feared. Prices jump.' },
      { type: 'candles', title: 'Forecast was 2.9%', axis: false, h: 220, c: '100,101,99.4,100.4 100.4,101,99.8,100.2 100.2,100.8,99.6,100.4 100.4,100.8,93.4,94 94,95.6,92,92.8 92.8,94,90.8,91.4 91.4,93,90.6,92.4', ann: [['v', 3, '8:30', 'warn']], cap: 'Higher than expected. Prices fall.' }], cap: 'The number was the same. The surprise was not.' },
    'macro-rates-l': { type: 'grid', cols: 1, title: 'A day when yields led', items: [
      { type: 'line', title: '10-year Treasury yield', h: 170, yf: v => `${v.toFixed(2)}%`, xt: [[0, '8:30'], [4, '10:30'], [8, '12:30'], [12, '2:30']], y: { min: 4.08, max: 4.32 }, series: [{ name: '10-year yield', tone: 'b', d: [4.12, 4.2, 4.22, 4.21, 4.24, 4.26, 4.25, 4.27, 4.26, 4.28, 4.27, 4.29, 4.28, 4.27] }] },
      { type: 'line', title: 'NQ', h: 170, yf: 'num', xt: [[0, '8:30'], [4, '10:30'], [8, '12:30'], [12, '2:30']], series: [{ name: 'NQ', tone: 'a', d: [21180, 21060, 21030, 21050, 20990, 20960, 20980, 20940, 20960, 20920, 20940, 20900, 20925, 20950] }] }], cap: 'On this day yields rose and NQ fell. On other days both rise, because growth is strong. The relationship depends on **why** yields move.' },
    'macro-plan-t': { type: 'table', title: 'A plan for a CPI morning', head: ['Time (ET)', 'Action'], rows: [['Evening before', 'Check the exact time, the forecast and the previous number'], ['8:00', 'Mark the overnight high and low. Decide: trade, reduce or stand aside'], ['8:25', 'Flat, or a deliberately small position with a wide stop'], ['8:30', 'Watch. No orders for the first five minutes'], ['8:35 to 9:30', 'Read details and revisions. See which levels hold'], ['After 9:30', 'Normal rules, with a wider stop and smaller size']] }
  });
  A.define('macro', {
'macro-why': `
GOAL: Explain in one sentence how economic data reaches the price of a stock index.
The price of a stock index reflects two things: how much profit companies are expected to make, and how much those future profits are worth **today**. Economic news changes both.
- **Growth** affects profits.
- **Interest rates** affect what future profits are worth. When safe bonds pay more, a dollar earned in ten years is worth less now.
@visual macro-chain
## Why technology reacts more
The value of fast-growing companies depends more on profits far in the future, so it is more sensitive to interest rates. That is one reason why NQ often moves more than ES on inflation and Fed days.
## You do not have to predict the economy
As a day trader, three questions are enough:
1. **What is scheduled today**, and at what time?
2. **What does the market care about right now?** In some periods it is inflation, in others jobs or growth.
3. **How should my plan change?** Smaller, wider, or not at all.
Focus shifts. A report that moved ES by 80 points last year may do nothing this year because attention has moved elsewhere.
@box scenario | Same news, different years
A weak jobs report arrives when investors fear **inflation**: stocks rise, because rate cuts look more likely. A similar report arrives when they fear a **recession**: stocks fall, because profits look threatened. The data is nearly the same. The worry is different.
@end
@mistakes
- Trying to become an economist to trade a 5-minute chart.
- Using last year's reactions as a guide without checking what matters now.
- Believing that good economic news must be good for stocks.
@takeaways
- News works through expected profits and interest rates.
- NQ tends to be more sensitive to rates than ES.
- Know the schedule and the current focus. You do not need a forecast.
@quiz
? Why can higher interest rates reduce stock prices even when profits are unchanged?
* Future profits are worth less today
- Companies must pay a tax on higher rates :: There is no such tax.
- The exchange raises margin whenever rates rise :: Margin follows volatility, not interest rates directly.
> A higher discount rate reduces the present value of money received later.
? A weak jobs report comes out and stocks rise. What is a plausible explanation?
* Investors now expect lower interest rates
- Weak jobs increase company profits directly :: Weaker employment normally hurts demand.
- The report must have been wrong :: The reaction can make sense in context.
> When rates are the main concern, bad economic news can lift stocks.
@sources fed-stmt, hull, bls-cal
`,
'macro-fed': `
GOAL: Describe what the FOMC does, when, and why the day is hard to trade.
The **Federal Reserve** is the US central bank. Congress gave it two main goals, known as the **dual mandate**: maximum employment and stable prices. The Fed defines stable prices as **2% inflation** over the longer run.
Its rate-setting group is the **Federal Open Market Committee (FOMC)**. It holds eight scheduled meetings a year and sets a target range for the federal funds rate.
## The schedule on the day (ET)
| Time | Event |
| --- | --- |
| 2:00 p.m. | Statement with the decision |
| 2:00 p.m., at four meetings a year | Economic projections, including the "dot plot" |
| 2:30 p.m. | Press conference with the Chair |
| About three weeks later | Minutes of the meeting |
@visual macro-fomc
## Why it can reverse several times
- The **decision** is often expected, so the first move reacts to small changes in wording.
- The **projections** may contradict the statement.
- The **press conference** is unscripted. A single answer can turn the market.
- Many positions are closed just before 2:00 p.m., which leaves the market thin.
## Hawkish and dovish
**Hawkish** means more worried about inflation and more willing to keep rates high. **Dovish** means more worried about jobs and more willing to cut. The words describe a tone compared with expectations, not good or bad news.
@box scenario | A cut that disappointed
The Fed cuts by a quarter point, exactly as expected. Stocks fall 1.5%. The dot plot now shows two cuts next year instead of four. The decision was dovish. The surprise was hawkish.
@end
@tool calendar | FOMC decisions and minutes are marked as high-impact events.
@mistakes
- Trading the first spike at 2:00 p.m. as if it were the trend.
- Forgetting that speeches between meetings can matter too.
- Holding a tight stop through the press conference.
@takeaways
- The Fed targets maximum employment and 2% inflation.
- Statement at 2:00, press conference at 2:30.
- Expect more than one direction. The surprise matters more than the decision.
@quiz
? What does the Fed's dual mandate consist of?
* Maximum employment and stable prices
- High stock prices and low unemployment :: Stock prices are not part of the mandate.
- Low interest rates and a strong dollar :: Rates are a tool, and the dollar is not a target.
> Both goals are stated in its policy statements.
? The Fed leaves rates unchanged, as everyone expected, and the market moves 60 points. What is the likely cause?
* Changes in wording, projections or the press conference
- The market did not expect the decision :: It was already priced in.
- The decision was published incorrectly and corrected later :: There is no reason to assume that.
> When the decision is expected, the details carry the news.
@sources fed-stmt, fed-press
`,
'macro-inflation': `
GOAL: Read an inflation report and understand which figure the market reacts to.
**Inflation** is the rate at which prices rise. It matters because it shapes what the Fed is likely to do.
@visual macro-infl-t
## Headline and core
**Headline** includes everything. **Core** leaves out food and energy, which jump around from month to month. Traders usually look at core first, because it says more about the underlying trend.
## Month over month and year over year
- **Year over year (YoY)** compares with the same month last year. It is what newspapers report.
- **Month over month (MoM)** shows the latest change. Markets often react to this one, because it contains the new information.
@visual macro-infl
## How to read a release in 30 seconds
1. Core MoM compared with forecast.
2. Core YoY compared with forecast.
3. Revisions to earlier months.
4. Which parts moved? Housing costs are the largest component of CPI and tend to change slowly.
@box example | Rounding can matter
Forecast 0.3%, reported 0.3%. It looks in line. The unrounded figure is 0.349%, almost 0.4%. Rates move up and NQ falls, while social media says the report was "exactly as expected." Traders with the details reacted to the third decimal.
@end
Release dates can change, for example after a government shutdown. Check the official calendar rather than assuming a fixed day.
@mistakes
- Reacting to the headline when core tells a different story.
- Comparing a monthly figure with a yearly forecast.
- Assuming that lower inflation always lifts stocks.
@takeaways
- Core MoM is usually watched first.
- CPI is the first major reading. The Fed's goal is based on PCE.
- Compare with the forecast, then look at the details.
@quiz
? Which inflation measure is the basis for the Fed's 2% goal?
* PCE
- CPI :: It gets the most attention but is not the Fed's official measure.
- PPI :: That tracks producer prices.
> The Fed defines its goal in terms of the PCE price index.
? Core CPI rises 0.4% against a forecast of 0.3%. What is the usual first reaction in Treasury yields?
* They rise
- They fall :: That would be typical after a lower reading.
- They do not move, because 0.1 is too small :: A tenth is a meaningful surprise in monthly data.
> Higher inflation reduces the chance of rate cuts.
@sources bls-cpi, bls-ppi, bls-cal, fed-stmt
`,
'macro-jobs': `
GOAL: Interpret the main labor reports without relying on one number.
Jobs support spending, and wages affect inflation. That is why labor data matters for both of the Fed's goals.
@visual macro-jobs-t
## Inside the Employment Situation report
It combines two surveys:
- **Businesses:** the payroll number, "jobs added."
- **Households:** the unemployment rate.
They sometimes disagree, because they ask different people.
Four things to check:
1. **Payrolls** compared with forecast.
2. **Unemployment rate.** A change of 0.2 points is meaningful.
3. **Average hourly earnings.** Fast wage growth can worry the Fed.
4. **Revisions** to the last two months. They can cancel out the headline.
@box scenario | A strong number that was weak
Forecast 170,000, reported 210,000. The first candle is up. Then traders see that the previous two months were revised down by a total of 95,000 and that unemployment rose from 4.1% to 4.3%. Ten minutes later price is below where it started. The first number was correct. It was not the whole report.
@end
## Smaller reports still have a role
Weekly claims rarely move markets alone. When everyone is worried about a slowdown, a sudden jump can. JOLTS arrives with a delay but shows whether companies are still looking for people.
@mistakes
- Trading the payroll headline in the first second.
- Ignoring revisions.
- Assuming that more jobs is always positive for stocks.
@takeaways
- Look at payrolls, unemployment, wages and revisions together.
- The report comes from two different surveys.
- The first reaction often covers only part of the news.
@quiz
? Payrolls beat the forecast by 30,000, but earlier months are revised down by 80,000. What is the net picture?
* Weaker than the headline suggests
- Stronger than what was expected :: That ignores the revisions.
- Exactly in line :: The net effect is about -50,000 compared with what was known.
> 30,000 minus 80,000 = -50,000.
? Why do traders care about average hourly earnings?
* Fast wage growth can keep inflation high
- It shows how many people found new work last month :: That is the payroll figure.
- It decides company tax rates :: There is no such link.
> Wages are a cost for companies and income for consumers.
@sources bls-cal, fed-press
`,
'macro-growth': `
GOAL: Know which growth reports matter and how current they are.
@visual macro-growth-t
## Looking back, now and ahead
| Kind | Examples | Use |
| --- | --- | --- |
| Looking back | GDP | Confirms what happened |
| Current | Retail sales, employment | Shows where we are |
| Looking ahead | New orders in surveys, building permits | Hints at what may come |
Markets look ahead. By the time GDP is published, the quarter is over and most of its parts are already known. That is why a large headline often moves price less than a small survey.
## Surveys and hard data
**Soft data** (surveys) tells you what people say. **Hard data** (sales, production) tells you what they did. The two can disagree for months. When they do, be careful with strong conclusions from either.
## Reading retail sales
The headline moves with car sales and gasoline prices. Many traders look at the **control group**, which leaves out several volatile categories and is used in calculating GDP. Also remember that retail sales are not adjusted for inflation. If prices rise 0.4% and sales rise 0.4%, people bought the same amount.
@box example | Good number, small reaction
GDP comes in at 3.1% against a forecast of 2.6%. ES moves 6 points. Most of the difference comes from companies filling their warehouses, not from people buying more. Traders see it as temporary. The headline was a beat. The content was not.
@end
@mistakes
- Treating every release on the calendar as equally important.
- Reading an ISM of 49 as "the economy is collapsing." It suggests slight contraction in one sector.
- Forgetting inflation in retail sales.
@takeaways
- GDP confirms, surveys hint.
- Hard and soft data can disagree.
- Look at what drove the number, not only at the number.
@quiz
? Why does GDP often move markets less than expected?
* It describes a quarter that has ended, and much of it is already known
- It is published at midnight :: It usually comes out at 8:30 a.m. ET.
- Stock prices do not depend on economic growth, only on interest rates :: They do. The information is simply old.
> Markets react to new information.
? An ISM services reading falls from 53 to 51. What does it indicate?
* The sector is still growing, but more slowly
- The sector is shrinking, but only very slightly :: That would be a reading below 50.
- Growth was 51% :: It is a survey index, not a growth rate.
> Above 50 means more businesses reported improvement than decline.
@sources bls-cal, fed-press
`,
'macro-surprise': `
GOAL: Predict the size of a reaction from the surprise, not from the headline.
Before a release, economists submit forecasts. The median is the **consensus**. By the time the number is published, the consensus is already reflected in prices.
**Surprise = actual minus expected.** That is what moves the market.
@visual macro-surprise
## Three things decide the reaction
1. **Size of the surprise,** compared with normal misses for that report.
2. **What the market cares about** at the moment.
3. **Positioning.** If almost everyone is already bullish, good news has few buyers left.
## The whisper number
Sometimes the real expectation differs from the published consensus, because other data came out in between. If a regional survey was very strong yesterday, traders may expect more than the official 170,000. Then a result of 180,000 can disappoint.
## "Good news is bad news"
When the main worry is that the Fed keeps rates high, strong data can push stocks **down**. When the main worry is recession, the same data can push them **up**. Before each release, ask: which outcome does the market want right now?
@box scenario | Buy the rumor
For two weeks stocks rise in expectation of a good inflation report. It arrives, and it is good. Price jumps 20 points, then falls 70. The people who wanted to buy had already bought. With nobody left to surprise, some of them took profits.
@end
@box fail | Why not just trade the number?
Automated systems read releases within a fraction of a second. When you see the headline, the first repricing has happened. What remains open to you is what comes **after**: whether the move holds, which levels break, and whether the details support the headline.
@end
@mistakes
- Calling a number good or bad without knowing the forecast.
- Assuming the consensus is what traders really expect.
- Chasing the first move.
@takeaways
- Markets move on surprise.
- The same number can produce opposite reactions.
- You cannot win the first second, so do not try.
@quiz
? CPI is 2.9% against a forecast of 3.1%, with inflation as the main concern. What is the most likely first reaction in stocks?
* Up
- Down, because prices are still rising :: What matters is the comparison with expectations.
- No reaction, because it is under 3% :: No fixed level decides it.
> Inflation lower than expected makes rate cuts more likely.
? A strong report comes out and stocks fall. Which explanation fits best?
* Traders now expect rates to stay higher for longer
- The market misread the report :: Markets are often consistent once you know the main worry.
- Good economic data always lowers stock prices at first :: It depends on the context.
> When rates dominate, strength can be bad for prices.
@sources fed-press, bls-cal, harris
`,
'macro-rates': `
GOAL: Use Treasury yields and the dollar as context for index futures.
A **Treasury yield** is the return on US government debt. When bond prices fall, yields rise. The **2-year** yield mostly follows what traders expect from the Fed. The **10-year** also reflects growth and inflation, and it influences mortgages and company valuations.
@visual macro-rates-l
## Why the relationship changes
| Why yields rise | Typical effect on stocks |
| --- | --- |
| Growth is stronger | Often positive |
| Inflation is higher than expected | Often negative |
| The government borrows more | Often negative |
| Why yields fall | Typical effect on stocks |
| --- | --- |
| Inflation is cooling | Often positive |
| Fear of recession | Often negative |
"Yields up, stocks down" is a phase, not a law. In some years they moved together most of the time.
## The dollar
The dollar index (**DXY**) compares the US dollar with a group of major currencies. It often rises when US yields rise faster than others, and in moments of global stress. A strong dollar can weigh on large US companies that earn money abroad, and on gold.
## Using it during the day
Keep the 10-year yield on a small chart. It gives context for moves you cannot otherwise explain. If NQ falls while yields jump, the cause is probably rates. If NQ falls and yields are flat, look for company or sector news.
@box example | Using it as a filter
Your setup says long NQ. The 10-year yield has just broken to a new high of the day and NQ has been falling whenever that happened all morning. You could wait until yields calm down or take a smaller position. The correlation is not a signal by itself. It adds to the evidence.
@end
@mistakes
- Assuming that a correlation from last month still holds.
- Mixing up bond prices and yields. They move in opposite directions.
- Watching six related markets and doing nothing.
@takeaways
- Yields rise when bond prices fall.
- The reason for the move determines the effect on stocks.
- One chart of the 10-year yield is enough context for most traders.
@quiz
? Treasury prices fall sharply. What happened to yields?
* They rose
- They fell :: Prices and yields move in opposite directions.
- They stayed the same :: A change in price changes the yield.
> A lower price for the same payments means a higher return.
? Yields fall quickly because investors are afraid of a recession. What is likely for stocks?
* Weakness, even though yields are lower
- Strength, because lower yields always help :: The reason matters.
- No reaction :: Fear of recession affects expected profits.
> Lower yields caused by fear come with lower profit expectations.
@sources fed-press, fed-stmt, hull
`,
'macro-plan': `
GOAL: Prepare a repeatable plan for scheduled releases.
Event days do not require a prediction. They require a decision made in advance.
@visual macro-plan-t
## Three reasonable approaches
**1. Stand aside.** Flat before the release and no trades until a set time, for example 15 minutes later. It costs nothing and suits most traders.
**2. Reduce.** Trade your normal setups with half the size and wider stops.
**3. Trade the aftermath.** Wait until the first range is formed. Only trade a clear break or a failed break, with a defined stop.
What does not belong here: placing orders on both sides of the market seconds before the release. Both can fill, at poor prices, before the market moves in one direction.
## Rules that belong in writing
- Which events count? (For example CPI, jobs, FOMC, PCE.)
- How long before and after am I flat?
- What size is allowed on those days?
- Does my prop firm restrict trading around news?
@box scenario | The trade that was fine until 8:30
At 8:12 you enter a good long with a 15-point stop. You forgot that CPI is due. At 8:30 price falls 70 points in one second. Your stop fills 38 points lower. The setup was good. The problem was a line in the calendar you did not read, and it cost 2.5R instead of 1R.
@end
## Review by event
Tag trades taken on event days. After several months, compare them with ordinary days. If they lose money as a group, the easiest improvement available to you is to take those days off.
@tool calendar | High-impact releases are listed with their times. Make checking them the first step of your morning.
@mistakes
- Deciding what to do at 8:29.
- Using an old calendar. Dates can change.
- Raising size because "it is going to move."
@takeaways
- Decide in advance: stand aside, reduce or trade the aftermath.
- Write down which events count and for how long.
- Let your own results decide whether event days are worth it.
@quiz
? What is the main problem with placing a buy stop and a sell stop around price just before a release?
* Both can fill at bad prices when the market spikes in both directions
- It is illegal :: It is allowed. It just works poorly.
- Stop orders do not work during news, so neither of the two would ever fill :: They work, with possible slippage.
> A spike in both directions leaves you with two losses.
? Your trades on event days average -0.3R over 40 trades, compared with +0.2R on other days. What should you do?
* Stop trading on those days, or study them in a simulator
- Increase your size on event days to recover the earlier losses :: That enlarges a losing activity.
- Ignore it, because news is random :: 40 trades point to a real cost for you.
> Removing a losing category improves the total immediately.
@sources bls-cal, bls-cpi, fed-stmt
`
  });
})();
