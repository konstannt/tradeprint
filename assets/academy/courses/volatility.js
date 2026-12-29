/* Tradeprint Academy · Volatility and the VIX */
(function () {
  const A = window.TPAcademy;

  A.figures({
    'vix-two': { type: 'grid', title: 'Same start, same finish, different ride', items: [
      { type: 'line', title: 'Lower volatility', h: 200, y: { min: 88, max: 116 }, yf: 'num', xt: [], series: [{ name: 'Price', tone: 'a', d: [100, 101, 100.5, 102, 101.5, 103, 102.6, 104, 103.4, 105, 104.5, 105.6, 105, 106] }] },
      { type: 'line', title: 'Higher volatility', h: 200, y: { min: 88, max: 116 }, yf: 'num', xt: [], series: [{ name: 'Price', tone: 'b', d: [100, 104, 97, 103, 94, 91, 98, 106, 101, 110, 103, 113, 100, 106] }] }], cap: 'Both gained 6%. Looking only at the result, they are identical. A trader with a stop 5% below entry was still in the first one and out of the second.' },
    'vix-ivrv': { type: 'line', title: 'What was expected and what followed', yf: 'pct', xl: 'Months', h: 270, series: [{ name: 'Implied volatility (expected)', tone: 'a', d: [16, 15, 17, 16, 14, 15, 18, 17, 19, 34, 28, 23, 20, 18, 17, 16] }, { name: 'Realized volatility (what happened next)', tone: 'b', d: [12, 11, 13, 12, 10, 12, 14, 15, 38, 30, 20, 16, 14, 13, 12, 12] }], ann: [['n', 3, 16, '1'], ['n', 8, 38, '2', 'l']], notes: ['Most of the time implied sits a few points above what follows. Option sellers collect that difference as payment for taking risk.', 'Now and then the realized move is far larger than expected. A few months like this can cost option sellers what many quiet months earned.'] },
    'vix-move-w': { type: 'widget', w: 'vixmove', title: 'Turn a VIX level into an expected range' },
    'vix-calc': { type: 'flow', title: 'From thousands of option prices to one number', tag: false, steps: [['Select', 'SPX options with 23 to 37 days left, at and out of the money.'], ['Weight', 'Combine calls and puts. Lower strikes count more.'], ['Interpolate', 'Blend two expirations into exactly 30 days.'], ['Convert', 'Take the square root and annualize. Multiply by 100.']] },
    'vix-weights': { type: 'bars', dir: 'v', vals: false, title: 'Weight of each strike in the formula (proportional to 1 ÷ strike²)', f: v => v.toFixed(2), h: 210, items: [4000, 4400, 4800, 5200, 5600, 6000, 6400, 6800].map(k => [k.toLocaleString('en-US'), +(36e6 / (k * k)).toFixed(2), k < 6000 ? 'b' : 'a']), cap: 'Index at 6,000 in this example, and 6,000 is set to 1.00. Orange strikes use puts and purple strikes use calls. Each low-strike put counts for more, which is one reason demand for downside protection lifts the VIX.' },
    'vix-equity': { type: 'grid', cols: 1, title: 'One illustrative year', items: [
      { type: 'line', title: 'S&P 500', h: 180, yf: 'num', xt: [], series: [{ name: 'S&P 500', tone: 'a', d: [5600, 5650, 5710, 5690, 5760, 5820, 5790, 5600, 5320, 5180, 5290, 5420, 5380, 5510, 5600, 5680, 5660, 5750, 5830, 5900] }] },
      { type: 'line', title: 'VIX', h: 170, yf: 'num', y: { min: 8 }, xt: [], series: [{ name: 'VIX', tone: 'b', d: [15, 14.4, 13.8, 14.6, 13.4, 13, 14, 21, 31, 37, 30, 25, 26, 22, 19.6, 17.8, 18.4, 16.6, 15.6, 14.8] }] }], cap: 'Drawn as two charts on purpose. Putting both on one chart with two scales makes the relationship look as strong or as weak as the person choosing the scales wants.' },
    'vix-spike': { type: 'line', title: 'The usual shape of a spike', yf: 'num', xl: 'Trading days', h: 260, y: { min: 8, max: 48 }, series: [{ name: 'VIX', tone: 'b', d: [15, 15.4, 14.8, 16, 17.2, 22, 33, 41, 38, 35, 36.5, 31, 29, 30, 27, 25.5, 24, 24.6, 23, 22, 21.4, 21.8, 20.6, 20, 19.4, 19.6, 18.8, 18.2, 18, 17.6] }], ann: [['n', 6, 33, '1', 'l'], ['n', 7, 41, '2'], ['n', 18, 23, '3']], notes: ['Up fast. Protection is needed now, so its price jumps.', 'The peak is only clear afterwards. Buying or selling "the top" of a spike is a guess.', 'Down slowly. It often takes weeks to return to earlier levels.'] },
    'vix-cycle': { type: 'candles', title: 'Contraction, then expansion', axis: false, h: 290, c: '104,110,101,108 108,111,103,105 105,109,102,107 107,109,104,105 105,108,103.4,106.6 106.6,108,104.6,105.4 105.4,107,104.4,106.4 106.4,107.2,105.2,105.8 105.8,106.8,105,106.2 106.2,106.9,105.4,105.9 105.9,111.4,105.6,111 111,116,110,115 115,119.6,112.6,113.6 113.6,121,112,120', ann: [['v', 10], ['n', 7, 107.2, '1'], ['n', 10, 111.4, '2', 'l']], notes: ['Each candle is smaller than the last. Volatility is contracting.', 'Range expands in one bar. The contraction hinted that movement was coming. It did not say which way.'] },
    'vix-curves': { type: 'line', title: 'Two shapes of the VIX futures curve', yf: 'num', y: { min: 12, max: 42 }, h: 270, xt: [[0, 'VIX'], [1, '1 mo'], [2, '2 mo'], [3, '3 mo'], [4, '4 mo'], [5, '5 mo'], [6, '6 mo']], series: [{ name: 'Contango (calm)', tone: 'a', d: [15, 16.4, 17.6, 18.5, 19.2, 19.7, 20.1] }, { name: 'Backwardation (stress)', tone: 'b', d: [38, 33.5, 29.8, 27.4, 25.8, 24.8, 24.2] }], cap: 'In calm markets later dates cost more, because there is time for something to go wrong. Under stress the near dates cost most, because the trouble is now and is expected to ease.' },
    'vix-roll': { type: 'flow', title: 'Why holding VIX futures in contango usually costs money', steps: [['Buy the 2-month future', 'Price 17.60, with the VIX at 15.'], ['A month passes', 'Nothing happens. The curve has not changed.'], ['It is now a 1-month future', 'That point on the curve is 16.40.'], ['Result', '-1.20 points, about -7%, with the VIX still at 15.']] },
    'vix-etp': { type: 'line', title: 'The VIX and a product that keeps rolling VIX futures', tag: 'Simulated', yf: 'num', xl: 'Months · both start at 100', h: 260, y: { min: 0, max: 220 }, series: [{ name: 'VIX', tone: 'a', d: [100, 95, 102, 92, 98, 104, 190, 150, 122, 108, 100, 96, 101, 94, 99, 92, 97, 100, 95, 100] }, { name: 'Rolling product', tone: 'b', d: [100, 92, 88, 80, 77, 74, 108, 98, 86, 77, 70, 64, 60, 55, 52, 47, 44, 42, 38, 36] }], cap: 'The VIX ends where it started. The product has lost about two thirds, because it repeatedly sold cheaper near-dated futures and bought more expensive later ones.' },
    'vix-size': { type: 'table', cls: 'is-num', title: 'Same $300 of risk on MNQ in three environments', head: ['Environment', 'Typical 5-min range', 'Stop', 'Risk per MNQ', 'Contracts'], rows: [['Quiet', '12 points', '18 points', '$36', '8'], ['Normal', '22 points', '33 points', '$66', '4'], ['Volatile', '50 points', '75 points', '$150', '2']], cap: 'The stop here is 1.5 times the typical 5-minute range. The dollar risk never goes above $300. Only the size changes.' },
    'vix-signal': { type: 'table', title: 'The same reading, very different outcomes', head: ['VIX reading', 'What people say', 'What can follow'], rows: [['Low, near 12', '"Complacency. A crash is coming."', 'Often months of slow gains. Sometimes a sharp drop.'], ['Rising, 18 to 25', '"Get out now."', 'Sometimes the start of a decline. Often it fades within days.'], ['High, above 40', '"Maximum fear. Buy."', 'Sometimes near a low. In 2008 stocks kept falling for months after it first got there.']] }
  });

  A.define('volatility', {
'vix-vol': `
GOAL: Define volatility, and read an annualized percentage.
**Volatility** measures how much price moves around, not where it goes. A market that climbs steadily has low volatility. One that jumps up and down and ends at the same price has high volatility.
@visual vix-two
## How it is measured
The standard measure is the **standard deviation of returns**: how far daily percentage changes typically fall from their average. It is normally quoted **per year**, so different periods can be compared.
To convert an annual figure into a daily one, divide by the square root of the number of trading days. That is about √252 = 15.9, which traders round to 16.
| Annual volatility | Typical daily move (one standard deviation) |
| --- | --- |
| 8% | 0.5% |
| 16% | 1.0% |
| 32% | 2.0% |
| 64% | 4.0% |
"One standard deviation" means that if returns followed a normal bell curve, about 68% of days would fall inside that range and 32% would fall outside.
## Range-based measures
Chart traders often use **ATR**, the average size of recent bars, because it is in points and relates directly to stops. It answers the same question with simpler math.
@box warn | Real markets are not a bell curve
Large moves happen much more often than a normal distribution predicts. Volatility is a useful description of ordinary days and a poor guide to the worst ones.
@end
@mistakes
- Using "volatile" to mean "falling."
- Comparing a daily number with an annual one.
- Reading one standard deviation as a maximum.
@takeaways
- Volatility is the size of movement, not its direction.
- Annual volatility ÷ 16 is roughly the daily figure.
- Extreme days are more common than the simple model says.
@quiz
? An index has 24% annualized volatility. What is its typical daily move?
* About 1.5%
- About 24% :: That is the annual figure.
- About 0.1% :: That divides by 252 instead of by its square root.
> 24 ÷ 16 = 1.5.
? A stock rises 0.3% every single day for a month. How would you describe it?
* A strong trend with very low volatility
- High volatility, because it moved a long way in total :: Volatility looks at variation between days, and there is almost none.
- No trend, because the moves are small :: Small gains in one direction add up to a clear trend.
> Direction and volatility are separate properties.
@sources oic-16, hull
`,
'vix-iv-rv': `
GOAL: Separate implied volatility from realized volatility, and explain the gap between them.
- **Realized volatility** looks back. It measures how much price **did** move. Also called historical volatility.
- **Implied volatility (IV)** looks forward. It is the volatility that current option prices **assume**.
@visual vix-ivrv
## Where implied volatility comes from
Option pricing models need several inputs, and all but one can be looked up: price, strike, time, interest rate and dividends. The missing one is future volatility. If you take the option's market price as given and solve backwards, you get the volatility the market is charging for. That is implied volatility.
So IV is not a forecast somebody published. It is a **price**, expressed as a percentage.
## The gap
Over long periods, S&P 500 implied volatility has averaged somewhat **more** than the volatility that followed. This is called the **volatility risk premium**. People pay extra for protection, just as they do for home insurance, and those who sell it want to be paid for the risk.
The gap is an average. It turns sharply negative in a crisis, when realized volatility jumps past what options had priced in. Selling options to collect the premium can produce many small gains and one enormous loss.
@box example | Expensive compared with what?
A stock's options trade at 45% IV. Is that high? If the stock usually realizes 60%, it is cheap. If it usually realizes 20%, it is expensive, or an event is coming. The number alone does not tell you. Always compare it.
@end
@mistakes
- Assuming high IV is always "too expensive." There is often a good reason for it.
- Comparing IV between two stocks without looking at how each one normally moves.
- Treating the premium as free money.
@takeaways
- Realized looks back. Implied is the price of future movement.
- Implied has averaged above realized for the S&P 500.
- The exceptions are rare, sudden and expensive.
@quiz
? Where does implied volatility come from?
* It is worked out from current option prices
- It is calculated from past price changes :: That is realized volatility.
- It is set by the exchange every morning :: Exchanges do not set it. Trading does.
> Given the option price and the other inputs, the model is solved for volatility.
? Why might someone keep selling options for years and still lose overall?
* One extreme move can outweigh many small gains
- Implied volatility is usually below realized :: For the S&P 500 it has usually been above.
- Option sellers have no way to make money :: They often do, until a large move arrives.
> The payoff has many small wins and rare large losses.
@sources hull, oic-vega, cboe-method
`,
'vix-measures': `
GOAL: State exactly what the VIX measures and turn it into an expected range.
The **VIX** is Cboe's index of **expected 30-day volatility of the S&P 500**, taken from SPX option prices and quoted as an annual percentage.
Every word matters:
- **Expected:** it reflects what options charge for, not what happened.
- **30-day:** not tomorrow and not next year.
- **S&P 500:** it does not measure the Nasdaq, bonds, gold or your stock.
- **Annualized:** a VIX of 20 does not mean a 20% move this month.
## The rule of 16
Divide the VIX by 16 for a rough daily move.
- VIX 16: about 1% per day.
- VIX 24: about 1.5% per day.
- VIX 32: about 2% per day.
For a 30-day view, divide by the square root of 12, about 3.5. A VIX of 20 implies a move of about 5.8% over a month, up **or** down.
@visual vix-move-w
## Related indexes
| Index | Measures |
| --- | --- |
| VIX1D | Expected S&P 500 volatility over one day |
| VIX9D | Over nine days |
| VIX3M | Over three months |
| VXN | Nasdaq-100, over 30 days |
| VVIX | Expected volatility of the VIX itself |
If you trade NQ, remember that the Nasdaq-100 usually moves more than the S&P 500, so VIX-based ranges will tend to be too narrow for it.
@mistakes
- Reading a VIX of 25 as "a 25% decline is coming."
- Using it to estimate tomorrow's range right before a known event. VIX1D is closer to that question.
- Applying it directly to single stocks.
@takeaways
- The VIX is expected 30-day S&P 500 volatility, annualized.
- VIX ÷ 16 gives a rough daily range.
- It has no direction.
@quiz
? The VIX is 20 and the S&P 500 is at 6,000. What is the rough one-day expected move?
* About 75 points in either direction
- About 1,200 points :: That applies the annual figure to a single day.
- About 75 points, and only to the downside :: The VIX does not give a direction.
> 20 ÷ 16 = 1.25%, and 1.25% of 6,000 is 75.
? Which question does the VIX answer?
* How much movement options are pricing for the S&P 500 over 30 days
- How likely it is that the S&P 500 will fall during the coming month :: It does not separate up from down.
- How volatile the S&P 500 was last month :: That is realized volatility.
> It is forward-looking and has no direction.
@sources cboe-method, cboe-faq, cboe-vix1d, cboe-vvix, oic-16
`,
'vix-calc': `
GOAL: Follow the VIX calculation at a conceptual level.
You will never need to calculate the VIX by hand. Knowing how it is built explains much of its behavior.
@visual vix-calc
## Step by step
**1. Select options.** The calculation uses SPX calls and puts that are at the money or out of the money. According to Cboe's FAQ, the options have more than 23 and less than 37 days to a Friday expiration.
**2. Weight them.** Each option contributes according to its price and its strike. The weight is proportional to 1 ÷ strike², so lower strikes count more. The collection of weighted options behaves like a portfolio that depends on **variance**, whatever direction price takes.
@visual vix-weights
**3. Interpolate.** Two expirations sit on either side of 30 days. The result is blended to a constant 30-day measure, so the VIX does not drift as an expiration gets closer.
**4. Convert.** Variance becomes volatility through a square root. It is annualized and multiplied by 100.
## What this explains
- **It is not a survey of fear.** It is calculated from quotes.
- **Demand for puts raises it.** Buying of far downside puts increases their prices, and they carry weight.
- **Upside can raise it too.** If traders pay up for calls, the VIX can rise with the market.
- **It can move without a trade.** It uses the midpoint of bid and ask quotes, so wider or higher quotes change it.
@mistakes
- Thinking the VIX is based on at-the-money options only. That was the original 1993 version.
- Believing it can be bought directly. See [[vix-products|volatility products]].
- Assuming that a falling VIX overnight or before a weekend means something important. Quotes adjust for time without trading.
@takeaways
- It uses a wide strip of SPX options, not a single one.
- Two expirations are blended to a constant 30 days.
- It reflects option quotes, so demand for protection pushes it up.
@quiz
? Why does heavy buying of downside puts lift the VIX?
* Higher put prices feed directly into the calculation
- Cboe raises the VIX when it sees signs of fear in the market :: No judgment is involved. It is a formula.
- Puts are the only options used :: Calls above the current price are used as well.
> The VIX is built from option quotes. When they rise, so does the index.
? Why are two expirations blended?
* To keep the measure at a constant 30 days
- To make sure that both calls and puts are included :: Each expiration already has both.
- To smooth out errors in the data :: Interpolation is about time, not errors.
> Otherwise the measure would shorten each day as expiration approached.
@sources cboe-method, cboe-faq
`,
'vix-equity': `
GOAL: Explain why volatility and stock prices usually move in opposite directions, and when they do not.
When the S&P 500 falls, the VIX usually rises. When it climbs steadily, the VIX usually drifts down.
@visual vix-equity
## Why the link exists
- **Demand for protection.** Investors own stocks. When prices fall, many want puts at the same time.
- **Declines are faster.** Markets tend to fall more quickly than they rise, so realized volatility increases on the way down, and implied follows.
- **Leverage and forced selling.** Falling prices can trigger margin calls and risk limits, which add to the movement.
## It is a tendency
The two are not mechanically linked. Situations where they move **together**:
- A sharp rally in which traders chase calls.
- The days before a major scheduled event. The VIX can rise while stocks hold steady.
- A slow, orderly decline. Stocks may fall while the VIX barely moves.
When both rise on the same day, some traders treat it as a warning. It is an observation worth recording, not a reliable signal.
@box scenario | A quiet decline
The S&P 500 falls 0.3% on each of six days, about 1.8% in total. The VIX goes from 14 to 15. Someone waiting for "the VIX to confirm the drop" sees nothing. An orderly decline does not require expensive protection, so option prices stay calm.
@end
@mistakes
- Expecting the opposite move every day.
- Using the VIX as an early warning. It usually reacts at the same time as stocks.
- Plotting both on one chart with two scales and trusting what you see.
@takeaways
- The usual relationship is inverse, because of demand for protection and faster declines.
- Slow declines may barely move the VIX.
- When both rise together, look for an event or a chase.
@quiz
? Stocks slip a little each day for two weeks and the VIX stays flat. What is the most likely explanation?
* The decline is orderly, so there is little rush for protection
- The VIX data is delayed :: It is calculated throughout the day.
- Stocks must reverse soon, since the VIX did not confirm the decline :: The VIX does not have to confirm anything.
> The VIX responds to demand for options, not to every decline.
? What is a common reason for the VIX to rise while stocks are flat?
* A major event is scheduled within the next 30 days
- Realized volatility was unusually high during last year :: The VIX looks forward.
- Trading volume is low :: That does not raise option prices by itself.
> Options become more expensive when they cover a date with real uncertainty.
@sources cboe-method, cboe-vix1d
`,
'vix-spikes': `
GOAL: Read a VIX spike for what it shows, without turning it into a timing signal.
News reports call the VIX the "fear gauge." It would be more accurate to say that it shows the **price of protection**.
@visual vix-spike
## Fast up, slow down
Spikes tend to be sudden, and the way back is gradual. Shocks arrive at once. Confidence returns as each day passes without another one. Volatility also **clusters**: big days tend to follow big days.
Over the long run the VIX has tended to drift back toward its average, which is close to 20. This is called **mean reversion**. It says a very high reading will probably be lower at some point. It does not say when, or whether it goes higher first.
## Reference points
| Level | How traders often describe it |
| --- | --- |
| Below 15 | Calm |
| 15 to 20 | Ordinary |
| 20 to 30 | Elevated concern |
| Above 30 | Stress |
| Above 50 | Rare crisis |
The VIX closed above 80 in late 2008 and again in March 2020. These bands are informal, and what counts as normal can shift for years at a time.
@box fail | "It is above 40, so buy"
In autumn 2008 the VIX first passed 40 in late September. The S&P 500 did not reach its low until March 2009 and lost a large part of its value in between. High readings have marked some lows and have also appeared well before them.
@end
@mistakes
- Shorting volatility at 35 because it "has to come down."
- Treating the usual bands as fixed rules.
- Forgetting that spreads widen and fills get worse when the VIX spikes.
@takeaways
- A spike shows an urgent demand for protection.
- Volatility jumps quickly and fades slowly.
- Mean reversion has no timetable.
@quiz
? The VIX jumps from 16 to 35 in two days. What can you conclude?
* The price of short-term protection has risen sharply
- Stocks have reached their low and should start to recover :: Spikes happen before, during and after lows.
- Stocks will be 35% lower in a year :: The figure is expected volatility, with no direction.
> A spike describes option prices right now.
? What does volatility clustering mean?
* Large moves tend to be followed by more large moves
- The VIX always returns to about 20 within one month :: Mean reversion has no fixed schedule.
- All stocks move together :: That is correlation.
> Calm periods and turbulent periods both tend to persist.
@sources cboe-faq, cboe-method, hull
`,
'vix-cycles': `
GOAL: Use contraction and expansion to prepare for movement without guessing direction.
Volatility moves in cycles. Quiet periods end, and so do wild ones.
@visual vix-cycle
## Seeing contraction
- Candles get smaller and overlap.
- ATR falls.
- Bollinger Bands narrow, which some call a "squeeze."
- The day's range is small compared with recent days.
## What it tells you
After a long contraction, a larger move becomes more likely than it was. **Which way** is unknown. So the useful response is preparation:
1. Mark the edges of the range.
2. Decide what a real break looks like: a close outside, unusual volume, a retest.
3. Expect false breaks. They are common, because so many people are watching the same edges.
4. Plan size for the range that is **coming**, not the one you are in.
@box scenario | The stop that suddenly was too small
MNQ moves 8 points per candle for two hours. You trade 10 contracts with a 10-point stop, risking $200. The range breaks and candles jump to 40 points. Your stop is now smaller than normal noise, and slippage of 5 points adds another $100. The size suited a market that no longer exists.
@end
@box fail | Contraction can last
A tight market can get tighter for days. Buying options because "something has to happen" means paying for each day that nothing does.
@end
@mistakes
- Predicting the direction from the contraction itself.
- Keeping quiet-market size when the range expands.
- Entering at the first tick outside the range on every occasion.
@takeaways
- Quiet periods tend to be followed by movement, at an unknown time.
- Prepare levels and size in advance.
- Expect false breaks.
@quiz
? A market has been unusually quiet for three days. What is the most reasonable expectation?
* A larger move is becoming more likely, in an unknown direction
- The next move will be up :: Contraction has no direction.
- It will stay quiet, because quiet markets tend to remain quiet for good :: Quiet periods persist for a while and then end.
> The pattern concerns the size of movement.
? Range per candle triples right after a breakout. What should happen to your next trade's size, if the stop widens in proportion?
* It should be about a third of what it was
- It should stay the same :: Dollar risk would triple.
- It should be three times larger to capture the move :: Risk would be nine times larger.
> Three times the stop needs one third of the size to keep the same dollar risk.
@sources murphy, hull
`,
'vix-term': `
GOAL: Read a volatility term structure and explain why different dates have different volatilities.
There is not one implied volatility. Each expiration has its own. Plot them from near to far and you get the **term structure**.
@visual vix-curves
## Two related curves
- **Volatility indexes:** VIX1D, VIX9D, VIX, VIX3M and others, each covering a different period.
- **VIX futures:** what traders will pay today for where the VIX will be on a future date.
They usually have a similar shape but are different things. When someone says "the curve," ask which one.
## What shapes the curve
- **Now against normal.** If volatility is low today, the market assumes it will rise toward average, so later dates are higher. If it is very high today, the reverse.
- **Uncertainty.** More time means more that could happen.
- **Events.** An election or a Fed meeting makes the expiration that covers it more expensive. This shows up as a bump.
@box example | Reading a simple ratio
VIX is 15 and VIX3M is 18. The ratio VIX ÷ VIX3M is 0.83. A ratio below 1 is the usual, calm state. Above 1 means near-term volatility is priced higher than three-month, which normally happens only under stress. Some traders track this ratio daily to describe the environment.
@end
@mistakes
- Comparing the VIX with a futures price and expecting them to match. They cover different dates.
- Ignoring the calendar. A bump often has a simple explanation.
@takeaways
- Every expiration has its own implied volatility.
- The curve reflects how today compares with normal, plus known events.
- VIX divided by VIX3M is a quick way to describe the shape.
@quiz
? The VIX is 34 and VIX3M is 28. What does this shape suggest?
* Stress is concentrated in the near term
- Volatility is expected to keep rising for three months :: Later dates are priced lower.
- Nothing unusual, since the VIX is usually above VIX3M :: The usual order is the opposite.
> Near-term volatility priced above longer-term volatility normally appears during stress.
? Options that expire just after an election have higher IV than those before and after. Why?
* They cover a date when a large move is more likely
- Options with more time always have a higher implied volatility :: Then the later ones would be higher too.
- It is a pricing error :: Known events commonly create a bump.
> IV reflects the uncertainty between now and expiration.
@sources cboe-back, cboe-vix1d, cboe-method
`,
'vix-contango': `
GOAL: Define contango and backwardation, and explain what each means for someone holding a VIX future.
- **Contango:** later futures cost **more** than near ones. The curve slopes up.
- **Backwardation:** later futures cost **less**. The curve slopes down.
VIX futures are in contango most of the time. Backwardation tends to appear in stressed markets.
@visual vix-roll
## Why the shape costs money
A VIX future must settle at a value based on the VIX when it expires. If the curve is upward sloping and nothing changes, a contract loses value as it slides down the curve toward spot. This is **negative roll yield** for a buyer. In backwardation it works the other way.
Doing this month after month is why products that hold VIX futures tend to lose value over time.
## Is backwardation a sell signal?
A Cboe article on exactly this question concludes that it is not that simple. Backwardation shows that near-term risk is priced highly. Sometimes stocks fall further. Sometimes the worst has already passed and they recover quickly. It tells you about **conditions**, not direction.
@box note | These words are not only about volatility
Crude oil, gold, corn and interest rates have contango and backwardation too. The causes differ. For commodities, storage costs and shortages matter. The VIX cannot be stored, so its curve reflects expectations and the price of risk.
@end
@mistakes
- Buying VIX futures or products as a long-term hedge without counting the cost of rolling.
- Treating backwardation as an automatic sell.
- Mixing up the two terms. Contango slopes **up**.
@takeaways
- Contango is normal for VIX futures. Backwardation usually signals stress.
- In contango, a holder loses as the future slides toward spot.
- The curve describes the environment, not what stocks do next.
@quiz
? VIX is 14, the 1-month future is 15.5 and the 2-month is 16.8. What is this curve?
* Contango
- Backwardation :: Later contracts would have to be cheaper.
- Flat :: There is a clear upward slope.
> Prices rise with time to expiration.
? You buy the 2-month future at 16.8. A month later the whole curve is exactly the same. What happened to your position?
* It lost about 1.3 points
- It broke even, because the VIX did not change :: Your contract is now the 1-month, priced at 15.5.
- It gained 1.3 points :: The slide is downward in contango.
> 16.8 to 15.5 is a loss of 1.3 points with no change in the market.
@sources cboe-back, cboe-settle
`,
'vix-products': `
GOAL: Know what you can and cannot trade, and why volatility products do not track the VIX.
You cannot buy the VIX. It is a formula, like a temperature reading. You can trade things that are **based** on it.
| Product | What it is | Main thing to know |
| --- | --- | --- |
| VIX futures (VX) | Futures on the VIX at a set date | Can be far from the spot VIX. Large contract |
| Mini VIX futures (VXM) | One tenth the size of VX | Same behavior, smaller amounts |
| VIX options | Options that settle in cash to the VIX | Priced from the future for that date, not from the spot VIX |
| Long volatility ETPs | Funds or notes that hold and roll VIX futures | Lose value in contango. Meant for very short holding periods |
| Leveraged or inverse ETPs | Multiples of daily changes in VIX futures | Daily reset compounds. Can lose almost everything |
@visual vix-etp
## Spot jumps, the future follows partway
If the VIX jumps from 15 to 25, a future that expires in two months may rise only from 18 to 21. The market expects much of the spike to fade by then. People who bought it for the headline number are often disappointed.
## A real failure
On February 5, 2018, the VIX rose by more than 100% in a day. An inverse volatility note known by its ticker, **XIV**, lost most of its value within hours and was shut down by its issuer. Many holders had seen it rise steadily for years. The risk was described in its prospectus.
## How VIX futures settle
They settle to a special opening value calculated from SPX options on expiration morning, usually a Wednesday. That value can differ noticeably from the VIX you saw the evening before.
@box warn | Read the prospectus
Volatility products are among the most complex sold to individuals. Before you trade one, know what it holds, how it resets, and what happens on an extreme day.
@end
@mistakes
- Holding a long volatility product for months as "insurance."
- Expecting it to match the percentage change in the VIX.
- Selling volatility because it "always goes back down."
@takeaways
- The VIX itself cannot be traded.
- Futures move less than the spot index. Products that roll them decay in contango.
- Inverse and leveraged versions can lose nearly everything in one session.
@quiz
? The VIX rises 30% today. What is most likely for a future that expires in three months?
* It rises by a smaller percentage
- It rises by exactly the same 30% :: Futures price the expected VIX at their own date.
- It falls :: Unlikely. It just reacts less than spot.
> The market expects part of the spike to fade before that contract expires.
? Why can a rolling volatility product lose value over a year in which the VIX ends unchanged?
* It keeps selling cheaper near futures to buy pricier later ones
- Its managers often choose poor moments to buy and sell futures :: The loss comes from the method, not from decisions.
- The VIX is not allowed to rise :: It rises and falls. The cost comes from rolling in contango.
> This is negative roll yield, repeated all year.
@sources cboe-settle, cboe-faq, cboe-back
`,
'vix-using': `
GOAL: Use volatility to set realistic stops, targets and size.
Volatility is most useful **before** you look for a setup. It tells you what kind of day your plan has to survive.
## A two-minute routine
1. **Level.** Where is the VIX, and how does it compare with last month?
2. **Expected range.** VIX ÷ 16 gives a rough percentage. Turn it into points for your market.
3. **Shape.** Is near-term volatility above or below three-month?
4. **Calendar.** Is there an event that explains it?
5. **Adjust.** Set stop distance, size and targets to match.
@visual vix-size
## What to change
| | Quiet | Volatile |
| --- | --- | --- |
| Stop | Tighter | Wider |
| Size | Larger, within your limit | Smaller |
| Target | Closer | Further |
| Breakouts | More likely to stall | More likely to travel, and to reverse hard |
| Slippage | Small | Expect more |
The dollar risk stays the same in both columns. That is the point.
@box example | Is my target realistic?
The VIX is 16 with ES at 6,000, so a typical day is about 60 points from the previous close. ES has already moved 55 points. Your target needs another 40. It can happen, but it would take a larger day than options are pricing. Consider a closer target or a smaller position.
@end
## Look at your own results
Tag trades by volatility environment for a couple of months. Many traders find that one environment provides most of their profit, and that another quietly gives it back.
@tool analytics | Filter your trades by period to compare how you performed in calm and volatile months.
@mistakes
- Using the same stop all year.
- Widening the stop in a volatile market and forgetting to reduce size.
- Avoiding all volatile days instead of adjusting to them.
@takeaways
- Check level, expected range, shape and calendar.
- Volatility changes distance and size, never your dollar limit.
- Learn which environment suits your strategy.
@quiz
? The VIX doubles from 15 to 30. If your stops scale with volatility, what happens to size at the same dollar risk?
* It is cut in half
- It doubles :: That would make the risk four times larger.
- It stays the same :: Dollar risk would double with the wider stop.
> Twice the distance, half the quantity.
? ES has already moved well beyond its expected daily range. How should you treat a far target?
* As less likely today, without ruling it out
- As impossible :: Expected range is not a limit. Some days go far beyond it.
- As more likely, because the trend is strong :: It may continue, but it would need an unusually large day.
> The expected range describes typical days, and today is already not typical.
@sources oic-16, cboe-method, cme-posrisk
`,
'vix-limits': `
GOAL: Explain why the VIX is a weak directional signal, and what it is good for.
Because the VIX often rises as stocks fall, it is tempting to use it to predict them. This usually fails for three reasons.
**1. It moves at the same time, not before.** Option prices react as stocks move. If you see the VIX spike, the drop has already happened.
**2. It has no direction.** A high VIX means large moves are expected both ways. Some of the biggest single-day **gains** in stock market history happened while the VIX was very high.
**3. Extremes last.** Low readings can continue for many months while stocks rise. High readings can continue while stocks fall.
@visual vix-signal
## Common claims, checked
| Claim | Better version |
| --- | --- |
| "Low VIX means a crash is near" | Low VIX means protection is cheap. Crashes are rare from any level |
| "High VIX means buy" | Future returns after spikes vary widely, and the wait can be painful |
| "The VIX is manipulated" | It is calculated by published rules. Its settlement process has drawn academic scrutiny |
| "Falling VIX confirms the rally" | It usually falls in rallies anyway, so it adds little |
## What it does well
- Describes the price of protection right now.
- Helps you set expectations for range and size.
- Shows, through the curve, whether stress is immediate.
- Lets you compare today with other periods on one scale.
@box method | A rule to keep
Let the VIX influence **how much** you trade and **how far** your stop is. Let price and your tested setup decide **whether** you trade and **which way**.
@end
@mistakes
- Building a strategy on a VIX level that worked twice.
- Ignoring that averages shift from one decade to another.
- Using it for markets it does not measure.
@takeaways
- The VIX reacts together with stocks and has no direction.
- Extreme readings can last a long time.
- Use it for sizing and expectations, not for entries.
@quiz
? Why is a VIX spike a poor sell signal?
* Prices have usually fallen already by the time it spikes
- The VIX only updates once a day :: It is calculated throughout the session.
- Spikes only happen in markets that are already rising strongly :: They mostly happen in falling ones.
> It is a coincident measure, so it reports what is happening now.
? Which use of the VIX is best supported?
* Adjusting position size to the expected range
- Predicting tomorrow's direction :: It contains no directional information.
- Timing the exact end of a stock market decline :: High readings can persist for weeks or months.
> Expected range is exactly what it measures.
@sources cboe-vix1d, cboe-method, cboe-back
`
  });
})();
