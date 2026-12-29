/* =====================================================================
   TRADEPRINT ACADEMY · catalog
   The table of contents: courses, chapters, lessons, sources, glossary.
   Lesson text lives in courses/<course id>.js.

   Lesson:  ['lesson-id', 'Title', 'One-line summary', 'search keywords', kind, minutes, ['old-id']]
     lesson-id  saved with every user's progress. Never change or reuse one.
                Titles, order and chapters can change freely.
     kind       std | conv | meth | model | vend  (see KINDS in academy.js)
     old-id     optional. Lesson IDs this one replaces, so progress carries over.
   ===================================================================== */
(function () {
  'use strict';
  const A = window.TPAcademy;

  // ── card illustrations ───────────────────────────────────────────
  const art = inner => `<svg class="ac-art" viewBox="0 0 320 128" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${inner}</svg>`;
  const C = { a: 'var(--accent)', at: 'var(--accent-text)', u: 'var(--success)', d: 'var(--danger)', w: 'var(--ac-s2)', t: 'var(--ac-s3)', l: 'var(--line-strong)', m: 'var(--text-3)', x: 'var(--text)', en: 'var(--ac-exp-neg)' };
  const cd = (x, o, h, l, c, w = 9) => { const k = c < o ? C.u : C.d; return `<line x1="${x}" x2="${x}" y1="${h}" y2="${l}" stroke="${k}" stroke-width="1.5"/><rect x="${x - w / 2}" y="${Math.min(o, c)}" width="${w}" height="${Math.max(2, Math.abs(c - o))}" rx="1" fill="${k}"/>`; };
  const path = (d, k, w = 2, x = '') => `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
  const box = (x, y, w, h, k, o = 0.18) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${k}" opacity="${o}"/>`;
  const dash = (y, k = C.l, x0 = 0, x1 = 320) => `<line x1="${x0}" x2="${x1}" y1="${y}" y2="${y}" stroke="${k}" stroke-width="1.3" stroke-dasharray="5 4"/>`;
  const seq = (pts, x0 = 20, s = 16) => pts.map((p, i) => cd(x0 + i * s, ...p)).join('');

  const ART = {
    fundamentals: art(dash(34) + dash(98) + seq([[92, 86, 100, 88], [88, 74, 92, 78], [78, 72, 88, 84], [84, 62, 88, 66], [66, 48, 70, 52], [52, 46, 66, 62], [62, 54, 74, 70], [70, 56, 74, 60], [60, 38, 64, 42], [42, 34, 50, 46], [46, 40, 62, 58], [58, 44, 60, 48], [48, 30, 52, 34], [34, 24, 40, 28]], 56, 16)),
    ict: art(box(172, 56, 148, 17, C.a, 0.28) + dash(103, C.m, 20, 142) + seq([[58, 50, 72, 68], [68, 60, 86, 82], [82, 78, 100, 96], [96, 84, 102, 88], [88, 76, 92, 80], [80, 78, 103, 98], [98, 90, 118, 94], [94, 70, 97, 73], [73, 34, 75, 38], [38, 28, 56, 32], [32, 26, 48, 44], [44, 40, 66, 60], [60, 30, 64, 34], [34, 18, 38, 22]], 34, 18)),
    gamma: (() => {
      const v = [[.1, .1, .2, .1, .1, .2, .1], [.2, .3, .3, .4, .5, .6, .7], [.4, .5, .9, .9, .8, .5, .4], [.1, .2, .3, .2, .2, .1, .1], [-.2, -.1, -.2, -.3, -.2, -.1, -.1], [-.5, -.7, -.6, -.4, -.3, -.2, -.2], [-.2, -.3, -.3, -.5, -.6, -.6, -.4]];
      return art(v.map((r, i) => r.map((c, j) => `<rect x="${24 + j * 39}" y="${9 + i * 16}" width="36" height="13.5" rx="2" fill="${c < 0 ? C.en : C.a}" opacity="${0.1 + Math.abs(c) * 0.9}"/>`).join('')).join('') + path('M42 82L81 74L120 60L159 52L198 47L237 40L276 32', C.x, 2.4) + `<rect x="102" y="41" width="36" height="13.5" rx="2" fill="none" stroke="${C.x}" stroke-width="1.6"/>`);
    })(),
    volatility: art(path('M0 44L20 40L38 47L60 38L82 42L104 34L124 40L140 70L152 92L166 80L180 88L200 66L224 58L250 48L276 44L320 34', C.a, 2.2) + path('M0 104L20 106L38 101L60 107L82 104L104 109L124 103L140 60L152 18L166 40L180 30L200 66L224 80L250 94L276 100L320 106', C.w, 2.2) + `<line x1="152" x2="152" y1="0" y2="128" stroke="${C.l}" stroke-dasharray="3 4"/>`),
    options: art(`<line x1="16" x2="304" y1="76" y2="76" stroke="${C.l}" stroke-width="1.3"/>` + `<path d="M182 76L292 14V76Z" fill="${C.u}" opacity=".16"/><path d="M16 76H182L146 98H16Z" fill="${C.d}" opacity=".16"/>` + path('M16 98H146L182 76', C.d, 2.4) + path('M182 76L292 14', C.u, 2.4) + path('M16 97C90 97 130 92 170 72S240 34 292 8', C.a, 2, 'stroke-dasharray="6 5"') + `<circle cx="182" cy="76" r="4.5" fill="${C.x}"/>`),
    futures: art([0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${i % 2 ? 60 : 40}" y="${20 + i * 14}" width="${i % 2 ? 8 : 28}" height="2" fill="${C.l}"/>`).join('') + `<line x1="86" x2="86" y1="14" y2="112" stroke="${C.l}" stroke-width="1.5"/>` + box(106, 28, 92, 72, C.a, 0.9) + box(218, 86, 44, 14, C.t, 1) + `<text x="152" y="62" text-anchor="middle" fill="#fff" font-size="19" font-weight="700" font-family="var(--font-num)">NQ</text><text x="152" y="82" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="500" font-family="var(--font-num)">$20 a point</text><text x="240" y="62" text-anchor="middle" fill="${C.x}" font-size="14" font-weight="600" font-family="var(--font-num)">MNQ</text><text x="240" y="78" text-anchor="middle" fill="var(--text2)" font-size="11.5" font-family="var(--font-num)">$2 a point</text>`),
    propfirm: art(dash(16, C.t) + `<path d="M0 112H52V98H104V84H156V72H320V128H0Z" fill="${C.d}" opacity=".14"/>` + path('M0 112H52V98H104V84H156V72H320', C.d, 2.2) + path('M0 82L26 74L52 64L78 70L104 50L130 58L156 38L182 48L208 42L234 58L260 46L286 34L320 24', C.a, 2.4)),
    risk: art([100, 90, 81, 73, 66, 59, 53, 48].map((v, i) => `<rect x="${26 + i * 17}" y="${116 - v}" width="12" height="${v}" rx="2" fill="${C.en}" opacity="${0.35 + i * 0.09}"/>`).join('') + [100, 99, 98, 97, 96, 95, 94, 93].map((v, i) => `<rect x="${172 + i * 17}" y="${116 - v}" width="12" height="${v}" rx="2" fill="${C.a}" opacity=".85"/>`).join('') + `<line x1="16" x2="306" y1="116" y2="116" stroke="${C.l}"/>`),
    orderflow: art([14, 22, 34, 52, 78, 104, 92, 70, 46, 60, 40, 24, 12].map((v, i) => `<rect x="${306 - v}" y="${6 + i * 9}" width="${v}" height="7" rx="1.5" fill="${C.a}" opacity="${i > 2 && i < 10 ? 0.75 : 0.28}"/>`).join('') + seq([[88, 80, 104, 98], [98, 84, 102, 88], [88, 62, 92, 66], [66, 50, 72, 54], [54, 44, 64, 60], [60, 46, 66, 50], [50, 40, 58, 54], [54, 48, 72, 68], [68, 50, 72, 54]], 26, 19) + path('M18 94C60 92 80 74 110 66S160 58 190 57', C.w, 2)),
    macro: art([0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${22 + i * 41}" y="12" width="35" height="24" rx="3" fill="${i === 3 ? C.a : C.l}" opacity="${i === 3 ? 0.9 : 0.35}"/>`).join('') + `<text x="162" y="29" text-anchor="middle" fill="#fff" font-size="12" font-weight="700" font-family="var(--font-num)">8:30</text><line x1="162" x2="162" y1="38" y2="122" stroke="${C.l}" stroke-dasharray="3 4"/>` + path('M8 88L30 84L52 90L74 86L96 91L118 87L140 90L158 88L164 52L172 108L184 66L198 94L214 72L232 82L254 70L278 64L312 58', C.w, 2.2)),
    strategy: art([[90, 84, 82, 70, 66, 52, 40, 30, 16], [90, 88, 78, 80, 66, 62, 58, 44, 40], [90, 92, 86, 78, 82, 70, 72, 60, 58], [90, 94, 98, 90, 94, 86, 90, 82, 80], [90, 96, 102, 104, 110, 104, 112, 108, 116]].map((p, k) => path(p.map((y, i) => `${i ? 'L' : 'M'}${20 + i * 35} ${y}`).join(''), k === 2 ? C.a : C.at, k === 2 ? 2.8 : 1.4, k === 2 ? '' : 'opacity=".5"')).join('') + dash(90)),
    psychology: art(path('M20 70C52 70 58 28 92 28S132 96 164 96 206 44 236 44 280 66 304 62', C.w, 2.2, 'stroke-dasharray="6 5"') + path('M20 70C80 70 120 64 164 62S250 54 304 50', C.a, 2.8) + `<circle cx="92" cy="28" r="5" fill="${C.w}"/><circle cx="164" cy="96" r="5" fill="${C.w}"/><circle cx="304" cy="50" r="5" fill="${C.a}"/>`)
  };

  // ── sources: key → [publisher, title, link] ──────────────────────
  // Links were opened or returned by a live search in December 2026. Print references have no link.
  Object.assign(A.sources, {
    'inv-orders': ['SEC, Investor.gov', 'Types of Orders', 'https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders'],
    'inv-ordtypes': ['SEC, Investor.gov', 'Investor Bulletin: Understanding Order Types', 'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-14'],
    'inv-stops': ['SEC, Investor.gov', 'Investor Bulletin: Stop, Stop-Limit, and Trailing Stop Orders', 'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-15'],
    'sec-101': ['SEC, Office of Investor Education', 'Trading Basics: Understanding the Different Ways to Buy and Sell Stock (PDF)', 'https://www.sec.gov/investor/alerts/trading101basics.pdf'],
    'sec-2021': ['SEC staff', 'Staff Report on Equity and Options Market Structure Conditions in Early 2021 (PDF)', 'https://www.sec.gov/files/staff-report-equity-options-market-struction-conditions-early-2021.pdf'],
    'finra-orders': ['FINRA', 'Understanding Order Types Can Save Time and Money', 'https://syndication.finra.org/content/understanding-order-types-can-save-time-and-money'],
    'finra-2610': ['FINRA', 'Regulatory Notice 26-10: new intraday margin standards replace the pattern day trader rules (PDF)', 'https://www.finra.org/sites/default/files/2026-04/Regulatory-Notice-26-10.pdf'],
    'finra-options': ['FINRA', 'Options', 'https://www.finra.org/investors/investing/investment-products/options'],
    'cme-mnq': ['CME Group', 'Micro E-mini Nasdaq-100 futures: contract specifications', 'https://www.cmegroup.com/markets/equities/nasdaq/micro-e-mini-nasdaq-100.contractSpecs.html'],
    'cme-mes': ['CME Group', 'Micro E-mini S&P 500 futures: contract specifications', 'https://www.cmegroup.com/markets/equities/sp/micro-e-mini-sandp-500.contractSpecs.html'],
    'cme-eq': ['CME Group', 'S&P 500 and Nasdaq-100 futures overview', 'https://www.cmegroup.com/markets/equities/sp-500-and-nasdaq-100-futures.html'],
    'cme-micro': ['CME Group', 'Micro E-mini Equity Index futures products overview', 'https://www.cmegroup.com/education/courses/micro-e-mini-futures/micro-e-mini-futures-products-overview'],
    'cme-guide': ['CME Group', "A Trader's Guide to Futures (PDF)", 'https://www.cmegroup.com/content/dam/cmegroup/education/files/a-traders-guide-to-futures.pdf'],
    'cme-margin': ['CME Group', "Margin: Know What's Needed", 'https://www.cmegroup.com/education/courses/introduction-to-futures/margin-know-what-is-needed'],
    'cme-posrisk': ['CME Group', 'Position and Risk Management', 'https://www.cmegroup.com/education/courses/things-to-know-before-trading-cme-futures/position-and-risk-management'],
    'cme-why': ['CME Group', 'Why Trade Futures?', 'https://cmegroup.com/why-trade-futures'],
    'cme-hedge': ['CME Group', 'Hedging with E-mini S&P 500 Futures', 'https://cmegroup.com/education/whitepapers/hedging-with-e-mini-sp-500-future.html'],
    'cme-liq': ['CME Group', 'Assessing liquidity: is book depth a sufficient measure?', 'https://www.cmegroup.com/education/articles-and-reports/assessing-liquidity'],
    'cme-depth': ['CME Group', 'Reassessing Liquidity: Beyond Order Book Depth', 'https://www.cmegroup.com/articles/2025/reassessing-liquidity-beyond-order-book-depth.html'],
    'cme-tca': ['CME Group', 'Transaction costs and VWAP execution in futures (PDF)', 'https://cmegroup.com/education/files/TCA-4.pdf'],
    'cboe-method': ['Cboe', 'Volatility Index Methodology: Cboe Volatility Index (PDF)', 'https://cdn.cboe.com/resources/indices/Volatility_Index_Methodology_Cboe_Volatility_Index.pdf'],
    'cboe-faq': ['Cboe', 'VIX FAQ', 'https://www.cboe.com/tradable_products/vix/faqs'],
    'cboe-vix1d': ['Cboe', 'What the VIX and VIX1D Indices Attempt to Measure and How They Differ', 'https://www.cboe.com/insights/posts/what-the-vix-and-vix-1-d-indices-attempt-to-measure-and-how-they-differ'],
    'cboe-back': ['Cboe', 'Is VIX Backwardation Necessarily a Sign of a Future Down Market?', 'https://www.cboe.com/insights/posts/inside-volatility-trading-is-vix-backwardation-necessarily-a-sign-of-a-future-down-market'],
    'cboe-settle': ['Cboe Futures Exchange', 'VIX derivatives: settlement information and FAQ', 'https://cfe.cboe.com/cfe-products/vx-cboe-volatility-index-vix-futures/settlement-information-for-vix-derivatives'],
    'cboe-vvix': ['Cboe', 'VVIX Index dashboard', 'https://www.cboe.com/us/indices/dashboard/vvix/'],
    'cboe-0dte': ['Cboe', 'Much Ado About 0DTEs: Evaluating the Market Impact of SPX 0DTE Options', 'https://www.cboe.com/insights/posts/volatility-insights-evaluating-the-market-impact-of-spx-0-dte-options/'],
    'cboe-0dte2': ['Cboe', '0DTEs Decoded: Positioning, Trends, and Market Impact', 'https://www.cboe.com/insights/posts/0-dt-es-decoded-positioning-trends-and-market-impact/'],
    'occ-odd': ['The Options Clearing Corporation', 'Characteristics and Risks of Standardized Options (PDF)', 'https://www.theocc.com/getcontentasset/a151a9ae-d784-4a15-bdeb-23a029f50b70/dfc3d011-8f63-43f6-9ed8-4b444333a1d0/riskstoc.pdf'],
    'oic-overview': ['Options Industry Council', 'Options Overview for Investors (PDF)', 'https://www.optionseducation.org/getcontentasset/8d382efb-64ba-431f-9b87-b7fc9b0916bf/50c2bc4c-a8ff-46ba-95c2-0e74752d147f/oic-options-overview-for-investors-final.pdf'],
    'oic-greeks': ['Options Industry Council', 'Understanding Option Greeks and Their Roles in Pricing and Risk', 'https://www.optionseducation.org/news/march-webinar-key-takeaways-understanding-options-greeks-and-their-role-in-pricing-and-risk'],
    'oic-together': ['Options Industry Council', 'Putting It All Together: how the Greeks interact', 'https://www.optionseducation.org/advancedconcepts/putting-it-all-together'],
    'oic-vega': ['Options Industry Council', 'Vega', 'https://www.optionseducation.org/advancedconcepts/vega'],
    'oic-16': ['Options Industry Council', 'The Rule of 16 and the 0DTE Risk Profile', 'https://www.optionseducation.org/news/may-keytakeaways'],
    'oic-hedge': ['Options Industry Council', 'Options Pricing, Greeks, and Market Dynamics: FAQ', 'https://www.optionseducation.org/news/march-office-hours-faqs-option-pricing-greeks-and-market-dynamics'],
    'oic-crush': ['Options Industry Council', 'Volatility Crush, Assignment Risk and Vertical Spreads: FAQ', 'https://www.optionseducation.org/news/september-office-hours-faqs-volatility-crush,-assignment-risk-and-vertical-spreads'],
    'oic-exercise': ['Options Industry Council', 'Options Exercise FAQ', 'https://www.optionseducation.org/referencelibrary/faq/options-exercise'],
    'oic-assign': ['Options Industry Council', 'Options Assignment FAQ', 'https://www.optionseducation.org/referencelibrary/faq/options-assignment'],
    'oic-early': ['Options Industry Council', 'Exercising Options', 'https://www.optionseducation.org/optionsoverview/exercising-options'],
    'ict-yt': ['Michael J. Huddleston', 'The Inner Circle Trader: official YouTube channel (free lectures)', 'https://www.youtube.com/@InnerCircleTrader'],
    'sky-home': ['Skylit.AI', 'Official website', 'https://www.skylit.ai/'],
    'sky-read': ['Skylit.AI (vendor)', 'Reading Heatseeker Maps: King Nodes, Gatekeepers, Floors, and Ceilings', 'https://www.skylit.ai/learn/reading-heatseeker'],
    'sky-guide': ['Skylit.AI (vendor)', 'Heatseeker field guide and glossary', 'https://www.skylit.ai/docs/guides/heatseeker'],
    'sky-life': ['Skylit.AI (vendor)', 'Node lifecycle', 'https://www.skylit.ai/learn/node-lifecycle'],
    'sg-gex': ['SpotGamma (vendor)', 'Gamma Exposure (GEX)', 'https://spotgamma.com/gamma-exposure-gex/'],
    'sg-call': ['SpotGamma (vendor)', 'Call Wall: What It Is', 'https://support.spotgamma.com/hc/en-us/articles/15297391724179-Call-Wall-What-It-Is-and-How-SpotGamma-Uses-It'],
    'sg-levels': ['SpotGamma (vendor)', 'Options Key Levels Explained', 'https://spotgamma.com/options-key-levels-explained/'],
    'balt': ['Journal of Financial Economics, 2021', 'Baltussen, Da, Lammers and Martens: Hedging demand and market intraday momentum (PDF)', 'https://www3.nd.edu/~zda/intramom.pdf'],
    'top-tc': ['Topstep (one firm, as an example)', 'Trading Combine parameters', 'https://help.topstep.com/en/articles/8284197-trading-combine-parameters'],
    'top-xfa': ['Topstep (one firm, as an example)', 'Express Funded Account rules', 'https://www.topstep.com/express-funded-account-rules'],
    'top-live': ['Topstep (one firm, as an example)', 'Live Funded Account rules', 'https://www.topstep.com/live-funded-account-rules'],
    'top-what': ['Topstep (one firm, as an example)', 'What are prop trading firms and how does a prop firm work?', 'https://www.topstep.com/blog/what-are-prop-trading-firms'],
    'cftc-ny': ['CFTC', 'Customer Advisory noting that most retail self-directed futures traders lose money (PDF)', 'https://cftc.gov/sites/default/files/2024/12/NewYear.pdf'],
    'cftc-retail': ['CFTC, Office of the Chief Economist', 'Ferko, Mixon and Onur: Retail Traders in Futures Markets (PDF)', 'https://www.cftc.gov/sites/default/files/2024-11/Retail_Traders_Futures_V2_new_ada.pdf'],
    'cftc-lev': ['CFTC', 'Eight Things You Should Know Before Trading Forex: leverage and margin', 'https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/CustomerAdvisory_MustKnowForex.html'],
    'chague': ['Chague, De-Losso and Giovannetti, FGV working paper', 'Day trading for a living?', 'https://ideas.repec.org/p/fgv/eesptd/525.html'],
    'barber': ['Barber, Lee, Liu and Odean', 'The Cross-Section of Speculator Skill: Evidence from Day Trading (PDF)', 'https://faculty.haas.berkeley.edu/odean/papers/day%20traders/Day%20Trading%20Skill%20110523.pdf'],
    'bailey': ['Bailey, Borwein, López de Prado and Zhu, 2014', 'Pseudo-Mathematics and Financial Charlatanism: The Effects of Backtest Overfitting', 'https://scholarworks.wmich.edu/math_pubs/40/'],
    'bailey2': ['Significance, Royal Statistical Society, 2021', 'Bailey and López de Prado: How "Backtest Overfitting" in Finance Leads to False Discoveries', 'https://academic.oup.com/jrssig/article/18/6/22/7038278'],
    'bls-cal': ['U.S. Bureau of Labor Statistics', 'Schedule of economic releases', 'https://www.bls.gov/schedule/'],
    'bls-cpi': ['U.S. Bureau of Labor Statistics', 'Consumer Price Index home page', 'https://www.bls.gov/cpi/'],
    'bls-ppi': ['U.S. Bureau of Labor Statistics', 'Producer Price Index release schedule', 'https://www.bls.gov/schedule/news_release/ppi.htm'],
    'fed-stmt': ['Federal Reserve', 'Example FOMC statement, released at 2:00 p.m. ET', 'https://www.federalreserve.gov/newsevents/pressreleases/monetary20260128a.htm'],
    'fed-press': ['Federal Reserve', "Example transcript of the Chair's press conference (PDF)", 'https://www.federalreserve.gov/mediacenter/files/FOMCpresconf20260318.pdf'],
    'harris': ['Book', 'Larry Harris, Trading and Exchanges: Market Microstructure for Practitioners. Oxford University Press, 2003'],
    'hull': ['Book', 'John C. Hull, Options, Futures, and Other Derivatives. Pearson'],
    'murphy': ['Book', 'John J. Murphy, Technical Analysis of the Financial Markets. New York Institute of Finance, 1999'],
    'dalton': ['Book', 'James Dalton, Eric Jones and Robert Dalton, Mind Over Markets: Power Trading with Market Generated Information'],
    'bs73': ['Paper', 'Black and Scholes, The Pricing of Options and Corporate Liabilities. Journal of Political Economy, 1973'],
    'kelly': ['Paper', 'J. L. Kelly Jr., A New Interpretation of Information Rate. Bell System Technical Journal, 1956'],
    'kt79': ['Paper', 'Kahneman and Tversky, Prospect Theory: An Analysis of Decision under Risk. Econometrica, 1979'],
    'odean98': ['Paper', 'Terrance Odean, Are Investors Reluctant to Realize Their Losses? Journal of Finance, 1998'],
    'bo2000': ['Paper', 'Barber and Odean, Trading Is Hazardous to Your Wealth. Journal of Finance, 2000'],
    'kahneman': ['Book', 'Daniel Kahneman, Thinking, Fast and Slow. Farrar, Straus and Giroux, 2011']
  });

  // ── beginner ─────────────────────────────────────────────────────
  A.course({
    id: 'fundamentals', title: 'Trading Fundamentals', level: 'Beginner', art: ART.fundamentals,
    desc: 'Everything a complete beginner needs: how markets work, how to read a chart, and how to plan a trade before you place it.',
    learn: ['How prices form and who is on the other side of your trade', 'Reading candles, structure, trends and levels', 'Choosing the right order type for the job', 'Placing a stop, setting a target and sizing the position', 'The mistakes that end most new accounts'],
    next: ['futures', 'risk', 'psychology'],
    chapters: [
      ['how-markets-work', 'How markets work', [
        ['fnd-markets', 'How financial markets work', 'What an exchange does, why prices move, and who you trade against', 'exchange broker market maker participants price discovery', 'std', 4],
        ['fnd-instruments', 'Stocks, futures, options and indices', 'Four things you can see on a chart, and what you actually own in each', 'instruments shares etf index contract asset types', 'std', 4],
        ['fnd-long-short', 'Long and short positions', 'How traders profit from rising and falling prices, and how the risks differ', 'buy sell short selling bearish bullish', 'std', 3],
        ['fnd-bid-ask', 'Bid, ask and spread', 'Why there are always two prices, and what crossing between them costs', 'offer quote spread cost inside market', 'std', 4],
        ['fnd-orders', 'Market, limit and stop orders', 'What each order guarantees, and what it does not', 'order types stop limit market order fill execution', 'std', 5],
        ['fnd-liquidity', 'Volume and liquidity', 'How much is trading, how much is waiting, and why both matter', 'volume depth slippage relative volume', 'std', 3]
      ]],
      ['reading-charts', 'Reading a chart', [
        ['fnd-candles', 'Candlestick anatomy', 'Open, high, low and close, and what the shape can and cannot tell you', 'candle wick body ohlc doji engulfing hammer', 'conv', 5],
        ['fnd-timeframes', 'Chart types and timeframes', 'The same hour of trading, drawn three ways', 'line chart bar chart tick chart 1 minute 5 minute daily timeframe', 'conv', 3],
        ['fnd-structure', 'Market structure', 'Swing highs, swing lows and the pattern they form', 'higher high higher low lower high lower low swing structure hh hl lh ll', 'conv', 5],
        ['fnd-trends', 'Trends and consolidation', 'Telling a trending market from a ranging one, and why it changes your plan', 'trend range consolidation breakout sideways chop', 'conv', 3],
        ['fnd-sr', 'Support and resistance', 'Why some prices attract reactions, and how to draw them without fooling yourself', 'support resistance levels zones role reversal', 'conv', 3],
        ['fnd-indicators', 'Indicators: what they can add', 'Moving averages, RSI and friends are arithmetic on past price', 'moving average ema rsi macd atr indicator technical analysis', 'conv', 4]
      ]],
      ['planning-trades', 'Planning a trade', [
        ['fnd-stops', 'Stop losses and take profits', 'Deciding where you are wrong before you are in the trade', 'stop loss target take profit exit invalidation', 'conv', 4],
        ['fnd-rr', 'Risk-to-reward ratios', 'What a 1:2 trade means, and the win rate it needs', 'risk reward rr r multiple breakeven win rate', 'std', 3],
        ['fnd-sizing', 'Position sizing', 'The step that turns a chart idea into a controlled risk', 'position size contracts shares risk per trade calculator', 'std', 4],
        ['fnd-sessions', 'Trading sessions', 'Asia, London and New York, and when volume usually shows up', 'asia london new york rth eth overnight session hours', 'conv', 3],
        ['fnd-news', 'Economic news and volatility', 'Scheduled events that can move everything at once', 'cpi nfp fomc news calendar volatility red folder', 'std', 3],
        ['fnd-accounts', 'Accounts, margin and the rules', 'Cash and margin accounts, and the 2026 change to day trading rules', 'pdt pattern day trader 25000 margin cash account settlement finra', 'std', 3],
        ['fnd-mistakes', 'Common beginner mistakes', 'Eight ways new traders lose money, and the habit that prevents each', 'mistakes beginner overtrading revenge moving stop', 'conv', 3]
      ]]
    ]
  });

  A.course({
    id: 'futures', title: 'Futures Trading', level: 'Beginner', art: ART.futures,
    desc: 'How futures contracts work, what a point is worth, and how to manage leverage in NQ, ES, MNQ, MES and other markets.',
    learn: ['Reading a contract specification without guessing', 'Turning points and ticks into dollars', 'Choosing between E-mini and Micro contracts', 'What margin is, and what it is not', 'Handling expiration, rollover and session breaks'],
    next: ['risk', 'propfirm', 'orderflow'],
    chapters: [
      ['the-contract', 'The contract', [
        ['fut-how', 'How futures contracts work', 'An agreement on price today for a date in the future, settled every day', 'futures contract mark to market clearing settlement basis', 'std', 4],
        ['fut-specs', 'Contract specifications', 'The one page that answers most futures questions', 'contract spec multiplier tick symbol month code product code', 'std', 3],
        ['fut-ticks', 'Points, ticks and tick values', 'The arithmetic behind every futures trade', 'tick size tick value point value dollars per point', 'std', 3],
        ['fut-micro', 'E-mini and Micro E-mini', 'Same market, one tenth of the size', 'micro emini mes mnq size one tenth', 'std', 3],
        ['fut-markets', 'NQ, ES and other common contracts', 'How the major contracts differ in size, speed and personality', 'nq es ym rty gc cl mgc mcl zb gold crude oil dow russell', 'std', 3]
      ]],
      ['mechanics', 'Margin, time and expiration', [
        ['fut-margin', 'Margin and leverage', 'Margin is a deposit against losses. It is not the most you can lose', 'initial margin maintenance margin day trading margin leverage notional margin call', 'std', 3],
        ['fut-roll', 'Expiration and rollover', 'Why your chart changes contracts four times a year', 'expiration rollover quarterly triple witching front month back month roll', 'std', 4],
        ['fut-hours', 'Sessions, market hours and holidays', 'Nearly 24 hours a day, but not evenly', 'globex rth eth hours holiday early close maintenance break', 'std', 3]
      ]],
      ['trading-them', 'Trading them responsibly', [
        ['fut-pnl', 'Calculating futures P&L', 'Gross, fees and net, long and short', 'profit loss pnl calculation gross net', 'std', 4],
        ['fut-sizing', 'Position sizing in futures', 'Whole contracts, fixed point values and rounding down', 'position sizing contracts risk stop points', 'std', 4],
        ['fut-costs', 'Commissions and fees', 'What a round trip costs, and how small costs compound', 'commission exchange fee nfa clearing round turn cost', 'std', 3],
        ['fut-slippage', 'Slippage and liquidity', 'Why your stop does not always fill at your stop', 'slippage stop fill liquidity gap thin market', 'std', 3],
        ['fut-risk', 'Managing futures risk', 'Leverage, gaps, price limits and a daily line in the sand', 'risk management price limits circuit breaker overnight gap limit up limit down', 'std', 4]
      ]]
    ]
  });

  A.course({
    id: 'psychology', title: 'Trading Psychology and Discipline', level: 'Beginner', art: ART.psychology,
    desc: 'Why smart people break their own rules, what the research says, and how to build a process that holds up on bad days.',
    learn: ['Recognizing the biases that show up in your own trade history', 'Handling FOMO, revenge trading and overconfidence', 'Judging decisions separately from outcomes', 'Building routines and rules that need less willpower'],
    next: ['risk', 'strategy'],
    chapters: [
      ['why-we-break-rules', 'Why we break our own rules', [
        ['psy-decisions', 'Good decisions, bad outcomes', 'Why one trade tells you almost nothing', 'process outcome resulting randomness variance', 'std', 3],
        ['psy-loss', 'Loss aversion and the disposition effect', 'Why winners get cut and losers get held', 'loss aversion prospect theory disposition effect cutting winners', 'std', 4],
        ['psy-fomo', 'FOMO and revenge trading', 'Two urges that feel different and cost the same', 'fomo revenge trading chasing tilt impulse', 'conv', 3],
        ['psy-over', 'Overconfidence and overtrading', 'What a winning streak does to your size and your standards', 'overconfidence overtrading winning streak confirmation bias', 'std', 3]
      ]],
      ['building-discipline', 'Building discipline that lasts', [
        ['psy-process', 'Process goals and if-then rules', 'Replacing willpower with decisions made in advance', 'process goals rules discipline habit implementation', 'conv', 3],
        ['psy-routine', 'Routines before, during and after', 'A trading day with a beginning and an end', 'routine checklist premarket preparation shutdown', 'conv', 3],
        ['psy-drawdown', 'Getting through a drawdown', 'A plan for the stretch every trader goes through', 'drawdown losing streak confidence break reduce size', 'conv', 4]
      ]]
    ]
  });

  // ── intermediate ─────────────────────────────────────────────────
  A.course({
    id: 'risk', title: 'Risk Management', level: 'Intermediate', art: ART.risk,
    desc: 'The math of staying in the game: R multiples, expectancy, losing streaks, sizing methods and limits that protect you from yourself.',
    learn: ['Why losses and gains are not symmetrical', 'Measuring every trade in R', 'Estimating the losing streaks your numbers imply', 'Choosing a sizing method you can defend', 'Writing a one-page risk plan'],
    next: ['strategy', 'propfirm'],
    chapters: [
      ['the-math', 'The math of losing', [
        ['risk-recovery', 'Why losses are not symmetrical', 'A 50% loss needs a 100% gain', 'drawdown recovery breakeven percentage compounding', 'std', 4],
        ['risk-r', 'Thinking in R', 'One unit that makes every trade comparable', 'r multiple risk unit normalize', 'conv', 3],
        ['risk-expectancy', 'Expectancy', 'What your average trade is worth', 'expectancy edge win rate average win average loss profit factor', 'std', 4],
        ['risk-streaks', 'Losing streaks and risk of ruin', 'Bad runs are normal. Plan for the length you should expect', 'losing streak risk of ruin variance probability', 'std', 5]
      ]],
      ['controls', 'Controls that work', [
        ['risk-sizing', 'Sizing methods compared', 'Fixed dollar, fixed percentage, volatility-based and Kelly', 'fixed fractional kelly atr volatility position sizing method', 'std', 4],
        ['risk-correlation', 'Correlation and hidden concentration', 'Three positions can be one bet', 'correlation concentration nq es exposure diversification', 'std', 3],
        ['risk-limits', 'Daily and weekly loss limits', 'Deciding when to stop while you are still calm', 'daily loss limit max trades circuit breaker stop trading', 'conv', 3],
        ['risk-plan', 'Writing your risk plan', 'One page that answers every risk question before the open', 'risk plan rules template checklist', 'conv', 3]
      ]]
    ]
  });

  A.course({
    id: 'options', title: 'Options Trading', level: 'Intermediate', art: ART.options,
    desc: 'From your first call option to spreads, Greeks and assignment, with interactive payoff and pricing tools throughout.',
    learn: ['What a call and a put give each side', 'Why an option can lose value when you are right on direction', 'Using the Greeks as a risk dashboard', 'Reading an options chain', 'Building spreads with a known maximum loss'],
    next: ['gamma', 'volatility'],
    chapters: [
      ['basics', 'The basics', [
        ['opt-calls-puts', 'Calls and puts', 'Rights for the buyer, obligations for the seller', 'call put right obligation buyer seller writer', 'std', 5],
        ['opt-strike', 'Strike prices and premiums', 'The two numbers on every option trade', 'strike premium multiplier 100 shares breakeven', 'std', 3],
        ['opt-value', 'Intrinsic and extrinsic value', 'What an option is worth now, and what you pay for possibility', 'intrinsic extrinsic time value', 'std', 3],
        ['opt-expiration', 'Expiration dates', 'Weeklies, monthlies, LEAPS and the settlement details people miss', 'expiration weekly monthly leaps am pm settlement american european', 'std', 3],
        ['opt-moneyness', 'ITM, ATM and OTM', 'Where price sits relative to the strike', 'in the money at the money out of the money moneyness', 'std', 3]
      ]],
      ['greeks', 'The Greeks', [
        ['opt-delta', 'Delta', 'How much the option moves when the stock moves', 'delta directional exposure hedge ratio share equivalent', 'model', 4],
        ['opt-gamma', 'Gamma', 'How fast delta itself changes', 'gamma acceleration convexity', 'model', 3],
        ['opt-theta', 'Theta', 'What the passage of a day costs', 'theta time decay', 'model', 3],
        ['opt-vega', 'Vega', 'Sensitivity to implied volatility', 'vega implied volatility sensitivity', 'model', 3],
        ['opt-rho', 'Rho, and using the Greeks together', 'Interest rates, and why no Greek works alone', 'rho interest rates greeks combined', 'model', 3]
      ]],
      ['volatility-and-data', 'Volatility and market data', [
        ['opt-iv', 'Implied volatility', 'The one pricing input nobody can look up', 'implied volatility iv rank skew smile', 'model', 3],
        ['opt-crush', 'IV crush', 'Right on direction, wrong on the trade', 'iv crush earnings volatility collapse event', 'std', 4],
        ['opt-oi', 'Open interest and volume', 'Contracts that exist versus contracts that traded today', 'open interest volume positioning', 'std', 3],
        ['opt-chain', 'Reading an options chain', 'Finding what matters in a wall of numbers', 'option chain bid ask strikes table', 'std', 3],
        ['opt-liquidity', 'Liquidity and execution risk', 'Wide spreads can cost more than being wrong', 'bid ask spread liquidity limit order mid price', 'std', 3]
      ]],
      ['obligations', 'Expiration and obligations', [
        ['opt-assignment', 'Exercise and assignment', 'What happens when the contract is used', 'assignment exercise early exercise dividend pin risk', 'std', 4],
        ['opt-0dte', '0DTE options', 'Same-day expiration: maximum gamma, minimum time', '0dte zero days to expiration same day spx', 'std', 4]
      ]],
      ['strategies', 'Strategies and risk', [
        ['opt-verticals', 'Vertical spreads', 'Trading some of the upside for a lower, defined risk', 'vertical spread debit credit bull call bear put', 'std', 4],
        ['opt-multi', 'Straddles, condors and other structures', 'Trading size of movement instead of direction', 'straddle strangle iron condor calendar butterfly covered call', 'std', 5],
        ['opt-risk', 'Options risk management', 'Sizing by maximum loss, and the losses that surprise people', 'options risk max loss undefined risk sizing', 'std', 3]
      ]]
    ]
  });

  A.course({
    id: 'volatility', title: 'Volatility and the VIX', level: 'Intermediate', art: ART.volatility,
    desc: 'What volatility is, how the VIX is built, what its futures curve says, and why it is a poor crystal ball.',
    learn: ['The difference between implied and realized volatility', 'Converting the VIX into an expected daily range', 'Reading contango and backwardation', 'Why VIX products do not track the VIX', 'Using volatility to adjust size and expectations'],
    next: ['gamma', 'options'],
    chapters: [
      ['foundations', 'Foundations', [
        ['vix-vol', 'What volatility is', 'The size of moves, not their direction', 'volatility standard deviation range annualized', 'std', 3],
        ['vix-iv-rv', 'Implied versus realized volatility', 'What the market expected against what it delivered', 'implied realized historical volatility risk premium', 'std', 3],
        ['vix-measures', 'What the VIX measures', 'Thirty days of expected S&P 500 movement, in one number', 'vix cboe 30 day expected move rule of 16', 'std', 4],
        ['vix-calc', 'How the VIX is calculated', 'A basket of options, blended to a constant 30 days', 'vix calculation methodology variance spx options strip', 'std', 4]
      ]],
      ['vix-and-stocks', 'The VIX and the stock market', [
        ['vix-equity', 'Volatility and equity markets', 'Why the two usually move in opposite directions', 'correlation leverage effect inverse spx vix', 'std', 3],
        ['vix-spikes', 'VIX spikes and sentiment', 'What a spike says about demand for protection', 'fear gauge spike panic sentiment mean reversion', 'std', 3],
        ['vix-cycles', 'Contraction and expansion', 'Quiet follows quiet, until it does not', 'volatility clustering compression expansion squeeze', 'conv', 3]
      ]],
      ['term-structure', 'Term structure and products', [
        ['vix-term', 'The VIX term structure', 'One volatility for each date', 'term structure curve vix futures vix1d vix9d vix3m', 'std', 3],
        ['vix-contango', 'Contango and backwardation', 'Two shapes of the curve and what each implies', 'contango backwardation roll yield inversion', 'std', 3],
        ['vix-products', 'VIX futures and volatility products', 'You cannot buy the VIX, and what you can buy behaves differently', 'vx futures vxx uvxy svix etp leveraged roll decay', 'std', 4]
      ]],
      ['using-it', 'Using volatility', [
        ['vix-using', 'Volatility in your daily analysis', 'Adjusting stops, size and targets to the environment', 'position size stops expected range regime', 'conv', 3],
        ['vix-limits', 'What the VIX cannot tell you', 'Why it is a poor directional signal', 'limitations directional indicator myth contrarian', 'std', 3]
      ]]
    ]
  });

  A.course({
    id: 'propfirm', title: 'Prop Firm Trading', level: 'Intermediate', art: ART.propfirm,
    desc: 'How evaluations, drawdown rules and payouts really work, with side-by-side drawdown simulations you can test.',
    long: 'How evaluations, drawdown rules and payouts really work, and how to judge whether a program is worth its fees. Interactive drawdown simulations show the same trades under different rules.',
    notice: 'Every firm writes its own rules, and firms change them often. This course explains how each type of rule works, using invented examples. It does not describe or recommend any particular firm. Read your own agreement before you trade.',
    learn: ['What you are actually buying when you pay for an evaluation', 'How static, end-of-day and intraday drawdown differ', 'Planning around consistency rules and payout requirements', 'Working out whether a program makes financial sense for you', 'Running several accounts without multiplying your mistakes'],
    next: ['risk', 'futures'],
    chapters: [
      ['the-business', 'The business model', [
        ['prop-how', 'How prop firms and evaluations work', 'What the firm sells, what you get, and how each side makes money', 'prop firm evaluation challenge combine business model', 'std', 3],
        ['prop-stages', 'Evaluation and funded accounts', 'Two stages with different goals and often different rules', 'evaluation funded stage rules pass', 'conv', 3],
        ['prop-sim-live', 'Simulated funded and live funded', '"Funded" does not always mean real orders in a real market', 'simulated live funded real capital sim funded', 'conv', 3],
        ['prop-fees', 'Evaluation, activation and other fees', 'Adding up the full price of a payout', 'fees activation monthly subscription reset data fee cost', 'std', 3]
      ]],
      ['the-rules', 'The rules', [
        ['prop-target', 'Profit targets', 'How the target and the drawdown work together', 'profit target drawdown ratio pass', 'std', 4],
        ['prop-maxdd', 'Maximum drawdown', 'The number that actually defines the account', 'maximum loss limit max drawdown account size', 'std', 3],
        ['prop-trailing', 'Trailing versus static drawdown', 'A floor that follows you, or one that stays put', 'trailing drawdown static drawdown floor lock', 'std', 4],
        ['prop-intraday', 'Intraday versus end-of-day drawdown', 'Same trades, different result', 'intraday trailing end of day eod unrealized peak', 'std', 5],
        ['prop-dll', 'Daily loss limits', 'Soft breaches, hard breaches and your own tighter limit', 'daily loss limit dll soft breach hard breach', 'std', 3],
        ['prop-consistency', 'Consistency rules', 'Why your best day can delay your payout', 'consistency rule best day percentage', 'std', 4],
        ['prop-payouts', 'Minimum days and payout requirements', 'What has to be true before money moves', 'payout minimum trading days buffer winning days split cap', 'std', 3]
      ]],
      ['trading-the-account', 'Trading the account', [
        ['prop-fail', 'Why evaluations are failed', 'The patterns behind most blown accounts', 'fail evaluation blown account mistakes oversize', 'conv', 3],
        ['prop-resets', 'Resets and the real cost of passing', 'The arithmetic most traders skip', 'reset retry expected cost probability', 'std', 3],
        ['prop-multi', 'Managing multiple accounts', 'Copy trading multiplies everything, including errors', 'multiple accounts copy trading group correlated', 'conv', 3],
        ['prop-diligence', 'Choosing a firm carefully', 'Questions to answer before you pay', 'due diligence scam trustworthy terms cftc nfa', 'conv', 3]
      ]]
    ]
  });

  A.course({
    id: 'macro', title: 'Economic News and Macro', level: 'Intermediate', art: ART.macro,
    desc: 'The reports and decisions that move index futures, why the reaction is often not what the headline suggests, and how to plan around them.',
    learn: ['Which releases matter and when they come out', 'Reading CPI, jobs and growth data without a finance degree', 'Why surprise matters more than good or bad', 'How rates, the dollar and stocks connect', 'A simple plan for event days'],
    next: ['volatility', 'orderflow'],
    chapters: [
      ['the-data', 'The data and the Fed', [
        ['macro-why', 'Why the economy moves markets', 'Cash flows, interest rates and expectations', 'macro economy discount rate earnings expectations', 'std', 3],
        ['macro-fed', 'The Federal Reserve and FOMC', 'Eight scheduled meetings that set the price of money', 'fed fomc federal reserve interest rates powell statement dot plot press conference', 'std', 3],
        ['macro-inflation', 'Inflation: CPI, PPI and PCE', 'Three measures and the line most traders look at first', 'cpi ppi pce core inflation month over month', 'std', 4],
        ['macro-jobs', 'Jobs reports', 'Payrolls, unemployment, wages, claims and job openings', 'nfp nonfarm payrolls unemployment jolts jobless claims wages', 'std', 3],
        ['macro-growth', 'Growth and consumer data', 'GDP, retail sales and business surveys', 'gdp retail sales ism pmi growth', 'std', 3]
      ]],
      ['the-reaction', 'The reaction', [
        ['macro-surprise', 'Expectations and surprise', 'Why good news can sink a market', 'consensus forecast surprise priced in good news bad news', 'std', 3],
        ['macro-rates', 'Yields, the dollar and stocks', 'Three markets that keep checking on each other', 'treasury yields dollar dxy bonds correlation', 'std', 4],
        ['macro-plan', 'Planning for event days', 'Before, during and after a scheduled release', 'news trading plan event risk whipsaw flat', 'conv', 3]
      ]]
    ]
  });

  A.course({
    id: 'strategy', title: 'Strategy Development and Performance', level: 'Intermediate', art: ART.strategy,
    desc: 'Turn an idea into rules, test it honestly, journal it properly, and learn to read your own Tradeprint analytics.',
    learn: ['Writing rules another person could follow', 'Backtesting without fooling yourself', 'Knowing how many trades you need before you trust a number', 'Journaling in a way that produces answers', 'Interpreting win rate, profit factor, expectancy and drawdown together'],
    next: ['risk', 'psychology'],
    chapters: [
      ['building', 'Building and testing', [
        ['edge-idea', 'From idea to hypothesis', 'What an edge is and why it might exist', 'edge hypothesis strategy idea', 'std', 4],
        ['edge-rules', 'Writing rules you can test', 'If two people read it, would they take the same trades?', 'rules entry exit setup definition playbook', 'conv', 3],
        ['edge-backtest', 'Backtesting by hand and by code', 'How to run a test that means something', 'backtest replay bar data sample costs', 'std', 3],
        ['edge-bias', 'How backtests lie', 'Overfitting, look-ahead and the other usual suspects', 'overfitting look ahead survivorship bias curve fitting', 'std', 4],
        ['edge-sample', 'Sample size and confidence', 'How much of your win rate is luck', 'sample size confidence interval statistics luck significance', 'std', 3],
        ['edge-forward', 'Forward testing and going live', 'The bridge between a test and real money', 'forward test paper trading live small size', 'conv', 3]
      ]],
      ['measuring', 'Journaling and measuring', [
        ['edge-journal', 'Journaling that produces answers', 'What to record, and what to skip', 'journal tags screenshots notes setup grade mistakes', 'conv', 3],
        ['edge-metrics', 'The metrics that matter', 'Win rate, profit factor, expectancy and drawdown, read together', 'metrics profit factor win rate expectancy drawdown average win', 'std', 3],
        ['edge-analytics', 'Reading your Tradeprint analytics', 'Turning charts of your own trades into decisions', 'tradeprint analytics strategy ranking time of day confluence', 'conv', 4],
        ['edge-review', 'Weekly and monthly reviews', 'A repeatable way to improve one thing at a time', 'review weekly monthly improvement', 'conv', 3]
      ]]
    ]
  });

  // ── advanced ─────────────────────────────────────────────────────
  A.course({
    id: 'ict', title: 'ICT Concepts', level: 'Advanced', art: ART.ict,
    desc: 'Liquidity, displacement, fair value gaps, order blocks and session models, explained independently with original charts and counterexamples.',
    long: 'An independent guide to the terminology and methodology taught by Michael J. Huddleston, the Inner Circle Trader. Original charts show what each concept looks like, where it is ambiguous and how it fails.',
    notice: 'ICT terminology and teaching are credited to Michael J. Huddleston, known as the Inner Circle Trader. These lessons are written independently, with original charts. Tradeprint is not affiliated with or endorsed by ICT. For the original material, watch his free lectures on the [official ICT YouTube channel](https://www.youtube.com/@InnerCircleTrader).',
    learn: ['Reading a chart in terms of liquidity', 'Identifying FVGs, inversions, order blocks and breakers with clear rules', 'Using premium, discount and draw on liquidity for context', 'Working with session timing, AMD and SMT', 'Testing these ideas instead of taking them on faith'],
    next: ['orderflow', 'strategy'],
    chapters: [
      ['liquidity', 'Liquidity', [
        ['ict-intro', 'What ICT is, and how to study it', 'Credit, context and an honest starting point', 'ict inner circle trader michael huddleston smart money concepts smc', 'meth', 4],
        ['ict-liquidity', 'Buy-side and sell-side liquidity', 'Where resting orders are assumed to collect', 'bsl ssl buyside sellside equal highs equal lows stops', 'meth', 4],
        ['ict-sweeps', 'Liquidity sweeps and liquidity runs', 'The same break of a level, with two different endings', 'liquidity sweep run stop hunt turtle soup raid', 'meth', 4],
        ['ict-levels', 'Previous day and session highs and lows', 'The reference levels most ICT traders mark first', 'pdh pdl pmh pml asia london session high low previous day', 'meth', 4]
      ]],
      ['structure', 'Structure and location', [
        ['ict-displacement', 'Displacement', 'A move with enough force to mean something', 'displacement impulse momentum energetic', 'meth', 3],
        ['ict-mss', 'Market structure shifts', 'The first sign that the last leg may be over', 'mss market structure shift choch bos break of structure', 'meth', 4],
        ['ict-premium', 'Premium, discount and equilibrium', 'Dividing a range in half before deciding what to do in it', 'premium discount equilibrium dealing range 50 percent', 'meth', 4],
        ['ict-ote', 'Optimal Trade Entry', 'The 62% to 79% retracement, and what it assumes', 'ote optimal trade entry fibonacci 62 70.5 79 retracement', 'meth', 5]
      ]],
      ['pd-arrays', 'PD arrays', [
        ['ict-fvg', 'Fair value gaps', 'A three-candle imbalance, defined precisely', 'fvg fair value gap imbalance biSI SIBI consequent encroachment', 'meth', 5],
        ['ict-ifvg', 'Inversion fair value gaps', 'When a failed gap switches sides', 'ifvg inversion fair value gap failed', 'meth', 3],
        ['ict-bpr', 'Balanced price ranges', 'Where two opposite gaps overlap', 'bpr balanced price range overlap', 'meth', 3],
        ['ict-ob', 'Order blocks', 'The last opposite candle before displacement', 'order block ob bullish bearish mean threshold', 'meth', 4],
        ['ict-breaker', 'Breaker blocks', 'An order block that failed after a sweep', 'breaker block failed order block', 'meth', 4],
        ['ict-mitigation', 'Mitigation blocks', 'The breaker without the sweep', 'mitigation block failure swing', 'meth', 3],
        ['ict-rejection', 'Rejection blocks', 'Trading the wick instead of the candle', 'rejection block wick', 'meth', 3]
      ]],
      ['context', 'Context and time', [
        ['ict-irl', 'Internal and external range liquidity', 'Price tends to be described as rotating between the two', 'irl erl internal external range liquidity', 'meth', 3],
        ['ict-dol', 'Draw on liquidity', 'Asking where price is likely going before asking where to enter', 'dol draw on liquidity target bias', 'meth', 4],
        ['ict-killzones', 'Kill zones and session timing', 'When ICT traders pay attention, in New York time', 'kill zone killzone silver bullet london new york open macros time', 'meth', 4],
        ['ict-amd', 'AMD and the Power of Three', 'Accumulation, manipulation, distribution', 'amd power of three po3 accumulation manipulation distribution judas swing', 'meth', 3],
        ['ict-smt', 'SMT divergence', 'When two related markets disagree at a key level', 'smt divergence smart money technique nq es correlation', 'meth', 3]
      ]],
      ['together', 'Putting it together', [
        ['ict-htf', 'Higher-timeframe context, lower-timeframe execution', 'One job for each timeframe', 'htf ltf top down multi timeframe confluence', 'meth', 3],
        ['ict-walkthrough', 'A full example, start to finish', 'One illustrative session, including the decisions', 'example walkthrough model setup entry', 'meth', 4],
        ['ict-limits', 'Limitations and how to test it', 'What is unproven, and how to find out if it works for you', 'criticism evidence hindsight testing limitations', 'meth', 3]
      ]]
    ]
  });

  A.course({
    id: 'gamma', title: 'Gamma Exposure and Options Positioning', level: 'Advanced', art: ART.gamma,
    desc: 'Dealer hedging, gamma flips, walls, heatmaps and node terminology, with a clear line between mechanics, models and marketing.',
    long: 'How options hedging can influence price, how exposure is estimated, how traders read positioning heatmaps through a session, and where the evidence stops.',
    notice: 'Delta, gamma and hedging mechanics are standard finance. Aggregate "dealer exposure" is an estimate built on assumptions. Names such as King Node, gatekeeper, floor and ceiling come from particular software providers. Every lesson says which kind of idea you are reading.',
    learn: ['Why dealers hedge, and which way they trade when price moves', 'How GEX is calculated and which assumption matters most', 'Reading flips, walls and VEX', 'Interpreting heatmaps, King Nodes, floors, ceilings and rolls', 'What published research does and does not support'],
    next: ['volatility', 'orderflow'],
    chapters: [
      ['why-hedging', 'Why hedging matters', [
        ['gex-why', 'Market makers and delta hedging', 'The trade behind the trade', 'market maker dealer delta hedge neutral inventory', 'std', 4],
        ['gex-primer', 'Gamma, from the dealer side', 'Why a hedge has to keep changing', 'gamma rehedge delta change dealer', 'std', 5],
        ['gex-regimes', 'Positive and negative gamma', 'Hedging that slows moves, and hedging that feeds them', 'positive gamma negative gamma long gamma short gamma regime', 'std', 3]
      ]],
      ['measuring', 'Measuring exposure', [
        ['gex-calc', 'How gamma exposure is calculated', 'One formula, with several places to disagree', 'gex formula calculation open interest contract multiplier dollar gamma', 'model', 3],
        ['gex-assume', 'The assumption behind every GEX chart', 'Nobody publishes who is long and who is short', 'dealer sign assumption customer long short open interest limitation', 'model', 3],
        ['gex-flip', 'Gamma flips', 'The price where the estimated regime changes', 'gamma flip zero gamma level transition', 'model', 3],
        ['gex-walls', 'Gamma walls', 'Strikes with heavy concentration, and what may happen near them', 'call wall put wall gamma wall pin strike concentration', 'vend', 4]
      ]],
      ['beyond-gamma', 'Beyond gamma', [
        ['gex-vex', 'VEX and vanna', 'Hedging caused by changes in volatility', 'vex vanna exposure implied volatility', 'model', 4],
        ['gex-charm', 'Charm, time and 0DTE', 'Hedging caused by the clock', 'charm delta decay 0dte time expiration opex', 'model', 4]
      ]],
      ['heatmaps', 'Reading heatmaps', [
        ['gex-heatmaps', 'Positioning heatmaps', 'Strikes, time and color', 'heatmap strikes exposure map colors', 'vend', 3],
        ['gex-king', 'King Nodes and gatekeepers', 'Vendor names for the biggest node and what stands in the way', 'king node gatekeeper largest exposure skylit heatseeker', 'vend', 3],
        ['gex-floors', 'Floors and ceilings', 'Large nodes below and above price', 'floor ceiling node support resistance', 'vend', 4],
        ['gex-rolls', 'Roll-ups and roll-downs', 'When the floor or ceiling moves to a new strike', 'ceiling roll up roll down floor roll up roll down migration', 'vend', 4],
        ['gex-session', 'Positioning through the session', 'Why the 10:00 map is not the 2:00 map', 'intraday change node decay growth reshuffle', 'vend', 3]
      ]],
      ['using-it', 'Using it honestly', [
        ['gex-price', 'Exposure levels and price action', 'The map gives location. The chart gives the decision', 'confluence confirmation price action levels', 'conv', 3],
        ['gex-evidence', 'What the research says', 'Evidence for hedging effects, and evidence against overreading them', 'research evidence academic study intraday momentum', 'std', 4],
        ['gex-myths', 'Limitations and misconceptions', 'Seven claims to be careful with', 'myths misconceptions limitations', 'std', 3],
        ['gex-tools', 'Tools and next steps', 'What to look for in exposure software, and a personal recommendation', 'skylit software tools recommendation kon', 'vend', 3]
      ]]
    ]
  });

  A.course({
    id: 'orderflow', title: 'Order Flow, Volume Profile and VWAP', level: 'Advanced', art: ART.orderflow,
    desc: 'How orders become prices: the book, the tape, VWAP, volume profile and auction market theory.',
    learn: ['Reading an order book and knowing its limits', 'What delta and footprint charts measure', 'Using VWAP as a reference instead of a signal', 'Building a volume profile and finding value', 'Recognizing balance, imbalance and common day types'],
    next: ['gamma', 'ict'],
    chapters: [
      ['microstructure', 'Orders and execution', [
        ['flow-book', 'The order book', 'Resting orders, queues and what the book hides', 'dom depth of market level 2 order book queue iceberg spoofing', 'std', 4],
        ['flow-delta', 'The tape, delta and footprints', 'Who was willing to cross the spread', 'time and sales tape delta cumulative footprint aggressor absorption', 'conv', 4]
      ]],
      ['value', 'Value and location', [
        ['flow-vwap', 'VWAP', 'The average price paid, weighted by volume', 'vwap volume weighted average price bands anchored', 'std', 4],
        ['flow-profile', 'Volume profile', 'Volume by price instead of by time', 'volume profile poc value area vah val hvn lvn', 'conv', 3],
        ['flow-auction', 'Auction market theory', 'Markets move to find trade, then rest where they find it', 'auction market theory balance imbalance acceptance rejection value', 'conv', 4],
        ['flow-days', 'Day types and the opening range', 'Common shapes a session can take', 'day type trend day normal day opening range initial balance gap', 'conv', 3]
      ]],
      ['using-it', 'Using it well', [
        ['flow-combine', 'Combining the tools', 'One question per tool, asked in order', 'confluence workflow combine profile vwap delta', 'conv', 3],
        ['flow-limits', 'Limits of order flow data', 'What the data cannot show you', 'limitations fragmented data spoofing lag', 'std', 4]
      ]]
    ]
  });

  // ── glossary: [term, meaning, lesson id] ─────────────────────────
  A.glossary = [
    ['0DTE', 'An option on the day it expires. Very sensitive to price, with almost no time value left.', 'opt-0dte'],
    ['Accumulation', 'In the AMD model, the quiet range at the start of a session or move.', 'ict-amd'],
    ['Activation fee', 'A one-time charge some prop firms apply when you move from an evaluation to a funded account.', 'prop-fees'],
    ['Ask', 'The lowest price a seller is currently offering. Buyers who want an immediate fill pay it.', 'fnd-bid-ask'],
    ['Assignment', 'When an option seller is required to fulfill the contract because a holder exercised.', 'opt-assignment'],
    ['ATR', 'Average True Range. The average size of recent bars, including gaps. A common yardstick for stop distance.', 'fnd-indicators'],
    ['Auction market theory', 'A framework that treats price movement as a continuous search for levels where both sides will trade.', 'flow-auction'],
    ['Backwardation', 'A futures curve where near contracts cost more than later ones. In VIX futures it usually appears under stress.', 'vix-contango'],
    ['Balanced price range (BPR)', 'ICT term. The overlap between a bullish and a bearish fair value gap.', 'ict-bpr'],
    ['Basis', 'The difference between a futures price and the current price of the thing it tracks.', 'fut-how'],
    ['Bid', 'The highest price a buyer is currently offering. Sellers who want an immediate fill receive it.', 'fnd-bid-ask'],
    ['Breaker block', 'ICT term. An order block that failed after a liquidity sweep and is then watched from the other side.', 'ict-breaker'],
    ['Buy-side liquidity (BSL)', 'ICT term. Buy stops assumed to rest above highs.', 'ict-liquidity'],
    ['Call option', 'A contract giving the holder the right to buy at the strike price.', 'opt-calls-puts'],
    ['Call wall', 'A vendor term, popularized by SpotGamma, for the strike with the largest net call gamma.', 'gex-walls'],
    ['Ceiling', 'Heatmap term. A large exposure node above price that some traders expect to slow a rise.', 'gex-floors'],
    ['Charm', "How an option's delta changes as time passes.", 'gex-charm'],
    ['Consistency rule', 'A prop firm rule limiting how much of your total profit can come from one day.', 'prop-consistency'],
    ['Contango', 'A futures curve where later contracts cost more than near ones. The usual state of VIX futures.', 'vix-contango'],
    ['Consequent encroachment', 'ICT term. The midpoint of a fair value gap.', 'ict-fvg'],
    ['Cumulative delta', 'A running total of volume traded at the ask minus volume traded at the bid.', 'flow-delta'],
    ['Daily loss limit', 'The most an account may lose in one day before trading stops. Can be a firm rule or your own.', 'prop-dll'],
    ['Delta', 'The estimated change in an option price for a $1 move in the underlying.', 'opt-delta'],
    ['Delta hedging', 'Trading the underlying to offset the directional exposure of an options position.', 'gex-why'],
    ['Displacement', 'ICT term. A forceful move that breaks structure and usually leaves an imbalance.', 'ict-displacement'],
    ['Disposition effect', 'The tendency to sell winners too early and hold losers too long.', 'psy-loss'],
    ['Draw on liquidity (DOL)', 'ICT term. The level price is expected to move toward next.', 'ict-dol'],
    ['Drawdown', 'The drop from a peak in account value to a later low.', 'risk-recovery'],
    ['End-of-day trailing drawdown', 'A drawdown floor that rises only when your closing balance makes a new high.', 'prop-intraday'],
    ['Equilibrium', 'The midpoint of a chosen price range.', 'ict-premium'],
    ['Exercise', 'Using the right an option gives you: buying with a call, or selling with a put.', 'opt-assignment'],
    ['Expectancy', 'The average result per trade: win rate times average win, minus loss rate times average loss.', 'risk-expectancy'],
    ['Extrinsic value', 'The part of an option price above its intrinsic value. It goes to zero at expiration.', 'opt-value'],
    ['Fair value gap (FVG)', "ICT term. A three-candle pattern where the first and third candles' wicks do not overlap.", 'ict-fvg'],
    ['Floor', 'Heatmap term. A large exposure node below price that some traders expect to slow a fall.', 'gex-floors'],
    ['FOMC', 'The Federal Open Market Committee, which sets US interest rate policy.', 'macro-fed'],
    ['Gamma', "The change in an option's delta for a $1 move in the underlying.", 'opt-gamma'],
    ['Gamma exposure (GEX)', 'An estimate of how much dealers would need to buy or sell to stay hedged as price moves.', 'gex-calc'],
    ['Gamma flip', 'The estimated price where aggregate dealer gamma changes from positive to negative.', 'gex-flip'],
    ['Gatekeeper', 'A Skylit term for a large node between price and the King Node.', 'gex-king'],
    ['Implied volatility (IV)', 'The volatility that makes a pricing model match the option price in the market.', 'opt-iv'],
    ['Initial balance', 'The range of the first hour of regular trading.', 'flow-days'],
    ['Initial margin', 'The deposit required to open a futures position.', 'fut-margin'],
    ['Intrinsic value', 'What an option would be worth if exercised right now.', 'opt-value'],
    ['Inversion fair value gap (IFVG)', 'ICT term. A gap that price closed through, then watched as a zone from the other side.', 'ict-ifvg'],
    ['IV crush', 'A sharp fall in implied volatility after an expected event passes.', 'opt-crush'],
    ['Kill zone', 'ICT term. A window of the day when his models look for setups.', 'ict-killzones'],
    ['King Node', 'A Skylit term for the strike with the largest absolute exposure on the board.', 'gex-king'],
    ['Leverage', 'Controlling a position larger than the money you put down.', 'fut-margin'],
    ['Limit order', 'An order to trade at a stated price or better. It may not fill.', 'fnd-orders'],
    ['Liquidity', 'How easily you can trade size without moving the price.', 'fnd-liquidity'],
    ['Liquidity sweep', 'A brief move beyond a high or low that reverses back inside.', 'ict-sweeps'],
    ['Maintenance margin', 'The minimum balance needed to keep a futures position open.', 'fut-margin'],
    ['Mark to market', 'Crediting or debiting futures gains and losses to accounts daily.', 'fut-how'],
    ['Market order', 'An order to trade immediately at the best available price. The price is not guaranteed.', 'fnd-orders'],
    ['Market structure shift (MSS)', 'ICT term. A break of a recent swing point against the prior move, ideally with displacement.', 'ict-mss'],
    ['Maximum drawdown', 'The largest loss an account is allowed, or has experienced, from its reference point.', 'prop-maxdd'],
    ['Mitigation block', 'ICT term. A failed order block that formed without a liquidity sweep first.', 'ict-mitigation'],
    ['Notional value', 'The full value a contract controls: price times multiplier.', 'fut-margin'],
    ['Open interest', 'The number of contracts that currently exist. Updated once a day by the clearinghouse.', 'opt-oi'],
    ['Optimal Trade Entry (OTE)', 'ICT term. A retracement of roughly 62% to 79% of a price leg.', 'ict-ote'],
    ['Order block', 'ICT term. The last opposite-colored candle before a displacement move.', 'ict-ob'],
    ['Overfitting', 'Tuning a strategy until it describes past noise instead of anything repeatable.', 'edge-bias'],
    ['PDH / PDL', "The previous day's high and low.", 'ict-levels'],
    ['Point of control (POC)', 'The price with the most traded volume in a profile.', 'flow-profile'],
    ['Position sizing', 'Choosing quantity so that a loss at your stop equals an amount you decided in advance.', 'fnd-sizing'],
    ['Power of Three', "ICT's name for the accumulation, manipulation, distribution sequence.", 'ict-amd'],
    ['Premium and discount', 'ICT usage: the upper and lower halves of a chosen range. In options, premium means the price of the contract.', 'ict-premium'],
    ['Profit factor', 'Gross profit divided by gross loss.', 'edge-metrics'],
    ['Put option', 'A contract giving the holder the right to sell at the strike price.', 'opt-calls-puts'],
    ['R multiple', 'A result expressed in units of the risk you planned to take.', 'risk-r'],
    ['Realized volatility', 'How much price actually moved over a past period.', 'vix-iv-rv'],
    ['Rejection block', 'ICT term. A zone drawn around the long wicks at a swing high or low.', 'ict-rejection'],
    ['Rho', 'The estimated change in an option price for a one-point change in interest rates.', 'opt-rho'],
    ['Risk of ruin', 'The chance of losing enough that you cannot continue.', 'risk-streaks'],
    ['Rollover', 'Moving a position or chart from an expiring futures contract to the next one.', 'fut-roll'],
    ['Sell-side liquidity (SSL)', 'ICT term. Sell stops assumed to rest below lows.', 'ict-liquidity'],
    ['Slippage', 'The difference between the price you expected and the price you got.', 'fut-slippage'],
    ['SMT divergence', 'ICT term. Two related markets failing to confirm each other at a high or low.', 'ict-smt'],
    ['Spread', 'The gap between bid and ask. Also the name for a position with more than one option leg.', 'fnd-bid-ask'],
    ['Static drawdown', 'A loss limit fixed at one level that does not move as you profit.', 'prop-trailing'],
    ['Stop order', 'An order that becomes a market order once price reaches your stop level.', 'fnd-orders'],
    ['Strike price', 'The price at which an option lets its holder buy or sell.', 'opt-strike'],
    ['Term structure', 'Prices or volatilities for the same thing across different dates.', 'vix-term'],
    ['Theta', "The estimated change in an option's value from one day passing.", 'opt-theta'],
    ['Tick', 'The smallest price change a contract can make.', 'fut-ticks'],
    ['Trailing drawdown', 'A loss limit that moves up as the account makes new highs.', 'prop-trailing'],
    ['Value area', 'The price range containing about 70% of the volume in a profile.', 'flow-profile'],
    ['Vanna', "How an option's delta changes when implied volatility changes.", 'gex-vex'],
    ['Vega', 'The estimated change in an option price for a one-point change in implied volatility.', 'opt-vega'],
    ['VEX', 'Vanna exposure. An estimate of dealer hedging caused by changes in implied volatility.', 'gex-vex'],
    ['VIX', "Cboe's index of expected 30-day S&P 500 volatility, derived from SPX option prices.", 'vix-measures'],
    ['Volatility risk premium', 'The tendency for implied volatility to run above the volatility that follows.', 'vix-iv-rv'],
    ['VWAP', 'Volume-weighted average price for the session.', 'flow-vwap'],
    ['Win rate', 'The share of trades that made money. Meaningless without the average win and loss.', 'edge-metrics']
  ];
})();
