# Games by Nafeezie: context for new sessions

## Site layout (since 8 Dec 2026)
- `/` is the front page, Games by Nafeezie (index.html at the repo root). It introduces the three games. A script at its top sends old game links (?source=, ?about, ?how, ?winners, ?v=) to /landed/ with the same query, so push notifications, the old home screen app and shared links keep working.
- `/landed/` is Now You Have Landed (landed/index.html). Everything below about "index.html" means this file. Its share links, calendar reminders, manifest start_url, sw.js default and the daily-push edge function point at /landed/. The edge function file is updated in the repo but only takes effect once it is redeployed; until then the root redirect covers it.
- `/week/` is Wahala Week. `/qul/` is Qul, the Fusha Arabic game. Day 1 flow per place: Root Rush, sentence frames (FRAMES), then a scene where every reply is built from word tiles (w = slots, x = wrong tiles with a reason), then said out loud with optional record-and-compare. Root Forge teaches past-tense endings before the last scene. No speech recognition gate. Characters are SVG (personBase, CAMEL_BASE, face(expr)) with expressions neutral/happy/laugh/shock/wink/think/sad and a talking mouth (Char().talk). Jamila the camel (female, gele, Nigerian or British female voice) is the guide (J lines) and welcomes returning players by name (welcome()). Match pairs (MATCH) teach new words; tile meanings show only for words seen fewer than 2 times (st.seen). Sound uses the device Arabic voice; without one, 🔊 shows setup help.
- Every game links back to `/` with "More games".
- The whole site is ONE home screen app, Games by Nafeezie: manifest.json has id and start_url `/?source=homescreen` (the id matches the very first Landed install so old installs update), scope `/`, hub icons hub-icon-*.png. The front page, /landed/ and /qul/ all link it. `?source=homescreen` stays on the front page; /landed/?source=homescreen redirects there. Week keeps its own manifest. The front page shows a "Save all 3 games" button (install prompt on Android, Share hint on iPhone).


Read this, then read landed/index.html, before changing the landing game.

## The game
- Browser game about a Nigerian's first 30 days in the US, UK, Canada, or Europe. Live at nowyouhavelanded.com.
- Built by Nafeezie (Nafeesat). The repo is nafeezie-jpg/Japa and is served by GitHub Pages from main. The domain is on Namecheap.
- Everything lives in one file, index.html, written in vanilla JS. Other files: sw.js (push notifications), manifest.json and icons (home screen app), supabase/ (SQL and the daily-push edge function).
- Analytics: GoatCounter site "nowyouhavelanded". Player stories come in through Tally form q5480d.

## Nafeezie's rules
- Writing: no em dashes, no "not X but Y", minimal colons and semicolons, warm and plain. Keep replies short.
- Keep the game witty. People laugh while playing.
- More visuals than words. People hate to read.
- Everything should feel random. No fixed endings.

## How the code works
- **State machine.** render() runs the phases intro, scene, result, and end.
- **Globals.** R is the route, L is the place, S is the game state, and idx is the current scene.
- **Scene shape.** `{day, from, sub, text, choices:[{l, fx:{cash,peace,home,future}, set, r}], when, ask, core, credit, label}`.
  - Version pools are chosen with `pickV(key, n)`. It is seeded by the date for Today's Landing, by duo for two-player games, and otherwise by freshPick, which avoids versions this phone saw recently.
- **Game length.** Each game has 15 questions at most (MAX_Q, isCore, planExtras).
- **Day 30.** `finale()` picks one of 5 endings.
- **Meters.**
  - Healthy marks are MARKS = {peace:80, home:65, future:60}, and HOME_CAP = 85. Cash is healthy at SAFE_RENT, 5 months' rent. Raised on 27 Oct 2026 because scores bunched in the 70s.
  - `scoreOf` gives 70 when all four meters are healthy and 100 when all are excellent. Below a healthy mark, points fall away on a curve (power 1.6). The gauge line sits at 70. Ghost Mode needs home under 35, or 5+ refusals with home under 45.
  - From the 2 Nov 2026 board (RULES2, newRules(t)): Home above HOME_CAP only costs points when cash is under SAFE_RENT or peace is under 80 (homeOverdone). The four hard-luck story titles (Family ATM, Running on Prayers, Hustle Without Peace, Ghost Mode) apply up to a score of 79. The progress road keeps the best level any five-game stretch reached. History games are scored by their own time g.t, so old games keep old rules.
- **Visuals (31 Oct 2026).**
  - The header shows each change floating over the meter label (`.dl`), bars slide from the old value (data-w), and a meter below its low mark turns red (`.stat.low`).
  - Messages render as a phone chat (`.chat`): typing dots, then the bubble with a time and ticks. Mummy's voice notes sit inside the chat as a waveform bubble (`.vnb`, playVN).
  - A scene with `post:[who, emoji, caption]` shows a status post card instead of a drawing.
  - Day 30 shows "Your 30 days in pictures": S.moves holds [day, landing, icon, label] for each choice, from moveIcon(); recapHTML() draws it.
- **Verdicts and badges.**
  - VERDICTS (10) give one verdict per game.
  - BADGES (7) can be earned several per game.
  - Both are stored in localStorage under nyhl-verdicts. Icons are in VICON.
- **Today's Landing.**
  - One shared game a day: dailyPlan(ds), with DAILY_EPOCH 2026-10-24.
  - It shows the percentile against today's players.
  - The weekly crown (Best Landing) counts daily games only.
- **Japa experience.**
  - Each Today's Landing counts as one "landing lived" (abroadMonths() counts daily days).
  - The titles in ABROAD_BADGES run Just Landed, JJC (2), Still Converting to Naira (7), Knows the Bus Routes (13), Proper Abroad Person (26), Sends Advice Home (52), Weather Complainer (78), Japa Veteran (130).
  - Practice games ("Practice any route", formerly "Play more") don't count.
- **Result screen, top to bottom.**
  - Verdict card
  - "What it cost you" chips (costParts)
  - Tomorrow card (tomorrowHTML: countdown, streak, landings, title, reminders)
  - Score gauge
  - Meter tiles
  - Lesson
  - Leaderboard box
  - Share card and share links
  - Play again buttons
  - Collection
  - Road to making it
- **Home screen.** Your details, then the Today's Landing hero (or the tomorrow card once played), progress tiles, the My Life Abroad card, "What is this game?" (openAbout, also /?about) and "How it works" (openHow, also /?how) side by side, "Practice any route" (id moredet), and "More" (story links, Naija words, move progress).
- **Move my progress.** openMove copies a NYHL1 code between Safari and the home screen app, which keep separate storage on iPhone.
- **Supabase.**
  - Project mydzixaknqldrcfakirn. The publishable key is in index.html.
  - Table `landings` allows insert and select only, with a guard trigger. The boards are Best landing, Most streetwise, Hardest heart, Softest heart, and Most trusting. The board reset time is BOARD_FROM.
  - Table `push_subs` stores push subscriptions. Edge function `daily-push` runs hourly through pg_cron and sends at 10am local time (the hour column; it was 20 until 27 Oct 2026).
- **Family voice.** CULTURES (yoruba, igbo, hausa, general) are chosen from the player's state of origin. Gendered stories use PRO().

## Europe
- One route (`eu`, currency €). Players pick a country the way they pick a US state. EU_PLACES holds a card per country: language, hello, the appointment everyone dreads (`office`), whether shops close on Sunday or at lunch (`closed`), how people get around (`move`), `fr` for French-speaking, and `en` for Ireland.
- Countries: Germany, France, Italy, Spain, Netherlands, Belgium, Portugal, Austria, Ireland. Add one by adding a card.
- The language barrier carries the route. Ireland (EN()) gets English versions of the language scenes.
- Scenes live in EU(). Pay events, the day 29 moment, and both life chapters have Europe versions.
- Today's Landing only sends everyone to Europe from EU_FROM (2026-10-27), so days already played keep their plan. Move it to the day after merging if that date has passed.
- The leaderboard table only accepted us, uk, and ca. Run the "Europe route" part at the end of supabase/landings.sql once, or Europe games show "Europe joins the leaderboard very soon" instead of a rank.

## Testing
- `python3 tests/full_games.py` plays 24 random full games with the leaderboard mocked. It must print `ISSUES: none`.
- Chromium and Playwright are needed. Check screens with Playwright screenshots at 390px wide.

