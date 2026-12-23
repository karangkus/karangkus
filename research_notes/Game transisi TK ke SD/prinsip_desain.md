# Prinsip desain game edukatif browser untuk anak 5-6 tahun (belum lancar membaca)

**Read first (verification level).** Full-page fetching was blocked by this session's network settings (nngroup.com, init.cise.ufl.edu, joanganzcooneycenter.org, readium.org, jdih.komdigi.go.id and pmc.ncbi.nlm.nih.gov all failed to resolve). Every cited finding below comes from search-result extracts of the linked pages, not from full texts I read. Items marked [secondary] come from news, blogs or vendors. "Inferences" are design proposals, not findings.

## 1. Interaction: targets, gestures, choices, audio, error feedback, session length

### Takeaway
Use tap as the only required gesture, with targets of at least 2 cm x 2 cm, narration for every instruction, and an immediate response on touch-down. No source was found for an ideal number of choices or an ideal app session length, so those numbers are design judgment.

### Cited Findings
- Touch targets for young children should be at least 2 cm x 2 cm, four times the (area of the) 1 cm x 1 cm adult recommendation. — [NN/g, children's physical development](https://www.nngroup.com/articles/children-ux-physical-development/)
- Children under 5 have limited motor abilities and need very simple physical interactions on touchscreens. — [NN/g](https://www.nngroup.com/articles/children-ux-physical-development/)
- Tapping is among the most intuitive interactions for preschoolers; pinching and flicking are often difficult. — [Sesame Workshop guide via Joan Ganz Cooney Center](https://joanganzcooneycenter.org/?p=19607); [coverage](https://licensinginternational.org/news/sesame-workshop-shares-tips-for-creating-touch-screen-content-for-preschoolers). The guide dates from 2012 and draws on 50+ Sesame studies.
- Children often keep a finger pressed until something happens, so register the action on touch, not on release. — [Coverage of Sesame guide](https://licensinginternational.org/news/sesame-workshop-shares-tips-for-creating-touch-screen-content-for-preschoolers)
- Children tend to hold tablets in landscape and rest wrists on the bottom edge, so hotspots there are triggered by accident. — [Same Sesame coverage](https://licensinginternational.org/news/sesame-workshop-shares-tips-for-creating-touch-screen-content-for-preschoolers)
- Drag-and-drop is affected by motor development; "tap-and-tap" (tap the item, then tap the destination) is a recommended alternative. — [UXPA Magazine, Playful Interfaces](https://oldmagazine.uxpa.org/?p=11776)
- Targets with a small gap to the screen edge doubled the miss rate, and 99% of those misses fell in the gap; the advice was to align targets flush with the edge. Sample was ages 7-17, not 5. — [Anthony et al. ITS 2012 talk](https://fr.slideshare.net/umbcinfosystems/anthony-etalits2012talk)
- In 28 children aged 4-7, weaker fine-motor skill and weaker executive function both went with missing more targets (moderate correlations). — [Chen et al., ICMI 2020](https://init.cise.ufl.edu/wp-content/uploads/sites/378/2017/03/chen-et-al-ICMI2020.pdf)
- Provide spoken dialogue plus visual reinforcement, because preschoolers usually cannot read. Children expect immediate feedback, and sound effects are an effective way to confirm input. For read-aloud, it works best if a child cannot interrupt the narration. — [Coverage of Sesame guide](https://licensinginternational.org/news/sesame-workshop-shares-tips-for-creating-touch-screen-content-for-preschoolers)
- Attention at age 5: popular rules of thumb say about 10 minutes, or 10-15 minutes on an engaging task. Weak evidence. — [Today's Parent](https://www.todaysparent.com/kids/attention-span-normal/) [secondary]; [Studycat, a vendor](https://studycat.com/blog/how-can-i-help-my-5-year-old-stay-focused-while-learning-at-home/) [secondary]

### Inferences
- **Size in CSS px:** 2 cm = 0.79 in. That is about 126 px on a device with ~160 CSS px per inch (typical phone) and about 104 px at 132 per inch (standard iPad). Practical rule: main buttons at least 120 px, never below 100 px, with gaps of at least 16-24 px. The gap size is judgment.
- **Tap only.** Offer drag as an optional extra with generous snapping, and always support tap-then-tap. Avoid double-tap, pinch, long-press, flick and hover.
- Respond on `pointerdown` with visible change and sound within ~100 ms; debounce repeated taps (~400-600 ms); ignore extra simultaneous touches (palm).
- Keep key controls out of the bottom strip. If something must sit at an edge, extend its invisible hit area all the way to the edge. This reconciles the two edge findings.
- **Choices:** start with 2, rise to 3, cap at 4. This is judgment based on limited working memory and on fitting 120 px targets on a phone.
- A permanent speaker button replays the instruction. Show icon plus voice; keep text only as a caption.
- Narration under ~8 words per sentence. Block answers during the first play of a key instruction, but keep it short (3-4 s) and let the child skip repeats.
- **Session:** missions of 2-4 minutes, about 10 minutes per session, with a natural stopping point.

### Gaps
- Age-5 miss rates by target size are probably in the [MTAGIC 2019 preprint](https://init.cise.ufl.edu/wp-content/uploads/sites/378/2019/03/anthony-et-al-IJHCS2019-MTAGIC-final-preprint.pdf), which could not be opened.
- The Sesame guide's exact wording on double-tap and drag was not confirmed.
- No study found on the best number of answer choices or app session length for age 5.

## 2. Learning design: four pillars, scaffolding, working memory, executive function, rewards

### Takeaway
Build around one clear learning goal; start with spoken hints from the first minute; make difficulty drop when the child struggles; praise effort and strategy, not the child; and avoid "do this to earn that" prizes. Do not claim the game raises executive function in general, because far-transfer evidence is mixed.

### Cited Findings
**Four pillars**
- An app counts as educational when it promotes active, engaged, meaningful and socially interactive learning within a supported learning goal. — [Hirsh-Pasek et al. 2015](https://pure.psu.edu/en/publications/putting-education-in-educational-apps-lessons-from-the-science-of/)
- Coding 100 top-downloaded children's educational apps plus 24 apps preschoolers used most gave low scores on all pillars. Free apps scored lower than paid ones on engagement, because of distracting enhancements. — [Meyer et al. 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8916741)
- A score of 1 (on a 0-3 scale) was the most common rating for all four pillars. — [Penn State news](https://www.psu.edu/news/research/story/top-educational-apps-children-might-not-be-beneficial-promised)

**Scaffolding and mistakes**
- In a 3 x 2 experiment with 240 mostly low-income children aged 4-5, scaffolded verbal hints (versus nonverbal sounds or verbal encouragement) helped them learn new words, most strongly when hints were present from the start of play. — [Mobile app features that scaffold pre-school learning](https://www.scinapse.io/papers/3110870838); [Harvard Reach Every Reader summary](https://reacheveryreader.gse.harvard.edu/which-mobile-app-feedback-and-leveling-designs-best-scaffold-preschool-learning)
- In 171 preschool maths and literacy apps, feedback explaining why an answer was right or wrong was relatively rare, and more than two-thirds did not lower difficulty for struggling children. — [UC Irvine news](https://news.uci.edu/?p=36407); [paper](https://escholarship.org/uc/item/4rd5s8r1)

**Working memory**
- Five- and six-year-olds followed instruction sequences better when they acted them out than when they repeated them verbally; working memory scores correlated with performance (Gathercole et al. 2008). — [As reported in PMC4835523](https://pmc.ncbi.nlm.nih.gov/articles/PMC4835523)
- In 5-year-olds, recall of instructions was substantially disrupted by every simultaneous task tested, including speaking, spatial tapping and counting backwards. — [Yang, Allen & Gathercole](https://eprints.whiterose.ac.uk/id/eprint/91941/8/WM%20in%20spoken%20instructionsPrePrint.pdf)
- A rough teaching-resource figure says the average 5-year-old holds about 2 unrelated words or numbers. Not a study result. — [University of Nottingham HELM](https://nottingham.ac.uk/helm/dev/prism/rlo3/4.html) [secondary]
- Children with poor working memory often fail to complete classroom activities because they forget critical information. — [MRC Cognition and Brain Sciences Unit, Cambridge](https://www.mrc-cbu.cam.ac.uk/our-research/gathercole/classroom-learning/)

**Executive function (EF)**
- Conflicting: a meta-analysis for ages 3-6 found an overall benefit (g = 0.352, k = 123) with no significant difference between near and far transfer. — [Frontiers in Psychology 2019](https://www.frontiersin.org/articles/10.3389/fpsyg.2019.02812/pdf) (link assigned from search results; confirm which listed meta-analysis carries this figure). A 2019 Psychological Bulletin meta-analysis of children found near transfer (g = 0.44) but no convincing far transfer (g = 0.11, p = .11). — [Edinburgh record](https://www.research.ed.ac.uk/en/publications/a-meta-analysis-of-the-experimental-evidence-on-the-near-and-far-/)
- In computer-based EF training for children, standard training was significantly more effective than training with added game elements. — [PMC7726355](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7726355/)
- 110 children aged 3-5 randomised to fantastical pretend play, non-imaginative play or usual activity: only the fantastical group improved on EF. — [Thibodeau et al. 2016](https://git.lsit.ucsb.edu/publicdata/nih-gov/raw/commit/16b4b23030b9c25e5a647a69ebd82dc9aecccaad/pubmed.ncbi.nlm.nih.gov/26835841/index.html). Caveat: no effect on inhibition, and many comparisons with the no-play control were non-significant. — [BPS digest](https://www.bps.org.uk/research-digest/fantasy-based-pretend-play-beneficial-childrens-mental-abilities)

**Rewards and praise**
- Preschoolers who expected and received a reward for drawing later spent less time drawing than those given a surprise reward or none. — [Lepper, Greene & Nisbett 1973](https://typeset.io/pdf/undermining-children-s-intrinsic-interest-with-extrinsic-3qn44yqiou.pdf); [summary](https://teachingcs.substack.com/p/drawing-for-rewards) [secondary]
- One argued boundary: only rewards that convey no information about competence undermine motivation. — [Arkes 1979](https://link.springer.com/article/10.1007/BF01650599) (attribution from search extract)
- Children aged 5-6 (67 and 64 in two role-play studies) showed more helplessness after setbacks when they had received person praise than process praise. — [Kamins & Dweck 1999](https://pubmed.ncbi.nlm.nih.gov/10380873/). Caveat: early evidence rested on two studies from one laboratory. — [Corpus & Lepper 2007](https://www.reed.edu/psychology/motivation/assets/downloads/Corpus_Lepper_2007.pdf)

### Inferences
- **Instruction length:** begin with 1 step, then 2; make 3 the challenge level. Demonstrate, let the child act at once, and do not play music, chatter or animate anything else while an instruction is being given.
- **Instruction-following is itself a good mechanic:** "Bu Guru says: put the book in the bag, then close the bag" is close to a real Grade 1 demand.
- **Hint ladder:** (0) spoken hint with the first task; (1) first miss: gentle neutral sound plus the reason ("Itu untuk makan. Kita cari yang untuk menulis"); (2) second miss: the right area glows or one wrong option disappears; (3) third miss: the character shows it and the child copies. No buzzer, lost lives, red cross or timer.
- **Adaptive rule:** 3 first-try successes in a row = add one step or option; 2 misses in one task = remove one. Hidden from the child. Thresholds are judgment.
- **EF mechanics:** stop/go and "wait for the bell" (inhibition), remember a 2-3 item list (working memory), rule switch (flexibility). Present them as practice of school situations, not as brain training.
- **Rewards:** end with a natural story result (friend smiles, bag is ready), or a surprise keepsake. Avoid coins, shops, streaks, random boxes and pre-announced prizes.
- **Praise script:** "Kamu mencoba lagi sampai bisa" rather than "Kamu pintar".
- **Pillar check:** each tap should need thinking; no decoration unrelated to the goal; scenes match the child's own life; each mission has one prompt to talk with a parent.

### Gaps
- No verified span figure (steps recalled) for age 5; the Gathercole papers could not be opened.
- The exact share of apps rated low quality in Meyer 2021 was not confirmed.
- No direct evidence was found that adaptive difficulty itself moderates learning in this age group.

## 3. Transfer from screen to real life

### Takeaway
At 5-6 a child can carry learning from a touchscreen into physical tasks, at least for similar tasks. The best-supported boosters are practising the same action the child will do in life and parent conversation. Evidence for a school-transition game specifically is thin, so claim "practice and preparation", not proven outcomes.

### Cited Findings
- Children aged 4-6 improved on the Tower of Hanoi whether they practised on a touchscreen or with the physical puzzle, and transferred to the physical version. — [Huber et al. 2016](https://eld.bl.uk/catalog/100030509979_0x000001); supported by a [2017 replication](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2017.01586/full)
- Younger children (2.5-3 years) showed transfer deficits from touchscreen to real objects. — [As reported in the 2017 replication](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2017.01586/full)
- 121 parent-child pairs: children who used the Daniel Tiger app at least 10 minutes each weekday for two weeks used the taught emotion strategies, and some gains remained a month later. Parental guidance was not strictly required. Measures relied on parent report and the show's producer funded the work. — [Media Psychology study](https://informahealthcare.com/doi/full/10.1080/15213269.2018.1476890); [Texas Tech](https://www.depts.ttu.edu/hs/marketing/stories/research/2018/daniel-tiger-study-hdfs.php)
- 127 children aged 2-6: watching the show combined with parent-child conversation about TV produced gains in social skills. — [Texas Tech record](https://scholars.ttu.edu/en/publications/relation-between-active-mediation-exposure-to-daniel-tigers-neigh-12)
- "Batman effect": 180 children aged 4 and 6 did a repetitive 10-minute task with a game available as a distraction. Those pretending to be an admired character worked longest, then third-person self-talk, then first-person. — [White et al. 2017](https://experts.umn.edu/en/publications/the-batman-effect-improving-perseverance-in-young-children/)
- The first-person group spent about 35% (age 6) and just over 20% (age 4) of the time on task. — [BPS digest](https://www.bps.org.uk/research-digest/pretending-be-batman-helps-kids-stay-task)
- If-then plans helped school-aged children ignore attractive distractions, better than simple goals. Not tested on preschoolers in that study. — [Wieber et al. 2011](https://www.socmot.uni-konstanz.de/publications/if-then-planning-helps-school-aged-children-ignore-attractive-distractions)
- Social stories were developed for autistic children; support for typically developing children starting school is mostly practitioner advice. — [Edutopia](https://www.edutopia.org/article/helping-children-special-needs-transition-kindergarten) [secondary]
- One preliminary study tested an app-based social-story programme in two kindergarten classrooms, measuring teacher-rated social skills, not anxiety. — [Professional School Counseling 2020](https://journals.sagepub.com/doi/ref/10.1177/2156759X20919374)

### Inferences
- Make the on-screen action resemble the real one: same objects, order and words (tas, bekal, bel, "Bu, saya mau ke toilet").
- End every mission with one physical task under 2 minutes ("Sekarang coba buka kotak bekalmu"), confirmed by the parent on trust, not by photo.
- Let the child choose a hero, then use it in prompts: "Apa yang dilakukan Kapten Berani?" A good fit for self-distancing, and it works offline too.
- Teach simple cue-action lines ("Kalau bel bunyi, aku berbaris"). Label this as adapted from older-child evidence.
- One parent card per mission: one question, one real task, about 20 seconds to read.
- Include a "say it aloud" step without recording the microphone.

### Gaps
- No controlled study found of a game that reduces school-transition worry in typically developing 5-6-year-olds. This is a possible opening, and also a reason not to over-claim.
- No meta-analysis of touchscreen transfer was confirmed.

## 4. Safety: screen time, manipulative design, privacy, ads

### Takeaway
Design for well under 1 hour a day of total screen time, together with a parent, with a built-in stopping point. The simplest way to respect children's privacy is no account, no ads, no analytics and progress stored only on the device.

### Cited Findings
**Screen time**
- WHO guidance for under-5s: from age 2, no more than 1 hour of sedentary screen time a day; less is better. — [WHO 2019](https://www.who.int/news/item/24-04-2019-to-grow-up-healthy-children-need-to-sit-less-and-play-more)
- IDAI (paediatrician Farid Agung Rahmadi, February 2026): ages 2-6, no more than 1 hour, accompanied, with parent interaction and quality content. — [Metro TV](https://www.metrotvnews.com/read/bJECjn44-bahaya-screen-time-berlebih-pada-anak-idai-ingatkan-dampaknya) [secondary; original IDAI document not located]
- AAP's new policy statement, "Digital Ecosystems, Children, and Adolescents" (online January 2026, Pediatrics February 2026), replaces earlier guidance and moves beyond time limits towards design quality, family context and child-centred design. — [AAP implementation page](https://www.aap.org/en/patient-care/media-and-children/center-of-excellence-on-social-media-and-youth-mental-health/understanding-the-new-AAP-digital-media-guidelines/?form=donate); [HealthyChildren explainer](https://www.healthychildren.org/English/family-life/Media/Pages/helping-kids-thrive-in-a-digital-world-AAP-Policy-Explained.aspx); [Contemporary Pediatrics](https://www.contemporarypediatrics.com/view/aap-calls-for-system-level-changes-to-improve-children-s-digital-media-environments)
- Named engagement-maximising features include autoplay, endless scroll and algorithmic recommendations; commentary adds default push notifications and variable rewards. AAP suggests platforms that nudge users to disengage. — [HealthyChildren news](https://www.healthychildren.org/English/news/Pages/creating-a-child-friendly-digital-world-AAP-releases-new-media-recommendations.aspx); [EPIC](https://epic.org/?p=44512)

**Manipulative design**
- Among apps used by 160 children aged 3-5, only 20% had no manipulative design. Types coded: parasocial pressure, fabricated time pressure, navigation constraints, attractive lures, ad-based pressure. — [Radesky et al. 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9206186/)
- Example: an idle child is told by the character "Don't just stand there, do something!" — [Michigan Medicine](https://www.michiganmedicine.org/health-lab/design-tricks-commonly-used-monetize-young-childrens-app-use)

**Indonesia: PP Tunas (PP 17/2025)**
- Default profiling of children is prohibited unless there is a strong best-interest reason; collecting precise geolocation by default is prohibited unless strictly needed and time-limited. — [PP 17/2025 text, DDTC](https://perpajakan.ddtc.co.id/sumber-hukum/peraturan-pusat/peraturan-pemerintah-17-tahun-2025); [Pasal 18, pasal.id](https://pasal.id/peraturan/pp/pp-no-17-tahun-2025/pasal-18)
- Hidden or non-transparent techniques in products, services and features are prohibited. — [Datahukum](https://www.datahukum.com/peraturan/PP_17_Tahun_2025.html)
- High privacy settings by default are required. — [pendidikan.id](https://pendidikan.id/news/melindungi-anak-di-dunia-digital-tantangan-regulasi-dan-solusi-nyata-untuk-sekolah-indonesia/) [secondary]
- The implementing rule is Permen Komdigi 9/2026, issued 6 March 2026, with age bands 3-5, 6-9, 10-12, 13-15 and 16 to under 18; products may not target children under 3. — [reproduced text](https://portal.kincaimedia.net/permen-komdigi-nomor-9-tahun-2026-159599.html) [secondary]; [TIMES Indonesia on Pasal 20](https://timesindonesia.co.id/times-x/623315/apa-itu-digital-parenting-bagaimana-melindungi-anak-dari-risiko-internet-dan-ai)
- Under-13s may hold accounts only on low-risk services, with parental consent. — [Wardigi](https://wardigi.com/blog/article/pp-tunas-permen-komdigi-9-2026-panduan-kepatuhan-umkm-digital) [secondary]
- Reported effective from 28 March 2026. — [Tirto](https://tirto.id/aturan-batasi-medsos-anak-melindungi-atau-potensi-pelanggaran-hsqA). Another site gives a 6 June 2026 deadline for platform duties. — [Soaltekno](https://soaltekno.lokercepat.id/pp-tunas-platform-digital/) [secondary]

### Inferences
- A 5-6-year-old spans two PP Tunas bands (3-5 and 6-9). Design to the stricter one.
- Privacy setup: no login, name, photo, microphone, location, third-party script or tracker; self-host fonts and audio; keep progress in `localStorage` with a "hapus data" button in the parent area. If the hero has a nickname, keep it on the device.
- Stopping: end screen after one or two missions with a goodbye from the character. No autoplay to the next mission, streaks, notifications, sad character on exit, countdown or idle nagging.
- No ads, purchases or external links on the child's side. Put the parent area behind a simple gate.
- With a 1-hour daily ceiling for all screens, a ~10-minute game leaves room for the rest.

### Gaps
- Whether a free, account-free static web game counts as a regulated electronic system operator, or needs a risk self-assessment, was not settled. Check the official text or get legal advice before a public or commercial launch.
- Age 5 falls outside WHO's under-5 guideline; no numeric WHO recreational screen limit for 5-17 was found in this research.

## 5. Technical: Indonesian speech, autoplay, fallbacks

### Takeaway
Do not depend on browser speech for a child who cannot read. Ship pre-recorded Indonesian audio files as the main voice, use `speechSynthesis` with an `id` voice only as backup, and unlock all sound from a big "Mulai" tap.

### Cited Findings
- iOS Safari has supported speechSynthesis since version 7. — [Can I use](https://caniuse.com/mdn-api_speechsynthesis). Browsers on iOS/iPadOS generally run on Safari's engine and so behave like it. — [Readium WebSpeech notes](https://readium.org/speech/docs/WebSpeech.html)
- Chrome on Android returns an unfiltered list of languages rather than the voices actually installed; if a voice pack still needs downloading, it falls back to an English voice. So "id-ID is in the list" does not prove it will sound Indonesian. — [Readium](https://readium.org/speech/docs/WebSpeech.html)
- `getVoices()` can be empty on the first call in Chrome; wait for `voiceschanged`. — [The Valley of Code](https://thevalleyofcode.pages.dev/speech-synthesis-api)
- Since Chrome 71, `speak()` without prior user activation fails with an error. — [Chrome for Developers](https://developer.chrome.com/blog/new-in-chrome-71); reported as `not-allowed` by a [2026 developer guide](https://textintoaudio.com/speechsynthesis-developer-guide) [secondary], whose title also flags a 15-second cut-off
- An AudioContext created outside a user gesture starts `suspended`; create or `resume()` it inside a click handler. — [MDN best practices](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices)
- `play()` can reject with `NotAllowedError` when autoplay is blocked. — [Chrome autoplay policy](https://developer.chrome.com/blog/autoplay/?authuser=6); general handling in the [MDN autoplay guide](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay)
- Microsoft offers an Indonesian neural voice, Gadis. Availability inside Edge's speechSynthesis was not confirmed. — [SpeakScribe](https://speakscribe.me/voices/indonesian/id-id-gadisneural) [secondary]

### Inferences
- **Sound order:** (1) recorded clip; (2) `speechSynthesis` with a voice whose normalised `lang` starts with `id` (accept `id-ID`, `id_ID`, and legacy `in-ID`); (3) if none, no foreign voice. Show icon animation plus a caption for the parent to read aloud.
- Never let an English voice read Indonesian text; it would confuse a child learning letter sounds.
- Start flow: large "Mulai" button -> resume AudioContext -> speak the first line in the same handler. Add a parent sound check: "Apakah suaranya terdengar jelas dalam Bahasa Indonesia?"
- Keep each utterance to one short sentence to avoid cut-offs. Call `cancel()` before a new line and on `visibilitychange`. Advance the game with a timer as well as `onend`, in case `onend` never fires.
- Every instruction must also be understandable with the sound off: pointing hand, highlight, demonstration.
- Test on real devices: Android Chrome mid-range, iPhone/iPad Safari, Windows Chrome and Edge. Also test in-app browsers such as WhatsApp.

### Gaps
- No source confirmed which Indonesian voices are built into iOS, macOS, Windows or Android. Commonly cited names (Damayanti on Apple, Andika on Windows) are unverified here. Test on the family's own device.
- iOS silent-switch behaviour and speech rate settings for children were not researched.
