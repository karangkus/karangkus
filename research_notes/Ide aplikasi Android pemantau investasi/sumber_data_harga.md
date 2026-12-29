# Price and data sources for an Indonesian investment-monitoring Android app (checked 29 Dec 2026)

**How far to trust these notes.** Network access was limited to web search plus public GitHub pages. Only items marked **[page read]** were opened directly. Everything else comes from search extracts of the linked page, not a full read. No live price endpoint was called, so uptime, real delay and response format are untested. Prices and limits are "as seen 29 Dec 2026" unless another date is given; re-check pricing and terms pages before committing.

## Recommended source and fallback per asset

### Takeaway
A personal-use app can be built almost entirely on free sources. A public or commercial app cannot: IDX data, CoinGecko Demo, Finnhub free, Twelve Data Basic, Tiingo and Yahoo all restrict commercial use or redistribution. Two assets need no paid feed: SBN retail (computed from published terms) and USD/IDR (central-bank data).

### Cited Findings
| Asset | Primary, personal use | Fallback | If the app is public or paid | Main risk |
|---|---|---|---|---|
| IDX stocks | Yahoo `.JK` via unofficial endpoint | EODHD (JK) or manual price | Licensed vendor or IDX agreement; ask Sectors Enterprise, Invezgo, IDX | Licensing; Yahoo is unofficial |
| US stocks | Finnhub free, 60 calls/min | Alpaca Basic (IEX), Alpha Vantage 25/day | Finnhub startup/enterprise tier with redistribution right | Free = personal use |
| Crypto | Indodax public ticker (native IDR) | CoinGecko Demo; Binance market-data host x USD/IDR | CoinGecko Basic, from $29-35/mo | Attribution, commercial licence |
| Gold (Antam etc.) | Self-hosted or community scraper `logam-mulia-api` | Spot XAU x USD/IDR, labelled "estimate"; manual entry | Written permission or partnership | Scraper breakage; no official API found |
| SBN retail | Own calculation from Memorandum Informasi + BI-Rate | BI page giving the coupon per series and period | Same; PHEI for market price | Manual upkeep per new series |
| Mutual funds | `reksadana-id` static JSON/CSV | Manual NAV entry | Infovesta data feed (paid) | Third-party scrape; reuse rights unclear |
| USD/IDR | Frankfurter | BI web service (JISDOR) | Both; keep provider attribution | Daily, not intraday |
| BI-Rate | `reksadana-id` CSV, or hand-updated config | BI indicator page | Hand-updated config | No official JSON API found |

Evidence for each row is in the sections below.

### Inferences
- Put a small backend (or scheduled job writing static JSON) between the app and the sources. It hides API keys, shares one quota across all users, and lets a broken scraper be fixed without an app release.
- Every price needs a `source`, `as_of` timestamp and a `type` (live, delayed, end-of-day, NAV, estimate, computed, manual). Manual override should exist for every asset.
- A shared backend cache also makes the app a redistributor, which is precisely what most free licences forbid. "Personal use" and "published app" are therefore different projects from a data standpoint.

### Gaps
- No legal opinion was sought. Whether a free, non-commercial app on Google Play counts as "personal use" is not settled by any source found.

## Indonesian stocks (IDX/BEI)

### Takeaway
IDX sells official data, but under licence with written consent needed for redistribution. The cheapest practical route for personal use is Yahoo `.JK`, which is unofficial. Published commercial routes start around Rp500 thousand to US$99 a month, and those fees do not by themselves prove a right to show data to the public.

