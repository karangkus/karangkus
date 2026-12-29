# College savings goals, per-asset tax and return logic for an Indonesian investment-monitoring app

*Research date: 29 Dec 2026. **Evidence limit:** the sandbox blocked direct page access (bisnis.com, cnbcindonesia.com, pajak.go.id, bps.go.id, ui.ac.id, binus.ac.id refused; the rest were not attempted). Every citation below rests on text returned by the search tool, not a full reading of the page or regulation. Treat tax figures as "reported by the cited source" and check them against the regulation text before release. Calculations marked "own calculation" were run in Python.*

## 1. College costs in Indonesia and the education inflation rate

### Takeaway
A full degree costs roughly Rp100 million to Rp350 million or more in today's money, depending on campus and living costs. BPS's official education CPI has recently run at only 1.2-1.9% a year, but another BPS price series on college fees implies about 12.6% a year for 2016-2025. The app should therefore let the user choose a scenario and never hard-code one rate.

### Cited Findings
**State universities, 2026/2027 intake**
- UI, independent (mandiri) route, Rector's Decree 300/SK/R/UI/2026: the highest UKT is Rp20 million per semester (medicine) — [Beritasatu](https://www.beritasatu.com/nasional/2998056/daftar-ukt-jalur-mandiri-ui-2026-kedokteran-termahal). Highest FEB tariffs are about Rp14-14.6 million, FISIP Rp14 million, most FIB programmes Rp7.8-9 million (same source).
- UI's highest IPI (one-off entry fee) is Rp95 million, for UKT groups 9-11 in dentistry — [Jawa Pos](https://jawapos.com/pendidikan/2605040326/biaya-ukt-jalur-mandiri-tertinggi-fakultas-kedokteran-gigi-ui-capai-rp-20-juta-dengan-ipi-rp-95-juta). One low-quality site says up to Rp120 million for medicine — [Jedadulu](https://www.jedadulu.com/simak-ui-2026-resmi-dibuka-intip-biaya-kuliah-yang-tembus-rp120-juta-dan-strategi-menaklukkannya/).
- UI has up to 11 UKT groups on the mandiri route — [detik](https://www.detik.com/edu/seleksi-masuk-pt/d-8485896/daftar-ukt-dan-ipi-ui-jalur-mandiri-2026-prodi-s1-d4-kedokteran-tembus-rp-20-juta). IPI is Rp0 for UKT groups 1-2 — [Cerebrum](https://cerebrum.id/ipi-ui-jalur-mandiri/).
- UGM medicine: six UKT levels from Rp0 to Rp24.7 million per semester; IPI Rp30 million for science/health on the mandiri route — [Medcom](https://www.medcom.id/pendidikan/news-pendidikan/lKY3lXQb-cek-jalur-masuk-dan-biaya-kuliah-kedokteran-ugm-2026-lengkap-dari-ukt-hingga-ipi). A tutoring site gives much higher UGM IPI figures, so check the official page — [Gradient](https://gradient.academy/blog/fk-ugm-jalur-mandiri).
- ITB: SNBP/SNBT students pay UKT only; the SSU (mandiri) route adds IPI. SSU students are placed in UKT group 7: Rp12.5 million for most faculties, Rp12.25 million FMIPA-Mathematics, Rp14.5 million SBM. Sources: [Kontan](https://style.kontan.co.id/news/rincian-ukt-dan-ipi-seleksi-mandiri-itb-2026-beserta-syarat-pendaftaran-lengkap), [Cerebrum](https://cerebrum.id/rincian-ukt-itb-ssu/), [Asatunews](https://www.asatunews.co.id/biaya-ukt-ipi-itb-2026).
- ITB's IPI figures conflict across those sources: Rp55-85 million over four levels in one, versus level 4 = Rp85 million (FMIPA-M), Rp42.5 million (SBM), Rp21.25 million (others) in another. Do not preload without checking ITB.

**Private universities**
- BINUS Kemanggisan, Computer Science, September 2027 intake: semester 1 tuition Rp27.3 million, lab Rp3.25 million, one-off equipment Rp10.2 million, one-off DP3 (entry fee) Rp48 million, estimated total to graduation Rp279.1 million — [BINUS tuition page](https://gabung.binus.ac.id/tuition-fee/tuition-fee-binus-kemanggisan-2027/). First bill = Rp88.75 million (own sum).
- BINUS's 2026/27 brochure advertises four years "from about Rp120 million" for its cheapest options — [BINUS brochure](https://gabung.binus.ac.id/wp-content/uploads/2025/07/Sisipan-Harga-BU-2026.pdf).
- Aggregator estimates only: Telkom University entry fee Rp15-35 million and Rp8-10 million per semester — [Biayakuliah](https://biayakuliah.id/biaya-kuliah-telkom-university-2026/); UPH entry fee about Rp42-55 million — [Gemasi](https://gemasi.id/biaya-kuliah-uph-2026-rincian-lengkap-semua-fakultas-simulasi-sampai-lulus/).

**Total household spending and living costs**
- BPS Susenas MSBP 2024: average total higher-education cost Rp19.01 million per student for 2023/24; highest Banten Rp31.27 million, lowest North Kalimantan Rp9.28 million — [Indonesiabaik.id](https://indonesiabaik.id/infografis/biaya-pendidikan-tinggi-di-indonesia-berapa-ya); publication: [BPS](https://www.bps.go.id/id/publication/2025/05/28/1d3b07ea55c4e8d8ce5d5859/statistik-penunjang-pendidikan-2024.html).
- Best living-cost evidence: 2024 survey by UPN Veteran Yogyakarta and Bank Indonesia, average student spending in Yogyakarta Rp2,966,514 a month (2020: Rp2,917,264) — [detik](https://www.detik.com/edu/perguruan-tinggi/d-7486502/survei-2024-rerata-).
- Jakarta: Rp4-7 million a month (2026), from a university marketing blog without a stated method — [Ma'soem University](https://masoemuniversity.ac.id/artikel/biaya-hidup-kuliah-di-bandung-vs-jakarta-2026-selisihnya-bisa-sampai-rp2-juta-per-bulan-ini-datanya/).

**Education inflation: the measures disagree**

| Measure | Result | Source |
|---|---|---|
| BPS CPI, education group, Dec 2024 yoy | 1.94% | [Niaga Asia, citing BPS](https://www.niaga.asia/bps-inflasi-desember-2024-sebesar-044-persen-lebih-tinggi-dari-november/) |
| Same, Dec 2025 yoy | 1.22% | [Pajak.com](https://www.pajak.com/ekonomi/bps-inflasi-desember-2025-capai-292-persen-ini-biang-keroknya/amp/) |
| Same, Oct 2026 yoy | 1.35% | [NU Online](https://www.nu.or.id/nasional/bps-catat-inflasi-tahunan-oktober-2026-capai-3-23-persen-transportasi-dan-pangan-tertinggi-s5uBl) |
| BPS consumer-price survey, average college fee, 2016-2025 | About Rp767 thousand to Rp2.24 million a month, +192% (own calculation: 12.6% a year) | [Databoks, 24 Sep 2026](https://databoks.katadata.co.id/pendidikan/statistik/6ab49cc1d19c4/rata-rata-biaya-kuliah-di-indonesia-naik-hampir-3-kali-lipat-selama-2016-2025) |
| Same kind of series, 2014-2023 | About +50% (own calculation: 4.7% a year) | [Databoks](https://databoks.katadata.co.id/en/education/statistics/674030010c880/average-tuition-fees-in-indonesia-increased-by-50-during-2014-2023) |
| College spending, 2015-2024 | +282% | [Katadata](https://katadata.co.id/amp/infografik/68955a1b0672e/infografik-tren-kenaikan-biaya-pendidikan-di-indonesia/) |
| Bank marketing claim | "15% a year" | [Kumparan / BRI BritAma Rencana](https://kumparan.com/millennial/biaya-pendidikan-naik-15-persen-per-tahun-britama-rencana-tawarkan-solusi-ini-22uApi5q1ry) |
| Media projection, state universities | "13% a year" | [VICE Indonesia](https://www.vice.com/id/article/biaya-kuliah-ptn-naik-13-persen-per-tahun-banyak-ortu-diprediksi-sulit-kuliahkan-anak-pada-2040/) |

- Headline CPI for comparison: 3.01% yoy in November 2026 — [Bisnis.com](https://ekonomi.bisnis.com/read/20261201/9/2025817/bps-inflasi-tahunan-ri-301-november-2026).

### Inferences
- Commonly quoted 10-20% rates are about 5-15 times the current BPS education CPI. They are not pure invention: the 2016-2025 fee series compounds at about 12.6%. The two BPS-based series also differ from each other (4.7% versus 12.6% over overlapping windows), which suggests a jump, a sample/base change or a mix change after 2023. The cause was not verified.
- The CPI tracks the whole education basket, from preschool up, and mostly students already enrolled. It can understate what a *new* student faces (new tariff groups, IPI). This is reasoning, not a sourced finding.
- Suggested presets: **Low 3%, Base 8%, High 12%**, user-editable, each with a "why" note. The 8% base is a judgment between the two measures, not a published figure. Inflate living costs separately at about 3%.
- Model four cost lines: one-off entry fee (IPI/DP3), tuition per semester, one-off equipment, monthly living costs. Store campus, programme, route, intake year and source link on each preset. Show state-university UKT as a range because it depends on parents' income.

### Gaps
- No national yoy series for the BPS *higher-education* sub-group; no November 2026 national education figure.
- No survey-grade living costs for Jakarta, Depok or Bandung.
- Official UI, ITB and UGM fee decrees were not opened.

## 2. Computing a college fund goal and glide path

### Takeaway
Discount each year's inflated cost to the enrolment date, then solve for the monthly contribution. The inflation assumption dominates: in the worked example, required saving is Rp1.99 million a month at 5% tuition inflation but Rp3.94 million at 12.6%. US 529 plans go from about 90-95% stocks at birth to roughly 11-16% at enrolment.

### Cited Findings
- Vanguard 529 target-enrolment portfolios start at roughly 95% stocks, adjust quarterly, and end near 11% at enrolment — [Morningstar plan profile](https://www.morningstar.com/529-plans/5PUSA0002K).
- An intermediate point: the 2030/2031 enrolment portfolio held 27.96% stocks, 55.36% bonds, 16.68% short-term reserves on 1 Oct 2026, about 4 years out — [Vanguard](https://investor.vanguard.com/accounts-plans/529-plans/target-enrollment-portfolios).
- Older industry average (secondary source citing Morningstar, early 2010s): about 90% stocks at birth to about 16% at age 18 — [My Money Blog](https://www.mymoneyblog.com/529-plan-asset-allocation-average-glide-path.html).
- Plans have moved from big age "steps" to progressive paths with changes of around 2%, typically four times a year — [Morningstar](https://www.morningstar.com/funds/whats-new-with-529-plans).
- There is little time to recover from a sell-off near enrolment — [Morningstar](https://www.morningstar.com/personal-finance/what-do-with-your-529-during-volatile-market).
- There is no consensus endpoint: plans hold 10% to 65% stocks for ages 18+ among aggressive options, while many go fully to cash/fixed income — [Bogleheads wiki](https://www.bogleheads.org/wiki/Glide_paths).

### Inferences
**Formulas** (T = years to enrolment, N = years of study, k = 0…N-1)

1. Cost in study year k: `C_k = Entry×(1+g_t)^T [k=0 only] + Tuition×(1+g_t)^(T+k) + Living×(1+g_l)^(T+k)`
2. Target at enrolment: `F = Σ C_k / (1+r_post)^k` (each year's cost paid at the start of that year)
3. Monthly rate: `i = (1+r_pre)^(1/12) − 1`, not r/12
4. Monthly saving, paid at month-end, n = 12T: `PMT = max(0, (F − S×(1+r_pre)^T) × i / ((1+i)^n − 1))`, where S is money already saved. If i = 0, use (F − S)/n.
5. With contributions rising s% a year: replace the annuity factor with `Σ_{m=1..n} (1+s)^floor((m−1)/12) × (1+i)^(n−m)`
6. Funding ratio today: `FR = S / (F / (1+r_pre)^T)`
7. Projected funding ratio: `(S×(1+r_pre)^T + PMT_actual × annuity factor) / F`. Show this as the main "on track" number: under 80% red, 80-100% amber, 100%+ green (thresholds are a design suggestion).
8. All returns must be **after tax and fees**. With a glide path, roll forward monthly using that year's blended rate instead of one constant r.

**Worked example (own calculation, illustrative inputs, Rp million)**
Child enrols in 12 years; 4-year degree. Today's prices: entry 50, tuition 25 a year, living 36 a year (Rp3 million a month), so 294 in total. Tuition inflation 8%, living 3%, already saved 30, net return 6% before and 4% during study.

| Study year | Cost when due | Value at enrolment (4%) |
|---|---|---|
| 1 | 240.19 | 240.19 |
| 2 | 120.86 | 116.21 |
| 3 | 127.88 | 118.24 |
| 4 | 135.39 | 120.36 |
| **Target F** | | **595.00** |

- Existing savings grow to 30 × 1.06^12 = 60.37. Gap = 534.63. Annuity factor (144 months) = 207.95. **PMT = Rp2.571 million a month.**
- With contributions rising 5% a year: start at Rp2.005 million a month.
- Funding ratio today: 30 / (595.00 / 1.06^12) = 10.1%.
- Checked by month-by-month simulation: the balance reaches 595.00 at enrolment and 0.00 after the fourth payment.

| Tuition inflation | Target F (Rp m) | Monthly saving (Rp m) |
|---|---|---|
| 3% | 414.2 | 1.70 |
| 5% | 474.4 | 1.99 |
| 8% | 595.0 | 2.57 |
| 10% | 701.4 | 3.08 |
| 12.6% | 879.9 | 3.94 |
| 15% | 1,095.9 | 4.98 |

**Suggested Indonesian glide path (own design, adapted from 529 plans; not a recommendation published by any cited source)**

| Years to enrolment | Stocks / equity funds | SBN / bond funds | Deposits / money market |
|---|---|---|---|
| >12 | 80% | 20% | 0% |
| 10-12 | 70% | 30% | 0% |
| 8-10 | 60% | 40% | 0% |
| 6-8 | 45% | 55% | 0% |
| 4-6 | 30% | 70% | 0% |
| 2-4 | 15% | 60% | 25% |
| 1-2 | 5% | 50% | 45% |
| <1 | 0% | 25% | 75% |

- App logic: show target versus actual allocation and suggest directing *new* contributions to the underweight class first. Flag drift beyond about 5 points. Match SBN maturities to tuition due dates (a "tuition ladder").
- Crypto and single-stock holdings should count as "stocks/high risk". Gold needs its own user-set cap, since the 529 evidence says nothing about gold.
- Show at least three scenarios. Do not present one forecast as a promise.

### Gaps
- No Indonesian source (OJK or academic) was found with an age-based glide path for education goals.
- US glide paths reflect low US bond and equity volatility; no backtest on IDX/SBN data was found or run.

## 3. Vehicles used for children's education and LPS guarantee

### Takeaway
SimPel and term savings build habits but earn little; SBN retail yields were near 7% gross in 2026; education insurance is mainly protection with heavy early costs. The LPS limit is Rp2 billion per customer per bank, and the guarantee rate **rose on 1 December 2026** to 4.25% (commercial banks) and 6.50% (BPR).

### Cited Findings
**LPS**
- 1 Dec 2026 to 31 Jan 2027: rupiah deposits at commercial banks 4.25% (up 50 bps), BPR 6.50% — [Bisnis.com, 30 Nov 2026](https://finansial.bisnis.com/read/20261130/90/2025572/lps-sesuaikan-tingkat-bunga-penjaminan-bank-umum-dan-bpr) (single source). This replaces the 3.75% / 6.25% first set for Oct 2026-Jan 2027; foreign currency stays at 2% — [Kontan](https://keuangan.kontan.co.id/news/lps-pertahankan-tingkat-bunga-penjaminan-375-hingga-januari-2027).
- Limit Rp2 billion per customer per bank, all accounts at the bank added together. Conditions ("3T"): recorded in the bank's books, rate not above the LPS rate, no conduct harming the bank — [Katadata](https://katadata.co.id/lifestyle/varia/6ae43a387a580/apa-itu-lps-ini-syarat-dan-batas-simpanan-bank-yang-dijamin).
- 36.06% of deposits paid above the LPS rate in September 2026 — [Bisnis.com](https://finansial.bisnis.com/read/20261103/90/2018071/lps-sebut-simpanan-berbunga-tinggi-meningkat-waspadai-persaingan-dana-bank).

**Vehicles**

| Vehicle | Minimum and terms | Main drawbacks |
|---|---|---|
| SimPel (student savings) | Conventional Rp5,000 opening; sharia Rp1,000; balance cap Rp20 million; dormant fee Rp1,000/month — [OJK generic model 2020](https://ojk.go.id/id/berita-dan-kegiatan/publikasi/Documents/Pages/Upaya-Meningkatkan-Inklusi-Keuangan-Melalui-Pembuatan-Generic-Model-Pembiayaan-Melawan-Rentenir-dan-Simpanan-Pelajar/Generic%20Model%20SimPel%202020.pdf). No monthly fee at [BCA](https://www.bca.co.id/id/Individu/produk/simpanan/Simpanan-Pelajar) | Cap is far below a college fund; habit tool only (inference) |
| Term education savings | Mandiri Tabungan Rencana from Rp100,000/month at 2.5-3.25%; BCA Tahapan Berjangka from Rp500,000/month, both with life cover — [Fortune IDN](https://www.fortuneidn.com/finance/6-produk-tabungan-pendidikan-anak-terbaik-apa-pilihannya-00-4vfn9-5dln8d) (undated in the extract) | Below inflation after tax; fixed commitment |
| Deposits | October 2026: BCA 2.75-3%, Mandiri 2.25-2.5%, BRI 2.5-3% — [Bisnis.com](https://finansial.bisnis.com/read/20261017/90/2013412/daftar-bunga-deposito-bca-mandiri-bri-oktober-2026-cek-simulasi-keuntungannya) | 20% tax; own calculation: 3% gross = 2.4% net, about -0.6% real at 3.01% CPI |
| SBN retail | From Rp1 million. ORI030 (Jul 2026) 6.90% 3-yr / 7.00% 6-yr — [Bisnis.com](https://market.bisnis.com/read/20260705/92/1985592/kupon-ori030-sentuh-7-tertinggi-sejak-2018); SR025 6.80% / 6.90% — [Kontan](https://investasi.kontan.co.id/news/resmi-dirilis-pemerintah-tawarkan-sr025-dengan-kupon-tetap-680-dan-690); ST017 floor 6.95% / 7.05% — [Fortune IDN](https://www.fortuneidn.com/finance/st017-jadwal-penawaran-tenor-kupon-dan-cara-belinya-d7w02-00-lflgw-h4wshs) | Sold only in offer windows; ST early redemption limited to 50% and needs at least Rp2 million held per distributor — [Bareksa](https://www.bareksa.com/berita/sbn/2026-10-26/setelah-sbr015-sukuk-tabungan-st017-siap-ditawarkan-6-november-ini-jadwal-dan-ketentuannya); coupons must be reinvested |
| Education insurance / unit link | Not a savings product; early surrender usually does not return everything — [OJK FAQ](https://www.ojk.go.id/id/regulasi/Documents/Pages/Produk-Asuransi-yang-Dikaitkan-Dengan-Investasi/Lampiran%20SP%20-%20FAQ%20TINGKATKAN%20PERLINDUNGAN%20KONSUMEN,%20OJK%20PERKUAT%20REGULASI%20PRODUK%20ASURANSI.pdf) | Acquisition costs heavy in early years, reportedly over 100% of annual premium — [Bisnis.com](https://finansial.bisnis.com/read/20220418/215/1524154/biaya-akuisisi-unit-linked-di-tahun-awal-besar-ini-penyebabnya); unit-link rules under review in 2026 — [Bisnis.com](https://finansial.bisnis.com/read/20260507/215/1971984/poin-poin-penting-yang-jadi-sorotan-dalam-pembenahan-aturan-unit-link/1) |
| Gold (Antam 1 g) | 26 Dec 2026: sell Rp2,442,000, buyback Rp2,172,000 — [Kontan](https://pusatdata.kontan.co.id/news/harga-emas-antam-2612-rp-2442000-simak-selisihnya-dengan-buyback) | 11.1% spread; no income; fell 6.8% in rupiah in 2026 — [Katadata](https://katadata.co.id/finansial/keuangan/6b2a002662caa/emas-saham-bitcoin-kompak-turun-pada-2026-mana-yang-berpotensi-pulih-di-2027) |
| Mutual funds | Redemption gain not taxed to the investor (section 4) | Value moves daily; fees vary (minimums not researched) |

- BI-Rate rose to 6.25% on 16 Dec 2026, so deposit and new SBN rates may move — [Kontan](https://nasional.kontan.co.id/news/bank-indonesia-naikkan-bi-rate-jadi-625-pada-rdg-desember-2026).

### Inferences
- LPS check feature: per bank, sum all balances, warn above Rp2 billion, and warn when a deposit's rate exceeds the LPS rate in force. Store LPS rates with start and end dates because they now change mid-period. SBN, funds, gold and crypto are not bank deposits, so do not show an LPS badge on them.

### Gaps
- Early-withdrawal penalties for term savings, and current minimums from bank pages, were not found.
- The lps.go.id notice for December 2026 was not opened.

## 4. Current Indonesian tax per asset, and SPT/Coretax reporting

### Takeaway
Most local assets carry a simple final tax that an app can deduct automatically. Three areas need care: gold buyback (sources conflict, and the rate appears to depend on who buys), dividends (tax-free only if reinvested) and US stocks (progressive rates). No 2026 rule changing crypto, SBN or deposit rates was found, but absence of a search hit is not proof.

### Cited Findings

| Asset | Tax for a resident individual | Collected by | Source |
|---|---|---|---|
| IDX stock sale | 0.1% final on gross sale value, even at a loss | Exchange via broker | Art. 244 PMK 81/2024 as amended by PMK 1/2026 — [DDTC](https://news.ddtc.co.id/tags/transaksi-saham) |
| IDX dividends | 0% if invested in Indonesia by end of March of the following year, held at least 3 tax years and reported yearly; otherwise 10% final, self-paid by the 15th of the next month | Investor | [Kawanpajak](https://www.kawanpajak.com/artikel/pajak-dividen-orang-pribadi-berapa-persen-dan-syarat-dikecualikan), [Pajaknow (PMK 18/2021)](https://pajaknow.id/dividen-bebas-pajak-ketentuan-dan-syarat-investasi-dalam-pmk-18-2021/) |
| SBN coupons | 10% final (PP 91/2021) | Withheld | [DDTC, PP 91/2021](https://perpajakan.ddtc.co.id/id/sumber-hukum/peraturan-pusat/peraturan-pemerintah-91-tahun-2021), [Pajakku on SR025](https://pajakku.com/artikel/sr025-resmi-ditawarkan-ini-kupon-dan-pajaknya) |
| Deposit/savings interest | 20% final; applies above Rp7.5 million | Bank | [Katadata](https://katadata.co.id/finansial/keuangan/6b2a002662caa/emas-saham-bitcoin-kompak-turun-pada-2026-mana-yang-berpotensi-pulih-di-2027), [DDTC](https://news.ddtc.co.id/review/opini/1820916/apakah-tarif-pph-final-20-atas-bunga-deposito-masih-relevan) |
| Mutual fund units (KIK) | Gain not a taxable object (Art. 4(3)(i) Income Tax Law as amended by the HPP Law); still reported | None | [DDTC](https://news.ddtc.co.id/literasi/tips-trik/1795390/cara-lapor-keuntungan-investasi-reksa-dana-di-spt-tahunan) |
| Crypto sale, domestic exchange | 0.21% final on transaction value since 1 Aug 2025; no VAT on the asset | Exchange | PMK 50/2025 — [DJP](https://www.pajak.go.id/id/artikel/pmk-502025-babak-baru-pemajakan-aset-kripto); VAT — [DDTC](https://news.ddtc.co.id/berita/nasional/1812538/aset-kripto-kini-tak-kena-ppn-pmk-112025-direvisi) |
| Crypto sale, foreign exchange | 1% final | Platform or self-paid | [Metro TV](https://www.metrotvnews.com/read/ba4CzQdP-ini-skema-lengkap-pajak-terbaru-aset-kripto) |
| Buying gold bars | No PPh 22 for final consumers | - | PMK 52/2025 — [DJP press release](https://www.pajak.go.id/en/press-releases/pemerintah-tegaskan-konsumen-akhir-tak-dipungut-pajak-atas-pembelian-emas) |
| Selling gold to a bullion bank | 0.25% PPh 22 if above Rp10 million; none up to Rp10 million | Buyer | PMK 51/2025 — [DDTC](https://news.ddtc.co.id/berita/nasional/1812733/tak-lebihi-rp10-juta-pembelian-emas-oleh-bank-bulion-bebas-pph-22) |
| Selling gold back to Antam | 1.5% if above Rp10 million (disputed, see below) | Deducted from payout | [Industry.co.id, 14 Dec 2026](https://www.industry.co.id/read/160741/harga-emas-14-desember-2026-antam-dan-pegadaian-kompak-tak-berubah) |
| US stock dividends | US withholding 30% by default; 15% treaty rate for portfolio investors with W-8BEN | US broker | [Pajakku](https://pajakku.com/artikel/ketentuan-tax-treaty-as-indonesia-cegah-pajak-berganda), [Pangea](https://www.taxinpangea.com/treaties/indonesia-united-states) |
| US stock gains | Generally no US tax; taxable in Indonesia at progressive 5-35% on net gain | Investor, in SPT | [Klikpajak](https://klikpajak.id/blog/panduan-pajak-saham-luar-negeri-terbaru-untuk-para-investor/), [Pajak.io](https://pajak.io/kenali-pajak-saham-luar-negeri/) (secondary sources) |

- **PMK 48/2025** was named in the brief for gold, but the search results did not show it governing retail gold trades. PMK 51/2025 and 52/2025 (amending PMK 48/**2023**) were the relevant rules — [D Consulting](https://www.dconsulting.id/pajak-pedagang-emas/).
- **Gold buyback conflict.** One broker says 0.25% now applies to Antam buyback and 1.5%/3% is obsolete — [KAF Sekuritas, Nov 2026](https://www.kafsekuritas.co.id/id/post/apa-itu-spread-emas-antam-arti-cara-hitung-dan-data-terbaru-november-2026). But Antam's president director told parliament in March 2026 that 0.25% applies to bullion banks while state-owned firms still collect 1.5%, and asked for equal treatment — [BCA Sekuritas](https://bcasekuritas.co.id/latest-news/news/antam-minta-penyetaraan-tarif-pph-22-pembelian-emas-oleh-bumn). December 2026 reports still quote Antam's 1.5% notice. Some media still quote 3% without NPWP; Industry.co.id reports 1.5% with or without NPWP.
- PPh 22 on gold buyback is not final and can be credited in the annual return — [Literasi Hukum](https://literasihukum.com/pajak-emas-batangan-pph-22-buyback-lapor-spt).
- US dividends not reinvested in Indonesia are taxed at progressive Article 17 rates, not the 10% final rate, with credit for foreign tax — [Uang Bijak](https://uangbijak.com/artikel/pajak-dividen), [DDTC](https://news.ddtc.co.id/dividen-luar-negeri-juga-dikecualikan-dari-pph-begini-prosedurnya-1802109).
- **Outlook:** in May and on 27 August 2026 the finance minister said there were no plans to raise tax rates in 2027 — [Kontan](https://nasional.kontan.co.id/news/menkeu-purbaya-janji-tak-ada-kenaikan-tarif-dan-pajak-baru-pada-tahun-2027); in between he also signalled possible new taxes if growth reaches 6% — [Infobank](https://infobanknews.com/purbaya-kasih-sinyal-bakal-tarik-pajak-baru-tahun-depan).

**SPT annual asset reporting (Coretax)**
- Assets go in Attachment 1 Part A, which has seven tables — [DDTC](https://news.ddtc.co.id/literasi/tips-trik/1816984/cara-buat-file-xml-untuk-pelaporan-harta-dengan-skema-impor-di-coretax). Stocks, bonds, funds and crypto go in the investment/securities table; gold goes in "other assets" (table 6) — [Ortax](https://ortax.org/subjek-pilihan/13/ini-format-baru-pelaporan-harta-di-spt-pph-op-coretax), [DDTC](https://news.ddtc.co.id/literasi/tips-trik/1816896/cara-laporkan-emas-dan-harta-lainnya-di-spt-tahunan-wpop-via-coretax).
- Reported codes: stocks 031/032, crypto 039 "other investments", mutual funds 0307 using the *fund's* tax number. The 3-digit and 4-digit formats come from different articles; check the current code list — [Ortax](https://ortax.org/cara-pelaporan-harta-pada-spt-tahunan-pph-op), [DDTC FAQ](https://news.ddtc.co.id/berita/nasional/1818791/faq-coretax-simak-10-hal-yang-kerap-ditanyakan-soal-laporan-harta-spt).
- Coretax accepts asset lists by **XML import**. DJP publishes Excel-to-XML converters per asset group (cash, investments/securities, receivables, immovable, other) — [DJP guide v20260310](https://pajak.go.id/sites/default/files/2026-03/Tata%20Cara%20Pembuatan%20XML%20SPT%20OP%20v20260310.pdf), [DJP template page](https://pajak.go.id/id/kenali-coretax/spt-tahunan/template-xml).
- The current-value column uses year-end condition; for stocks, closing price at year-end can be used — [DDTC](https://news.ddtc.co.id/berita/nasional/1817372/ingat-nilai-saat-ini-di-lampiran-harta-didasarkan-kondisi-akhir-tahun). Ortax's guide speaks of acquisition cost, so store both.
- PMK 108/2025 (in force 1 Jan 2026) makes crypto providers report user data to DJP; cross-border exchange starts in 2027 on 2026 data — [DDTC](https://news.ddtc.co.id/berita/nasional/1816348/resmi-adopsi-carf-djp-bisa-intip-dan-pertukarkan-data-aset-kripto), [Bisnis.com](https://ekonomi.bisnis.com/read/20260111/259/1943368/siap-siap-pedagang-kripto-lapor-pajak-ke-purbaya-mulai-2027).

### Inferences
**Net-value formulas**
- Stocks: `net = qty × price × (1 − sell_fee − 0.001)`
- Crypto: `net = qty × price × (1 − fee − 0.0021)`; 0.01 instead of 0.0021 on foreign platforms
- SBN: `net coupon = nominal × coupon/12 × 0.90`. Check: Rp10 million at 7% = Rp52,500 a month, in line with Rp52,497 reported by [Kompas](https://money.kompas.com/read/2026/07/07/162101726/investasi-rp10-juta-di-ori030-berapa-kupon-yang-didapat-setiap-bulan?page=all)
- Deposit: `net = principal × rate × days/365 × 0.80` (skip tax if total deposits are at most Rp7.5 million)
- Gold: `gross = grams × buyback price; net = gross × (1 − rate if gross > Rp10 million)`. Example: 5 g × Rp2,172,000 = Rp10.86 million; net Rp10,697,100 at 1.5% or Rp10,832,850 at 0.25%
- The most coherent reading of the gold conflict is that the rate depends on the buyer: **bullion bank 0.25%, Antam 1.5%**. Make it a per-buyer setting, not one gold rate.

**Design rules**
- Keep tax rates in a remotely updatable table: asset, counterparty, rate, threshold, final or creditable, legal basis, valid_from, valid_to. Do not hard-code.
- Add a dividend tracker: date received, amount reinvested, 31 March deadline, 3-year holding end date.
- Realistic export: a year-end asset file (CSV/Excel) with columns mapped to the DJP converters: code, description, year acquired, acquisition cost, year-end value, institution, account number, tax number, country. Direct XML is a later step because the template version changes. Label it "helper, not tax advice".
- Also export a year summary: final-tax income, non-taxable income (funds, reinvested dividends), foreign income and foreign tax paid, gold PPh 22 credits.

### Gaps
- Regulation texts were not opened. Whether crypto-to-crypto swaps incur 0.21%, how consumers' *gains* on gold are taxed, VAT treatment of bars, and which exchange rate to use for US gains remain unconfirmed.
- US treaty 15% rests on secondary sources; one article also mentions 10%, which other sources tie to direct investment.
- Rules for tax year 2026 returns (filed early 2027) may differ from the 2025-year guides cited.

## 5. Return metrics, alerts, and the evidence on frequent price checking

### Takeaway
Show XIRR (money-weighted, after tax and spread) as the main personal return, and time-weighted return only for benchmark comparison. Default to few, action-linked alerts: a field experiment found traders given infrequent price information invested 33% more in risky assets and earned 53% higher profits.

### Cited Findings
- Money-weighted return captures the effect of the investor's own timing; time-weighted return strips out external cash flows and is what GIPS requires for managers — [PWL Capital](https://pwlcapital.com/calculating-understanding-portfolio-returns/), [Kitces](https://www.kitces.com/?p=24270). The two agree when there are no cash flows; XIRR has no closed-form solution and is solved numerically.
- Larson, List and Metcalfe (NBER 22605, 2016), a field experiment with professional traders: infrequent price information led to 33% more in risky assets and 53% higher profits than frequent information — [NBER](https://www.nber.org/papers/w22605).
- Its literature review cites Benartzi and Thaler (1999): workers put more retirement savings into equities when shown less frequent information (same source).
- Barber and Odean (2000), 66,465 US households, 1991-1996: those trading most earned 11.4% a year versus 17.9% for the market — [Journal of Finance via RePEc](https://ideas.repec.org/a/bla/jfinan/v55y2000i2p773-806.html). A later NBER paper argues how hazardous trading is remains open — [NBER 16022](https://www.nber.org/papers/w16022.pdf).
- ST017 pays on the 10th of each month; its two series mature 10 Nov 2028 and 10 Nov 2030; first early-redemption window for the 2-year series is 27 Oct-3 Nov 2027 — [Bareksa](https://www.bareksa.com/berita/sbn/2026-10-26/setelah-sbr015-sukuk-tabungan-st017-siap-ditawarkan-6-november-ini-jadwal-dan-ketentuannya). ORI030 pays on the 15th from 15 Sep 2026 and matures 15 Jul 2029 / 15 Jul 2032 — [Bisnis.com](https://market.bisnis.com/read/20260706/92/1985720/sbn-ritel-ori030-meluncur-hari-ini-kupon-7-tertinggi-8-tahun-terakhir).

### Inferences
**Metric specification**

| Metric | Formula | Where shown |
|---|---|---|
| Average cost | `new_avg = (qty_old×avg_old + qty_buy×price + buy fees) / (qty_old + qty_buy)`; sales do not change the average | Holding detail |
| XIRR | Solve `Σ CF_j / (1+r)^((d_j−d_0)/365) = 0`; buys negative, sales/coupons/dividends positive, last flow = **net liquidation value** today | Main return, per goal and total |
| TWR | `Π (V_end / (V_start + inflow at start)) − 1` per sub-period | "Versus IHSG" chart only |
| Real return | `(1 + r_net)/(1 + inflation) − 1`, not subtraction | Toggle "after inflation" |
| Gold spread | `(sell − buyback)/sell` | Gold holding |
| Gold break-even | `sell/buyback − 1` | Gold holding |

- Implementation: use bisection with a bracket of about −99% to +1,000%; Newton alone can fail. Hide annualised XIRR for holdings under 1 year and show simple return. Money moved between the user's own assets is not an external flow at portfolio level, but is at asset level.
- XIRR example (own calculation): invest Rp10 million on 2 Jan 2025, Rp5 million on 1 Jul 2025, Rp5 million on 2 Jan 2026; worth Rp22.5 million on 29 Dec 2026. Simple gain 12.5%; **XIRR 7.53% a year**.
- Gold example (own calculation on 26 Dec 2026 prices): spread 11.1%; buyback must rise **12.4%** just to break even, equal to 2.4% a year over 5 years or 1.2% over 10. Always value gold at the buyback price.
- Real-return example: SBN at 6.9% gross = 6.21% net = about 3.1% real at 3.01% inflation; a 3% deposit = 2.4% net = about −0.6% real.
- SBN calendar: generate each payment date from series data (pay day, first coupon, maturity). Show net coupons per month, maturities, early-redemption windows, and a line comparing coupons against tuition due dates.

**Alerts worth building (judgment, informed by the evidence above)**
- *On by default:* monthly contribution due or missed; projected funding ratio below threshold; glide-path step or allocation drift; SBN coupon, maturity, early-redemption and new-offer dates; deposit maturing; LPS rate or limit breach; dividend reinvestment deadline; SPT season; tax-rule change.
- *Off by default:* daily price moves, percentage swings, "top movers", crypto price spikes.
- *Display:* open on goal progress, not today's profit/loss. Default to a monthly summary and long time ranges. Hide daily red/green unless the user turns it on.

### Gaps
- No Indonesian study on price-check frequency was found. The main evidence is from professional traders and US households in the 1990s, so transfer to Indonesian parents is an assumption.
- No study was found testing which alert types improve long-term outcomes; the alert list is reasoned, not proven.