## My Life Abroad chapters
- CHAPTERS and lifeCh1 to lifeCh5 hold the stage scenes (Months 2-3, Month 6, Year 1, Year 2, Year 3+). Since 12 Nov they feed Your story (see below). The old separate mode (lifeCardHTML, lifePlay, renderLifeEnd) is no longer reachable from the home screen.

## Real stories and the monthly update
- Players send stories through Tally form q5480d. It asks when the story happened (first month to year 3+) and has a box for later stories.
- STORIES.md logs every submission read, by ID, with where it lives in the game. Never put emails in the repo.
- A scheduled task, "Now You Have Landed monthly stories", runs at 8:53am New York time on the 1st of each month until May 2027. It turns new stories into scenes, runs both test suites, pushes to main only if both pass, and sends Nafeezie a short note.
- livingLarge() (day 23, core, late) shows only to players who sent money home: the Bernabéu status, the rice-money restaurant, the sibling's lounge, the cousin's Lexus, the uncle in Dubai. oldColleagues() (day 21, extra) covers people back home being promoted. Both start with the 2 Nov board.
- Nafeezie's own scenes carry credit:'Nafeezie', own:1. Scenes added after launch are gated with OWN_FROM, so a Today's Landing already in progress never changes mid-day.

## Hands-off checklist (Nafeezie)
- Namecheap: keep auto-renew on for nowyouhavelanded.com.
- Supabase: if an email warns the project will pause, open the dashboard and press Resume.

## Your story (12 Nov 2026): Today's Landing is now one personal life
- Nafeezie found the shared daily boring: it was not her story, and stages repeated. Now every player lives their own life, Month 1 to Year 5, one chapter a day. The leaderboard is unchanged, and every daily chapter still posts a score.
- **Setup.** Tapping Today's Landing without a story opens phase `setup` (setupHTML, wireSetup): country, city, route, funding, gender, who counts on you (DEPS: parents, siblings, kids, none), and a goal (GOALS: papers, house, family, debt, career, savings). Existing players see it pre-filled and keep their money, meters, title, and streak.
- **The life.** It is saved in localStorage nyhl-daily `{v:2, rk, place, n, done, log, started, S}`, where S.me = {goal, deps}. `n` is landings lived in this life. LIFE_LEN = 19, and STAGES[n] gives the label (Month 1 ... Year 5), the chapter (ch 1 to 5, from CHAPTERS), and months covered (mo).
  - Landing 1 is a normal first month (begin, with S.me set).
  - Landings 2 to 19 use contStart and contScenes: a payday auto covering `mo` months (contPay, including family upkeep from DEPS), then 4 choices. Those are 1 goal scene (goalScenes, by `at:[from,to]` range), a family scene on even landings (depScenes), 1 or 2 chapter scenes, and general scenes (contGeneral plus lateScenes for years 2 to 5).
  - The last landing has 3 picks plus the "where is home now" ending choice from lifeCh5.
- **No repeats.** S.cSeen holds every scene lived in this life. CONT_MEMO fixes a chapter's scenes once picked.
- **Goals.** Choices can carry `gp`, which is added to S.f.gp. goalPct() adds passive progress (savings from cash, career from future) and big moments (owner, papers, loan paid, promo). goalResult: 80+ reached, 55+ almost, else not this time.
- **Result screen.** storyEndHTML shows "Chapter n of 19 done", the goal bar, and the road. At landing 19 it shows the whole-life summary: the ending title, the goal result, lifeReceipts, and scores by stage. The next day offers a new life.
- **Migration.** Older players get lifeN(lf), which maps the month they had reached (two weeks a landing) onto the new road. For example, 15 landings is Month 8, so they carry on at Month 10. On setup, gp starts at n × 2.5.
- The separate My Life Abroad card is gone from the home screen. Its CHAPTERS and lifeCh1 to lifeCh5 now feed the story. Old nyhl-life saves are left untouched.
- Japa again and Japada are hidden in story games and stay in practice games.
- **Testing.** `python3 tests/story.py` lives four whole stories (two new, two migrated) and must print `ISSUES: none`. `tests/full_games.py` still must pass.
- **Fresh content.** The monthly story task should add to lateScenes, goalScenes, depScenes, and contGeneral. Scenes are 4 per chapter, so the pool covers a full life without repeats (about 70 per life today).

