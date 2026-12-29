/* Tradeprint Academy · Trading Fundamentals */
(function () {
  const A = window.TPAcademy;

  A.figures({
    'fnd-trade-path': { type: 'flow', title: 'What happens when you press Buy', tag: false, steps: [['You', 'Send an order through your platform.'], ['Broker', 'Checks your funds and risk limits, then routes it.'], ['Exchange', 'Matches it with the best available order on the other side.'], ['Clearinghouse', 'Stands between both sides and guarantees the trade.']] },
    'fnd-instruments-table': { type: 'table', title: 'Five things, five different risks', tag: false, head: ['', 'What it is', 'Do you own something?', 'Does it expire?', 'Most you can lose as a buyer'], rows: [['**Stock**', 'A share of one company', 'Yes, part of the company', 'No', 'What you paid'], ['**ETF**', 'A share of a fund holding many assets', 'Yes, part of the fund', 'No', 'What you paid'], ['**Future**', 'A contract to buy or sell later at a price set now', 'No, it is an agreement', 'Yes', 'More than your deposit'], ['**Option**', 'The right to buy or sell at a set price', 'A right, not the asset', 'Yes', 'The premium you paid'], ['**Index**', 'A calculated number, such as the S&P 500', 'Not tradable directly', 'No', 'Traded through the products above']] },
    'fnd-longshort': { type: 'line', title: 'Long and short: $100 entry, one share', yf: 'usd', xf: 'usd', xl: 'Price when you exit', dom: [0, 250], y: { min: -160, max: 160 }, series: [{ name: 'Long', tone: 'a', fn: x => x - 100 }, { name: 'Short', tone: 'b', fn: x => 100 - x }], ann: [['v', 100, 'Entry $100'], ['n', 0, -100, '1', 'r'], ['n', 0, 100, '2', 'r'], ['n', 240, -140, '3', 'l']], notes: ['A long position in a share can lose at most what you paid, because a price cannot go below zero.', 'A short gains at most the entry price, if the price goes all the way to zero.', 'A rising price has no ceiling, so the loss on a short has no ceiling either.'] },
    'fnd-book': { type: 'table', cls: 'is-book', title: 'A small order book', head: ['Bids', 'Price', 'Asks', ''], rows: [{ cells: ['', '100.75', '34', ''], tone: 'ask' }, { cells: ['', '100.50', '20', ''], tone: 'ask' }, { cells: ['', '**100.25**', '12', 'Best ask: buy now here'], tone: 'ask' }, { cells: ['15', '**100.00**', '', 'Best bid: sell now here'], tone: 'bid' }, { cells: ['22', '99.75', '', ''], tone: 'bid' }, { cells: ['30', '99.50', '', ''], tone: 'bid' }], cap: 'The spread is 100.25 minus 100.00, which is **0.25**. Buy at the ask and sell straight back at the bid, and you lose 0.25 per unit without price moving at all.' },
    'fnd-orders-w': { type: 'widget', w: 'orders', title: 'Try it: how each order fills' },
    'fnd-order-map': { type: 'candles', title: 'Where each order sits relative to price', axis: false, c: '100,103,99,102 102,104,101,103 103,105,102,104 104,105,102,103 103,104,101,102 102,104,101,103', room: 5, ann: [['line', 108, 'Buy stop · Sell limit', 'b'], ['line', 98, 'Buy limit · Sell stop', 'a', null, null, 'below'], ['line', 103, 'Market price', 'mute', 6]], cap: '**Limits** wait for a better price: buy lower, sell higher. **Stops** wait for a worse one: buy higher, sell lower. That is why stops are used to exit losing trades or to enter breakouts.' },
    'fnd-volume': { type: 'candles', title: 'The same breakout, with and without participation', axis: false, h: 270, c: '50,52,49,51 51,53,50,52 52,54,50,51 51,54,50,53 53,54,51,52 52,58,52,57 57,60,56,59 59,60,57,58 40,42,39,41 41,43,40,42 42,44,40,41 41,44,40,43 43,44,41,42 42,46,42,45 45,46,42,43 43,44,40,41', vol: [30, 28, 32, 27, 30, 92, 78, 50, 30, 29, 31, 28, 30, 33, 26, 38], ann: [['zone', 0, 7, 53.7, 54.3, '', 'acc'], ['zone', 8, 15, 43.7, 44.3, '', 'acc'], ['v', 8], ['n', 5, 58, '1'], ['n', 13, 46, '2']], notes: ['Price leaves the range on about three times the recent volume. Many participants were willing to trade at the new prices.', 'Price pokes above the range on ordinary volume and slips back. Low participation does not guarantee failure, but there was little evidence of commitment.'] },
    'fnd-candle-anatomy': { type: 'candles', title: 'One up candle and one down candle', h: 280, prec: 0, range: [94, 116], c: '100,114,97,110 110,114,97,100', room: 0, ann: [['t', 0, 114, 'High 114', 'a'], ['t', 0, 110, 'Close 110', 'r'], ['t', 0, 100, 'Open 100', 'r'], ['t', 0, 97, 'Low 97', 'b'], ['t', 1, 114, 'High 114', 'a'], ['t', 1, 110, 'Open 110', 'l'], ['t', 1, 100, 'Close 100', 'l'], ['t', 1, 97, 'Low 97', 'b']], cap: 'The thick part is the **body**: open to close. The thin lines are **wicks**: prices that traded but did not hold. Open and close swap places when the candle is down.' },
    'fnd-candle-w': { type: 'widget', w: 'candle', title: 'Build your own candle' },
    'fnd-chart-types': { type: 'grid', cols: 3, title: 'One hour, three charts', items: [{ type: 'line', title: 'Line: closes only', h: 190, y: { min: 98, max: 110 }, series: [{ name: 'Close', d: [100, 102, 101, 104, 106, 105, 103, 107, 108, 107, 105, 106] }], xt: [], yf: 'num' }, { type: 'candles', title: '5-minute candles', h: 190, axis: false, c: '99,101,98,100 100,103,100,102 102,103,100,101 101,105,101,104 104,107,103,106 106,107,104,105 105,106,102,103 103,108,103,107 107,109,106,108 108,109,106,107 107,107,104,105 105,107,104,106' }, { type: 'candles', title: '15-minute candles', h: 190, axis: false, c: '99,103,98,101 101,107,101,105 105,109,102,108 108,109,104,106' }], cap: 'All three show the same trades. The line chart hides the range. The 5-minute chart shows the pullbacks. The 15-minute chart hides them inside four candles.' },
    'fnd-structure': { type: 'candles', title: 'Uptrend structure, and the first break of it', h: 310, axis: false, c: '100,102,99,101 101,105,100,104 104,108,103,107 107,108,104,105 105,106,102,103 103,107,102,106 106,111,105,110 110,113,109,112 112,113,108,109 109,110,106,107 107,111,106,110 110,115,109,114 114,117,113,116 116,117,112,113 113,114,109,110 110,114,109,113 113,115,111,112 112,113,107,108 108,109,104,105 105,107,103,104', ann: [['t', 2, 108, 'HH', 'a'], ['t', 4, 102, 'HL', 'b'], ['t', 7, 113, 'HH', 'a'], ['t', 9, 106, 'HL', 'b'], ['t', 12, 117, 'HH', 'a'], ['t', 14, 109, 'HL', 'b'], ['t', 16, 115, 'LH', 'a'], ['line', 109, '', 'warn', 14, 19], ['n', 17, 107, '1', 'b']], notes: ['Price trades below the last higher low. The sequence of higher highs and higher lows is broken. That is information, not an automatic short: price may go into a range instead.'] },
    'fnd-structure-spot': { type: 'spot', title: 'Find the swing low', axis: false, h: 260, c: '110,111,108,109 109,110,106,107 107,108,104,105 105,106,103,104 104,105,99,101 101,105,100,104 104,107,103,106 106,107,104,105 105,109,104,108 108,110,107,109', ask: 'Which candle is the swing low? It needs a lower low than the candles on both sides.', ok: [4], right: 'Yes. Its low of 99 is below the lows on both sides, and the next candles confirm it by trading higher.', wrong: 'That candle has a neighbor with a lower low. Compare the bottoms of the wicks, not the bodies.', reveal: [['t', 4, 99, 'Swing low', 'b'], ['line', 99, '', 'acc', 4, 9]] },
    'fnd-trend-range': { type: 'grid', title: 'Two environments, two plans', items: [{ type: 'candles', title: 'Trending', axis: false, h: 220, c: '100,102,99,101 101,104,101,103 103,104,101,102 102,106,102,105 105,108,104,107 107,108,105,106 106,110,106,109 109,112,108,111 111,112,109,110 110,114,110,113 113,116,112,115 115,116,113,114', ann: [['seg', 0, 97.4, 11, 110.6, 'acc']], cap: 'Pullbacks hold above earlier lows. Buying dips has worked. Fading highs has not.' }, { type: 'candles', title: 'Ranging', axis: false, h: 220, c: '102,107,101,106 106,109,105,108 108,109,104,105 105,106,101,102 102,103,100,101 101,105,100,104 104,109,103,108 108,109,105,106 106,107,101,102 102,104,100,103 103,108,102,107 107,109,105,106', ann: [['zone', 0, null, 108.4, 109.4, '', 'neg'], ['zone', 0, null, 99.6, 100.6, '', 'pos']], cap: 'Both edges keep holding. Buying strength in the middle has poor location.' }] },
    'fnd-sr': { type: 'candles', title: 'Resistance that later acted as support', h: 300, c: '100,103,99,102 102,106,101,105 105,110,104,108 108,109,103,104 104,106,102,105 105,110,104,109 109,111,105,106 106,107,103,104 104,109,103,108 108,114,108,113 113,116,112,115 115,116,111,112 112,113,109,110 110,115,109,114 114,118,113,117 117,119,115,118', prec: 0, ann: [['zone', 2, null, 109, 111, '109 to 111', 'acc', 'below'], ['n', 2, 110, '1'], ['n', 5, 110, '2'], ['n', 9, 114, '3'], ['n', 12, 109, '4', 'b']], notes: ['First rejection near 110.', 'Second rejection. Two touches make it an area worth marking.', 'A close well above it. Sellers who were there have been absorbed or have stepped away.', 'Price returns to the same area from above and holds. Traders call this a role reversal. It is common enough to watch and unreliable enough to need a stop.'] },
    'fnd-ma': { type: 'line', title: 'A moving average always turns late', yf: 'num', xn: 'Bar', xl: 'Bars', series: [{ name: 'Price', tone: 'a', d: [100, 101, 103, 104, 106, 108, 109, 111, 112, 113, 112, 110, 107, 105, 103, 101, 100, 98, 99, 100, 101] }, { name: '5-bar average', tone: 'b', d: [[4, 102.8], [5, 104.4], [6, 106], [7, 107.6], [8, 109.2], [9, 110.6], [10, 111.4], [11, 111.6], [12, 110.8], [13, 109.4], [14, 107.4], [15, 105.2], [16, 103.2], [17, 101.4], [18, 100.2], [19, 99.6], [20, 99.6]] }], ann: [['n', 9, 113, '1'], ['n', 11, 111.6, '2', 'r']], notes: ['Price peaks at 113.', 'The average peaks two bars later, after price has already fallen to 110. A longer average is smoother and later still.'] },
    'fnd-plan': { type: 'candles', title: 'A long trade with every decision made in advance', h: 300, c: '104,106,103,105 105,106,102,103 103,104,100,101 101,103,100,102 102,104,101,103', room: 7, prec: 0, ann: [['zone', 5, null, 103, 109, 'Reward: 6 points', 'pos'], ['zone', 5, null, 100, 103, 'Risk: 3 points', 'neg'], ['line', 103, 'Entry 103', 'acc', 0, 4, 'left'], ['line', 99.7, 'Stop 100 · below the swing low', 'neg', 0, 4, 'leftb'], ['line', 109, 'Target 109', 'pos', 0, 4, 'left']], cap: 'The stop goes where the idea is wrong, below the swing low. The target sits at the next area where sellers may appear. Only then do you check whether 6 points of reward is worth 3 points of risk.' },
    'fnd-rr-be': { type: 'bars', title: 'Win rate needed to break even, before costs', f: 'pct', items: [['1:0.5', 66.7], ['1:1', 50], ['1:1.5', 40], ['1:2', 33.3], ['1:3', 25], ['1:5', 16.7]], cap: 'Risk on the left of the ratio, reward on the right. Formula: 1 ÷ (1 + reward ÷ risk).' },
    'fnd-size-flow': { type: 'flow', title: 'The order that keeps you honest', tag: false, steps: [['1. Risk amount', 'How many dollars you accept losing. Example: $200.'], ['2. Stop distance', 'Set by the chart. Example: 20 points.'], ['3. Risk per contract', '20 points × $2 for MNQ = $40.'], ['4. Size', '$200 ÷ $40 = 5 contracts.']] },
    'fnd-size-w': { type: 'widget', w: 'size', title: 'Position size calculator' },
    'fnd-sessions': { type: 'bars', dir: 'v', title: 'Typical share of the day by hour (New York time)', vals: false, f: v => `${v} (relative)`, h: 220, items: [['6p', 6], ['7p', 7], ['8p', 11], ['9p', 10], ['10p', 8], ['11p', 7], ['12a', 6], ['1a', 7], ['2a', 12], ['3a', 22], ['4a', 20], ['5a', 14], ['6a', 14], ['7a', 17], ['8a', 32], ['9a', 78], ['10a', 100], ['11a', 66], ['12p', 46], ['1p', 44], ['2p', 58], ['3p', 88], ['4p', 26]], tag: 'Illustrative shape, not real data', cap: 'Index futures usually trade most around the New York stock open at 9:30 a.m. and into the 4:00 p.m. close. Activity also tends to pick up when Europe opens. The heights here show the pattern only.' },
    'fnd-news': { type: 'candles', title: 'A quiet morning, then an 8:30 release', h: 280, axis: false, c: '100,101,99.5,100.5 100.5,101,100,100.4 100.4,101,99.8,100.6 100.6,101,100,100.3 100.3,100.8,99.9,100.5 100.5,110,97,99 99,104,92,94 94,96,88,90 90,97,89,96 96,99,94,98', ann: [['v', 5, '8:30 a.m. release', 'warn'], ['n', 5, 106, '1', 'r'], ['n', 7, 88, '2', 'b']], notes: ['One candle covers more ground than the previous five combined, in both directions. A stop on either side could have been filled far from its level.', 'The first spike was up. The larger move was down. The first reaction is not reliably the final direction.'] }
  });

  A.define('fundamentals', {
'fnd-markets': `
GOAL: Explain what an exchange does, why prices move, and who is on the other side of your trade.
A financial market is a place where buyers and sellers agree on prices. That is all. Everything on a chart is a record of agreements: someone was willing to buy, someone else was willing to sell, and they met at a price.
## Why prices move
Price moves when one side becomes more urgent than the other. If many people want to buy immediately and few are offering to sell at the current price, buyers must pay the next higher offer, then the one above it. Price rises until enough sellers appear.
Notice what this does **not** say. There are not "more buyers than sellers." Every trade has one of each. What changes is how aggressive each side is.
@visual fnd-trade-path
## Who you are trading against
- **Institutions** such as pension funds, banks and hedge funds, often trading for reasons that have nothing to do with your chart.
- **Market makers**, who quote both a buying and a selling price and try to earn the difference while keeping their risk low.
- **Hedgers**, who use markets to reduce a risk they already have.
- **Other individual traders**, like you.
You rarely know which one filled your order. In a liquid market it does not matter to the mechanics, but it should shape your expectations: many of the people across from you have more data, lower costs and faster systems.
## The part most courses skip
Active trading is hard, and the published evidence is sobering. The CFTC notes that its own economists found most retail self-directed futures traders lose money. A study of people who started day trading Brazilian equity futures found that 97% of those who persisted for more than 300 days lost money.
That is not a reason to stop reading. It is the reason this course spends so much time on risk, and the reason to practice with small size or a simulator first.
@mistakes
- Believing price must go up because news is good. Price reacts to urgency and expectations, not to headlines alone.
- Treating the market as a single opponent that is "hunting" you personally.
- Starting with real money before understanding what one tick costs.
@takeaways
- Price moves when one side has to accept worse prices to get filled.
- Every trade has a buyer and a seller, so urgency is what matters, not headcount.
- Most active retail traders lose money. Treat risk control as the main skill.
@quiz
? Price has just moved up quickly. What is the best explanation?
* Buyers were more urgent and accepted higher offers
- There were more buyers than sellers :: Every trade has one buyer and one seller, so the counts always match.
- The exchange raised the price to attract sellers :: Exchanges match orders. They do not set prices.
> Aggressive buyers used up the sell orders at one price and had to pay the next one up.
? What does a clearinghouse do?
* Stands between both sides and guarantees the trade
- Decides which orders are allowed to profit :: It has no view on who wins. It makes sure both sides can pay.
- Gives retail traders price information before others see it :: It handles settlement and guarantees, not forecasts.
> Because the clearinghouse becomes the counterparty to both sides, you do not need to trust the stranger who took the other side.
@sources harris, cftc-ny, cftc-retail, chague
`,
'fnd-instruments': `
GOAL: Tell stocks, ETFs, futures, options and indices apart, and know what you hold in each.
Two charts can look identical and carry completely different risks. Before you trade anything, be able to say what it is.
@visual fnd-instruments-table
## Stocks and ETFs
A **stock** is a small piece of one company. An **ETF** is a share of a fund that holds many assets. SPY, for example, is an ETF that tracks the S&P 500. You can hold either for as long as you like.
## Indices
The S&P 500 is a **calculation**, not a product. It is a weighted average of large US companies. You cannot buy the number itself, so traders use something linked to it: an ETF such as SPY, a future such as ES, or options on SPX.
| Index | Common ETF | Common future |
| --- | --- | --- |
| S&P 500 | SPY | ES, MES |
| Nasdaq-100 | QQQ | NQ, MNQ |
| Dow Jones Industrial Average | DIA | YM, MYM |
| Russell 2000 | IWM | RTY, M2K |
## Futures
A **futures contract** is an agreement to buy or sell something at a set price on a later date. You put down a deposit called margin instead of paying the full value, so gains and losses are large compared with the money you put up. The [[fut-how|futures course]] covers this in detail.
## Options
An **option** gives its buyer a right, for a fee, with a deadline. A call is the right to buy and a put is the right to sell. The seller takes on the matching obligation. Start with [[opt-calls-puts|calls and puts]] when you are ready.
@box warn | The word "buy" hides a lot
Buying $1,000 of stock and buying one E-mini S&P 500 future both show up as "Buy 1" on a screen. With the index at 6,000, the future controls 6,000 × $50 = **$300,000** of exposure.
@end
@mistakes
- Assuming a future or option will wait for you like a stock. Both expire.
- Trading an unfamiliar product because its chart "looks the same."
- Confusing an index level with something you can own.
@takeaways
- Stocks and ETFs are ownership. Futures and options are contracts with end dates.
- An index is a number. You trade products that track it.
- Know the worst case for the exact product before you place an order.
@quiz
? You want exposure to the Nasdaq-100 index. What can you actually trade?
* A product linked to it, such as QQQ or an NQ future
- The index itself, at its quoted level :: An index is a calculation. Nothing changes hands at that number directly.
- Only the 100 underlying stocks, bought one at a time :: You could, but ETFs and futures exist to make this simpler.
> ETFs, futures and options are all ways to get exposure to an index you cannot buy directly.
? Which position can lose more than the money you put down?
* A long futures contract
- A long call option :: A buyer can lose at most the premium paid.
- A long ETF position paid in full with cash :: The most you can lose is what you paid.
> Futures margin is a deposit, not a cap on losses. A large move can cost more than the deposit.
@sources cme-why, cme-eq, finra-options, occ-odd
`,
'fnd-long-short': `
GOAL: Understand how long and short positions make and lose money, and why their risks differ.
**Going long** means buying first and selling later. You profit if price rises. **Going short** means selling first and buying back later. You profit if price falls.
## Selling something you do not own
With stocks, short sellers borrow shares, sell them, and must return them later. That brings borrowing fees, the need for a margin account, and the chance that the lender wants the shares back.
Futures are simpler. A contract is an agreement, so you can enter as the seller just as easily as the buyer. No borrowing is involved.
@visual fnd-longshort
@box example | Short 2 MNQ
You sell 2 MNQ at 21,000 and buy them back at 20,980. Price fell 20 points in your favor. At $2 per point, that is 20 × $2 × 2 = **$80** before fees. If price had risen 20 points instead, you would have lost $80 plus fees.
@end
## Short squeezes
Short sellers must buy to exit. If price jumps, many may rush to buy at once, which pushes price higher and forces out more shorts. This is a **short squeeze**. It is one reason moves against a short can be sudden.
@mistakes
- Thinking a short is just a long turned upside down. In stocks, the loss has no upper limit.
- Shorting something only because it "went up too much."
- Forgetting that futures shorts have the same margin and leverage as longs.
@takeaways
- Long profits from rising prices. Short profits from falling prices.
- A long stock position has a limited loss. A short stock position does not.
- In futures, going short needs no borrowing, but the leverage is just as real.
@quiz
? You short a stock at $40. Which outcome costs you the most?
* The stock rises to $95
- The stock falls to $0 :: That is the best possible result for a short: a $40 gain per share.
- The stock stays at $40 :: You would lose only borrowing costs and fees.
> At $95 you are down $55 per share, more than the $40 you sold it for. Losses on a short can exceed the original price.
? Why is it easier to go short in futures than in stocks?
* Nothing has to be borrowed to open the position
- Futures shorts have no margin requirement :: Longs and shorts both post margin.
- Losses on futures shorts are capped by the exchange :: There is no such cap. Price limits pause trading. They do not limit your loss.
> A futures trade creates a contract between two sides, so either side can open first.
@sources sec-101, sec-2021, cme-why
`,
'fnd-bid-ask': `
GOAL: Read a two-sided quote and work out what the spread costs you.
There is never one price. There are two: the highest price a buyer is bidding, and the lowest price a seller is asking. The gap between them is the **spread**.
@visual fnd-book
The number on your chart is usually the **last trade**. It may have been at the bid or at the ask, and it may already be out of date. When you send a market order, you deal with the bid or the ask, not with the last price.
## The spread is a cost
If you buy at the ask and immediately sell at the bid, you lose the spread. That happens on every round trip that uses market orders, whether the trade wins or loses.
| Market | Typical shape of the spread |
| --- | --- |
| ES or NQ during New York hours | Usually very tight, often one tick |
| Large, heavily traded stocks | Often one cent |
| Small stocks | Can be many cents, or a noticeable percentage |
| Options far from the current price | Can be a large share of the option's value |
These are general tendencies. Check the live quote every time.
## Why spreads change
Someone has to stand ready to trade with you, and they charge for the risk. Spreads widen when that risk rises: around news, outside main hours, near the open, and in quiet or fast markets.
@box scenario | A cheap option that is not cheap
An option is quoted 0.40 bid and 0.60 ask. You buy one contract at 0.60, which costs $60. If you change your mind a second later, you can sell it at 0.40 for $40. You are down a third of your money, and the stock has not moved.
@end
@mistakes
- Judging the cost of a trade by commission only.
- Using market orders in products with wide spreads.
- Reading the last price as if it were available to you.
@takeaways
- Buyers who want a fill now pay the ask. Sellers receive the bid.
- The spread is paid on each round trip made with market orders.
- Spreads widen when risk rises or activity drops.
@quiz
? A future is quoted 5,000.00 bid and 5,000.25 ask. You buy at market. Where do you most likely fill?
* 5,000.25
- 5,000.00 :: That is the price buyers are offering. You would receive it when selling.
- 5,000.125, halfway between :: Trades happen at real quotes, and this contract does not trade between ticks.
> Buying immediately means accepting the lowest price a seller is offering, which is the ask.
? Which situation is most likely to widen a spread?
* The seconds around a major economic release
- A busy, calm midday session in a liquid future :: Plenty of participants and low risk usually keep spreads tight.
- Your broker lowering its commission :: Commission is separate from the quotes in the market.
> Liquidity providers face more risk of being wrong around news, so they quote wider or step back.
@sources sec-2021, sec-101, harris
`,
'fnd-orders': `
GOAL: Choose between market, limit, stop and stop-limit orders based on what each one guarantees.
Every order type gives you one thing and takes away another. The trade-off is nearly always **certainty of fill** against **certainty of price**.
| Order | You get | You give up |
| --- | --- | --- |
| Market | A fill, almost always and right away | Control of the price |
| Limit | Your price or better | Certainty that you fill at all |
| Stop | An order that activates only at your level | Control of the price once it activates |
| Stop-limit | A trigger and a price limit | Certainty of getting out |
@visual fnd-order-map
## Stop orders deserve care
A stop order becomes a **market order** when price reaches it. Your stop price is the trigger, not a promise. In a fast market the fill can be worse. That difference is [[fut-slippage|slippage]].
A stop-limit fixes the price problem and creates a new one. If price jumps past your limit, you do not fill, and you are still holding a losing position. For protecting an open trade, most traders accept some slippage in exchange for actually getting out.
@visual fnd-orders-w
@box scenario | Choosing in practice
You want to buy a pullback to 100 while price is at 104. A **buy limit** at 100 waits for you. If you fill, you want protection at 97, so you place a **sell stop** at 97. You plan to take profit at 109 with a **sell limit**. Many platforms let you attach both exits as a bracket, so that when one fills the other is canceled.
@end
@mistakes
- Placing a buy stop below the market or a buy limit above it. One will trigger at once and the other will fill at once.
- Believing a stop guarantees an exit price.
- Leaving a leftover target or stop working after the position is closed. It can open a new trade.
@takeaways
- Market orders prioritize the fill. Limit orders prioritize the price.
- A stop turns into a market order when triggered.
- Stop-limits can leave you in a losing trade when price gaps.
@quiz
? You are long and want to be sure you are out if price falls to 97. Which order fits best?
* A sell stop at 97
- A sell limit at 97 :: With price above 97, that sells immediately at the current price.
- A buy stop at 97 :: Buying adds to your long position. It does not close it.
> A sell stop triggers at 97 and becomes a market order. The fill may be slightly worse than 97, but you are out.
? Price gaps from 100 to 95. Your stop-limit has a stop of 98 and a limit of 97.50. What happens?
* It triggers, but does not fill unless price returns to 97.50
- It fills in full at 97.50, because that is the limit you set on the order :: Nobody is buying at 97.50 when the market is at 95.
- It fills at 95, like a normal stop :: The limit forbids any fill below 97.50.
> The limit protects your price, and here it keeps you in the losing trade.
@sources inv-orders, inv-stops, inv-ordtypes, finra-orders
`,
'fnd-liquidity': `
GOAL: Separate volume from liquidity, and use both to judge how easily you can trade.
**Volume** is how much has traded. **Liquidity** is how easily you can trade now without moving the price. They usually go together, but they are not the same thing.
## Volume counts agreements
If 500 contracts change hands in a minute, volume is 500. Each trade has a buyer and a seller, so volume does not say who "won." A red volume bar simply means the candle closed lower.
What volume does tell you is participation. A useful comparison is **relative volume**: how the current bar compares with recent bars, or with the same time on other days.
@visual fnd-volume
## Liquidity is about what is waiting
A liquid market has many orders resting close to the current price, a tight spread, and new orders that arrive quickly when others are taken. A thin market has few of these, so even modest orders push price around.
High volume does not always mean good liquidity. CME Group's review of March 2020 found that E-mini S&P 500 futures traded far **more** volume than in January while visible depth in the order book fell by about 90%. Markets can be busy and thin at once.
@box note | A second meaning
In ICT and "smart money" material, "liquidity" often means something narrower: stop orders assumed to be resting above highs and below lows. The two meanings are related but different. See [[ict-liquidity|buy-side and sell-side liquidity]].
@end
@mistakes
- Reading green volume as buying and red volume as selling.
- Assuming a breakout must fail because volume was average.
- Trading the same size overnight as during the main session.
@takeaways
- Volume measures what traded. Liquidity measures how easily you can trade.
- Compare volume with a baseline, not with zero.
- Volatile markets can have high volume and poor liquidity together.
@quiz
? A candle closes lower on very high volume. What do you know for sure?
* Many contracts traded, and price ended lower
- More contracts were sold than bought in that candle :: Each contract sold was also bought. The totals are equal.
- Price will keep falling :: Heavy volume can appear in the middle of a move or at its end.
> Volume confirms participation. Direction and what comes next are separate questions.
? Which best describes a liquid market?
* You can trade meaningful size with little effect on price
- Price moves a long way every day and rarely stands still :: That is volatility. A volatile market can be liquid or thin.
- Volume was high yesterday :: Liquidity is about conditions right now.
> Tight spreads and depth near the current price are what make trading size easy.
@sources cme-liq, cme-depth, harris
`,
'fnd-candles': `
GOAL: Read a candle's four prices and describe what happened, without overreading it.
Each candle compresses a period of trading into four numbers: the **open**, **high**, **low** and **close**.
@visual fnd-candle-anatomy
## What the shape describes
- A **long body** means price traveled and kept most of the distance.
- A **long wick** means price went somewhere and came back before the period ended.
- A **small body with wicks on both sides** means both directions were tried and neither held.
@visual fnd-candle-w
## Named patterns
| Name | Shape | Common reading |
| --- | --- | --- |
| Doji | Open and close nearly equal | Indecision |
| Hammer | Small body, long lower wick, after a fall | Lower prices were rejected |
| Shooting star | Small body, long upper wick, after a rise | Higher prices were rejected |
| Engulfing | Body covers the whole previous body | One side took over from the other |
Treat these names as shorthand for a description, not as signals. The same hammer means little in the middle of a range and more at a level where buyers have shown up before. Evidence that candle patterns predict price on their own is weak and inconsistent.
@box fail | The path is missing
A candle hides the order of events. A 5-minute candle with long wicks on both sides may have hit the high first or the low first. If your stop and your target were both inside that candle, the chart alone cannot tell you which came first. This matters a lot when you [[edge-backtest|backtest]].
@end
@mistakes
- Acting before the candle closes. The shape can change completely in the last seconds.
- Trading a pattern without asking where it formed.
- Assuming a green candle means price is above the previous close. It means price closed above its own open.
@takeaways
- A candle shows open, high, low and close for one period.
- Bodies show what held. Wicks show what did not.
- Location and context matter more than the pattern's name.
@quiz
? A candle opens at 50, trades up to 58, down to 49, and closes at 51. What does it look like?
* A small body near the bottom with a long upper wick
- A long body with almost no wicks :: The body runs only from 50 to 51.
- A small body near the top with a long lower wick :: The low is only 1 point below the open. The long excursion was upward.
> Body 50 to 51, upper wick up to 58, lower wick to 49. Higher prices were tried and rejected.
? What can a single candle not show you?
* Whether the high or the low came first
- The highest price that traded :: The top of the upper wick shows that.
- Whether price finished above where it started :: Open and close show that.
> A candle records extremes, not their order. A lower timeframe can reveal the path.
@sources murphy
`,
'fnd-timeframes': `
GOAL: Pick a chart type and timeframe that match your decisions.
A chart is a summary, and every summary leaves something out. Changing the type or timeframe does not change the market. It changes what you can see.
@visual fnd-chart-types
## Timeframes
On a 5-minute chart each candle covers five minutes. Twelve of them make up one hourly candle. Short timeframes show more detail and more noise. Long timeframes show the bigger picture and hide the route.
| Style | Holding time | Charts often used |
| --- | --- | --- |
| Scalping | Seconds to minutes | 1-minute, tick or volume charts |
| Day trading | Minutes to hours, flat by the close | 1, 5 and 15-minute |
| Swing trading | Days to weeks | 1-hour, 4-hour, daily |
| Position trading | Weeks to months | Daily, weekly |
## Charts not based on time
**Tick charts** start a new bar after a set number of trades. **Volume charts** start one after a set number of contracts. Both draw more bars when the market is busy and fewer when it is quiet.
## Using more than one
A common approach is to use a higher timeframe to decide **where** you are interested, and a lower one to decide **when**. Two or three is plenty. With seven open, you will always find one that agrees with you.
@mistakes
- Dropping to a lower timeframe to justify staying in a losing trade.
- Mixing signals: entering on a 1-minute pattern, then managing the trade as if it were a daily swing.
- Assuming a pattern is stronger just because you can see it more clearly.
@takeaways
- Every timeframe shows the same trades, grouped differently.
- Lower timeframes add detail and noise.
- Give each timeframe one job.
@quiz
? How many 5-minute candles make up one 1-hour candle?
* 12
- 5 :: Five 5-minute candles cover 25 minutes.
- 60 :: Sixty 1-minute candles make an hour.
> 60 minutes ÷ 5 minutes = 12 candles.
? A trader enters on the 1-minute chart, then switches to the 4-hour chart once the trade is losing. What is the problem?
* The original reason for the trade no longer guides the exit
- The 4-hour chart shows incorrect prices :: Both charts show the same trades.
- Higher timeframes cannot be used by anyone who day trades :: Many use them for context.
> Changing timeframe to avoid a loss replaces the plan with hope. Decide the exit on the timeframe the idea came from.
@sources murphy
`,
'fnd-structure': `
GOAL: Label swing highs and lows, and recognize when a sequence breaks.
Market structure is the sequence of peaks and valleys on a chart. It is the simplest honest description of what price is doing.
- **Swing high:** a high with lower highs on both sides.
- **Swing low:** a low with higher lows on both sides.
From these you get four labels: higher high (HH), higher low (HL), lower high (LH) and lower low (LL). An **uptrend** makes HHs and HLs. A **downtrend** makes LHs and LLs.
@visual fnd-structure
## You always learn late
A swing low is only confirmed after price has moved up from it. You cannot know in real time that a low is *the* low. Any method that seems to mark turning points perfectly is marking them with hindsight.
## Which swings count?
A 1-minute chart has dozens of tiny swings. Some traders require two or three bars on each side before they count one. The exact number matters less than using the same one every time.
@visual fnd-structure-spot
@box method | Useful, but not precise
Two careful traders can label the same chart differently, because "swing" depends on timeframe and on how many bars you require. Structure is a way to organize what you see. It is not a law.
@end
@mistakes
- Changing which swings count after you are in a trade.
- Treating one break as a guaranteed reversal. Price often moves into a range first.
- Mixing swings from different timeframes in one sequence.
@takeaways
- Uptrend: higher highs and higher lows. Downtrend: the reverse.
- Swing points are confirmed only after the fact.
- Write down your swing definition and keep it fixed.
@quiz
? In an uptrend, which event first breaks the structure?
* Price trades below the most recent higher low
- Price makes a red candle :: Pullbacks happen in every uptrend.
- Price fails to make a new high for a few bars :: That may be a pause. The last higher low is still intact.
> The sequence of higher lows is what defines the uptrend, so losing the latest one breaks it.
? Why can you not identify a swing low the moment it prints?
* It needs higher lows on both sides, including bars that have not formed yet
- Platforms delay the data that retail traders see, so the low always appears a few bars late :: Data speed is not the issue. The definition needs future bars.
- Swing lows only exist on daily charts :: They appear on every timeframe.
> The right-hand side of the swing has not happened yet.
@sources murphy
`,
'fnd-trends': `
GOAL: Tell trending conditions from ranging ones, and match your plan to them.
Markets alternate between **directional movement** and **sideways movement**. Many losing streaks come from using a plan built for one in the other.
@visual fnd-trend-range
## Signs of each
| | Trend | Range |
| --- | --- | --- |
| Structure | HH and HL, or LH and LL | Highs and lows at similar prices |
| Pullbacks | Shallow compared with the pushes | As large as the pushes |
| Breaks of prior highs or lows | Tend to follow through | Tend to come back |
| Good location | After a pullback | Near the edges |
| Poor location | After a long extension | The middle |
## Consolidation and breakouts
A **consolidation** is a tight range, often after a strong move. A **breakout** is when price leaves it. Some breakouts run. Many fail and return to the range. Waiting for a close outside, or for a retest, gives up some of the move in exchange for more evidence. Neither choice is always right.
## Trends exist on every scale at once
The daily chart can be rising while the 5-minute chart falls. That is a normal pullback. "What is the trend?" is only a complete question when you add "on which timeframe?"
@mistakes
- Calling the exact end of a trend because it has "gone too far."
- Buying in the middle of a range because one candle looked strong.
- Forcing a label. "Unclear" is a valid answer, and often a good reason to wait.
@takeaways
- Trends and ranges reward opposite behavior.
- In a range, location near the edges matters most.
- Always attach a timeframe to the word trend.
@quiz
? Price has bounced between 100 and 110 four times and is now at 105. What is the main problem with buying here?
* It is mid-range, so the target is close and the invalidation is far
- Ranges like this one nearly always break downward in the end, so buying is wrong :: Ranges can break either way or continue.
- 105 is resistance :: Reactions happened near 100 and 110, not in the middle.
> A sensible stop is below 100 and the target is near 110: about 5 points of reward for more than 5 of risk.
? The daily chart is in an uptrend and the 5-minute chart is falling. What does this most likely show?
* A pullback inside a larger trend
- One of the charts is wrong :: Both are right. They summarize different spans of time.
- The daily uptrend is over and a decline has begun :: A short-term decline does not break daily structure on its own.
> Short timeframes routinely move against the larger direction.
@sources murphy
`,
'fnd-sr': `
GOAL: Mark support and resistance as zones, and understand why they sometimes work.
**Support** is an area where buying has stopped a decline before. **Resistance** is an area where selling has stopped a rise. Both are areas, not exact lines.
@visual fnd-sr
## Why might a level matter?
There is no force in a price. Reasonable explanations are about people:
- Traders who missed a move wait for the same price again.
- Traders who are trapped plan to exit at breakeven.
- Many people can see the same obvious high, so orders gather there.
- Large participants may still have orders to fill in that area.
None of this is guaranteed, and some reactions are coincidence. If you draw enough lines, price will always be near one of them.
## Drawing levels you can use
1. Start on a higher timeframe and mark only the areas a stranger would notice.
2. Draw a zone that covers the wicks and bodies of the reactions.
3. Prefer places where price left with speed.
4. Delete levels that price has crossed back and forth several times.
@box fail | A level broke. Now what?
Levels break all the time, and some textbooks say more touches make a level stronger while others say each touch weakens it. Both appear in practice. That is why the level is a place to **plan** a trade with a stop, and never a reason to hold without one.
@end
@tool notes | Keep a short list of today's levels and check after the close which ones mattered.
@mistakes
- Drawing twenty levels, then remembering only the one that worked.
- Placing a stop exactly on the line, where normal noise will reach it.
- Expecting the first touch to turn price to the tick.
@takeaways
- Think in zones, not lines.
- Broken resistance can act as support, and the reverse. It often does not.
- A level tells you where to pay attention and where you would be wrong.
@quiz
? Price breaks above resistance, then returns to it from above and holds. What is this called?
* A role reversal
- A fakeout :: A fakeout would fall back below the level and stay there.
- A double top :: That is two similar highs. Here price is already above the old high.
> Old resistance is acting as support.
? What is the strongest reason to draw a zone instead of a line?
* Reactions happen across a small range of prices, not at one exact price
- Zones are wide enough to guarantee a bounce, which a single line cannot do :: Nothing guarantees a bounce.
- Lines only work on daily charts :: Width is about precision, not timeframe.
> Orders are spread across nearby prices, so a zone describes the evidence more honestly.
@sources murphy
`,
'fnd-indicators': `
GOAL: Know what common indicators calculate, so you can decide whether you need them.
An indicator is arithmetic applied to past price or volume. It can make something easier to see. It cannot add information that was not already in the data.
| Indicator | What it calculates | What it helps you see |
| --- | --- | --- |
| Moving average | Average price over recent bars | Direction, smoothed |
| ATR | Average size of recent bars, including gaps | Normal movement |
| RSI | Size of recent up closes against down closes, scaled 0 to 100 | One-sided momentum |
| MACD | Difference between two moving averages | Momentum changes |
| Bollinger Bands | Average plus and minus two standard deviations | Expansion and contraction |
@visual fnd-ma
## Lag is a design choice
To smooth noise you must average, and averaging uses old data. A faster setting reacts sooner and gives more false turns. A slower one gives fewer signals, later. No setting removes this trade-off.
## "Overbought" is not a sell signal
An RSI above 70 means recent gains have been large compared with recent losses. In a strong trend it can stay there for a long time. It describes what happened. It does not schedule a reversal.
@box example | ATR as a sanity check
Suppose the 5-minute ATR on NQ is 25 points. A 5-point stop sits well inside the size of one normal bar, so ordinary movement will probably hit it. ATR does not tell you where to put the stop, but it does tell you when a stop is unrealistic.
@end
## Do you need any?
Many traders use none. If you add one, be able to finish this sentence: "I use this to answer ___." If two indicators answer the same question, you have one opinion shown twice, not confirmation.
@mistakes
- Stacking RSI, MACD and stochastics, then counting their agreement as three confirmations. All use the same prices.
- Adjusting settings until the past looks perfect. That is [[edge-bias|overfitting]].
- Using an indicator you cannot explain.
@takeaways
- Indicators rearrange past data. They do not predict.
- Smoothing always costs you speed.
- Keep one tool per question.
@quiz
? RSI has been above 70 for two hours during a strong uptrend. What does that tell you?
* Recent gains have been much larger than recent losses
- A reversal is due, since prices cannot stay this high for long :: RSI can stay high for as long as the trend lasts.
- The indicator is broken :: This is normal behavior in a trend.
> Overbought is a description of momentum, not a prediction.
? Why does a 50-bar average turn later than a 10-bar average?
* It includes more old prices, which outweigh the newest ones
- It uses closing prices, which arrive later than the prices a short average uses :: Both can use closes. The number of bars is what differs.
- It is recalculated less often :: Both update on every bar.
> Each new price has less influence when more old prices are in the average.
@sources murphy
`,
'fnd-stops': `
GOAL: Place a stop where the idea is wrong and a target where it is likely to be tested.
A **stop loss** closes the trade when it goes against you. A **take profit** closes it at your target. Deciding both before entry is the single habit that separates a plan from a hope.
@visual fnd-plan
## Start with "Where am I wrong?"
Finish this sentence before every trade: "If price reaches ___, my reason for this trade no longer exists." That is your invalidation, and the stop belongs just beyond it.
Compare two approaches:
- "I put my stop 10 points away because 10 points is what I can afford." The market does not know what you can afford.
- "I put my stop below the swing low, then sized down so the loss is affordable." The chart sets the distance, and your size does the adjusting.
## Placing targets
Look for the next area where the other side may act: a prior high, a range edge, a level you marked earlier. If that area is only a short distance away compared with your stop, the trade may not be worth taking.
Some traders scale out, taking part of the position off at a first target. This feels better and lowers variance. It also shrinks your average win. Track it and find out what it does to your results.
## Moving a stop
Moving a stop **closer** reduces risk and can be part of a plan. Moving it **further away** while losing increases risk at the exact moment your idea is failing. Make that one a rule you do not break.
@box fail | Stops are not perfect
A stop can be hit by one quick wick before price goes your way. It can also fill worse than expected in a gap. Both will happen. They are the cost of never taking an unlimited loss.
@end
@tool rules | Create a rule for the most you will lose on one trade, and see whenever a logged trade breaks it.
@mistakes
- Using a mental stop. It tends to disappear when you need it.
- Setting the same stop distance on every trade in every condition.
- Moving to breakeven so early that normal noise takes you out.
@takeaways
- The chart decides the stop. Size makes it affordable.
- Place targets where the other side is likely to act.
- Never move a stop further away.
@quiz
? Your idea is invalid below 97, but a stop at 97 risks more than you allow. What should you do?
* Keep the stop at 97 and trade a smaller size, or skip the trade
- Move the stop up to 99, so that the loss fits inside your limit :: Price can hit 99 while the idea is still valid.
- Trade the planned size without a stop :: That turns a limited loss into an unlimited one.
> Size is the variable you control. The invalidation point comes from the chart.
? What is a reasonable downside of taking partial profits early?
* It reduces your average winning trade
- It always lowers your win rate :: It usually raises the share of trades that end positive.
- It is not allowed when you trade futures contracts :: You can exit part of any position larger than one contract.
> Partials trade a smaller average win for a smoother ride. Whether that helps depends on your numbers.
@sources inv-stops, cme-posrisk
`,
'fnd-rr': `
GOAL: Calculate risk-to-reward and connect it to the win rate it requires.
**Risk** is the distance from entry to stop. **Reward** is the distance from entry to target. If you risk 10 points to make 20, the ratio is 1:2.
## The breakeven win rate
A ratio means nothing on its own. It only tells you how often you need to win.
@visual fnd-rr-be
With 1:2, you break even at 33.3%: one win of +2 pays for two losses of -1. Win 40% of the time and you come out ahead. Win 30% and you slowly lose, despite the "good" ratio.
@box example | Two traders, 100 trades, $100 risk each
**Ana** wins 60% at 1:0.8. Wins: 60 × $80 = $4,800. Losses: 40 × $100 = $4,000. Net **+$800**.
**Ben** wins 35% at 1:2.5. Wins: 35 × $250 = $8,750. Losses: 65 × $100 = $6,500. Net **+$2,250**.
Both are profitable before costs. Ben will also sit through much longer losing streaks. See [[risk-streaks|losing streaks]].
@end
## Planned versus actual
The ratio you plan is not the one you get. If you aim for 1:3 but usually exit at half that, your real ratio is about 1:1.5. Your [[edge-journal|journal]] shows the truth.
@box warn | A far target does not make a trade good
Moving the target further away improves the ratio on paper and lowers the chance of getting there. The ratio is only useful if the target is realistic.
@end
@mistakes
- Rejecting every trade under 1:2 without looking at win rate.
- Using a tiny stop to create a beautiful ratio. It gets hit by noise.
- Ignoring costs, which hurt small targets the most.
@takeaways
- Breakeven win rate = 1 ÷ (1 + reward ÷ risk).
- Win rate and ratio only mean something together.
- Judge yourself on the ratio you realize, not the one you plan.
@quiz
? You risk $150 to make $450. What win rate do you need to break even, before costs?
* 25%
- 33.3% :: That is the breakeven for 1:2.
- 75% :: That is the loss rate you could survive, not the win rate you need.
> The ratio is 1:3, and 1 ÷ (1 + 3) = 25%.
? A strategy wins 70% of the time and has a 1:0.4 ratio. Is it profitable before costs?
* No. It averages about -0.02 per unit risked
- Yes, because 70% is a high win rate :: Win rate alone does not decide it.
- Yes, because any win rate above 50% makes money :: That only holds when wins are at least as large as losses.
> 0.70 × 0.4 = 0.28 won, against 0.30 × 1 = 0.30 lost. Small wins do not cover the losses.
@sources cme-posrisk, harris
`,
'fnd-sizing': `
GOAL: Turn a dollar risk and a stop distance into a position size.
Position sizing answers one question: **how much do I trade so that being wrong costs what I decided?** It matters more than your entry, because it decides whether you are still trading after a bad week.
@visual fnd-size-flow
## The formula
Position size = dollars at risk ÷ (stop distance × value per point).
For stocks, the value per point is $1 per share. Risking $100 with a $0.50 stop gives 200 shares.
@visual fnd-size-w
## How much to risk
Many educators suggest somewhere around 0.5% to 2% of the account per trade. That is a convention, not a law. What matters is surviving a normal bad run. Ten losses in a row at 1% leaves you down about 9.6%. At 10% each, you are down about 65%.
@box scenario | Same dollars, different days
On a calm day your stop is 15 points. On a volatile day it is 45. With $180 of risk on MNQ:
- Calm: $180 ÷ (15 × $2) = 6 contracts.
- Volatile: $180 ÷ (45 × $2) = 2 contracts.
The dollar risk is identical. Trading 6 contracts on the volatile day would have tripled it.
@end
@tool calculator | The futures calculators work out risk, reward and contracts from your own entry, stop and target.
@mistakes
- Choosing size by how confident you feel.
- Rounding up to the next contract.
- Doubling size to win back a loss.
@takeaways
- Decide the dollars, find the stop, then calculate the size.
- When the stop gets wider, the size gets smaller.
- Always round down.
@quiz
? You will risk $300 on NQ, which is worth $20 per point. Your stop is 10 points. How many contracts?
* 1
- 2 :: Two contracts would risk $400, which breaks your limit.
- 30 :: That divides by 10 and leaves out the $20 per point.
> 10 × $20 = $200 per contract. $300 ÷ $200 = 1.5, rounded down to 1.
? The market becomes twice as volatile and your stop needs to be twice as wide. To keep the same dollar risk, you should:
* Trade half the size
- Trade the same size :: Your risk would double.
- Keep the old stop distance :: Normal movement would now hit it far more often.
> Risk = size × stop distance × value. If distance doubles, size must halve.
@sources cme-posrisk, kelly
`,
'fnd-sessions': `
GOAL: Know when major markets are active and what that changes for your trading.
Index futures trade nearly around the clock, but activity follows the working hours of the world's financial centers.
| Session | Approximate New York time | Character |
| --- | --- | --- |
| Asia | 6:00 p.m. to 3:00 a.m. | Often quieter in US index futures |
| London | 3:00 a.m. to 11:30 a.m. | Activity rises, especially in currencies |
| New York | 9:30 a.m. to 4:00 p.m. | Highest volume for US stocks and index futures |
These boundaries are conventions. Different platforms and educators draw them slightly differently, and clock changes in Europe and the US do not happen on the same dates.
@visual fnd-sessions
## RTH and ETH
**Regular trading hours (RTH)** for US stocks are 9:30 a.m. to 4:00 p.m. ET. In futures, everything outside that window is often called **ETH**, extended or electronic trading hours. Your chart setting matters: an RTH-only chart shows an opening gap that a 24-hour chart fills in with overnight trading.
## What changes with the clock
- **The open** brings volume, wide ranges and quick reversals.
- **Midday** is often slower, and breakouts can lack follow-through.
- **The last hour** picks up as funds rebalance and day traders exit.
@box note | Your own best hours
Patterns in the market matter less than patterns in your results. After enough trades, look at your performance by time of day. Many traders find that one or two windows produce most of their losses.
@end
@tool calendar | The Calendar shows market holidays and early closes, so an odd session does not surprise you.
@mistakes
- Using New York-sized expectations overnight.
- Comparing indicators on an RTH chart with someone else's 24-hour chart.
- Holding through the daily maintenance break by accident.
@takeaways
- Liquidity and movement change with the time of day.
- Session boundaries are conventions, so state which ones you use.
- Know whether your chart shows RTH only or the full session.
@quiz
? Two traders see different opening gaps on ES today. What is the most likely reason?
* One uses an RTH chart and the other a full-session chart
- ES has two official opening prices :: The difference comes from chart settings.
- One of the two brokers is reporting false opening data to its users :: Session templates explain it without any error.
> The RTH chart leaves out overnight trades, so it shows a gap that the full-session chart fills.
? When does volume in US index futures usually peak?
* Around the New York stock open and close
- At the start of the Asian session :: US index futures are usually quieter then.
- During the midday hours in New York, around noon :: Midday is often the slowest part of the US session.
> Activity follows the stock market the futures are tied to.
@sources cme-mnq, cme-eq
`,
'fnd-news': `
GOAL: Recognize scheduled events that change market conditions, and choose how to handle them.
Some economic reports can move every market in the same second. The dates are published in advance, so being surprised by one is avoidable.
## The releases traders watch most
| Event | Published by | Usual time (ET) |
| --- | --- | --- |
| CPI (consumer inflation) | Bureau of Labor Statistics | 8:30 a.m. |
| Employment Situation, or "NFP" | Bureau of Labor Statistics | 8:30 a.m. |
| FOMC decision | Federal Reserve | 2:00 p.m., press conference after |
| PPI (producer prices) | Bureau of Labor Statistics | 8:30 a.m. |
| JOLTS (job openings) | Bureau of Labor Statistics | 10:00 a.m. |
@visual fnd-news
## Why reactions look strange
Markets trade on expectations. If everyone already expects a strong number, a strong number is not news. What moves price is the **difference** between the result and what was priced in, plus how traders think the Fed will respond. More in [[macro-surprise|expectations and surprise]].
## Your options
1. **Stand aside.** Close positions and wait for conditions to settle.
2. **Reduce.** Smaller size, wider stop, same dollar risk.
3. **Wait for structure.** Let the first few minutes pass before considering a setup.
All three are reasonable. The unreasonable choice is having no plan and finding out what the event was from your P&L.
@box warn | Stops around news
Spreads widen and depth drops in the seconds around a release. A stop can fill many points away from its level. Your planned risk is a minimum estimate, not a maximum.
@end
@tool calendar | High-impact US releases appear on the Calendar and in the Dashboard's Market Overview.
@mistakes
- Entering just before a release because the chart "looks ready."
- Trading the first spike as if it must continue.
- Forgetting that prop firms may restrict trading around news.
@takeaways
- Major releases are scheduled. Check the calendar every morning.
- Surprise compared with expectations is what moves price.
- Fills are worst when everyone wants out at once.
@quiz
? CPI comes in high, exactly as forecast, and the market barely moves. Why?
* The result was already reflected in prices
- CPI does not usually affect stock index prices :: It is one of the most closely watched releases.
- The exchange paused trading :: Trading continues normally through scheduled releases.
> When a result matches expectations, there is little new information to react to.
? Your stop is 10 points away and CPI is due in one minute. What is your realistic worst case?
* A loss larger than 10 points, because the fill may slip
- Exactly 10 points, because a stop order guarantees the exit price :: A stop becomes a market order and fills at the available price.
- No loss, if you cancel the stop :: Removing the stop removes your protection.
> Thin liquidity around releases makes slippage more likely and larger.
@sources bls-cal, bls-cpi, fed-stmt
`,
'fnd-accounts': `
GOAL: Understand cash and margin accounts, and the current US rules for active traders.
How you hold your account decides how much you can borrow, how quickly you can reuse money, and which rules apply to you.
## Cash and margin
In a **cash account** you trade with settled money. After you sell a US stock, the money settles one business day later. In a **margin account** your broker lends you money against your holdings, you pay interest, and losses can exceed your deposit. You need a margin account to short stocks.
Futures use the word margin differently: it is a deposit, not a loan. See [[fut-margin|margin and leverage]].
## The $25,000 rule is gone
For more than twenty years, US brokers had to label customers as **pattern day traders** if they made four or more day trades in five business days in a margin account. Those customers needed at least $25,000 in equity.
In April 2026 the SEC approved changes to FINRA Rule 4210 that removed the pattern day trader label and its $25,000 minimum. The change took effect on **June 4, 2026**. In its place are intraday margin standards, which look at whether your account holds enough equity for the risk you take during the day.
@box warn | Check with your own broker
Brokers have until **October 20, 2027** to phase in the new standards, and they can set stricter rules of their own. Ask what applies to your account today. Much of the material online still describes the old rule.
@end
## Taxes and records
Different products can be taxed differently, and frequent trading creates a lot of records. Keep your statements, and talk to a qualified tax professional about your situation. This lesson is not tax advice.
@mistakes
- Trading in a cash account with money that has not settled.
- Treating borrowed buying power as if it were your account size.
- Relying on an old article for current rules.
@takeaways
- Cash accounts use settled funds. Margin accounts involve borrowing.
- The pattern day trader rule and $25,000 minimum were eliminated effective June 4, 2026, with a phase-in for brokers.
- Your broker's own rules can be stricter than the regulator's.
@quiz
? What replaced the pattern day trader rule in 2026?
* Intraday margin standards based on the risk in the account
- A higher minimum of $50,000 :: The fixed minimum was removed, not raised.
- A complete ban on day trading in accounts that use margin :: Day trading is still allowed.
> FINRA's amended Rule 4210 checks whether an account has enough equity for its intraday risk, instead of counting day trades.
? Your broker still applies the old limits to your account. What is the most likely explanation?
* Brokers can phase in the change and may keep stricter house rules
- The change applies to futures accounts and not to securities accounts :: FINRA Rule 4210 covers securities margin accounts.
- The rule change was canceled :: It took effect on June 4, 2026.
> Firms have until October 20, 2027 to phase in the new standards.
@sources finra-2610, sec-101
`,
'fnd-mistakes': `
GOAL: Recognize the eight errors that end most new accounts, and the habit that prevents each.
Few accounts fail because of one bad chart read. They fail because small errors repeat, or because one oversized trade does the damage of fifty.
| Mistake | What it looks like | Habit that prevents it |
| --- | --- | --- |
| No plan before entry | "I'll see what it does" | Write entry, stop and target first |
| Trading too big | One loss erases two weeks | Size from dollars at risk |
| Moving the stop away | "Just a bit more room" | A hard stop, placed with the entry |
| Revenge trading | Four trades in ten minutes after a loss | A pause after a set number of losses |
| Overtrading | Trades taken out of boredom | A daily maximum |
| Strategy hopping | A new system every week | A fixed number of trades before judging |
| Adding to losers | "A better average price" | Never add to a losing trade without a tested plan |
| Not keeping records | "I'm about breakeven, I think" | A journal, updated the same day |
## Notice the pattern
Almost none of these are about prediction. They are about behavior under pressure. You can be right half the time and still do well, or right 65% of the time and still go broke.
@box scenario | One rule would have saved the month
Over three weeks a trader makes 40 trades risking $100 each and is up $900. On a Thursday, after two losses, they take one trade at five times normal size with no stop. It costs $1,400. The strategy made money. The exception lost it.
@end
## Where to go from here
You now have the base. The most useful next step is [[risk-recovery|risk management]], because it multiplies the value of everything else. If you plan to trade futures, take [[fut-how|the futures course]] alongside it.
@tool rules | Turn two or three of these habits into Playbook Rules. Tradeprint checks them against the trades you log.
@mistakes
- Trying to fix all eight at once. Pick the one that costs you the most.
- Judging a change after three trades.
@takeaways
- Most early losses come from behavior, not from bad analysis.
- One oversized loss can undo dozens of good trades.
- Rules written in advance beat decisions made under stress.
@quiz
? A trader wins 65% of the time and still loses money overall. What is the most likely cause?
* The average loss is much larger than the average win
- A 65% win rate is below breakeven for every strategy :: It is well above breakeven when wins and losses are similar in size.
- They trade too few markets :: The number of markets does not explain the math.
> A few outsized losses can outweigh many small wins.
? After two losses, you feel a strong urge to make it back on the next trade. Which response is most protective?
* Follow a rule you set earlier, such as stopping after two losses
- Double the size to recover faster :: This is how one bad hour becomes a bad month.
- Switch to a different strategy for the next trade, since this one failed :: That adds an untested variable at the worst time.
> A decision made while calm is better than one made while upset.
@sources cftc-retail, bo2000, barber
`
  });
})();
