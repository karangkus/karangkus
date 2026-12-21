# UX/UI Design for Pre-literate Children (4-6) and Weaving Numeracy/Literacy into a Coding Game

Research note (2026-12-21). Method caveat: the session's network blocked full-page fetches of nngroup.com, developers.google.com, paud.id and pmc.ncbi.nlm.nih.gov, so findings below come from search-result extracts of those pages and of other primary sources. Specific numbers were kept only where a search extract quoted them; anything unverified is in Gaps.

## 1. Design guidelines for young children (touch, audio, icons, feedback, errors, choices, sessions)

### Takeaway
For ages 4-6: use large tap targets (at least 2 cm x 2 cm, roughly 4x the adult size), tap as the main gesture, spoken (voice-over) instructions paired with visuals because most under-5s cannot read, immediate and obvious multisensory feedback, and a clearly stated goal per level. Distracting "enhancements" mid-task are what most hurt learning value in real apps.

### Cited Findings
- NN/g (testing ages 3-12 in the US and China) recommends a minimum touch target of 2 cm x 2 cm for young children, about four times the 1 cm x 1 cm adult guideline; small, hard-to-see targets confused children (7-year-olds struggled to tap an ad's close button) — [NN/g: Physical Development and UX for Children](https://www.nngroup.com/articles/children-ux-physical-development/)
- NN/g: tapping big targets is easy for all children; dragging with a mouse/trackpad is hard for young kids, especially over long distances; for desktop, children under 9 should use simple clicks/keyboard rather than drag or precise mouse work; NN/g suggests offering both options (drag the item OR tap the destination) — [NN/g article](https://www.nngroup.com/articles/children-ux-physical-development/); [NN/g Young Users topic](https://www.nngroup.com/topic/young-users/)
- Practitioner guidance gives somewhat different numbers: tap targets at least 75x75 px and text of 18-19 px (Smashing Magazine, 2024) — [Smashing Magazine: A Practical Guide to Designing for Children](https://smashingmagazine.com/2024/02/practical-guide-design-children)
- UserTesting recommends treating ages 3-5, 6-8 and 9-12 as separate design groups; the youngest benefit most from larger targets — [UserTesting: UX for kids](https://www.usertesting.com/blog/ux-for-kids)
- Google's "Building for kids" guidance: combine sound, visuals, and text because most kids under 5 cannot read and may not know how to turn sound on if it is off — [Google: Designing engaging apps](https://developers.google.com/building-for-kids/designing-engaging-apps)
- NN/g kids cognition: children's reasoning is still developing, so games must state the goal and how to reach it clearly; Mission PAW (Nick Jr.) cited as a good example, Starfall "Counting to 100" as a case where missing instructions confused young kids; "providing instructions is not enough" — they must match children's comprehension. NN/g also observed that under-6s often failed to notice feedback, and in one game audio instructions were blocked by the browser so children never heard them — [NN/g: Kids' Cognition](https://www.nngroup.com/articles/kids-cognition/)
- NN/g tested a PBS KIDS game (Puppy Quest) where visual instructions did not clearly state the goal — [NN/g: Kids' Cognition](https://www.nngroup.com/articles/kids-cognition/)
- MTAGIC (Anthony et al., IJHCS 2019): design recommendations synthesized from six studies of 116 children's touch/gesture input; notes children have more difficulty acquiring targets than adults and that drag-and-drop was too difficult for most young children in earlier work — [Anthony et al. 2019 preprint](https://init.cise.ufl.edu/wp-content/uploads/sites/378/2019/03/anthony-et-al-IJHCS2019-MTAGIC-final-preprint.pdf)
- Hirsh-Pasek et al. "four pillars": apps are educational when learning is active ("minds-on", not just tapping), engaged (on task, free of distraction), meaningful (connected to everyday life) and socially interactive, within a clear learning goal. A 2021 analysis of 100 top educational apps + 24 apps used by preschoolers found overall low scores, and free apps scored significantly lower on engagement than paid apps due to distracting enhancements — [APS: Putting Education in "Educational" Apps](https://www.psychologicalscience.org/publications/educational-apps.html); [Meyer et al. 2021, PMC8916741](https://pmc.ncbi.nlm.nih.gov/articles/PMC8916741); [PubMed 35282402](https://pubmed.ncbi.nlm.nih.gov/35282402/)
- Feedback research: simple outcome feedback (right/wrong) helped children with reading difficulties interpret performance and retry; elaborative feedback was harder for them to understand (Vasalou et al., UCL) — [Benton/Vasalou et al., BJET 2023](https://discovery.ucl.ac.uk/id/eprint/10168485/1/Brit%20J%20Educational%20Tech%20-%202023%20-%20Benton%20-%20Exploring%20how%20children%20with%20reading%20difficulties%20respond%20to%20instructional.pdf); corrective feedback effects depend on prior knowledge (helped low-knowledge children, hindered moderate-knowledge ones) — [Fyfe & Rittle-Johnson 2015](https://news.vanderbilt.edu/files/FyfeRittleJohnson2015_JEP.pdf)
- PBS KIDS' public style guide covers brand/contrast/typography (cites WCAG large text = 18pt, or 14pt bold) but not interaction/audio rules — [PBS KIDS Style Guide](https://pbs-kids-brand.pbskids.org/downloads/pbs-kids-style-guide.pdf)

### Inferences
- Baseline spec for the game: tap targets >= 2 cm physical (on a typical tablet ~ 90-120 px at 1x density, verify per device DPI), ample spacing, no tiny close/back buttons for the child; parent-only controls behind a parental gate.
- Instruction model: every level opens with a short voice-over in Bahasa Indonesia plus an animated "ghost hand" demo; a persistent "speaker/replay" button re-plays the instruction. Never depend on audio alone (sound may be muted) or text alone (child can't read).
- Gesture model: primary interaction = tap-to-place (tap a command block, it snaps into the program strip); offer optional drag as an alternative, short distances only. Avoid multi-touch, long-press, double-tap and precision drawing.
- Feedback: immediate, big and multisensory (sound + animation + character reaction) on every tap; for errors use simple outcome feedback ("hmm, coba lagi" + character showing where it bumped) rather than verbal explanations; no red X, no loss of lives, no punishing sounds.
- Choices: keep the block palette small at first (2-3 command types, e.g. maju/belok/ulang) and add new blocks gradually. (No authoritative numeric "max choices" source found; see Gaps.)
- Avoid mid-task distractions (pop-ups, ads, unrelated animations) per the four-pillars evidence.

### Gaps
- Could not retrieve full NN/g text (fetch blocked) for exact guidance on number of on-screen choices, session length, or icon-only navigation.
- No official public PBS KIDS or Sesame Workshop interaction-design guideline was found; PBS's public guide is brand-only. Hourcade's "Child-Computer Interaction" book not accessed directly.
- No authoritative source found giving an exact "maximum number of choices per screen" for 5-year-olds.

## 2. Motor skills of 5-year-olds relevant to touch input

### Takeaway
5-year-olds tap reliably but are less precise than adults at hitting targets; drag is feasible on touchscreens for 5-6-year-olds and can even help learning, but is harder over long distances and with a mouse.

### Cited Findings
- 2cm targets and tap/swipe preference for young children; dragging over long distance is hard — [NN/g](https://www.nngroup.com/articles/children-ux-physical-development/)
- Children have more difficulty acquiring targets than adults; MTAGIC compiled recommendations from 116 children — [Anthony et al. 2019](https://init.cise.ufl.edu/wp-content/uploads/sites/378/2019/03/anthony-et-al-IJHCS2019-MTAGIC-final-preprint.pdf); see also [Woodward et al. CHI 2016](https://init.cise.ufl.edu/wp-content/uploads/sites/378/2017/05/Woodward-et-al-CHI2016_0.pdf) on how interface complexity affects children's touch interactions
- A study of 70 children aged 5-6 randomly assigned to drag vs tap in a number-estimation task found drag generally gave better performance, and on difficult estimations the drag group was more accurate and faster — [search-extract of study indexed at BVS/MEDLINE mdl-38889478](https://pesquisa.bvsalud.org/bvsvs/resource/es/mdl-38889478)
- A Frontiers 2017 study of 2-4-year-olds found a learning benefit of dragging (a motorically more challenging action), especially for preschool girls — [Frontiers in Psychology 2017](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2017.00578/pdf)
- Cassidy, Read & MacKenzie (INTERACT 2019) used a 2D Fitts' law task ("FittsFarm") to compare finger vs stylus drag-and-drop with 28 children on tablets — [York University page](https://www.yorku.ca/mack/interact2019.html)
- Most existing educational apps for this age only support tap and drag — [Nacher et al., IJHCS](https://riunet.upv.es/bitstream/handle/10251/64752/IJHCS-Nacher.pdf?sequence=2)

### Inferences
- Tap as primary, short drag as secondary. For "move the number token onto the number line" style tasks, drag may actually aid learning (embodied magnitude), so it is reasonable to use drag specifically in numeracy mini-tasks.
- Be tolerant: generous hit areas (larger than the visual), snap-to-slot, ignore accidental palm touches, undo always available.

### Gaps
- Exact accuracy/error rates by target size for 5-year-olds were not retrievable (full papers not fetched).

## 3. Teaching counting, number symbols, letters/syllables via game mechanics; Kurikulum Merdeka PAUD outcomes; coding for young children

### Takeaway
Evidence supports short, dosed app games for subitizing, magnitude, counting and numeral matching; Indonesian early reading commonly uses the syllable (suku kata, "ba-bi-bu"/Ba-Ca-Ma) method; Kurikulum Merdeka's Fase Fondasi bundles literacy, math, science, technology, engineering and art into one element and explicitly does not want PAUD success measured only by reading/writing/counting. Coding curricula for 5-7-year-olds (ScratchJr, KIBO) center on sequencing and show coding gains, with math/literacy transfer mediated by coding growth.

### Cited Findings
Numeracy
- Four app games targeting magnitude, subitizing, number facts and estimation improved experimental groups' numerical skills vs controls (Frontiers in Psychology, Sep 2022) — [DOAJ record](https://doaj.org/article/8e2ea0f14df04ec1920786b99a919466)
- "Race in the Outback" number board-game app was studied with disadvantaged preschoolers for gains in magnitude comparison, number line estimation, counting and numeral identification — [MERGA 2014, Goodwin](https://merga.net.au/wp-content/uploads/DOCS/common/Uploaded%20files/Annual%20Conference%20Proceedings/2014%20Annual%20Conference%20Proceedings/merga37_goodwin.pdf)
- A preschool iPad counting game started with counting sets and matching sets to numerals, run ~10 min/day for ~15 days — [core.ac.uk paper](https://core.ac.uk/download/334435979.pdf)
- Caution: a child using the Fingu app found a strategy to succeed without actually recognizing the quantity, bypassing the subitizing goal — [Springer, Digital Experiences in Mathematics Education 2025](https://link.springer.com/article/10.1007/s40751-025-00186-9)
- Dosage matters for gains in magnitude comparison (Funexpected log-data analysis) — [Siddiqui, UCL thesis](https://discovery.ucl.ac.uk/id/eprint/10197089/3/Siddiqui_10197089_Thesis.pdf)
- Instruction often over-emphasizes counting; subitizing and counting may be a continuum — [MERGA 2014](https://merga.net.au/wp-content/uploads/DOCS/common/Uploaded%20files/Annual%20Conference%20Proceedings/2014%20Annual%20Conference%20Proceedings/merga37_goodwin.pdf)

Indonesian syllable reading method
- Metode suku kata starts from open syllables (ba, bi, bu) which are combined into meaningful words; also called Ba-Ca-Ma / syllabic method — [Jurnal Generasi Emas, UIR](https://journal.uir.ac.id/index.php/generasiemas/article/download/30641/10481/113054); [Murhum journal](https://murhum.ppjpaud.org/index.php/murhum/article/download/1362/527/7142)
- Experiment in TK Buleleng: syllable method with illustrated word cards had a significant effect on early reading (t = 2.466, sig. 0.017) — [Undiksha journal](https://ejournal.undiksha.ac.id/index.php/MI/article/download/21417/13365/33260)
- Classroom action research with ages 5-6: flash cards effective and enjoyable for early reading — [UNS ECEDJ](https://jurnal.uns.ac.id/ecedj/article/download/116112/55027)
- Caveat: most Indonesian studies are small PTK/simple experiments; one article notes Ba-Ca-Ma had not been specifically studied for ages 5-6 in PAUD — [Akselerasi, UIN KHAS](https://akselerasi.uinkhas.ac.id/index.php/aksel/article/download/839/116/1915)

Kurikulum Merdeka PAUD (Fase Fondasi)
- CP Fase Fondasi has three integrated elements: Nilai Agama dan Budi Pekerti; Jati Diri; and Dasar-Dasar Literasi, Matematika, Sains, Teknologi, Rekayasa, dan Seni. At the end of the phase children show "dasar-dasar kemampuan literasi, matematika, sains, teknologi, rekayasa, dan seni" — [Kemendikbudristek CP PAUD (BAN PAUD PNF)](https://banpaudpnf.kemdikbud.go.id/upload/download-center/Capaian%20Pembelajaran%20PAUD_1676900877.pdf); [kurikulum.kemdikbud.go.id document](https://kurikulum.kemdikbud.go.id/file/1689392629_manage_file.pdf)
- Goal of CP Fase Fondasi is building foundational abilities with attention to child well-being; the "six foundational abilities" are explicitly not CP or KD — [V4 Booklet IKM PAUD, Paudpedia](https://paudpedia.kemdikbud.go.id/download/2024/program-prioritas/V4_Booklet_IKM_PAUD.pdf)
- Literacy in this context includes speaking ability, vocabulary, phonemic awareness and print awareness; the curriculum aims to dispel the notion that PAUD success is measured only by reading, writing and counting — [Jurnal Pendas Unpas](https://journal.unpas.ac.id/index.php/pendas/article/download/18811/8435/75325)
- Scope and example indicators document (BAN PAUD PNF) — [Lingkup CP serta Contoh Indikator](https://banpaudpnf.kemdikbud.go.id/upload/download-center/Lingkup%20Capaian%20Pembelajaran%20Serta%20Contoh%20Indikato_1680941341.pdf)

Coding for young children
- ScratchJr and KIBO target roughly ages 5-7; early curriculum focus is sequencing, which also supports reading, writing and math — [Bers 2019, Coding as Another Language](https://sites.bc.edu/devtech/wp-content/uploads/sites/181/2019/11/Bers2019_Article_CodingAsAnotherLanguageAPedago.pdf); [PBS Parents: What kids can learn through coding](https://www.pbs.org/parents/thrive/what-kids-can-learn-through-coding)
- Cluster RCT of the CAL curriculum: improved coding skills; curriculum had no significant direct impact on literacy/math achievement, but coding-skill growth positively predicted both — [AERA paper draft](https://sites.bc.edu/devtech/wp-content/uploads/sites/181/2024/04/AERA-Standardized-Assessment-Paper-1.pdf); [Alrawashdeh & Bers 2026, "Do early CS skills transfer"](https://sites.bc.edu/devtech/wp-content/uploads/sites/181/2026/05/Do-early-CS-skills-transfer.pdf)

### Inferences (mechanic ideas, mapped to evidence)
- Repeat block with dot pattern + numeral: the "ulang" block shows a dice-style dot pattern (subitizing for 1-5) next to the numeral and a voice saying "tiga kali"; the child picks the count by tapping dots. Progress from dots only -> dots+numeral -> numeral only (concrete to symbolic).
- Path = number line: the grid path is numbered 1-10; each "maju" step counts aloud ("satu, dua, tiga..."), building one-to-one correspondence and magnitude. Optional drag-a-token-onto-line tasks for estimation.
- Anti-guessing: require the quantity to matter (e.g., robot must stop exactly on the star 3 squares ahead), so the Fingu-style bypass isn't possible.
- Syllable collecting: the character walks a path picking up syllable tiles (BA, BU, KU) that are spoken aloud when touched; at the end the collected syllables combine into a picture word (BU-KU -> picture of book) with audio. Order of collection = program sequence, so sequencing (coding) and syllable blending (literacy) reinforce each other.
- Start with open syllables (vowels a-i-u-e-o, then b, m, p, s etc.), uppercase letters, always paired with sound and a picture.
- Keep sessions short and dosed (studies used ~10 min/day); align level themes to Fase Fondasi's integrated STEAM element rather than drill-only content.
- Map progress to curriculum language for parents/teachers (literasi: kesadaran fonemik/cetak; matematika: membilang, lambang bilangan; teknologi/rekayasa: urutan, pemecahan masalah) without grading the child.

### Gaps
- Exact verbatim CP sub-statements for literacy/numeracy in the latest (2024-2025) BSKAP decree were not retrieved; check kurikulum.kemdikbud.go.id for the current Keputusan Kepala BSKAP before quoting.
- No rigorous RCT found specifically on app-based Indonesian syllable-method learning.
- No large RCT found specifically on number-line games for 5-year-olds.

## 4. Ethical motivation/reward design and child privacy (COPPA, UU PDP 27/2022, PP Tunas, store rules)

### Takeaway
Manipulative design is pervasive in preschool apps (about 4 in 5), so the game should explicitly avoid idle nagging, purchase pressure, re-engagement lures, loot boxes and streaks. For privacy: Indonesia's UU PDP Pasal 25 requires special handling and parental/guardian consent for any child data; PP 17/2025 (PP Tunas) applies to child-facing digital services from 28 March 2026; COPPA's amended rule had a compliance deadline of 22 April 2026; Apple Kids Category and Google Play Families restrict third-party analytics/ads and require parental gates.

### Cited Findings
Dark patterns
- Radesky et al. (JAMA Network Open): apps used by 160 children aged 3-5; most apps had manipulative design aimed at prolonging play, prompting re-engagement and purchase pressure; e.g., characters saying "Don't just stand there, do something!" when the child is idle; most prevalent in apps used by children of lower-education households — [PMC9206186](https://pmc.ncbi.nlm.nih.gov/articles/PMC9206186/); [Michigan Medicine](https://www.michiganmedicine.org/health-lab/design-tricks-commonly-used-monetize-young-childrens-app-use); [EurekAlert](https://www.eurekalert.org/news-releases/956153)
- Coverage reports 4 in 5 apps used manipulative designs — [inkl](https://inkl.com/news/four-in-five-apps-for-children-use-manipulative-design-to-encourage-purchases)
- Radesky-coauthored study of 451 preschool apps found frequent transmission of persistent identifiers to third parties — [NSF PAR](https://par.nsf.gov/servlets/purl/10331713)
- 2025 preprint: all 20 free children's apps in German-speaking markets contained multiple deceptive patterns, median 5.5 per app — [arXiv 2512.17819](https://arxiv.org/html/2512.17819)

Indonesia
- UU 27/2022 Pasal 25: (1) processing of children's personal data is carried out specially ("secara khusus"); (2) it must obtain consent from the child's parent and/or guardian per statutory regulations — [Wikisource UU 27/2022](https://id.wikisource.org/wiki/Undang-Undang_Republik_Indonesia_Nomor_27_Tahun_2022); [JDIH Kemenkeu PDF](https://jdih.kemenkeu.go.id/download/46c17b53-4a45-411c-9b76-c6799e5769fc/UU_Nomor_27_Tahun_2022%20Perlindungan%20Data%20Pribadi.pdf)
- Commentary: UU PDP lacks a clear definition of children's data and weak rules on the form of parental consent — [UMRI journal](https://ejurnal.umri.ac.id/index.php/JEQ/article/download/9214/3581/31603)
- PP 17/2025 (PP Tunas) on electronic system governance for child protection, promulgated 28 March 2025; covers social media and online games; children under 13 may only have accounts on low-risk products designed specifically for children (per Antara); platforms must verify age and limit profiling of children (Kontan); application reported from 28 March 2026, with Permenkomdigi No. 9/2026 as technical guidance — [BPK: PP 17/2025](https://peraturan.bpk.go.id/Details/316698/pp-no-17-tahun-2025); [Antara](https://www.antaranews.com/berita/5520447/pp-tunas-bantu-orang-tua-lindungi-masa-depan-anak); [Kontan](https://industri.kontan.co.id/news/pp-tunas-berlaku-platform-digital-wajib-verifikasi-usia-dan-batasi-profiling-anak); [NU Online](https://nu.or.id/nasional/pp-tunas-diterapkan-dpr-tekankan-pengawasan-dan-keseriusan-implementasi-egCaN); [Bisnis.com](https://teknologi.bisnis.com/read/20260513/84/1973319/sederet-standar-pengukur-efektivitas-platform-patuhi-pp-tunas). Note: media report different age thresholds (13 vs 16) — likely tied to platform risk categories; unconfirmed.

US (COPPA)
- Amended COPPA Rule published 22 April 2025, effective 23 June 2025, general compliance deadline 22 April 2026; adds written information security program, written data retention policy, new verifiable parental consent methods — [Federal Register](https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule); [BBB National Programs](https://bbbprograms.org/media/insights/blog/coppa-amended); [Davis Polk](https://www.davispolk.com/insights/client-update/ftc-prioritizes-coppa-enforcement-new-compliance-obligations-take-effect)

App stores
- Apple Kids Category (guideline 1.3): no third-party analytics or advertising except limited cases that don't transmit IDFA or identifiable info; parental gates to prevent unsupervised purchases and link-outs; rules persist even if category is later deselected — [Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/); [Apple parental gates page](https://developer.apple.com/app-store/parental-gates/); [Apple news 2019](https://developer.apple.com/news/?id=091202019a)
- Google Play Families Policy: child-targeted apps showing ads must use only Families self-certified ads SDKs; ads must not be deceptive or cause inadvertent clicks; children see non-personalized ads; mixed-audience apps need neutral age screen — [Google Play Families Policy](https://support.google.com/googleplay/android-developer/answer/9893335); [Families Self-Certified Ads SDK Policy](https://support.google.com/googleplay/android-developer/answer/12918983)

### Inferences
- Reward design: intrinsic and finite. Celebrate completion of a level (animation, character dance, stamp/sticker in a sticker book), no currencies, no loot boxes/random rewards, no daily streaks, no "come back" push notifications, no idle-nagging characters, no timers that pressure. End each session with a calm "selesai" wrap-up screen (natural stopping point) that pairs well with the eye-health play-limit feature.
- Simplest compliant architecture: offline-first, no account for the child, no ads, no third-party analytics SDKs, data (progress, play-time logs) stored on device only; any parent dashboard or cloud sync behind a parental gate with explicit parental consent (UU PDP Pasal 25; COPPA if distributed in the US). This also positions the app as a "low-risk product designed for children" under PP Tunas.
- Use first-party, aggregate, non-identifying telemetry only if needed, with parent opt-in.

### Gaps
- Exact text of PP Tunas articles (age thresholds, risk-classification criteria, obligations for low-risk child apps) and Permenkomdigi 9/2026 were not retrieved; consult peraturan.bpk.go.id and jdih.komdigi.go.id.
- Implementing regulation (PP) for UU PDP specifying how parental consent must be verified was not found.
- Full prevalence breakdown by manipulative-design category in Radesky et al. could not be fetched.