### Cited Findings
**Official IDX data**
- IDX offers stock, bond and derivative data as real-time, delayed and end-of-day, plus index and publication products — [Layanan Data BEI](https://www.idx.co.id/id/produk/layanan-data-bei)
- "Real time" means shown up to 10 minutes after IDX first transmits it; later than 10 minutes counts as "delayed". Any website or mobile display must carry a time stamp. Customers may not redistribute without IDX's written consent — [IDX General Terms, 2021](https://www.idx.co.id/media/10293/ketentuan-umum-versi-02-2021.pdf); [version 3, effective 1 Jan 2024](https://www.idx.co.id/media/lbxk4zpy/final-general-term-of-use-version-0-3-2024-efektif-1-january-2024-1.pdf)
- Under the 2024 terms, display on publicly accessible media without a user ID and password may only be delayed or end-of-day information — [IDX General Terms 2024](https://www.idx.co.id/media/lbxk4zpy/final-general-term-of-use-version-0-3-2024-efektif-1-january-2024-1.pdf)
- A 2026 price list for non-exchange-members exists, dated 13 May 2026 — [IDX catalogue and pricelist 2026](https://www.idx.co.id/media/rzfl4wzy/20260513_idx-data-services-catalogue-pricelist-non-ab-2026.pdf)
- An older, undated list showed Rp13,000,000/month (Group Main) for the "Equity Delayed Stock Price" line. Use only as an order of magnitude — [IDX price list v02](https://www.idx.co.id/media/9649/idx-data-services-price-list-version-02-add-eod.pdf)

**Third-party APIs**
| Provider | Cost (seen 29 Dec 2026) | Limit | IDX delay | Terms |
|---|---|---|---|---|
| Yahoo (unofficial, `.JK`) | Free | None published | Not confirmed | Personal use; no redistribution |
| EODHD (`.JK`) | Free; paid from $19.99/mo | Free 20 calls/day, 1 year history; paid 100,000/day | End-of-day; live/delayed for JK unconfirmed | Free tier described as personal use |
| Twelve Data (XIDX) | Needs Pro: $99-229/mo | By credits | End-of-day | Basic (free) not licensed for commercial use |
| Sectors.app | Insider $59/mo or $531/yr | 5,000 credits/mo | Not confirmed | Commercial/fintech use needs Enterprise |
| Invezgo | From Rp499,900/mo (discounted) | Advance: 250/min, 50,000/mo | Markets itself as real-time | Redistribution terms not found |
| GoAPI | "Free" label; paid tiers unpriced | Free quota not stated | Claims real-time | Redistribution terms not found |

- yfinance states it is not affiliated with Yahoo and that "the Yahoo! finance API is intended for personal use only" **[page read]** — [yfinance](https://github.com/ranaroussi/yfinance)
- Yahoo says users must not redistribute information shown on Yahoo Finance — [Yahoo help](https://help.yahoo.com/kb/SLN2310.html)
- EODHD lists Jakarta Exchange as code JK / MIC XIDX — [EODHD exchange JK](https://eodhd.com/exchange/JK). Limits — [API limits](https://eodhd.com/financial-apis/api-limits); [plans](https://eodhd.com/help/plans); [pricing](https://eodhd.com/pricing)
- Twelve Data lists XIDX as "EOD", minimum individual plan Pro, minimum business plan Venture — [Twelve Data XIDX](https://twelvedata.com/exchanges/xidx); [pricing](https://twelvedata.com/pricing)
- Sectors' free plan has no API access — [Sectors IDX API docs](https://docs.sectors.app/idx-api); commercial use needs explicit permission — [FAQ](https://sectors.app/faq). The FAQ says Standard ($49/mo) includes the API while the docs say it does not; unresolved.
- Invezgo limits per tier — [rate-limit docs](https://docs.invezgo.com/en/api-usage/rate-limit/); price — [product page](https://invezgo.com/data-api-saham-indonesia). Its blog claims a free tier, but its docs say a Developer plan is required — [blog](https://invezgo.com/blog/idx-api-gratis-cara-akses-data-saham-bei-tanpa-bayar); contradicted by [docs](https://docs.invezgo.com/en/api-usage/)
- GoAPI labels its IDX service "Free" — [GoAPI hub](https://goapi.io/hub/)

### Inferences
- For portfolio monitoring, one end-of-day close per symbol is enough. EODHD's 20 free calls/day therefore covers about 20 IDX symbols refreshed once daily.
- Yahoo is the most convenient and the least dependable option: no contract, no SLA, and it can change without notice.

### Gaps
- The 2026 IDX PDF's tables came through scrambled, so no current IDX fee could be tied to a product. Open the PDF or ask IDX Data Services.
- Yahoo's IDX delay was not confirmed.
- Whether Invezgo or GoAPI hold an IDX redistribution licence was not established. Ask for it in writing.

## US stocks

### Takeaway
Finnhub has the most usable free tier for monitoring (60 calls/min). All free tiers found are for personal or internal use.

### Cited Findings
- Finnhub Free: $0, 60 calls/min, US coverage, licence "personal use" — [Finnhub pricing](https://finnhub.io/pricing). A separate tier is sold with redistribution right — [startups and enterprise](https://finnhub.io/pricing-startups-and-enterprise)
- Twelve Data Basic: 8 credits/min and 800/day, real-time US equities, no commercial use — [pricing](https://twelvedata.com/pricing); [credit limits](https://twelvedata.com/changelog/clarifies-api-credit-limits-in-the-docs-13)
- Alpaca Basic: real-time IEX (one venue, not the consolidated tape) or 15-minute delayed SIP — [Alpaca docs](https://docs.alpaca.markets/us/docs/about-market-data-api)
- Alpha Vantage: 25 requests/day free; real-time and 15-minute delayed quotes are premium — [Alpha Vantage](https://www.alphavantage.co/iexcloud_shutdown_analysis_and_migration/)
- Tiingo: API data is for internal consumption only; redistribution needs permission and extra fees — [Tiingo terms](https://app.tiingo.com/tos/)

### Inferences
- Finnhub first, Twelve Data Basic second is a sensible pairing for personal use, since both cover US quotes and their quotas are independent.

### Gaps
- Secondary sources disagree on whether Finnhub's free US quotes are real-time or delayed; not resolved.
- Alpaca's exact redistribution clause was not found, nor whether an Indonesian resident can open the needed account.

## Crypto

### Takeaway
Indodax gives native IDR prices with no key, which matches what an Indonesian user actually pays. CoinGecko has wider coverage, but its free plan excludes commercial use and requires attribution.

### Cited Findings
- Indodax: no API key; `/api/ticker/$pair_id`, `/api/ticker_all`, `/api/summaries`, `/api/pairs`, OHLC history; IDR pairs such as `btcidr`, `ethidr`; limit 180 requests/min **[page read]** — [Indodax public REST docs](https://github.com/btcid/indodax-official-api-docs/blob/master/Public-RestAPI.md). An Indodax help article gives 300/min instead — [help article](https://help.indodax.com/hc/en-us/articles/5315217255833-How-to-Integrate-the-INDODAX-API)
- Indodax's platform terms grant use "solely for personal purposes" and bar commercialising the platform without written approval. They do not say whether public API data is covered — [Indodax terms](https://help.indodax.com/hc/en-us/articles/4416650994585-Terms-and-Conditions)
- CoinGecko Demo: free, 10,000 calls/month, 100 calls/min, attribution required; paid Basic is $35/mo or $29/mo billed yearly — [CoinGecko pricing](https://www.coingecko.com/en/api/pricing); [rate limits](https://docs.coingecko.com/docs/common-errors-rate-limit)
- Attribution alone does not grant commercial rights on Demo. Paid plans include standard commercial rights, including mobile apps. Public display must show "Data provided by CoinGecko" with a link — [CoinGecko licensing](https://support.coingecko.com/articles/1043089972-what-are-the-differences-between-commercial-and-custom-licenses)
- CoinGecko does not recommend its keyless API for production — [keyless API](https://docs.coingecko.com/docs/keyless-public-api)
- Binance serves public market data without a key at `data-api.binance.vision` **[page read]** — [Binance market data only](https://github.com/binance/binance-spot-api-docs/blob/master/faqs/market_data_only.md). Its documentation example shows a limit of 6,000 request weight/min **[page read]** — [Binance REST docs](https://github.com/binance/binance-spot-api-docs/blob/master/rest-api.md)
- Tokocrypto has IDR pairs including BTC/IDR and USDT/IDR — [CoinGecko: Tokocrypto](https://www.coingecko.com/en/exchanges/tokocrypto). Its API is Binance-derived — [CCXT docs](https://docs.ccxt.com/docs/comparisons/ccxt-vs-tokocrypto-api)

### Inferences
- `ticker_all` returns every Indodax pair in one call, so rate limits are not a real constraint.
- 10,000 CoinGecko calls/month is about 333/day. That works through a shared cache or for one user, not for direct calls from many devices.

### Gaps
- Tokocrypto's rate limits, IDR symbol format and API terms were not confirmed.

## Gold (Antam, Pegadaian, UBS, digital)

### Takeaway
No official public price API was found for Antam or Pegadaian. The working options are community scrapers, or a spot-based estimate that must be labelled as such. **Value holdings at the buyback price**, not the retail price.

### Cited Findings
- A commercial wrapper says Logam Mulia has no documented public developer API — [Parse listing](https://parse.bot/marketplace/2499ad05-306e-45ef-9995-152264709462/logammulia-com-api). It sells an alternative, so it is not neutral.
- Pegadaian's price does reach partner bank apps in real time, but no public developer portal turned up — [Maybank FAQ](https://sbn.maybank.co.id/id/premier/aset-enhancer/-/media/Downloaded%20Content/RIPLAY/Tabungan-Emas-Pegadaian/FAQ-Tabungan-Emas-Pegadaian.pdf)
- `iamutaki/logam-mulia-api`: MIT, self-described hobby project, Cloudflare Workers; `/api/prices/{source}` and `/history`; returns `sellPrice` and `buybackPrice`; 19 sources including logammulia, pegadaian, galeri24, treasury, pluang, indogold, lakuemas, bankbsi; no stated rate limit or accuracy guarantee **[page read]** — [repo](https://github.com/iamutaki/logam-mulia-api). GitHub search showed 83 stars and a push on 28 Dec 2026.
- An older repo often listed for this, `ferryops/logam-mulia`, returned 404 on 29 Dec 2026 — [repo URL](https://github.com/ferryops/logam-mulia)
- Spot sources: xaus.com claims free, no key, 30-second cache — [xaus.com](https://xaus.com/api). GoldAPI.io's free quota is reported as 500/month by one source — [DEV article, 2023](https://dev.to/aershov24/gold-prices-api-how-to-get-real-time-historical-gold-silver-json-prices-from-goldapi-io-in-30-secs-iad) — and 1,000/month by [another](https://www.byteplus.com/en/topic/514978)
- 11 Dec 2026 prices: Antam 1 g Rp2,485,000, buyback Rp2,195,000; spot US$3,709.57/oz (Thursday 10 Dec, afternoon GMT) — [Marketeers](https://www.marketeers.com/harga-emas-hari-ini-11-desember-2026-merosot-tajam-antam-jadi-rp-248-juta/); buyback also in [Kontan](https://pusatdata.kontan.co.id/news/harga-emas-antam-1112-turun-lagi-cek-selisihnya-dengan-harga-buyback). USD/IDR that day was about Rp18,387 in search extracts (media figure, not JISDOR).
- The same Antam bar sold for Rp2,568,000 at Pegadaian that day, so price depends on the seller — [Bisnis](https://market.bisnis.com/read/20261211/235/2028677/harga-buyback-emas-antam-ubs-galeri-24-di-pegadaian-hari-ini-1112)
- Tax: media report PPh 22 of 1.5% on buyback above Rp10 million and 0.25% on purchase — [Metro TV](https://www.metrotvnews.com/read/KXyCm09E-harga-emas-antam-rontok-rp45-ribu-kini-rp2-48-juta-per-gram). The tax office says PMK 52/2025 exempts sales to end consumers — [DJP](https://pajak.go.id/id/artikel/pmk-512025-dan-pmk-522025-atur-ulang-pajak-emas-masyarakat-tak-perlu-cemas)

### Inferences
- **Estimate formula:** IDR per gram = XAU/USD x USD/IDR / 31.1035.
- **Worked check, 11 Dec 2026:** 3,709.57 x 18,387 / 31.1035 = about Rp2,193,000/g. Antam retail was about 13% above that; Antam buyback was within about 0.1% of it.
- So spot x FX looks like a decent proxy for *buyback* and a poor one for *retail*. This rests on one day with imperfectly matched timestamps. Test it over several months before relying on it.
- Likely reasons for the retail gap: minting and certification cost, distribution margin, tax, and Antam setting its price once a day while spot moves continuously. Small bars should carry a larger premium per gram.
- Digital gold has its own buy and sell price per platform; do not value it with the Antam price.

### Gaps
- Logam Mulia's and Pegadaian's website terms on scraping were not readable.
- The current buyback tax rate was not confirmed from a regulation; DJP and media descriptions do not fully line up.

## SBN retail (ORI, SR, ST, SBR)

### Takeaway
No public API was found, and none is needed. Coupon, tax, payment dates and maturity can be computed from the official Memorandum Informasi. Only ORI and SR need a market price; SBR and ST cannot be traded, so they are held at face value.

### Cited Findings
**2026 series** (eight launched; total sales Rp167.33 trillion as of early December — [Bisnis](https://market.bisnis.com/read/20261206/92/2027164/kemenkeu-catat-penjualan-sbn-ritel-tembus-rp16733-triliun-sepanjang-2026))

| Series | Type | Coupon p.a. (gross) | Pays on | Maturity | Source |
|---|---|---|---|---|---|
| ORI029T3 / T6 | Fixed, tradable | 5.45% / 5.80% | 15th | 15 Feb 2029 / 15 Feb 2032 | [Bareksa](https://www.bareksa.com/berita/sbn/2026-01-29/jadwal-lengkap-ori029-obligasi-negara-ritel-pertama-di-sbn-2026) |
| SR024T3 / T5 | Fixed, tradable | 5.55% / 5.90% | 10th | 10 Mar 2029 / 10 Mar 2031 | [Bareksa](https://www.bareksa.com/berita/sbn/2026-03-06/kupon-sr024-resmi-555-dan-59-per-tahun-imbal-hasil-fixed-hingga-jatuh-tempo); [T5 memorandum](https://images.bareksa.com/sbn/memoinfo/Memorandum_Informasi_SR024T5.pdf) |
| ST016T2 / T4 | Floating with floor, non-tradable | Floor 6.05% / 6.25%; BI-Rate + 130 / 150 bps | Not confirmed | Not confirmed (2 / 4 years) | [Bareksa](https://www.bareksa.com/berita/sbn/2026-05-08/kupon-st016-resmi-ditetapkan-hingga-625-sudah-bisa-dibeli-mulai-8-mei-2026) |
| ORI030T3 / T6 | Fixed, tradable | 6.90% / 7.00% | 15th | 15 Jul 2029 / 15 Jul 2032 | [T3 memorandum](https://media.kemenkeu.go.id/getmedia/1f2b8029-e3ca-480c-b438-1bfa346e5cf6/Memorandum-Informasi-ORI030T3.pdf); [T6](https://assets.bibit.id/sbn/memo/ORI030-T6_2026.pdf) |
| SR025T3 / T5 | Fixed, tradable | 6.80% / 6.90% | 10th | 10 Sep 2029 / 10 Sep 2031 | [Bareksa](https://www.bareksa.com/berita/sbn/2026-08-26/sr025-itu-apa-sukuk-ritel-2026-kupon-akad-risiko-cara-kerjanya) |
| SBR015T2 / T4 | Floating with floor, non-tradable | Floor 6.75% / 6.85%; BI-Rate + 100 / 110 bps | 10th | 10 Oct 2028 / 10 Oct 2030 | [Bareksa](https://www.bareksa.com/berita/sbn/2026-09-28/sbr015-bisa-dibeli-di-bareksa-cek-kupon-675-685-simulasi-imbal-hasil); [T2 memorandum](https://images.bareksa.com/sbn/memoinfo/Memorandum_Informasi_SBR015T2_Final.pdf) |
| ST017T2 / T4 | Floating with floor, non-tradable | Floor 6.95% / 7.05%; BI-Rate + 120 / 130 bps | 10th | Not confirmed (2 / 4 years) | [Kemenkeu](https://www.kemenkeu.go.id/sukuktabungan); [T2 memorandum](https://media.kemenkeu.go.id/getmedia/0cc56401-4a5d-40da-9e1c-62e267eac127/Memorandum_Informasi_ST017T2-pdf.pdf) |

The eighth series is SWR007 (retail waqf sukuk, scheduled 4 Sep-21 Oct 2026); its terms were not checked — [Metro TV schedule](https://www.metrotvnews.com/read/b1oCODgr-catat-jadwalnya-pemerintah-rilis-sbn-ritel-8-kali-sepanjang-2026)

**Rules to encode**
- Floating coupon resets every three months to BI-Rate + fixed spread and never drops below the floor — [Bareksa, 16 Dec 2026](https://www.bareksa.com/berita/sbn/2026-12-16/bi-rate-625-kupon-sbr-dan-st-berpotensi-naik-hingga-775)
- Final tax is 10%. The SBR015T2 memorandum's example is Rp56,250 gross less Rp5,625 tax — [SBR015T2 memorandum](https://images.bareksa.com/sbn/memoinfo/Memorandum_Informasi_SBR015T2_Final.pdf)
- For ST017T2, if the 10th is not a working day, payment moves to the next working day — [ST017T2 memorandum](https://media.kemenkeu.go.id/getmedia/0cc56401-4a5d-40da-9e1c-62e267eac127/Memorandum_Informasi_ST017T2-pdf.pdf)
- First coupon can be a "short coupon" (SR024, SR025), so it differs from later months — [Bareksa SR024](https://www.bareksa.com/berita/sbn/2026-03-17/usai-lebaran-tetap-ada-pemasukan-imbal-hasil-sr024-cair-mulai-10-mei)
- Early redemption: up to 50% per purchase for SBR015, minimum holding Rp2 million. SBR015T2 window 27 Oct-4 Nov 2027; ST017T2 27 Oct-3 Nov 2027 — [SBR015T2](https://images.bareksa.com/sbn/memoinfo/Memorandum_Informasi_SBR015T2_Final.pdf); [ST017T2](https://media.kemenkeu.go.id/getmedia/0cc56401-4a5d-40da-9e1c-62e267eac127/Memorandum_Informasi_ST017T2-pdf.pdf)
- BI publishes the official coupon per floating series and period. ST016T2 is 7.05% for 11 Nov 2026-10 Feb 2027, using BI-Rate 5.75% — [BI ST016T2 page](https://www.bi.go.id/id/publikasi/suku-bunga-obligasi/Pages/Suku-Bunga-Obligasi-Pemerintah-RI-Seri-ST016T2-Periode-11-November-2026-s.d-10-Februari-2027.aspx)

**Market price for ORI and SR**
- PHEI is the sole registered bond pricing agency and sets fair prices daily for government bonds and sukuk — [PHEI fair price](https://www.phei.co.id/Produk-dan-Layanan/HPW-dan-Imbal-Hasil); [about PHEI](https://www.phei.co.id/Tentang-PHEI/Sekilas-PHEI)

### Inferences
- **Monthly net coupon** = face value x annual rate / 12 x 0.90. The memorandum example fits: Rp10,000,000 x 6.75% / 12 = Rp56,250 gross, Rp50,625 net.
- **Floating rate per period** = max(floor, BI-Rate used at reset + spread).
- **Projection only:** if BI-Rate is still 6.25% at the next reset, SBR015T2/T4 become 7.25%/7.35%, ST016T2/T4 7.55%/7.75%, ST017T2/T4 7.45%/7.55%.
- The reset does not use today's BI-Rate but the one in force shortly before the period starts. ST016T2 still pays on 5.75% although BI-Rate has since moved to 6.25%. The app must store the rate per period.
- Without a PHEI licence, value ORI and SR at face value with a clear label, and let the user type a price from their broker.
- A small JSON file with about eight new entries a year covers this asset fully.

### Gaps
- PHEI's subscription price, API availability and reuse terms were not found.
- SBR014's spread is given as 75/85 bps in Bareksa's December 2026 table but 100/110 bps in a 2025 article; check its memorandum.
- ST016 and ST017 exact maturity dates, were not confirmed.

## Mutual funds (reksa dana)

### Takeaway
No official daily NAV API was found from OJK, Bareksa, Bibit or Pasardana. The easiest free option is an open dataset built from those sites; the commercial option is Infovesta.

### Cited Findings
- `risan/reksadana-id`: no key, static JSON/CSV, refreshed daily at 05:17 WIB; NAV from Bibit, Bareksa and Kontan; monthly AUM from OJK; also JISDOR, BI-Rate, inflation and COMEX gold. Independent of its data providers; no licence shown on the page **[page read]** — [reksadana-id](https://github.com/risan/reksadana-id)
- Infovesta sells a feed with daily NAV for funds plus bonds, stocks and indices; format and schedule agreed per client — [Infovesta](https://www.infovesta.com/index2/data-feeding)
- Pasardana data is taken by one open-source project through internal endpoints, not a public API — [ETL project](https://github.com/AthallaAnanda/Indonesian-Mutual-Fund-ETL-Data-Warehouse-Pipeline)

### Inferences
- NAV is a once-a-day number, so one daily fetch is enough and "live" pricing should not be promised.
- `reksadana-id` is the best single free dependency found: it covers NAV, JISDOR and BI-Rate together. It is also a one-maintainer project, so mirror the files and expect it could stop.

### Gaps
- Infovesta pricing is not published in anything found.
- Bibit's and Bareksa's terms on reuse of NAV data were not checked.

## USD/IDR and BI-Rate

### Takeaway
Frankfurter is the simplest USD/IDR source and allows commercial use. BI's own web service is the official JISDOR source. BI-Rate stood at 6.25% from the 15-16 December 2026 meeting.

### Cited Findings
- Frankfurter: free, open source, MIT, self-hostable with Docker; over 200 currencies from over 100 official sources; rates update daily **[page read]** — [Frankfurter repo](https://github.com/lineofflight/frankfurter)
- Its FAQ allows commercial use, subject to each provider's own terms — [frankfurter.dev](https://frankfurter.dev/). Bank Indonesia is a listed provider, 27 currencies from 2024 — [BI provider page](https://frankfurter.dev/providers/bi/)
- BI web service has JISDOR operations: `getSubKursJisdor3` takes `mts`, `startDate`, `endDate`; `getSubKursJisdor4` takes a date. SOAP and HTTP GET forms, XML — [BI wsKursBI](https://www.bi.go.id/biwebservice/wskursbi.asmx?op=getSubKursJisdor3)
- BI-Rate rose 25 bps to 6.25% in December 2026 — [BI release](https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2827126.aspx). It began 2026 at 4.75% — [Fortune IDN](https://www.fortuneidn.com/news/bi-rate-sebesar-25-basis-poin-menjadi-6-25-persen-00-6cmtl-4nck1r)
- BI publishes BI-Rate on an indicator page — [BI-Rate indicator](https://www.bi.go.id/id/statistik/indikator/bi-rate.aspx)

### Inferences
- BI-Rate normally changes only at a scheduled meeting, so updating one config value by hand is reliable enough.

### Gaps
- No official JSON API for BI-Rate was found.
- Whether Frankfurter's BI series is JISDOR or another BI rate was not confirmed, and no official rate limit was found.
- BI's web service was not reachable from this session, so availability is untested.