## Wahala Week (renamed from Rent Week, 20 Nov 2026): the city-map game at /week/
- Nafeezie found the story game boring and asked for something people come back to, in the spirit of GTA. Rent Week is a separate page, week/index.html, linked from a card on the home screen (rentWeekCard, under the name row).
- **Loop.** Each real day is one game week: Monday to Friday, three slots a day (morning, afternoon, night). You tap a place on a city map. Each visit uses a slot and energy. Friday night pays the week's bill.
- **Cities.** CITIES: houston, london, toronto, each with its own currency factor k (A(v) scales amounts), rent, landlord, lender, roads, and river. The city is picked once. The default comes from the story's country.
- **Bills.** MISSIONS cycle every 6 weeks: rent, car note, visa renewal, rent, owambe season, Detty December. Each cycle is 6% dearer. living() adds food, bus, and phone. A shortfall pays what you have, rolls the gap over with a 10% fee (arrears), and adds a warning. Three warnings means eviction: you restart on a cousin's sofa with your history kept.
- **Aunty Alert.** Stars rise when you leave WhatsApp requests on read or let them pile up, and fall when you send money, call home, or go to the owambe. At five stars a Family Raid costs money and peace.
- **Growth.** Mechanic (week 2+): fix the car for good. Night class (week 3+): four classes lead to an office job. Market stall (week 5+, Mama trust 6): earns every Friday. Eight warehouse shifts get the forklift promotion.
- **Shared luck.** luck(tag) is seeded by the date plus the moment of the week, so the same move gives the same outcome for everyone that day.
- **Saved** in localStorage nyhl-week. One week per day; replay shows the done screen and a countdown. Share text works like Wordle.
- **Balance.** A sensible player passes most weeks with modest savings; careless play fails. Check with a smart-player run before changing pay or bills.
- **Tests.** `python3 tests/rent_week.py` plays seven days in each city and must print `ISSUES: none`. window.__rentweek is a read-only peek for tests.
- **Nigeria (20 Nov 2026).** Seven home cities with ng:1: lagos, abuja, ph, ibadan, kano, enugu, ilorin. Prices are in naira; k is about 100 for Lagos and Abuja and 60 for Kano and Ilorin, rounded to ₦500 (STEP). NG() switches in MISSIONS_HOME (house rent, school fees, light and fuel, owambe, Christmas in the village), Naija FM radio, home requests (Cousin Emeka wants to stay "for small time"), friends-abroad statuses, and home places (9 to 5 closed at night, buka, loan app, filling station, mechanic village, ICAN class, POS stand). ngWork() covers late salaries and staying late. NEPA takes light on most nights; fuel from the filling station covers two nights, and without it you lose peace and energy. Balance: Nigerian pay A(120), bank job A(200), living A(200). A sensible player just makes rent in week 1.
- **Everyday Nigeria (20 Nov 2026).** Nafeezie wants the whole everyday hustle, not only rent. The Nigeria map is a 4 by 3 grid: POS stand, church/mosque, 9 to 5 / buka, Ryde, viewing centre / ICAN class, mechanic, loan app / your room, owambe, filling station. Church or mosque is open Wednesday night and Friday afternoon (offering, or networking that can give a job lead or a building-committee levy). The bet shop has a 1 in 4 stake and a viewing centre. You join the ajo at the buka: A(40) every Friday (ajoDue), with the A(240) pot paid in week turn, then every 6 weeks. Malaria can strike some mornings from week 2 (chemist, hospital, or agbo). Morning go-slow deducts pay in ngWork. Once you own the POS stand, area boys sometimes take "owo ile" on Friday. Home WhatsApp also has bae, the caretaker's borehole levy, and Funke's aso ebi. Nigerian start cash is 850 times k.
- **Yearly rent in Nigeria (20 Nov 2026).** Rent in Nigeria is paid once a year, so MISSIONS_HOME has no weekly rent. The weekly bills rotate through light and fuel, school fees, owambe, hospital bill, phone and data, and Detty December. Every 12th week (RENT_EVERY) is RENT RENEWAL at A(3700), about ₦370,000 in Lagos. The HUD shows a countdown and a bar of how much is saved (#rentline). A careful saver only just makes it.
- **Sound and naming (20 Nov 2026).** The star meter is now called Family pressure (it was Aunty Alert). SND is a synthesised Web Audio engine with no audio files: a light Afrobeat groove at 104 bpm (quieter at night) and effects for taps, cash in and out, WhatsApp pings, rising pressure, the day card, NEPA, the generator, the family raid ringtone, and the Friday win or loss. It starts on the first tap. The 🔊 button mutes, and the choice is saved in nyhl-week-sound.
- **Ryde run (20 Nov 2026).** Driving for Ryde opens drive(): a 20-second, three-lane canvas run (swipe, tap, or arrow keys). It has fares (💵) and city obstacles (Lagos: potholes, okadas, danfos, goats, and a checkpoint row with one gap; abroad: potholes, traffic, and a police car row). The course is seeded by luck, so everyone gets the same road that day. rydeResult(): three knocks means a fan-belt breakdown; otherwise pay is A(25) plus A(6) per fare, a checkpoint or ticket costs money, and a clean run with 7 or more fares gives a tip. 'Let the GPS drive' gives an average result with no tip, for players who skip it and for the tests (tests click #dauto). window.__drive is a read-only peek for tests.
- **Help.** The ❓ button on Wahala Week opens How to play. The main site's About and How it works describe both games.
- **No betting; you as a person (20 Nov 2026).** Nafeezie asked to remove betting. The bet shop is now a viewing centre (`view`), open at night, for watching the match or arguing about football. Players pick who they are after the city (pickMe, P.me: w woman, h woman in hijab, m man; all 🏾). pose(k) gives their look at each place (suit at work, dancing at owambe, in bed at home, 🤒 with malaria). The map marker shows the pose and walks between places. Each place, WhatsApp, and malaria screen shows the person (youHTML). Results show a reaction (moodFx: hands up, facepalm, or shrug). The day card, the car in the Ryde run, and the end screen show them too. P.me is kept through eviction.
- **Saturday and mini-games (21 Nov 2026).** Nafeezie wants it to speak to many people (her mum likes cooking-task games; men play 5-aside, Ayo, ludo, draft, and PS). The week is now Monday to Saturday (SAT = 5), and the bill is due Saturday night. On Saturday, 5-aside is in the morning, the owambe is in the afternoon (moved from Thursday), and Nigerian offices are closed. Both maps are a 5 by 3 grid (x 18/50/82, y 11/30/49/68/87), and PL entries can be undefined (filtered in pins()). Mini-games share mgFrame (full screen, with a skip button #mgauto that gives an average result): cook('buka'|'cater') is a cooking rush (orders from DISHES, ingredient buttons ING, served when the plate matches); ayo() is real Ayo against Baba Sule (greedy AI, capture 2s and 3s); penalties('pitch'|'ps') is 5 kicks each with tap-to-aim and tap-to-dive. Ludo and draft are quick luck outcomes. Abroad has 'Naija hangout' (Ayo, ludo, draft) and FIFA on your own PS at home at night. Balance after Saturday: living A(230) at home and A(280) abroad; yearly Nigerian rent A(6000), about ₦600,000 in Lagos.
- **Not yet.** No leaderboard (it would need its own Supabase table). Ideas: a weekly leaderboard, more places, city-specific radio lines.

## Next up (agreed 31 Oct 2026, Nafeezie returns about 15-16 Nov)
Continuity shipped early, on 3 Nov. The Return Ticket should now be a later-month storyline inside the continuing life. When she opens a new chat with "Return ticket and teen demo":
1. Check two weeks of play since the 2 Nov board (GoatCounter: finishes, return visits, story-form taps) against the weeks before.
2. **The Return Ticket.** Add a special storyline to Now You Have Landed: twelve years abroad, a good salary, little saved, family expects support, and going home means starting over. It tests her "the life people see" idea with existing players. Track plays, finishes, and shares.
3. **Teen demo.** A 10-minute standalone demo of a money game for ages 10-16 (pocket money, a first small hustle, family pressure, Nigerian prices and inflation), for her to show five parents or teachers. No accounts, no open text, no names on boards, no ads. It is the seed of First Paycheck (the Gen Z version), which shares the same engine. Don't call it Monopoly anything.
4. December: decide. If parents or schools lean in, the teen game and First Paycheck become the next product. If not, Now You Have Landed stays the focus.

### Wahala Week: its own front door and a gentle start (22 Nov)
- /week is now its own game. Title "Wahala Week", no back link in the top bar, only a small "Also from us: Now You Have Landed" link at the end of a week and in How to play. A wahalaweek domain can point here later.
- First-time players see a welcome screen (#wgo) before city and character (Step 1 of 2, Step 2 of 2). Tests must click #wgo before .city.
- Week 1 shows only home, work, buka/market and Ryde. UNLOCK in week/index.html opens the rest: week 2 hall, pray, fuel, loan (mechanic too); week 3 viewing centre, Ayo, pitch (school too); stall from week 5. New places glow and are listed in the week intro under "New on your map this week". NEPA nights start in week 2.
- Next: test with 5 to 10 real people (Nafeezie's mum and mother-in-law included) for a week before adding more.

### Sound and a guided first week (22 Nov)
- Both games ask iPhones for `navigator.audioSession.type = 'playback'` and play a tiny silent clip on the first tap, so sound plays even with the ring switch on silent. Sound also wakes on pointerdown, touchend, and click.
- Wahala Week top bar is one target: cash / Saturday total, a bar, and "Earn X more by Saturday night". The yearly rent line and intro row show from week 3.
- Nigerian cities start with 350 × k (was 850), so week 1 needs real earning.
- Week 1 coaching: coachPin() makes work (or the buka when energy is low) glow, and coachText() replaces the idle hint. After tapping a place, showSheet() scrolls the choices into view; idle() scrolls back to the map.

### Wahala Week on the home screen (23 Nov)
- week/manifest.json (scope /week/, start /week/?source=homescreen) and its own icons (week/icon-192.png, icon-512.png, apple-touch-icon.png). Installs as "Wahala Week", separate from Landed.
- A "Put Wahala Week on your phone" card shows on the end-of-week and played-today screens and in How to play. Android gets a real install button; iPhone gets Share, then Add to Home Screen.
- iPhone home screen apps keep their own storage, so progress moves with a code (WW1. + base64 of the nyhl-week save). Copy it in How to play or on the iPhone tip card; paste it from the welcome screen link or How to play.

### Hustles (25 Nov)
- New 🛠️ Hustles pin (x82, y87), open from week 1, every slot. GIGS_HOME and GIGS_ABROAD hold 20+ small jobs each: [id, icon, name, slots, pay, energy, usual, great, wahala]. gigsNow() shows 5 (4 at night), reshuffled every slot by shared luck. doGig: 20% wahala (half pay), 20% great (+A(40)), else normal. P.gigs counts each job; the third time you become "a regular".
- Pay per slot is close to the main job, so balance holds. The welcome card no longer lists jobs.

### Every state, county and province (25 Nov)
- Abroad, the city picker now shows United States, United Kingdom and Canada. Tapping one opens a dropdown with every state (51), county (94, grouped by nation) or province and territory (13), copied from Landed's lists.
- P.place holds the pick. cityFor(key, place) reshapes the base city (Houston, London, Toronto): name becomes the main town, costs and rent scale by Landed's cost tier, and roads, river and hall become generic. Texas, Greater London and Ontario keep the original cities exactly, so old saves are unchanged.
- Tests click #placego after .city for abroad picks.
- Nigeria too (25 Nov): one "Nigeria" button with a dropdown of all 36 states and the FCT (NG_STATES, from Landed's ORIGIN_LIST). Lagos, FCT, Rivers, Oyo, Kano, Enugu and Kwara play their original cities exactly. Every other state plays on the nearest home city (NG_BASE) renamed to its main town, with its own price level (NG_K). Nigeria now sits above the abroad countries in the picker.

### One job a day, Ryde on the way, and home life (25 Nov)
- One earning job per day: work, one hustle, the buka kitchen shift, or the owambe caterer. W.jobDay marks it; the rest show "you already worked today". Pay is roughly a full day: NG work A(200), abroad A(220) day / A(270) night, office A(320)/A(340); hustles pay 1.7x their listed base; kitchen A(20)/A(28) a plate.
- The Ryde pin is gone (Hustles took its spot at x50, y30). startJob() offers "Turn on Ryde on the way" before the job, and done() offers "Turn on Ryde on the way home" after it. rydeCommute(): A(3) a fare, -10 energy, knocks, checkpoint, fan belt if the car is old.
- Step 2 now asks home life too (P.fam: single, married, kids, solo) and needs #mego to start. famCost() adds to living; famShare() is the partner's Saturday share; famRequests() adds in-law, spouse, and school messages; kids bring morning school-run hits; married players get the odd "talk about money" night.
- Careful-bot weekly savings: Lagos single about ₦55k, Lagos with kids about ₦44k, Kano single parent about ₦23k, Texas with kids about $350.
- Ryde is back as its own pin (x82, y87): "Drive all day" is a full day's job (A(80) + A(18) a fare, -45 energy), for players whose main hustle is Ryde. Commute Ryde still runs before and after other jobs.
- No coaching (her call: let people choose, fewer words). coachPin and coachText return nothing, the week 1 guide line and "Where to?" hints are gone, and the welcome cards are one line each.

### Two jobs a day, surprises, and a visible week (25 Nov)
- Her model: you leave home in the morning, hustle all day, and go home. People (in the US too) work two jobs, and surprise costs keep eating the savings.
- Each day: one main job (work, Ryde all day, kitchen shift, or caterer; W.jobDay) plus one hustle (W.gigDay). Ryde on the way is offered before the first job of the day; Ryde home once a day (W.rodeHome).
- Pay now: NG work A(185), abroad A(175) day / A(210) night, office A(300)/A(280); hustles 1.1x base. 
- Surprises: snagFor() gives a 35% chance each part of the day of an "Unexpected" cost card (SNAGS_HOME, SNAGS_ABROAD, plus SNAGS_KIDS).
- No visiting parents. Home has sleep, Call Mummy (NG) or video call (abroad), and an evening with your spouse or children.
- A Monday to Saturday strip sits under the bill bar with the part of the day (🌅 ☀️ 🌙). Each new day opens with a big day card ("MONDAY / MORNING").
- Careful bot: Lagos single about ₦48k saved a week, Kano about ₦28k, Texas about $300.

### Seven days, morning and night, men's and women's jobs (25 Nov)
- The week is Monday to Sunday with two parts a day (SLOTS MORNING, NIGHT; NIGHT = 1). The bill is due Sunday night (lastSlot()). A new day restores 45 energy, so the night's sleep is implied.
- Weekend: offices closed Saturday and Sunday (NG and office jobs); owambe Saturday morning; 5-aside Saturday and Sunday mornings; church or mosque Wednesday night, Friday morning, and Sunday morning.
- Gender: GIG_SEX marks hustles as women's (braiding, make-up, small chops, bread, corn, babysitting, jollof, laundry, cleaning) or men's (dispatch, phone repair, site, moving, DJ, barbing, inverter, security, hype man, kitchen porter, flat-pack). Men don't get the buka kitchen shift or caterer cooking; they set up canopies at the owambe instead. Women don't see 5-aside, the viewing centre, or FIFA at home.
- The drive's skip is now a small "Skip" link under "Start driving".
- Pay now: NG work A(165), abroad A(135) day / A(160) night, office A(280)/A(250); hustles 0.75x base; commute Ryde A(2) a fare; surprises 40% a part of the day at 1.3x listed cost. Careful bot: Lagos about ₦47k saved a week, Kano about ₦27k, Texas about $240.

### Organised map, energy has a price, rarer surprises, context checks (25 Nov)
- Every place has one group (KIND) with a ring colour and a key under the map: Earn (work, Hustles, Ryde), Food and home (home, buka), Faith and parties (church or mosque, owambe), Play (Ayo spot, viewing centre, 5-aside), Errands (fuel, mechanic, loan), Grow (classes, stall). LAYOUT puts each group on its own row. Each place sheet shows its group tag.
- The buka is food and gist only. The cooking game is now a women's hustle ("Kitchen shift at the buka") in Hustles.
- Energy: the bar pulses red under 25 with a warning line. Working while exhausted costs 30% of the pay (W.tiredJob). Hitting zero triggers collapse(): a clinic bill (A(120) NG, A(150) abroad, doubling with each collapse that week), -15 peace, and the rest of the day lost.
- Surprises: at most two a week (nextSnag). One comes when you first have enough for the bill ("Just when things were looking up", 2.5x cost); one when you are struggling from Wednesday on ("As if this week was not hard enough", 1.2x); a Friday-night one if none has come. NEPA 30% of nights, malaria 5%, school-run hits 15%.
- FIFA on the PS (her choice over PES). Men can play it at home at night in Nigeria too.
- Context: woman in hijab gets the Mosque (Wednesday night, Friday Jumat), Alfa Ibrahim in place of Pastor Sunday, the women's circle. "Bae" messages only for single players, and they differ for men and women. Ludo with the boys or the girls. Middle-belt states use Mama Put, Baba Landlord, and Oga Danjuma.
- Home screen: besides the 📲 top-bar button, the welcome screen and the week 1 and 2 intros have an "Add to your home screen" link. Landed links to Wahala Week from its home card and from the done-for-today panel.

### Landed gets Wahala Week's feel (25 Nov)
- Her husband loved how interactive Wahala Week is (music, little reading). She chose: same story and leaderboard, WW feel.
- Music: SFX now runs a soft highlife-Afrobeat loop (startGroove) under the whole game, muted with the same 🔊 button.
- You as a person: youL() puts your avatar (woman, man, or neutral from S.gender) with a prop on every scene picture; moodL() shows a big happy, meh, or facepalm reaction on every result.
- Fewer words: narration fades in line by line; the "about this landing" notes fold into one "ℹ️ About this landing" line; the result screen is just your reaction, the outcome, and the chips (no repeated picture, scene, or "You chose").
- Three tap games in the 30-day game (MINIS, scenes with auto:'mini', so they never count toward the 15 questions): Day 1 baggage carousel (tap your two 🎀 bags), Day 8 run for the bus (tap fast for 5 seconds), Day 13 the African shop (tap only what is on your list). Each has a Skip with an average result. Tests click #mskip.
- Shorter stories (25 Nov, her go-ahead): about 135 scene texts rewritten to one or two short sentences, keeping the facts the choices depend on. Average scene text went from about 29 words to 21, with none over 36. Results were left as they were (about 16 words).
- Chapter games: every continuing-story chapter (contScenes) now includes one tap game (the shop or the bus, alternating), because returning players never saw the first-month games.
- Auto-update: both games carry <meta name="build">. On load and when the app comes back into view, they fetch the page fresh and, if the build differs, move to ?v=<build> (at most twice a session). A local pre-commit hook (.git/hooks/pre-commit) stamps the build; recreate it in a new container (it sets the meta to the UTC time and re-adds both files).

### Landed on one page (26 Nov)
- Her ask: Landed had too many cards nobody reads; make it single-page like Wahala Week.
- Home: title, your details (only until set), the Today's Landing hero with one big button, a row of three (Leaderboard, How to play, Wahala Week), and a folded "➕ More" (#homemore) holding notifications, progress tiles, About, practice routes (#moredet), and the extras. The Wahala Week card and the four-meter strip are gone.
- Result: verdict, score bar, four meter chips, the story progress card (story mode), "Share my result", a row of three (Leaderboard, Collection, Wahala Week), a rank line (#rankline, filled when the post returns), a done-for-today line with the countdown, and a folded "More" (.endmore) holding receipts, collection, cost, 30 days, tomorrow panel, tiles, lesson, leaderboard box (#lbbox), card image, text share, japa again, japada, new life, road, story link.
- Tests open #homemore and #moredet with JS, open .endmore before clicking #pada, #move, or #again, and read #lbbox with text_content.

### Wahala Week: a plan each part of the day, and the walk (26 Nov)
- She found the free map confusing: leaving home should feel like heading somewhere, for a reason.
- idle() now shows "Monday morning · You need ₦X more by Sunday night · WHERE ARE YOU HEADING?" with up to five options from planOptions() (work with its pay, Ryde all day, a hustle, owambe, service, 5-aside, buka when tired, Ayo or the match at night, class, rest), each with its reason. "Or tap any place on the map."
- visit() first shows the walk: a dashed trail from where you are to the place, your walking avatar, and "Heading to 9 to 5 · To earn toward light and fuel, due Sunday night", then the place opens after a second (visit.walking guards double taps).
- Start over (26 Nov): ❓ How to play has a START OVER card (asks once, then clears nyhl-week and reloads to the welcome). The played-today screen links to it.

### Wahala Week: the shape of a day (26 Nov)
- Morning plan: your 9 to 5, Ryde all day, a hustle, or "Stay home all day" (stayHome(): +50 energy, +10 peace, the night goes too). Weekend mornings add owambe, service, and 5-aside. Night plan: evening hustle, night shift, class, Ayo, the match, mosque or midweek service, go home.
- The buka is lunch: after a morning job, the result screen offers "🍲 Lunch break at the buka" (-A(12), +20 energy, no time lost, once a day, W.lunchDay). The buka pin also sells lunch.
- Ajo removed (ajoDue is 0; no join option, payout, or intro line).
- Map: work, Hustles, and Ryde across the top; your room at the bottom centre, so you walk up to work. LAYOUT holds all positions.
- Hustles open as a grid of big icon tiles (.giggrid) with name, pay, and energy.

### Your 9 to 5 (26 Nov)
- Step 2 now also asks "YOUR 9 TO 5" (P.job). Nigeria (JOBS_NG): banker, civil servant, teacher, nurse, oil and gas, tech, sales, factory. Abroad (JOBS_ABROAD): warehouse, care worker, nurse, office admin, retail, IT support, security, teaching assistant.
- Each job has its icon, workplace, pay multiplier (0.8 to 1.3 on the base day rate), energy cost, a one-line description, three everyday results, and its promotion title. Abroad jobs also say whether they work nights and weekends. Old saves get a job from their city (OLD_JOB) or warehouse abroad.
- jobPay() and jobEnergy() drive the plan, the work pin, and the work action. Evening classes now lead to a senior role in your own line (P.office: pay x1.6, less energy). Civil servants see late salaries more often.
- Surprises do not repeat: nextSnag() skips the ones in nyhl-week-snags (the last list-length minus 3), which survives Start over.
- Weekends (26 Nov): the 9 to 5 closes Saturday and Sunday for every job. Weekend plans offer hustles, Ryde, the owambe, service, 5-aside, and FUN outings (doFun): beach or park, shopping, movies at home all day (uses the whole day), cinema, lounge or friends' flat, visiting friends, plus the match and home at night.
- Faith (26 Nov): one Church/mosque place for everyone, and players choose. Friday plan offers 🕌 Jumat prayers as an afternoon break (breakDone: no time lost, once a Friday, W.jumat). Sunday morning offers ⛪ church (uses the morning). Network after prayers on Friday and Sunday.
- Goal line (26 Nov): every week intro opens with "🎯 This week: pay ₦X by Sunday night" (bill, living, arrears, loan) and, in Nigeria, "🏠 Rent fund: N% of ₦600,000 saved, due in week 12". The HUD's yearly-rent bar now shows from week 1.

### Landed: passport stamps replace the collection (26 Nov)
- She found the 10 verdicts and 7 badges stale and mostly out of reach. The Collection is now 'Your passport': 7 stamps for days played (1, 3, 7, 14, 30, 60, 100; STAMPS, daysPlayed() counts distinct days with a Today's Landing). Home tile and result button say Passport. Verdicts still name each game; badges are no longer shown.
- Removed (26 Nov): '30 days in pictures' from the result page, and the four progress charts from My games (the journal keeps its tiles, tip, and game list).

## Qul: Jamila's recorded voice (handoff, 8 Dec 2026)
- Jamila should speak in Nafeezie's own ElevenLabs voice: voice "Nafeezie", voice_id ioGgbCG1TMRSJTqpyNSZ (cloned). The account is on the Starter plan (40k credits/month); cloned voices work. Use model eleven_v4, one take per line (generations_count 1).
- Generate through the ElevenLabs connector (creative_generate_speech, all on one flow; the sample flow is KyOL7LX0Kdyo4EcawjZw). Then read each finished generation with creative_get_generations and download its preview_url (host elevenlabsusercontent.com, which must be allowed in Settings > Capabilities; the setting only reaches new sessions).
- The lines are in qul/voice/script.json (116 rows: file j001.mp3..j116.mp3, text). Save each mp3 under qul/voice/ with its file name, then write qul/voice/index.json mapping each row's exact text to its file name. The game already loads index.json and plays the mp3s, falling back to the device voice for any line without a file. Never commit an API key.
- If Jamila's lines change, rerun the extraction that built script.json (spoken text = sentences before any Arabic, no brackets or emoji).
- **Status (8 Dec 2026, done).** All 116 lines were generated once each on flow cT1eNbIamBF8FGxE4mvs ("Qul: Jamila voice lines", about 6,100 credits). qul/voice/generations.json maps each file and text to its generation_id. The mp3s (j001..j116, about 9.8 MB) and index.json are committed, and every line in script.json matches its file. The 🗣️ Jamila voice button (#jv) now shows whenever recordings load, even on devices with no English voice, and muting it stops a recording mid-line. To add new lines later, generate only the new ones, add them to generations.json, and rerun fetch.py with their preview_urls.

## Qul: the 30-day path (9 Dec 2026)
- Structure: WEEKS (6 themes x 5 day titles) shows the whole month on the map (pathMap). DAYS[n] holds the days that are built: {title, budget, lessons:[{name, pic, steps}], framesTaught, next}. A step is ['rush',k] ROOTS, ['match',k] MATCH, ['frames',k] FRAMES, ['forge'] FORGE_Q, ['scene',k] SCENES. runStep/advance/lessonDone/startDay run them; st.day, st.les, st.stp track the place and st.done marks finished days. A day unlocks when the day before is done. All 30 days are built (see below).
- To add a day: append its ROOTS/MATCH/FRAMES/SCENES entries (a scene may carry look:{skin,hat,outfit,beard,...} for its character, else NPCS[scene.id]), a stage picture group g-<pic> in the SVG if it needs a new place, then DAYS[n]. Reuse earlier frames in its scenes so they stick.
- Jamila: pick(cat) deals lines from shuffled decks (no repeat until the pool is used up, recorded lines first). Once recordings exist, a line without a recording is shown but not spoken, so the device voice never mixes with hers.
- Recording (done 9 Dec 2026): all 212 rows in qul/voice/script.json are recorded. j117 to j212 (96 lines, about 4,600 credits) were generated once each on the same flow and added to generations.json, and index.json maps all 212 lines. For future J line changes, rebuild the script with the node extraction (keeping existing file numbers), generate only the new rows, add them to generations.json, and run fetch.py with their preview_urls.

## Qul: all 30 days built (9 Dec 2026)
- Days 2 to 30 live in qul/days/dN.js. Each file calls QULDAY(n,{roots, match, frames, forge?, scenes, gloss, lessons, framesTaught, finale, next}) with local keys. A small loader in index.html collects them, and the merge block before "the runner" maps local keys to global ROOTS, MATCH, FRAMES, SCENES and FORGES indexes, adds quips to QUIP, scene intro and done lines to J, gloss to the shared gloss, and builds DAYS[n]. Day 1 stays inline in index.html.
- Every day has a root rush on a Quran verse, 3 match sets, 2 frame sets, 3 scenes with Jamila intro and done lines, and a finale. New stage pictures: market, street, class, home, clinic, shop.
- Tests: node tests/qul_check.js checks links, steps, glosses and the 3 real words per root. python3 tests/qul_play.py [first last] plays days headless through file:// and reports ISSUES. node tests/qul_voice_lines.js lists Jamila lines in the days that are not yet in voice/index.json (writes the list to newlines.json in the current folder).
- Voice: 576 lines recorded (j001 to j576). j213 to j576 (364 lines, about 25,200 credits) cover the locked lines, every scene intro and done line, every finale, every root quip and every option "say" line for Days 2 to 30. They were generated once each on flow cT1eNbIamBF8FGxE4mvs, using 20 reusable tts nodes whose prompts were swapped each round.
- Skip lines (done 9 Dec 2026): all 360 "point and hope" lines are recorded as j577 to j936, so every Jamila line now has audio (936 files). They were made on Nafeezie's own ElevenLabs account (nafeezie@gmail.com, workspace ed5140facdd641aaa275f599fa764559), flow 5g2pZYQ2r1a2aoNBSiel, voice "Nafeezie" voice_id 490Sd2tfKNMsTdXbFk2J, model eleven_v4, one take each, 17,783 credits. In generations.json these rows carry their own flow_id and voice_id; the top-level ids still describe j001 to j576 (her husband's account). Use her account for any new lines. For new lines: run tests/qul_voice_lines.js, number new rows after the last file, generate each once, then add them to script.json, script.csv, generations.json and index.json.
- Download links from creative_get_generations carry an Expires value that changes over time (1796799600 earlier, 1796846400 on 9 Dec). Keep the value that comes with each signature.
- Recording to do: qul/voice/script.json now has 212 rows; j117 to j212 (96 lines, about 4,700 credits) are NOT recorded yet. Generate only those with the ElevenLabs connector (voice_id ioGgbCG1TMRSJTqpyNSZ, eleven_v4, one take each), add them to generations.json, and run fetch.py with their preview_urls. Rebuild the script with the node extraction whenever J lines change, keeping existing file numbers.

## Jamila's Lantern (12 Dec 2026)
- /lantern/ is a gentle daily page, not a game: one card a day from Rajab to Eid (Rajab = planting, Sha'ban = watering, Ramadan = harvest). Cards live in lantern/cards.js as LANTERN.cards[hijriMonth][day-1] with t, ar, src, w (word glosses), en, note, do, dua.
- The Hijri date comes from the browser (Intl, islamic-umalqura): Rajab 1 = 10 Dec 2026, Sha'ban 1 = 9 Jan 2027, Ramadan 1 = 8 Feb 2027, Shawwal 1 = 9 Mar 2027. A month without cards shows a "note is on its way" card, so Sha'ban (month 8) cards must be in cards.js before 9 Jan and Ramadan (9) before 8 Feb.
- Rules: only Quran and well-known hadith with the source shown; Jamila never recites Arabic aloud (text on screen only). Her English lines on this page are not recorded yet (silent text). No scores: Ameen lights a lantern (lantern.v1 in localStorage), missing days cost nothing. Share as image (canvas, Web Share or download) and WhatsApp text.
- It reads the player's name and sister/brother from Qul's saved game (qul.v4). The front page has a Lantern banner; Qul's footer links to it.

### Lantern update (12 Dec 2026, later)
- All cards written: Rajab 30 (month 7), Sha'ban 30 (8), Ramadan 30 (9, works for 29 or 30 days), Shawwal 3 (10: Eid greeting, six of Shawwal, 3:8 farewell). After Shawwal 3 the card says "The lantern rests now".
- Tag emoji per season: 🌱 Rajab, 💧 Sha'ban, 🌙 Ramadan, 🎉 Eid.
- Daily nudge (replaced the .ics calendar file, which felt like too much): real push notifications, like Duolingo. "🔔 A daily nudge from Jamila" subscribes through the existing push_subs table at the hour the reader picks (7, 9, 13, 17 or 21), and saves {lantern:true,landed:bool} in Cache Storage ('nyhl-prefs', '/__prefs/lantern'). The daily-push edge function did NOT need redeploying: sw.js reads that note and shows "Jamila 🏮" with today's line from lantern/nudges.js (self.LANTERN_NUDGES, importScripts) instead of the Landing nudge. If the device already had a Landed subscription, it shows both at the Landed hour. Before Ramadan the line is before[60 - days to Ramadan], so the last line lands the night before Ramadan; Ramadan uses ramadan[day], Shawwal 1-3 eid[day]. After Shawwal 3 a Lantern-only device gets one goodbye and the worker unsubscribes (the edge function then deletes the row on 410). Icon: lantern/jamila-192.png. iPhone needs the site added to the home screen first.
- Voice: the Lantern greeting is gated by "👋 Salam from a sister / brother" (or "Say salam to Jamila" once gender is known from Qul or saved in lantern.v1 .g). It plays recorded Qul lines j004/j005, j010/j011, j117/j118. Lantern-specific lines (Ramadan greetings, Ameen reactions) still need recording in a session that can reach elevenlabsusercontent.com.
- All cards still need a scholar's review before sharing widely.
- Du'as are first person, addressed to Allah ("Ya Allah, wipe my slate clean…"), so the reader prays them for themselves (12 Dec 2026).
- Lantern and Qul stay separate pages (different purposes: daily reflection vs a learning game) but are linked as one family: Qul's welcome screen and map show a seasonal "🏮 Today's lantern is waiting / is lit" card (lanternCard(), Rajab to Shawwal 3) reading lantern.v1; the Lantern header links back to Qul.
- Audio: both pages set navigator.audioSession.type='playback' so iPhone silent mode no longer mutes the chimes and cheer sounds. On the Lantern, Jamila's mouth only moves when a recording plays (lantern/voice/index.json, empty for now); unrecorded lines show as text with a hop. lantern/voice/lines.json lists the 23 lines to record (ukhti/akhi greetings, Done, Ameen and nudge reactions). Recording needs a session that can reach elevenlabsusercontent.com.
- Recorded (13 Dec 2026): all 23 Lantern lines in lines.json are now real audio, lantern/voice/l001.mp3 to l023.mp3, mapped in lantern/voice/index.json, with ids in lantern/voice/generations.json (ElevenLabs flow juFhjj8oFNDNl96ykg6O, eleven_v4). The old voice id ioGgbCG1TMRSJTqpyNSZ no longer resolves, so these use her cloned voice "Nafeezie" at id 490Sd2tfKNMsTdXbFk2J. Jamila now speaks on the Lantern after salam, Done/I'll try, Ameen and the nudge button.
- Batch 2 recorded (13 Dec 2026): all 111 lines of lines.json "batch2" (daily hellos Rajab to Shawwal plus Did/Ameen reactions) are now lantern/voice/l024.mp3 to l134.mp3, mapped in index.json and listed in generations.json (ElevenLabs flow M8D52FFdCIg3Ymyqhygo, eleven_v4, voice "Nafeezie" 490Sd2tfKNMsTdXbFk2J since ioGgbCG1TMRSJTqpyNSZ no longer resolves). Jamila now greets with a recorded line every day.
- Batch 3 recorded (20 Dec 2026): all 44 lines of lines.json "batch3" (new Done and Ameen reactions) are now lantern/voice/l135.mp3 to l178.mp3, mapped in index.json and listed in generations.json (ElevenLabs flow FMxTVK2J2aEZPeSMoMDA, eleven_v4, voice "Nafeezie" 490Sd2tfKNMsTdXbFk2J since ioGgbCG1TMRSJTqpyNSZ no longer resolves). Every Done, Ameen and past-day Ameen line now has a recording.

## Front page redesign (12 Dec 2026)
- Idea: every game is a journey, so the front page is a departure hall. Hero: "Where are you going today?" beside a split-flap departures board (rows link straight to each game; Landed and Week cycle cities every few seconds; the Lantern row shows a live countdown to Ramadan, then Eid, then "Resting"). Below: one boarding pass per game (art, blurb, perforated stub with From/To and Play), two per row on phones and computers to keep the page short. Lantern is now a full fourth pass, not a banner.
- Colours: adire indigo #161c44 with a faint adire pattern, board #0f1433, flap yellow #ffcf3f; passes keep each game's palette. Type: Big Shoulders Display, self-hosted in /fonts (OFL), plus Rubik.
- Kept: the old-link redirect script, Save to phone button, sw.js registration, goatcounter tracking (board-* and hub-* events).
- Lantern card no longer shows the tap-a-word chips (Nafeezie: the Lantern is for daily prayers, not study). The w glosses stay in cards.js but are not shown.

## Save to phone (12 Dec 2026)
- /install.js is shared by /, /landed/, /qul/ and /lantern/. window.showInstall() uses the browser's one-tap install prompt when it exists (Android Chrome, Edge, Samsung); otherwise it opens a bottom sheet with three picture steps written for the exact browser: iPhone Safari (Share, or ••• then Share, then Add to Home Screen, then Add), iPhone Chrome/other, in-app browsers like Instagram/Facebook (open in Safari first, Copy the link), Android Chrome (⋮ menu, Install app / Add to Home screen), Samsung Internet (menu, Add page to, Home screen). If already installed, it says so. Goatcounter events install-open-*.
- Front page: big yellow "📲 Save the games to my phone" button under the intro on phones. Landed's home tip and push button, and the Lantern's nudge button on iPhone, open the same sheet.
- Garden (12 Dec 2026): under the Lantern header, drawGarden() draws a date palm on dunes that grows with every lit lantern (count of st.lit, all months; full size around 30). Seed at 0, fronds = 1 + lit/3 (max 11). Each lit Ramadan day adds a date (hanging bunches, up to 3 of 10). Any lit Shawwal day strings Eid lights to the palm. It never shrinks. Ameen replays a small grow and sparks. The SVG viewBox crops to the palm's height, so the header grows with it. The top bar shows the real moon phase for the Hijri day (moonSVG).

## Naming (12 Dec 2026)
- "Now You Have Landed" is now the name of the whole site (front page brand, manifest name, front page title). The first game is called "Landed" everywhere: its pass and board row, its title screen, tab title, share text and share images, the about panel, and Wahala Week's cross-links. The home-screen app label is "Landed" on every page (manifest short_name and apple-mobile-web-app-title). The calendar PRODID and the static og.png images were left as they are.
- **Realistic figures (14 Dec 2026).** Nafeezie asked for real-life rents. Nigerian yearly rent is now ₦1,000,000 in Lagos and Abuja, scaled by the cube of the city factor elsewhere (about ₦200,000 in Kano and Ilorin, floor ₦150,000). It comes due every 26 weeks (RENT_EVERY), giving a careful saver half a year to gather it. Abroad, rent is monthly (every 4 weeks in the 12-week MISSIONS_ABROAD list) with fixed figures in RENT_TIER: Norwich/Norfolk £600, London £950, Houston $1,200. Derived places scale wages by the 0.35 power of the cost tier so pay stays near minimum wage, and care and nursing shifts pay more. Checked with /home/claude/work/careful.py: Texas warehouse and Norfolk care pass; a Lagos banker had about ₦866,000 by week 19, so the 26-week cycle is needed.

## Sharing (15 Dec 2026)
- One way to share in every game: a picture card through the phone's share sheet, with one short line and the game's link as the caption (the link in the caption is what people tap in WhatsApp; an image itself cannot be a link). No WhatsApp-only or copy-text buttons anywhere now.
- /share.js: NYHLShare.makeCard(o) draws a 1080x1350 boarding-pass card (game, emoji, title, lines, "Play free at" + URL stub) in Big Shoulders; NYHLShare.shareCard(o) shares it with files+text or downloads it. Used by Qul (day result), Wahala Week (both share buttons, shareWeek(rec)) and Landed's life screen. Landed's verdict card and the Lantern keep their own image makers; their captions are now short and end with the link.
- Badge (15 Dec 2026): each push adds 1 to a count in Cache Storage ('nyhl-prefs', '/__badge') and sets navigator.setAppBadge (sw.js bumpBadge). install.js, loaded on every page including /week/, clears it (clearAppBadge) on open and whenever the page becomes visible. Works only for the home-screen app with notifications on (iPhone iOS 16.4+, most Android launchers).
- Front page clarity (15 Dec 2026): people read all four games as parts of Landed because the board showed cities. The board flaps now show the game names (Landed, Wahala Week, Qul, Lantern) with a plain line on what each is (story game, money game, Arabic lessons, daily verse and du'a) and a type on the right. Hero: "Four games. Pick yours." og-home.png matches.
- Wahala Week nights (15 Dec 2026): going home at night means you are in for the night (W.inNight = day). The home sheet then has no "Go somewhere else", idle() goes back to it, and map taps say you are home till morning. Night at home offers Sleep early, Watch a film, Scroll Instagram, FIFA on the PS (men) or games on your phone (women), and the family evening. Each ends the day. The night list's home choice reads "Go home for the night". Day shift or night shift: still one main job a day (workedToday).

## Landed comes alive (15 Dec 2026)
- She picked all four: living scenes, WhatsApp chats, night look, more sounds and tap games, plus a music flavour per country.
- Night look: the night palette (indigo #141A3F, card #1D2452, gold #FFCF3F) is now the only theme; the old dark-mode rules apply always (@media all). Display font is Big Shoulders Display (self-hosted, /fonts). Main buttons are yellow. The story setup opens with a boarding pass (.bpass: From origin code, To country, passenger, gate, seat).
- Living scene: liveScene(sc) draws a wide animated SVG above every scene (place from artKind via PLACE_OF: airport, street, room, work, shop, bank, campus, hall), with the country's skyline and vehicle (US taxi, UK red bus and terraces, Canada pines, EU tram and pastel houses), weather (snow, rain, clear; UK often rains, Canada often snows) and time of day. Message scenes show your room at night with a glowing phone. Falls back to art() for posts.
- WhatsApp: messages over 90 characters arrive as up to three bubbles (chatParts) with a ping each; WhatsApp dark colours and wallpaper; replies are green outgoing buttons (.choice.reply, ➤) with a send sound; the result shows your reply as a sent bubble with blue ticks.
- Sound: SFX.chime (arrivals ding-dong on the first Day 1 scene), SFX.till (cash in of A(150) or more), SFX.sent. The groove reads R.key: Afrobeat at home, grime-ish 140 bpm in the UK, boom-bap 88 bpm in the US, soft bells in Canada, afro-house in Europe (FLAV).
- New tap games in MINIS: Day 5 send money home (tap SEND when the naira rate is high), Day 11 self-checkout (scan items before they slide away), Day 18 scrape the frozen windscreen (UK and Canada only). Fixed miniShop's negative index (k >>> 3).
- Thumbnails (15 Dec 2026): every page has its own link preview: og-home.png (front page), og-landed.png (night look, arrivals scene and boarding pass), og-week.png, og-qul.png, og-lantern.png (the gold fanous from the front page pass). og.png is no longer used by any page.

## Punchlines instead of verdicts (19 Dec 2026)
- Nafeezie felt the fixed verdicts repeat. The result screens now roast what the player actually did.
- Landed: punchlines() picks two lines from about 60 rules on choice flags (S.f: sibling, farm, car, coat, stay, job, papers, loan, partner, credit, guest...), S.st (said no to home, sent home, traps) and the meters, plus a few per country. pickPunch() adds a little daily randomness and pushes down lines shown in the last 40 (localStorage nyhl.landed.punch). The result card reads "Your month in one line"; the share card and caption use the punchline. verdict() still runs quietly for the Passport collection, badges and the leaderboard. The old "Or share as text" block is hidden.
- Wahala Week: every action label is logged (W.log.acts); weekPunch(pass, left) picks two from about 30 rules (rides, shifts, sent, ignored, bet, loan shark, Instagram, films, FIFA, agbo, hospital, class, stall, party, Ayo, money left, peace, energy, family stars). Stored on rec.punch, shown on the end screen and used as the share card title (share.js shrinks long titles). The pass line was dropped; the fail line with the numbers stays.
- Voice later: Nafeezie will record these as herself (not as Jamila).
- 20 Dec 2026: Nafeezie wants flowing sentences joined with conjunctions, not chains of short statements, in everything written for the games. All Landed and Wahala Week punchlines were rewritten as one flowing sentence each.
- Lantern repeats: decks now persist in localStorage ('lantern.decks'), so Jamila works through every line across days before any repeats. Pools grew to 32 Done, 30 Ameen and 8 past-day Ameen lines. The 44 new lines are listed as "batch3" in lantern/voice/lines.json and still need recording (they show as text until then).

## My Quran (22 Dec 2026)
- /quran/ is a Duolingo-style daily Quran memorization game. Public since 22 Dec 2026: fifth row on the departures board ("My Quran", Hifz, Daily streak) and a full-width fifth boarding pass (.g5, open mushaf on a rahl with a flame; side by side on wide screens). Hero now says "Five games. Pick yours." Link preview: og-quran.png. og-home.png still shows the four-game board. /hifz/ now redirects there, and marks saved on the old page (hifz.v1) carry over on first visit.
- Streak: one finished lesson a day keeps it (a week strip of flames in the header). Every 7 days earns a rest day (max 2) that covers a missed day automatically. After a lesson, "One more" or "Done for today".
- Path 1, Read the whole Quran with its meaning: 900 lessons in mushaf order (quran/data/lessons.json, about a third of a page each, Al-Fatiha alone first). Each ayah is read with Alafasy audio and Saheeh International English, then a quick check: pick the meaning of an ayah, and pick the next word of a short ayah. PAUSED (22 Dec 2026): the reading path is hidden on the home screen because Nafeezie reads and listens in other apps; the game is now about memorizing only. The code and lessons.json stay, so removing `hidden` on its section brings it back.
- Path 2, Memorize surah by surah: partly known ("Some") surahs are finished first, then the order is Al-Fatiha, Juz Amma from An-Nas upward, Juz Tabarak, then Al-Kahf, Yasin, Ar-Rahman, Al-Waqi'ah, then the rest from the back. A lesson (22 Dec, Nafeezie's request) is one screen with the day's portion (5 ayat in Juz 29-30, 2 to 5 elsewhere, leftovers of 1 or 2 ayat folded in) plus the ayah before it, played straight through; the reader picks how many rounds are required (Repeat 1x, 3x, 5x, 7x or 10x, default 3, st.reps, suggested by Nafeezie's husband), and "Play once more" adds extra rounds after that. Optional "Test myself" hides the text; "Still shaky" keeps the portion for the next day but the streak still counts. "Keep it warm" reviews the least recently reviewed known surah on the same one-screen player: one round, text blurred with a Show the text button (whole short surahs in Juz 29-30, 7 ayat at a time elsewhere). Reciter choice Alafasy or Sudais (everyayah Abdurrahmaan_As-Sudais_192kbps, then 64kbps) and speed 1x, 1.5x or 2x, on the home screen and at the top of every lesson, saved as st.reciter and st.speed. Audio uses one shared player (iPhone-safe), Pause and "I finished this round" buttons, and a fallback to count rounds if audio stalls for 15 seconds. "My surahs" marks what you already know with Not yet / Some / All of it.
- Cloud save (22 Dec 2026): each device makes a private 12-character code (st.sync.code, alphabet without I, O, 0, 1, shown XXXX-XXXX-XXXX). Every save() also sends the whole state to Supabase 3 seconds later (rpc quran_save, keepalive when the page hides); "Cloud save" in the footer shows the code, Save to Notes / Copy, and Restore by code on a new phone (rpc quran_load). A green banner asks once to keep the code. Needs supabase/quran_saves.sql run once in the Supabase SQL editor (table quran_saves, RLS on, no direct access, two security definer functions). Before that, the game says "Cloud save is not switched on yet" and works as before.
- Official recitation timings (24 Dec 2026): Nafeezie registered "My Quran" on dev-console.quran.foundation (Prelive client ID bd3f4662-3259-4139-82e7-49f3c9d86d0c, Production client ID 62432b9d-496d-4726-8d0e-f3b3fbe4744f; secrets live only in Supabase). supabase/functions/quran-timing now uses the Quran Foundation Content API: OAuth2 client credentials (Basic auth, scope "content", falling back to "content.audio.read"), token cached for its hour, GET /content/api/v4/resources/chapter_reciters to find Alafasy (Murattal, not beta) and Sudais by name, then /chapter_recitations/{id}/{chapter} (audio_file.audio_url + timestamps[] in ms). Supabase secrets: QF_CLIENT_ID, QF_CLIENT_SECRET, QF_ENV (production, or prelive which only serves surahs 1 and 2). Verify JWT off. The game asks this helper first, then the old api.qurancdn.com route, then falls back to per-ayah files.
- My memorized surahs (25 Dec 2026): tapping the "surahs memorized" or "in progress" tile on the home screen opens a list right there of every surah with known ayat, each with "Read & reflect" (memRead: known ayat in Arabic and English grouped into reflection passages: complete thoughts from ends.json joined until a passage has minA ayat, minA = surah ayat / 7 kept between 4 and 10, or about 600 letters; a short leftover at the end joins the passage before. Al-Layl gives 1-4, 5-10, 11-14, 15-21; Yasin 8 passages; Ar-Rahman 7. reflections shown under the ayat they belong to, and "🤍 Reflect" to write one) and "Review" (reviewLesson(n,1,k)). Nafeezie asked for this instead of a separate button, and asked to remove the "Keep it warm" row and the "Go over what you've learned" link to keep the home screen tidy. reviewPick still drives "One more" after a review.
- Going back (24 Dec 2026, Nafeezie could not revisit a portion she had learned): the home screen shows "↺ Go over what you've learned: <surah> 1 to k" for the current surah, and My surahs has a "review" link on every surah with known ayat. Both open reviewLesson(n,1,k) (one round, text hidden with Show the text); a chosen range does not move the review rotation.
- Half a page a day (24 Dec 2026, Nafeezie's request): quran/data/halves.json marks, per surah, the ayah where each half page of the Madani mushaf ends (by Arabic letter count within each page, from quran-meta's PageList). The day's portion runs to the next half-page mark, then snaps to the nearest complete thought (up to 4 ayat either way). The "A different question" button was removed at her request.
- Android app prep (24 Dec 2026): My Quran gets its own icon (quran/icons/, open mushaf on a rahl with a flame, maskable-safe), a full manifest (quran/manifest.json: "My Quran: Daily Hifz", start_url /quran/?source=app, scope /quran/, screenshots), an offline service worker (quran/sw.js, scope /quran/: page network-first, Quran data cache-first; audio still streams), a privacy policy (quran/privacy/, no email in the repo: contact is the Play listing email) and Play Store assets in quran/store/ (four 1080x2160 screenshots, 1024x500 feature graphic, PLAY-STORE-KIT.md with steps, listing text and Data safety answers). .nojekyll was added so GitHub Pages serves /.well-known/. The Android build itself is done by Nafeezie on pwabuilder.com (package com.nowyouhavelanded.myquran); its assetlinks.json goes to /.well-known/assetlinks.json, plus the Play App Signing SHA-256 once the app exists in Play Console.
- Continuous recitation (24 Dec 2026, Nafeezie still heard pauses between per-ayah files): playList now plays the reciter's whole-surah recording from Quran.com (api.qurancdn.com/api/qdc/audio/reciters/{7 Alafasy | 3 Sudais}/audio_files?chapter=n gives audio_url and verse_timings in ms), seeking to the portion start, highlighting by time and stopping at the last ayah's end. Timings are fetched when a lesson opens. If the API or file fails, playListAyat (per-ayah everyayah files, two alternating elements so the next one preloads) takes over automatically. audioMode is "continuous" or "ayah". This API could not be reached from the build workspace, so it was tested against a mock; confirm on a real phone. Update (24 Dec 2026, she still heard pauses): timings now come from Quran.com directly, else from our relay supabase/functions/quran-timing (deploy with Verify JWT off; it fetches the same QDC answer server-side and adds CORS). A tap waits up to 4 seconds for pending timing (both players unlocked in the tap). Each lesson shows "🎧 Continuous recitation" or "🎧 Ayah by ayah (reason)" under the title, to diagnose from her screenshots.
- Complete thoughts (24 Dec 2026, Nafeezie found portions ending mid-sentence, e.g. 92:5): quran/data/ends.json lists, per surah, the ayat where a complete thought ends (judged from the Saheeh English, whose final punctuation is stripped in our data; 6,157 groups, mostly 1 to 3 ayat). Memorize portions and review chunks snap to the nearest end (snapEnd/portionEnd). If a portion still has to stop mid-thought, the quiet moment shows the next ayat "where the thought lands". Ayah numbers there are small badges (the ornate brackets showed reversed in English).
- A quiet moment (22 Dec 2026, Nafeezie is drawn to Sufi depth): after each memorizing lesson, a step shows the English meaning of the portion and one of ten reflection questions (PROMPTS, rotating, in the spirit of al-Ghazali's inner acts of recitation), with an optional note. Notes are saved in st.reflections and listed under "🤍 My reflections" on the home screen. That sheet has "Save to Notes or send" (Web Share text, clipboard fallback) and "Download a file" (plain .txt, oldest first) so she can keep them outside the phone's browser storage. No quotes are attributed to anyone.
- Data: quran/data/{1..114}.json is [[arabic, english], ...] from the quran-json npm package (Uthmani text from QuranEnc, Saheeh International from Tanzil), checked against 6,236 ayat and per-surah counts from quran-meta. Audio streams from everyayah.com, falling back to verses.quran.com. Progress: localStorage 'quran.v1', with backup download and restore.
