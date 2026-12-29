# Technical feasibility on Android, and legal / Play Store constraints (Indonesia, as of 29 Dec 2026)

Evidence tags used below. **[read]** = the page itself was opened. **[search]** = only a search-engine summary/extract of the page was available, because the site was blocked in this session (support.google.com, ojk.go.id, ksei.co.id, hukumonline, docs.expo.dev, MDN, developers.google.com) or was not opened (bi.go.id, news sites). Re-open [search] items before relying on exact wording. Not legal advice.

## 1. Build options for a solo developer

### Takeaway
Native Kotlin + Compose covers every feature asked for. Flutter covers nearly all, with some native widget code. PWA and AppSheet are fastest, but weak on widgets and timely background refresh. On every route, on-device price refresh is "about every 15 minutes at best, later when the phone is idle", so none gives real-time alerts without a server push.

### Cited Findings
**Background refresh**
- WorkManager's minimum repeat interval is 15 minutes. The interval is a minimum gap; actual run time depends on constraints and system optimisation — [Android: define work](https://developer.android.com/develop/background-work/background-tasks/persistent/getting-started/define-work) [read]
- In Doze (unplugged, stationary, screen off) network access is suspended and WorkManager tasks do not run until a maintenance window; windows become less frequent over time — [Android: Doze](https://developer.android.com/training/monitoring-device-state/doze-standby) [read]
- `setAndAllowWhileIdle()` / `setExactAndAllowWhileIdle()` can fire in Doze, but no more than once per nine minutes per app — [same](https://developer.android.com/training/monitoring-device-state/doze-standby) [read]
- Google Play prohibits asking for direct battery-optimisation exemption unless the core function is adversely affected; Android's guidance is to use FCM for time-sensitive messages — [same](https://developer.android.com/training/monitoring-device-state/doze-standby) [read]

**Widgets**
- `updatePeriodMillis` does not support less than 30 minutes. Android's own example for a stock ticker every 15 minutes is to set it to 0 and use WorkManager, with the same power restrictions. Jetpack Glance is the recommended Compose-style toolkit — [Android: advanced widgets](https://developer.android.com/develop/ui/views/appwidgets/advanced) [read]
- Flutter: the `home_widget` package connects the app to native widgets; it does not itself let you write widgets in Flutter. It supports Glance; latest version seen 0.9.1 — [pub.dev changelog](https://pub.dev/packages/home_widget/changelog), [Google codelab](https://codelabs.developers.google.com/flutter-home-screen-widgets) [search]

**Alerts**
- On Android 13+, notifications are off by default for newly installed apps until the user grants `POST_NOTIFICATIONS` — [Android: notification permission](https://developer.android.com/develop/ui/views/notifications/notification-permission) [read]
- `SCHEDULE_EXACT_ALARM` is not pre-granted on fresh installs for apps targeting Android 13+; the user must enable it. `USE_EXACT_ALARM` is automatic but limited by Play policy to narrow uses such as alarm clocks and calendars. Android recommends inexact alarms for most apps; these normally arrive within one hour — [Android: alarms](https://developer.android.com/develop/background-work/services/alarms) [read]
- FCM is listed as a no-cost Firebase product — [Firebase pricing](https://firebase.google.com/pricing) [search]

**Encryption**
- All APIs in Jetpack `security-crypto` (EncryptedSharedPreferences, EncryptedFile) were deprecated in 2025 in favour of platform APIs and direct Android Keystore use. Stable 1.1.0 is dated 30 July 2025. Older tutorials recommending it are out of date — [Android: Security releases](https://developer.android.com/jetpack/androidx/releases/security) [read]

**React Native / Expo**
- `expo-background-task` uses WorkManager on Android: 15-minute minimum, inexact, default every 12 hours; one worker, so the last registered task sets the interval — [Expo docs](https://docs.expo.dev/versions/latest/sdk/background-task/) [search]

**PWA**
- Chrome allows Periodic Background Sync only for installed web apps launched as standalone, on a previously used network, with frequency governed by a site-engagement score — [Chrome docs](https://developer.chrome.com/docs/capabilities/periodic-background-sync) [search]
- An early Chrome design document caps it at twice a day; shipped behaviour not confirmed — [design doc](https://docs.google.com/document/d/1FI4x3G6vzEWDplghSx-pH13aAwuGHiUGtXliEkZf0Vc/export?format=pdf) [search]

**AppSheet**
- Free for prototypes, testing and personal use, with up to 10 test users; some automation such as email is not in the free tier — [AppSheet Help](https://support.google.com/appsheet/answer/10104499) [search]
- Listings show Starter about US$5 and Core US$10 per user per month, with offline use — [Capterra](https://www.capterra.com/p/149367/AppSheet/pricing/) [search; aggregator]

### Inferences
Comparison below combines the findings above with general engineering knowledge. **Cells marked * were not source-checked.**

| | Offline data | Home widget | Background refresh | Alerts | Biometric + encryption | Fit |
|---|---|---|---|---|---|---|
| PWA | Yes, browser storage* | No* | Unreliable, possibly ≤2/day | Web push, needs a server* | Weaker: WebAuthn/WebCrypto, DIY* | Quickest prototype |
| Kotlin + Compose | Full (Room)* | Full (Glance) | 15 min+, inexact | Local + FCM | Best: BiometricPrompt + Keystore* | Best if widget matters |
| Flutter | Full (SQLite)* | Via `home_widget`, some native code | 15 min+ via WorkManager plugin* | Local + FCM* | Plugins* | Good if iOS may follow |
| React Native / Expo | Full (SQLite)* | Extra native work or library* | 15 min+, inexact | Local + FCM* | Plugins* | Good if you know JS/React |
| Sheets / AppSheet | Limited, sync-based | No custom widget* | Server-side in Sheets* | Limited by plan | Google account; data in Google cloud* | Validate the idea in a weekend |

- Design consequence: refresh on app open, plus a periodic job; show "last updated" time on every price. Daily closing prices suit stocks, SBN, gold and education goals; only crypto really wants more.
- True price alerts need a small server that watches prices and pushes via FCM. The server can hold only ticker + threshold + push token, not holdings.
- Fixed reminders (SBN coupon date, monthly education saving) need only inexact local alarms.

### Gaps
- Expo widget support on Android not confirmed. No official source fetched for PWA widget support, or for Room, BiometricPrompt and the Flutter background plugin.
- GOOGLEFINANCE coverage/delay for IDX not verified here.
- The Doze page now refers to an FCM "v2" with `RemoteNotification`/`BackgroundSync` types and calls v1 deprecated; not cross-checked against Firebase docs. Check at build time.

## 2. Getting holdings in without a broker API

### Takeaway
Manual entry plus CSV/PDF import is the safe base. Screenshot OCR is a feasible, low-policy-risk convenience. SMS and Accessibility are poor choices for a Play app. Reading notifications is technically possible but fragile and sensitive. No public KSEI API was found, and no open-banking aggregator was found that is realistic for a hobbyist.

### Cited Findings
**KSEI AKSes**
- Access requires an existing securities sub-account at KSEI — [KSEI](https://web.ksei.co.id/education/akses-facility) [search]
- The official guide lets the user pick balances for dates up to the last 90 days, and offers monthly and mutual-fund mutation reports under Portofolioku > Laporan — [KSEI guide](https://ksei.co.id/files/Panduan_Pengguna_Web_AKSes_-_Portofolioku.pdf) [search; guide is from about 2018]
- KSEI's president director said investors can download a 90-day mutation report — [Kontan](https://investasi.kontan.co.id/news/platform-ini-mudahkan-investor-cek-hasil-investasinya-di-pasar-modal) [search]. BCA describes 30 days for mutation data — [BCA, Sept 2025](https://www.bca.co.id/id/informasi/news-and-features/2025/09/26/08/23/akses-ksei-untuk-informasi-investasimu) [search]. The ranges conflict.
- Mutual-fund reports are described as PDF — [Bareksa](https://www.bareksa.com/berita/belajar-investasi/2021-01-21/cara-cek-portofolio-reksadana-secara-periodik-di-akses-ksei) [search]. No source found for Excel/CSV or an API.

**OCR**
- ML Kit text recognition v2 runs on device; the bundled model adds roughly 4 MB per script per architecture, the unbundled one about 260 KB; docs list minimum API 21 and label v2 beta — [ML Kit](https://developers.google.com/ml-kit/vision/text-recognition/android) [search]

**SMS, notifications, accessibility**
- Google Play restricts SMS/Call Log permissions. "SMS-based money management" (e.g. budget trackers) is a possible exception, declared by form and reviewed case by case — [Play Help](https://support.google.com/googleplay/android-developer/answer/10208820?hl=en) [search]
- Apps may not use alternative methods, including other permissions or APIs, to derive data attributed to SMS/Call Log permissions — [Play permissions policy](https://support.google.com/googleplay/android-developer/answer/16558241?hl=en) [search]
- Apps that use AccessibilityService but are not accessibility tools must complete a Play Console declaration — [Play Help](https://support.google.com/googleplay/android-developer/answer/10964491) [search]
- Android 15+ hides notifications it detects as containing one-time codes from ordinary notification listeners — [Android Authority](https://www.androidauthority.com/android-15-sensitive-notifications-3416414), confirmed in practice by [KDE Connect bug](https://bugs.kde.org/show_bug.cgi?id=495146) [search]

**Open banking / aggregators**
- SNAP, Bank Indonesia's national open API payment standard, includes balance information and transaction history. Users can be licensed payment providers (PJP) or non-PJP serving their consumers; consumer consent is required — [PADG 23/15/2021](https://www.bi.go.id/elicensing/helps/PADG_231521_SNAP.pdf), [SNAP governance](https://www.bi.go.id/id/layanan/Standar/SNAP/Documents/SNAP_Pedoman_Tata_Kelola.pdf) [search]
- BCA says API users, PJP or non-PJP serving consumers, must first apply for verification with Bank Indonesia — [BCA developer](https://developer.bca.co.id) [search]
- Chambers' 2026 guide says open banking has yet to be comprehensively implemented in Indonesia — [Chambers Fintech 2026](https://practiceguides.chambers.com/practice-guides/fintech-2026/indonesia/trends-and-developments) [search]
- **Brick**: active, now positions itself as business payment infrastructure (payouts, payments, transaction tracking), with payment services by a BI-licensed company — [onebrick.io](https://onebrick.io/), [About](https://www.onebrick.io/about) [search]. Whether consumer account aggregation is still sold is unconfirmed.
- **Ayoconnect**: described in Oct 2025 as an enterprise payment infrastructure platform focusing on internal restructuring — [Bisnis.com, 25 Oct 2025](https://finansial.bisnis.com/read/20251025/563/1923340/bisnis-fintech-kian-menantang-ayoconnect-fokus-perkuat-restrukturisasi-internal/1) [search]
- **Finantier**: reported to have ceased operations — [DealStreetAsia](https://media.dealstreetasia.com/stories/finantier-said-to-have-shut-down-363369) [search; "said to have", no official confirmation]

### Inferences
| Method | Personal use | Published on Play |
|---|---|---|
| Manual entry | Yes | Yes, the base |
| CSV import | Yes | Yes; offer own template |
| PDF statement | Yes; parsers break when layouts change | Yes, if parsed on device |
| Screenshot OCR | Yes, with confirm screen | Yes, via photo picker, on device |
| Notification listener | Possible, fragile | High risk: sensitive data, and may be treated as an SMS workaround for SMS notifications |
| SMS | Possible | Only by exception |
| Accessibility scraping | Avoid | Avoid |
| Aggregator/SNAP | Not realistic | Requires company, contracts, verification |

- Never ask for broker/bank/KSEI passwords or automate logins: security, terms-of-service and data-law risk.

### Gaps
- No Google Play text specific to NotificationListenerService was found, so "high risk" is a judgement.
- Whether current AKSes offers Excel is unknown; easiest check is to log in and look.
- Brokers' own export formats not covered.

## 3. Google Play and Android distribution rules in 2026

### Takeaway
Personal use is almost friction-free: ADB install is exempt from developer verification and a free limited-distribution account covers up to 50 devices. Publishing has one critical question to settle first: Google directs developers of financial products and services to an **organisation** account (needs a D-U-N-S number), and it is unclear whether a read-only tracker counts.

### Cited Findings
**Account and testing**
- Play registration fee: US$25 — [Android verification FAQ](https://developer.android.com/developer-verification/guides/faq) [read]; one-time per secondary sources.
- Personal accounts created after 13 Nov 2023 must run a closed test with at least 12 testers opted in continuously for the last 14 days before applying for production — [Play Help](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en) [search]. Organisation accounts reported exempt — [Liquid Web](https://www.liquidweb.com/?p=449561) [search; secondary].
- Google's account-type guidance lists "Financial products and services, including banking, loans, stock trading, investment funds, cryptocurrency software wallets, and cryptocurrency exchanges" among those needing an organisation account — [Choose account type](https://support.google.com/googleplay/android-developer/answer/13634885?hl=en); same list in the [Developer Program Policy](https://support.google.com/googleplay/android-developer/answer/18977446?hl=en) [search]
- That policy describes financial products and services as those related to the management or investment of money and cryptocurrencies, including personalised advice — [same](https://support.google.com/googleplay/android-developer/answer/18977446?hl=en) [search]
- Organisation accounts need a D-U-N-S number, which is free and can take up to 28 days — [Android FAQ](https://developer.android.com/developer-verification/guides/faq) [read]

**Target API**
- From 31 Aug 2026, new apps and updates must target Android 16 (API 36); existing apps must target API 35+ to stay visible to new users on newer Android. Extension was possible only to 1 Nov 2026, now passed — [Android: target SDK](https://developer.android.com/google/play/requirements/target-sdk) [read]

**Declarations**
- Every developer with an app on Play, including closed/open testing, must complete the financial features declaration, even to say "none". "Stock trading and portfolio management" is an option — [Play Help](https://support.google.com/googleplay/android-developer/answer/13849271?hl=en) [search]
- One developer reported rejection for an "inaccurate" declaration despite choosing that option (app linked to a broker API) — [forum, Feb 2025](https://support.google.com/googleplay/android-developer/thread/322937464) [search; anecdote]

**Crypto**
- For exchanges/custodial software wallets, Indonesia is a listed country: an OJK licence as a digital financial asset trading provider is required. Non-custodial wallets are out of scope — [Play policy](https://support.google.com/googleplay/android-developer/answer/16329703) [search]. In effect from 29 Oct 2025 — [The Hacker News](https://thehackernews.com/2025/08/google-requires-crypto-app-licenses-in.html) [search]

**Developer verification / sideloading**
- Since 30 Sept 2026 enforcement is live in Brazil, Indonesia, Singapore and Thailand, on certified devices with Android 8+, but only for installs from listed stores: Google Play, HONOR, OPPO, Samsung, Transsion, vivo, Xiaomi. Global extension to all apps on certified devices is planned for 2027 — [Android guide](https://developer.android.com/developer-verification/guides) [read]
- FAQ (15 July 2026): if users sideload the app directly, the requirements "won't apply to your app yet" — [FAQ](https://developer.android.com/developer-verification/guides/faq) [read]. **Conflict:** Google's limited-distribution page says any unregistered package "will no longer be installable" on certified devices in the four countries after 30 Sept — [Limited distribution](https://developer.android.com/developer-verification/guides/limited-distribution) [read]. The FAQ and main guide are more specific, so they are preferred here.
- ADB installs need no verification — [FAQ](https://developer.android.com/developer-verification/guides/faq) [read]
- Limited distribution account: free, no government ID, up to 50 authorised devices, for hobby/non-commercial use; needs a Google account with 2-step verification and a payments profile — [same page](https://developer.android.com/developer-verification/guides/limited-distribution) [read]. (Some older text says 20 devices; current pages say 50.)
- Unverified apps remain installable through a one-time "advanced flow": developer mode, restart, one-day wait, confirmation — [FAQ](https://developer.android.com/developer-verification/guides/faq) [read]
- Full distribution outside Play costs US$25 — [FAQ](https://developer.android.com/developer-verification/guides/faq) [read]

### Inferences
- A price/holdings tracker that never holds keys, funds or orders is not an exchange or wallet, so the OJK crypto licence condition should not apply. Do not add wallet connection or "buy" buttons.
- "Stock trading and portfolio management" is the likely honest declaration for a tracker. That choice may in turn trigger scrutiny of a personal account. Ask Play support in writing before building for release, or plan for an organisation (e.g. an individual company/PT Perorangan; suitability for D-U-N-S not researched).
- PWA avoids both Play and verification.

### Gaps
- No Google source states whether a read-only tracker may be published from a personal account. This is the main unresolved publishing risk.
- Data safety form, privacy policy and account-deletion rules were not researched; expect to need the first two.

## 4. Indonesian regulation

### Takeaway
A tool that only records the user's own holdings and shows prices/calculations appears to sit outside OJK licensing (inference; no OJK statement on trackers found). The line is crossed by recommending specific products, taking money/orders, or comparing and channelling financial products. Device-only storage with no developer access is the strongest way to cut data-law exposure.

### Cited Findings
**Investment advice and recommendations**
- Investment advisers, whether individual or company, need an OJK licence; Bareksa's robo-advisor runs on one (KEP-17/D.04/2021, 20 April 2021) — [Bareksa](https://www.bareksa.com/berita/bareksa/2021-05-24/bareksa-luncurkan-robo-advisor-pertama-di-indonesia-yang-berlisensi-penasihat-investasi-ojk/amp) [search]
- POJK 6/2026 (OJK press release dated 24 June 2026) covers non-licensed parties who disseminate financial-sector information to improve literacy or influence consumer decisions. It separates education, marketing and recommendation. Recommending products whose recommendation requires a licence requires that licence; for capital-market products, an investment adviser licence — [OJK FAQ](https://ojk.go.id/id/regulasi/Documents/Pages/POJK-6-Tahun-2026-Perilaku-Penyampai-Informasi-Sektor-Jasa-Keuangan/FAQ%20POJK%20Nomor%206%20Tahun%202026.pdf), [Katadata](https://katadata.co.id/finansial/keuangan/6a3b96900cb74/ojk-perketat-influencer-keuangan-ini-poin-poin-aturan-pojk-6-tahun-2026) [search]
- OJK can issue written orders and seek blocking of electronic access — [same FAQ/coverage](https://katadata.co.id/finansial/keuangan/6a3b96900cb74/ojk-perketat-influencer-keuangan-ini-poin-poin-aturan-pojk-6-tahun-2026) [search]. Katadata reports it took effect 4 June 2026; check the official text.

**Aggregation and ITSK**
- POJK 3/2024 is the umbrella rule for financial-sector technology innovation (ITSK): sandbox, then registration/licensing — [OJK](https://ojk.go.id/id/regulasi/Pages/POJK-3-2024-Penyelenggaraan-Inovasi-Teknologi-Sektor-Keuangan.aspx) [search]. An amendment draft was in public consultation, page dated 14 Sept 2026 — [OJK draft](https://ojk.go.id/id/regulasi/otoritas-jasa-keuangan/rancangan-regulasi/Pages/Perubahan-POJK-3-2024-tentang-Penyelenggaraan-Inovasi-Teknologi-Sektor-Keuangan.aspx) [search]
- POJK 4/2025, in force 26 Feb 2025, licenses financial services aggregators (PAJK) — [OJK](https://ojk.go.id/id/regulasi/Pages/POJK-4-2025-Penyelenggara-Agregasi-Jasa-Keuangan.aspx), [effective date](https://investortrust.id/financial/59550/ojk-terbitkan-peraturan-penyelenggara-agregasi-jasa-keuangan-berlaku-26-februari-2025) [search]
- Aggregation there means collecting, filtering and comparing information on financial products and services from various institutions — [ABNR](https://www.abnrlaw.com/news/unlocking-the-future-a-deep-dive-into-ojks-new-financial-services-aggregation-regulations) [search]

**Personal data (UU 27/2022, UU PDP)**
- Personal financial data and children's data are "specific" (sensitive) personal data, Art. 4(2) — [UU text, Kemenkeu JDIH](https://jdih.kemenkeu.go.id/download/46c17b53-4a45-411c-9b76-c6799e5769fc/UU_Nomor_27_Tahun_2022%20Perlindungan%20Data%20Pribadi.pdf), [summary](https://www.recordinglaw.com/id/world-laws/world-data-privacy-laws/indonesia-pdp-law-vs-gdpr/) [search]
- Art. 2(2) excludes processing by individuals for personal or household activity. In 2023 the Constitutional Court upheld it; government explained it as personal, non-commercial, non-professional, and home-based business is not exempt — [Hukumonline](https://www.hukumonline.com/berita/a/mk--uu-pdp-lindungi-pemrosesan-data-privat-bersifat-nonkomersil-lt6454b8bc84511?page=2) [search]
- Breach notice is due within 72 hours (3 x 24 h, Art. 46); administrative fines up to 2% of annual revenue (Art. 57) — [summary](https://www.recordinglaw.com/id/world-laws/world-data-privacy-laws/indonesia-pdp-law-vs-gdpr/) [search]
- Implementing rule PP 33/2026 was issued 16 July 2026 and requires a legal basis before processing — [SIP Law Firm](https://siplawfirm.id/id/publikasi/pp-33-2026-pelindungan-data-pribadi-kewajiban-korporasi) [search]
- Timing is reported inconsistently: Katadata says it applies from January 2027 and tightens children's data rules — [Katadata](https://katadata.co.id/finansial/makro/6a9979b7c5745/pp-pelindungan-data-pribadi-berlaku-januari-2027-ini-aturan-baru-data-anak); a Hukumonline opinion says supervisory powers start 16 January 2027 — [Hukumonline](https://www.hukumonline.com/berita/a/menunggu-lembaga-pdp-yang-benar-benar-independen-lt6af43120e356e/?page=all); one law-firm/blog summary in the search results said it is already fully in force (page not pinned down). Check the closing articles of the PP. [search]
- The supervisory agency was still not established as of 5 Nov 2026; its presidential regulation was in the "final stage" — [Katadata](https://katadata.co.id/digital/teknologi/6aec368e80c97/komdigi-perpres-lembaga-pengawas-pdp-masuk-tahap-final) [search]

### Inferences
| Feature | Likely position |
|---|---|
| Record holdings, show value, P/L, allocation | Tracker, no OJK licence apparent |
| Education calculator, user sets return assumption | Tracker/education |
| Reminders for coupon, maturity, user-set price threshold | Tracker |
| "Buy/sell BBCA", model portfolio, risk-profile product picks (AI included) | Likely advice/recommendation: licence risk |
| Compare SBN/fund/gold sellers with referral links | Possible PAJK aggregation and POJK 6/2026 marketing: get advice |
| Pull accounts from banks/brokers for users | Data and possible ITSK/BI issues |
| Take orders, hold money or crypto | Licensed activity |

- **Personal use:** UU PDP's household exclusion should cover you and close family use.
- **Published, device-only, no analytics, no backup to you:** you arguably do not obtain or control users' portfolio data, which sharply lowers practical duties. It is not a blanket exemption: crash logs, analytics, ads, push tokens, support emails and cloud sync are still processing. No regulator statement confirms this reading.
- **Published with your cloud sync:** you become a controller of sensitive financial data, with legal basis, security, user-rights and breach duties. An export file or backup to the user's own Drive, encrypted, avoids most of this.
- For an education goal, store a label ("Kuliah anak 1") and target year, not the child's name or birth date.

### Gaps
- Exact statutory definition of investment adviser, POJK 4/2025 capital and scope articles, and any OJK statement on portfolio trackers were not obtained.
- Small-business relief or DPIA thresholds under PP 33/2026 not found. PSE (Komdigi electronic system operator) registration was not researched and matters if publishing.
- Rights to display IDX and gold prices publicly are a separate licensing question, not covered here.

## 5. Running cost

### Takeaway
Personal use can be Rp0 beyond your time. A small published app starts at US$25 plus little or nothing monthly if it is device-only; licensed price data, not hosting, is the likely cost driver.

### Cited Findings
- ADB install and limited-distribution account: free — [FAQ](https://developer.android.com/developer-verification/guides/faq), [Limited distribution](https://developer.android.com/developer-verification/guides/limited-distribution) [read]
- Play registration US$25 — [FAQ](https://developer.android.com/developer-verification/guides/faq) [read]; D-U-N-S free — [same](https://developer.android.com/developer-verification/guides/faq) [read]
- Firestore free tier: 1 GiB stored, 50,000 reads/day, 20,000 writes/day, 20,000 deletes/day, 10 GiB outbound/month — [Firestore quotas](https://firebase.google.com/docs/firestore/quotas) [search]
- FCM free of charge — [Firebase pricing](https://firebase.google.com/pricing) [search]
- AppSheet free for personal use; paid from about US$5/user/month — [AppSheet Help](https://support.google.com/appsheet/answer/10104499), [Capterra](https://www.capterra.com/p/149367/AppSheet/pricing/) [search]

### Inferences
| Item | Personal | Small published app |
|---|---|---|
| Distribution | Rp0 | US$25 once |
| Backend | None | US$0 if device-only or within free tier |
| Push alerts | Local notifications | FCM US$0 + small price-watching job |
| Domain/privacy page | None | Free host possible; own domain optional |
| Price data | Free sources, personal-use terms | Unknown; budget for a licensed feed |
| Company + D-U-N-S | None | Only if organisation account is required; company cost not researched |

- One shared cached price file served to all users costs far less than each phone calling a data API, but only if the data terms allow redistribution.

### Gaps
- Cloudflare Workers/Vercel free-tier limits, company set-up cost, and price-feed pricing not verified.

## Route summary (inference)
1. **Start personal:** Kotlin/Compose or Flutter, device-only encrypted storage, manual + CSV entry, install via ADB or a free limited-distribution account. Before 2027's global expansion, register the package so installs keep working.
2. **Fastest test of the idea:** Google Sheets/AppSheet or PWA, accepting no real widget.
3. **Publish later only after settling:** (a) personal vs organisation Play account, (b) right to redistribute prices, (c) no recommendations or referral comparison, (d) device-only data and an accurate privacy policy.
