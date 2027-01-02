# MenuCaptain — HANDOFF

**True as of 2026-09-16.** Read this before changing anything. It says what is true *now* and
why — not what happened (git has that). Companion: `BRIEFING.md` (deck-ready, leaves the
machine). When the two disagree, **this file is right**. Before drawing any UI, read `DESIGN.md`: the design
kit (Brass colours light and dark, type, square corners, spacing, components, writing rules) in Google's open
DESIGN.md format. It must match the `:root[data-look="new"]` values in `index.html`; tell Media when a kit value
changes, as Media keeps it.

---

## What this is

A private notebook for eating out. You scan or link a restaurant menu, log what you ate with
photos and a rating, split the check, run a group order or a "where shall we eat?" vote, and
keep a searchable history of every visit. It is a personal-memory product first and a
coordination product second — the group features exist because eating out is rarely solitary,
not because it is a social network. There is no feed and no public profile.

Live at **menucaptain.com**. Installable as a PWA; a Capacitor shell exists for the app stores.

---

## Current state — 2026-12-31

| Piece | Version | Where |
|---|---|---|
| Server | **0.210.0** | THE SHARED CHECK: table `shared_checks` (sql/shared_checks.sql, run it FIRST; RLS on, no policies), `/api/checks` (send, list, one, saved, put away, take back). One row per friend, so nobody else's dishes, amounts or names are in an answer. `_check_for_friend` names every field a friend may see, one by one. Accepted friends only, checked on each call. A new notice only for a change of $1.00 or more, at most 5 a check, and never an amount in it. Before the table is there, the app shows the text only, as before. Tests: test_be_shared_check.py. |
| Server | **0.209.1** | LIVE 2027-01-02. Goes with web 1.691.1, no database change. NOBODY PAYS TWICE FOR PRO: an older payment page is closed when a new one opens, and a running subscription means no new one. `/api/group/mine` no longer counts a guest who isn't ordering. Which of a friend's photos never came: asked once by the app, answered from file sizes. |
| Server | **0.209.0** | LIVE 2027-01-01. Dish pictures as photos, step by step, for the owner only (samples, the first 100, the others, collect, show, back). Nothing changes for members until the owner shows them. |
| Server | **0.208.0** | LIVE 2027-01-01. `PATCH /api/collection/{name}` (restaurants, visits, menus, splits): `{"changed": ..., "removed": [ids]}`, saves those rows and deletes only the named ones, answers `patched: true`. PUT of the whole list stays for older phone apps and still replaces everything. `/api/scan-jobs` takes `job_id`, the app's own id: a scan already here is answered with `again: true`, before every limit. No database change. Test: test_be_0208_two_phones.py. |
| Server | **0.207.1** | LIVE 2026-12-30. The copy for the second source is read again when the small file is asked for and the copy is older than 60 s; `/app-copy` waits up to 3 s for a read that runs. |
| Web app | **1.692.0** | 2027-01-02. THE SHARED CHECK (`SendCheck` under a split, `CheckPage` for the friend, `SentChecks` in Sharing): send each friend their own part, take it back, save it to the friend's history or add it to a visit that is there. `pay` opens Venmo with `txn=pay`. RULE: the username comes from the sender's profile in the check's answer, never from the list that goes by first name, because two friends can share one. THE BRUSH under a picture we made says whose it is on a tap (`sayMade`, its own note, because a guest's page has no toast). Needs server 0.210.0; with an older one the new part does not show. ALSO the second batch of repairs: `nearbyPickMatch`, `withinChosenRadius(…, area)`, `citiesIn` (RULE: the same name is one city unless a state, a country or 60 miles say otherwise), `translateMenu(…, have)`, `saveLists(change)` (RULE: a change is made on the newest list, one save after another), `askWithin` (30 seconds to the first sign of an answer, never for photos or AI), `dropStagedCopies`, `shareChecked`, `greetingName`. AND #134 to #136: `normPlaceName` keeps the letters of every alphabet (nothing is saved under it), `computeSplit` names the dishes without a set price (`missing`, `waits`), the keyboard reaches every row a host or guest needs. RULES from 2027-01-02: saving a check does not take it off the friend's list, only Dismiss does (`checkIsNew` keeps Home quiet). Replace it keeps the old key, one check goes on. A name keeps room for its longest word: `isWidePrice(price, name)` on menus, the wrapping row `.go-gitem-top` in a group order (#137). A menu style that dresses `.ipr` dresses `.iprl` too (on the chalkboard it was black on black). `noEmail` keeps emails out of `mc_log`, and `leaveDevice` clears the log (#133). `mc_device_owner` stays on purpose: it is an id without a name, and keeps one person's waiting photos from going to the next. Tests: test_web_shared_check.py, test_16940_brush.py, test_16922_ask_keyboard.py, test_16923_long_price.py. |
| Web app | **1.691.2** | LIVE 2027-01-02. THE FASTER START: the app's code is translated once, before the page is sent, not on every phone at every start (`tools/build_page.js`, `.github/workflows/pages.yml`, block type `text/mc-app`). `index.html` stays the source and runs by itself. The same starter and the same watchdog serve both pages. The way back is the Pages setting "branch main, folder /". Small: Return signs in from the password box, one letter in For whom? chooses nobody, the split names the surcharge in its last line, a failed save says so in plain words, © 2027. |
| Web app | **1.691.1** | LIVE 2027-01-02. REPAIRS from an outside engineering check, and SPLIT A CHECK. SIGNING OUT: every way out is `leaveDevice(how)`, and `claimDevice(uid)` clears once more when somebody else signs in. A NEW KEY of one account goes in `UNMARKED_KEYS` or `ACCOUNT_KEYS`, or carries its person as `u`. The question before Sign out names what would be lost (`signOutWhy`). Only a clear answer of the sign-in service signs anybody out (`sessionIsOver`), and two tabs share the newest session (`takeSavedSession`). KEPT ON THE PHONE: collections, wines and splits wait here until the account has them, like visits; `keepOnPhone` and `notKept` say so when the phone refuses. TWO PHONES, ONE VISIT: dishes, photos and people added on each all stay (`mergeRecord`, `joinList`), the app asks only when the two answers differ (`visitClashOf`). GROUP ORDER SPLIT: guests who pass are left out (`groupEaters`), and the parts add up to the cent (`centParts`). Undo works again. PAYMENT: the Plan card says that a payment is being confirmed. SPLIT A CHECK: each dish has a button Everyone, first names; `splitTotals` knows a card surcharge (`surchCents`), on top of a check that was printed before paying; Paid? Photograph the signed receipt (`onSlip`) takes in surcharge, tax, tip and total, keeps who had what, and becomes the visit's final receipt (`keepSignedReceipt`). TO GO: `toGoPeople` gives everyone to `ToGoSheet`, eight names to tap and one box that finds the rest. Tests: test_16950_surcharge.py, test_16951_signed_visit.py, test_16920_capture.py whom. |
| Web app | **1.691.0** | LIVE 2027-01-01. THE MEAL GUIDE starts on purpose, not by a Maybe: the switch `Capture this meal` on the menu (`tMeal`, `tStart`, `tGuideOn`, kept for the day in `tn.cap`). It is on by itself after Already at the restaurant?, for a menu photographed that day, and from the first I ordered this. Hide the steps for this meal, in the list behind the bar, is the same switch. The bar (`.tt-steps`) is a thin line and one row, 59 px (it was 135), and `body:has(.go-overlay, .sheet-bg, ...) .tt-bar` takes it away while anything is open on the menu: it lay on Which menus?, the first page of a group order at a place with two menus. The first step is called Menu. After Rate, `MealDone` offers to share the visit. LEADERBOARD: a podium (`.lb-pod`) with `Trophy` in gold, silver and bronze; a tie shares place, height and metal. TO GO: `togo: true` on a dish of a visit, `visit.togo` when all of it was; `ToGoSheet`, `toGoLabel`, `dishWhoLabel`. The person it was for never joins the companions, a split or the expense report (`visitPeopleNames`), and a split starts with that dish on you (`splitSeedLines`). NEWSLETTER: `news/index.html` and `news/page.css` in the app's look; an issue from 2027-01-01 on links page.css, older issues keep their own style. DISH PICTURES: `MadeMark` (the brush) marks every picture we made, everywhere; no page says drawing or illustration. `DishPhotosCard` is the owner's page for the change to photos: it needs server 0.209.0 and says so on an older one. Tests: `test_16920_capture`, `test_16930_dish_photos`. |
| Web app | **1.690.0** | LIVE 2027-01-01. THE PAGE AFTER A SCAN asks one question (`ScanMenuFlow`, `simple` decides; a re-scan, pages added to a menu, photos of two restaurants and a page with only a story keep the fields). `guessMenuLabel` names a place's FIRST menu only: where a menu exists, a guessed name could replace it, so there the page asks. `gPlace` is a place found on Google: saved with the menu, never before. `placeFromGoogle(cfg, c)` makes a place from a search result. WHERE ARE YOU? (`asksWhere`, `whereAsked`, `ahead`): asked while the menu is read, kept with the scan in `mc_scan_where`. `openByItself` saves without a page between only when the place has no menu, the printed name agrees (`sameHouse`) and no symbol is in doubt. `save(true)` opens the menu, `save` the place. LINKING TO GOOGLE (`pickLink`): a name is never changed without a yes; details come by themselves. `onceMore` sends a Google request again only when there was no answer at all. POP-UPS (`sheetDrag`): one listener for every `.sheet` and `.dish-card`, new ones too; it closes by the same tap as a tap beside it. WHEEL: `Loader` and the reading bar. Tests: `test_16900_scan_page`, `test_16910_where`, `test_16903_sheet_drag`. |
| Web app | **1.689.1** | LIVE 2027-01-01, a repair on its own. Three moments stopped the page ("Something went wrong"): the FIRST PLACE of a new Captain, added while Places is open (`RestaurantsView`), LINKING A PLACE TO GOOGLE from its page (`CommunityMenuPanel`), and deleting the ONLY PLACE with Places open behind it (`RestaurantsView` again). `PublishedMenu` had the same mistake. RULE: every hook stands above the first early return of its component. `test_16901_hook_order.py` reads the whole app with Babel and fails on any other; `test_16902_first_place.py` plays them. |
| Web app | **1.689.0** | LIVE 2027-01-01. THE REST OF THE DESIGN FILE (pull request 26 and the prototype). LOOK: gray buttons, 4 px on what you tap, a round plus, 8 px on pop-ups; photos stay square (one CSS block, THE CORNERS). HOME: `.nl-quick` (four shortcuts), `.nl-two` (two pictures across), Recent visits = the newest TWO visits as pictures, a plate where one has no photo. RESTAURANT PAGE: `plMenusBlock`, `plMemories`, `plPrice`, `refineRow`, `linkResults` are blocks used by both looks; the new look leads with price, buttons, `.pl-strip` (plan, group order, Google), menus, photos, then Details. The search by hand for Google opens after the first try (`plFind`). PLUS LIST: five rows, then More; a row with something waiting is never hidden. HISTORY: `.hist-card` (name, `.hc-meta`, then `HistPics`, class `big`: one large and up to three small), `.hist-fl` (filters in one row; with meals at home the filter button is the drawing only), Calorie labels stand with the filters. The Ask field is gray without an edge, `--aq` colours its star and Ask; LOVED IS RED: `--heart` / `--n-love`, a sign inside a text goes through `withHeart()`; search is `.hist-find` in that row, which opens `.hist-findbar` under it (flushSync, so the iPhone keyboard opens in the same tap), and the first letter moves it under the top bar (1.687.0). YOU: three tiles for everyone (`.t-pass`, `.t-wine`). PASSPORT: stamps in one ink, six at most; the uneven ink is a mask inside the page (a mask that can't load hides what it covers); sizes in em so every phone gets the same stamp. MENU: Group order and Wine for me are pictures. Our own pictures live in `home/` (find, meal, table, passport, bottle); sw.js keeps them. Year in Food: more than six cities take the full width. |
| Web app | **1.688.0** | LIVE 2027-01-01. NINE DESIGN CHANGES (pull requests 15 to 21, 23 and 25, with Media's corrections). `latestVisitPics(visits, n)` is THE rule for "the newest pictures": one per visit, newest first, never a receipt (Start a collection, tiles on You, Dining companions, empty Collections). `.journey` on You holds the tiles, only with three pictures; otherwise all rows, as before. `.ov-pass`, `.ov-year`, `.ov-friends`, `.ov-share`, `.ov-publish`, `.ov-wine` carry the page styles, new look only. Publish a list: the page goes up to the new link (`pubRef`). LEADERBOARD: you against friends, one row and one bar for each person (`.lb-list`, `placeOf`: a tie shares its number); the server leaves out whoever turned it off. NOT taken: a podium, and Help me order as a panel (the step bar covers its reply box). Test: test_16880_nine.py. |
| Web app | **1.687.0** | LIVE 2027-01-01. PLACES AND HISTORY (pull requests 13 and 14, with Media's corrections). `.places-head` gives a heading on Places its band. `HistPics` draws the pictures of a visit or a meal at home in History, photos first and then clips; `onOpen(i)` counts through both, as the viewer does. `AskLogBar` has `hint` ({q, t}): the example in the empty box; `AskLogEntry` takes one that fits the width, another one each day. RULE: an empty box never sends, only its Ask button does. RULE: whoever types in the History search sees the first answer: `histRef` moves the box under `.nl-topbar-bar` on the first letter. The old look keeps its own words and rows (`isNewLook()`). Test: test_16870_places_history.py. |
| Web app | **1.686.0** | LIVE 2027-01-01. ONLY WHAT CHANGED: search that heading. RULE: a phone never sends a whole list it might hold an old copy of; `commit()` notes the difference to the last state (`pend`, kept in the phone's cache), `putChanges` sends it, `withPending` lays it over the newest list. RULE: after any `await`, take the lists from `liveRef.current`, never from the render's `visits` / `restaurants` / `menus`: an older list would say that what arrived meanwhile was deleted. An answer from the service worker's copy carries `X-MC-Saved: 1` and is never taken as the server's word. STILL WHOLE OBJECTS, so the last save wins: wines, lists, collections, locations, meta. SEARCH: `placeMatches` and `foldName` everywhere a place or a person is looked up. A ballot row is `asButton(fn)`. Tests: test_16860_two_phones.py (real sw.js, two phones), test_16861_small.py. |
| Web app | **1.685.0** | LIVE 2026-12-31. SECTIONS (pull request 12, the first design change by pull request): search `SECTIONS (pull request 12`. RULE: bands part sections, hairlines part rows; a band is 8px of `--n-soft` with one hairline on its top edge, drawn as a shadow so it lands on the hairline of a row above and never makes two. Home's three doors are one section. A new section on a tab gets `.home-recent-head` (Home), `.set-group` in `.you-list` (You) or `.coll-block` (History). Lines on You that only explain carry `.yif-hint` and are not drawn. SPIN PICKS (#130): `SpinPicker`, `SPIN_MAX`, `SPIN_START` ("none" or "loved"), `picks` in the order they were made, `waiting` is the ninth place, `byApp` the ones the app picked; the tray `.spin-tray` sits after the scrolling list, so the count and Spin never scroll away. Tests: test_16850_spin_picks.py, test_16851_sections.py. |
| Web app | **1.684.0** | LIVE 2026-12-31. SPLIT: search `splitTotals`, `splitColumns`. RULE: never split a figure nobody gave; the old floor (the larger of dishes and total) is gone, `clash` = the dishes alone are more than the total, and then there is no summary until the person chooses. `diffCents` is what the total holds beyond items, tax, fees and tip, always its own line. A split saved before with such a total keeps the figure people were told (`savedSplitGrand`). TYPED DISH: `submit` adds what is left in the box (`dishListed`, `newDish`); the box is in the draft. SAME DISH: `foldName` (case, accents, spaces), never `===`. STEPS: `NightSteps` in `.tt-bar.tt-steps`; `tn.here` (came in by Already at the restaurant), `tn.snap` (menu photographed today), `tn.nosteps` (the X), all on the phone for the evening. `snap` is apart from `here`, because `here` also takes a Maybe away from a plan for another day. ORIGINAL: `origOn`; blocks that speak of the dishes list are hidden, not unmounted. WELCOME LINKS: `?start=signup` / `?start=signin` (`AUTH_START`). Tests: test_16840_beta_review.py, test_16841_meal_guide.py. NOTE: most test files have the live folder written in them and ignore MC_WEB; to test another copy use a mirror, as `run all/web_all.sh` does. |
| Web app | **1.683.0** | LIVE 2026-12-31. LOST MEAL: `ghPutFile` lays what it saved into mc-data-v1 (`keepSavedCopy`), because sw.js hands that copy out as a normal answer without signal, and the next save then deleted the newest meal on the server. RULE: what this phone saved is what its copy holds. Test: test_16831_lost_meal.py, with the real service worker (the usual sets block it). STILL OPEN: a second device on a slow line, and a list with unsent edits goes up without a merge. STOP: `_scanStop` is looked at after every step of a send. The new-user audit (#118 to #122). TOP BAR: the icons never shrink, the name (`.nl-word-t`) drops to a hidden second line when it does not fit; no screen width is named, because a page can be made larger without a narrower screen. WAITING SCAN: the app (`resendPendingScans`) and the scan screen share one send per scan (`_scanSending`), and `_scanEnd` remembers how it ended, so whoever asks later gets the job, never `gone`, which used to fall through to a second read on the phone. RULE: only a server without scan jobs reads on the phone. `placeByName` is the one way to make a place from a typed name (visit form, Places, ballot). NEW ACCOUNT: `freshAcct` (the sign-up flag) opens the username page at once and lets Get started skip the first sync; `loadMeta` runs beside the lists and is asked again (`askAgain`). A link with only ?inv= opens on Create account; one with a shared visit stays on Sign in. Test: test_16830_day_one.py. |
| Web app | **1.682.1** | LIVE 2026-12-30. The second source also looks at the pace: after 8 s, four small files in 0.9 s = a good line, then the copy, unless the page itself needs less than 5 s more. Tests: t_creep and t_pace in test_16820_second_source.py. |
| Server | **0.207.0** | LIVE 2026-12-30. The second source: `/app-copy` sends a copy of our own live page, read from menucaptain.com, as plain text; `?probe=1` sends 24 KB to tell a good line from a slow one. Test: test_be_0207_page_copy.py. |
| Web app | **1.682.0** | LIVE 2026-12-30. (1) The second source: a small script right after the opening screen watches the page arrive. RULE: it stays the first script after the line sw.js reads, and `FONTS` stays in two parts. Tests: test_16820_second_source.py, and by hand in Safari on the simulator. (2) A dead end for a new person, found by walking the whole first evening from a friend link: `VisitForm` returned early with "Add a place first" when there were no places, from before the form could add one itself. Now that screen is only for a caller without `onCreateRestaurant`. `addByName` makes a place from the typed name when nothing matches (punctuation and accents never make a second copy: an iPhone types a curly apostrophe). `ScanMenuFlow` has `photoFirst`, set by Get started. Test: test_16811_first_meal.py. |
| Web app | **1.681.0** | LIVE 2026-12-30. GET STARTED (Chris, 2026-12-29: "I think there should be a Get Started option for new users in the app, where they can see features, tutorials, videos"). `GetStarted` on Home for somebody with no meal yet, `GetStartedPage` in Settings for everybody, films in watch/ (720 wide copies with the music chosen 2026-12-29, they start muted, the phone apps fetch them from the website). A step is done when the thing is really there (`gsDone`), never because it was tapped. State: meta.json `get_started` {on, asked, hid, end}. Step 4 says only "Add a friend"; the friend whose link they came with is offered on the Friends page (Chris: "they can use me as an example for their first friend"). `saveMeta` SAFE: meta.json is one record, and a save before it was read wiped the rest; it now reads first and lays the change over it, and `metaRef` is set while drawing. Test: test_16810. WAS THAT YOU? (#81, Chris by card 2026-12-30: ask whose vote it is): a member on a phone somebody voted from signed out gets an empty ballot and that question (`phone_vote`, `voteClaim`, `mc_vote_other_<code>_<account>` remembers a No). Test: test_16810_phone_vote. Welcome titles are h1/h2/h3 with class `plain`, same look (#116). |
| Server | **0.206.0** | LIVE 2026-12-30. READING SIDE BY SIDE: 35 GET routes that only read are plain "def" and run in worker threads, on one HTTP/1.1 pool (`_supabase_client`). Routes that write stay "async def", one at a time: that keeps one vote each, a code once and group orders right. A new GET that writes must stay async (test_be_0206_side_by_side checks it from the code). 20 people opening the app at once, 50 ms database: 37 s before, 6 s now. Votes: a ballot sent from a phone before signing in no longer joins the account by name; only POST /api/group/{code}/ballot/claim does that, after the person says yes (#81). An older app shows no question and both votes count. Test: test_be_0206_phone_vote. |
| Web app | **1.680.0** | LIVE on the website 2026-12-30 about 00:55 UTC (`9a99782`). The wheel of the small logo (`WheelSpin`) turns on the sync line ("Syncing your data...", "Saving...") in place of the circle (Chris, 2026-12-29). The circle `.spin` stays in buttons, where it takes the button's own colour. Goes with server 0.205.1 (the newsletter list leaves out example.com and the other test-only addresses). Test: test_16800.py. |
| Web app | **1.679.0** | LIVE 2026-12-29 about 18:50 UTC (`523bfb5`). Website only, no server change. THE BOTTLE (Chris, 2026-12-29: "let's go with the message in a bottle", photoreal, approved by card in the Media session; "But keep the wheel code just in case we bring it back"): `SPIN_LOOK` "bottle" or "wheel" is the one switch, `bottleStage()` moves everything straight on the elements (one function of time, `reveal(t)`), `BottleSpin` is the screen, the 12 pictures are in `/bottle/` and load when Can't decide? opens. Each place is there once, in one of eight gaps between the handles, and the winner is drawn from the list, so the chance is equal. A timer brings the end state in a hidden tab. No pictures: the note on plain paper. NEWSLETTER PAGES FOLLOW THE APP (Chris, 2026-12-29): `withAppLook` puts the mode and four colours in the address, `news/look.js` reads them; every page in news/ loads it, the sent emails (`-email.html`) are untouched, and issues before December 13 have no dark version. BLIND VOTE: `voteTellsPlace` is Media's stronger check, the boxes are as high as their words, no long dashes. NATIVE BUILD: build.js must copy the `bottle/` folder too. Test: test_16790.py. |
| Web app | **1.678.0** | LIVE on the website 2026-12-29 (the phone apps are still 1.675.0 and older). BLIND VOTE WORDS (Chris, 2026-12-29: "Not helpful", then by card "AI writes it", then "make it a pro function"): `voteBlindDraft` now leads with main courses, never sides, breakfast, drinks or a dish that tells the place (`voteTellsPlace`: telling words of the name and its initials), and says the food and "Most dishes $16 to $22" in place of "$$"; `voteWriteBlind` (task describe_places, Pro) writes a line and four dishes, every dish checked against the saved menu, and falls back to the menu version. QA FIXES (Chris, 2026-12-29): WineProfileView shows the wines without a taste profile (the questions are a card on top); NOT_A_PLACE_TO_EAT keeps shops out of Near me's Restaurants and All food (#97 item 3). Groundwork for Pro: every request of one menu scan carries the same `scan_id`, so the server counts one scan; `helper: false` on a group order hides "Help me decide"; `.mc-opening p` is visibility:hidden until its 6 seconds are over (VoiceOver); privacy.html: AI usage records say which feature it was, by month. |
| Server | **0.205.1** | LIVE 2026-12-30 00:54 UTC (cb7854a). The newsletter list leaves out addresses that only exist for tests. |
| Server | **0.205.0** | 2026-12-29 (93b6642). THE PRO RULES, SWITCHED OFF (`PRO_RULES_FROM` empty; read PRO RULES in main.py before touching anything about plans). sql/pro_rules.sql ran first. New task describe_places, Pro from the start (PRO_FROM_THE_START). What changes with the rules off: each AI helper is counted by month (ai_task_usage), a guest's name is cleaned when saved, new words at the free Google search limit. |
| Web app | **1.677.0** | LIVE 2026-12-29 (699834f). Website only, no server change. OPENING ON A SLOW NETWORK (Chris, by card "Fix slow opening", after GitHub's servers stalled 25 to 70 s that morning). (1) `.mc-opening`, beside `#root`: McLogo with the turning wheel, styles only, shown while `#root` is empty. All it needs is in the first 12 KB of index.html, so the app's own styles, Leaflet and the libraries moved from <head> into <body>, after it. (2) sw.js `appPage`: the network has `SLOW_MS` (3 s) to deliver the WHOLE page, else the saved copy; the same on an error or a cut-off page. The late page is saved for next time. The opening screen (everything before `REST_MARK`) goes out at once from the saved copy; two versions are never mixed. `carryOver` keeps the last copy when a new worker could not fetch. (3) `keepNewPage`: the version check keeps the new page, so Update works on a slow line. (4) Babel starts one frame after the page is read (it used to start at DOMContentLoaded), so the app now mounts AFTER the load event: a test that acts right after goto() or reload() must wait for `#root` to fill. (5) `US_ZIP` by the first three digits, `ABROAD_STREET`, `ABROAD_REGION`. Test: test_16770.py, with slow_server.py (a network you can hold). |
| Web app | **1.676.0** | LIVE 2026-12-29 (9ee7beb). Website only, no server change. The QA retest of 1.675.0. (#107) `getConnName` (YOUR name for a friend) went round `plainName`, so a nickname with tags showed them; it is cleaned on read and on save (`nameText`, 40 at most, cut with Array.from), and so are names typed on a vote link and names kept in old shares. (#112) `dollarsByAddress`: a wrong sign is worse than none, so something must SAY United States. A state with a ZIP that belongs to it is dollars for everyone; on your own menus, on a phone set to dollars, so is a state no other country could mean, or a big city (`US_CITIES`). Everything else shows no sign. (#113) the fair-spot search and the ballot's Google search use `limit402Message` and show See Pro. (#114) the name box says "Add a name (optional)". Votes: a changed pick says it is not sent (`savedPick`), and an open vote counts answers. Test: test_16760.py. |
| Web app | **1.675.0** | LIVE since 2026-12-28 with server 0.204.0. ONE VOTE EACH: `voteCreate` sends `one_vote:true`, the server keeps it on the vote (`menu_snapshot.one_vote`) and returns it, and GroupVoteView shows round buttons plus "I'm not voting" (`sit`, sent as `not_voting`). A tie comes back drawn (`winner.by_draw`), worked out from the vote's own id (`_vote_drawn`), nothing stored. A vote without the flag works as before, with the host's draw. `not_voting` (a number) comes only after closing. #81: a guest's vote on the same browser is taken as the member's only when the first names agree (`_vote_same_person`). Test: test_16750.py, test_be_0204_onevote.py. |
| Web app | **1.674.0** | LIVE since 2026-12-28 with server 0.203.0. ROUND 7 QA, eight bugs. (1) LOST PHOTOS: an iPhone reloads a page by itself when memory runs short (often after a video is picked); the draft kept everything except new photos, and never even counted dish photos and receipts. Now each new photo is put in the phone's photo store as it is picked (`draftPicId`, key `draft-pic:<id>`), the draft lists the ids (`form.pics`), and `visitDraftWithPics` reads them back before the form opens. Same for a meal at home (`ph`). Swept after a day. A photo still being made ready is counted (`form.wait`) and the draft is written at once when that changes, so a reload names what it lost. The draft carries `u`: another person signing in never sees it. A PDF with more pages than were read says so (`total`, `read`). (2) `parsePrice`: the last mark with one or two digits after it holds the cents. (3) `plainName`. (4) A PDF among photos: `pdfMenuPages` -> POST /api/menu/pdf-pages. (6) CSV rating rounded. (7) `meta.add_to` on scan jobs. (8) `priceRangeText(..., home)`: a menu of your own, no address and no money sign, not in another language = your phone's money. Tests: test_16740.py. |
| Web app | 1.673.0 | LIVE 2026-12-28 (9c76c1a). FIND WHAT YOU LOVED: `histDishRows` (one row per dish and place, newest mark wins, a dish somebody else had carries no mark) and `HistDishRow` in HistoryView. A search that names a dish shows Dishes first, then Visits with the photos folded to 3 and +N. `kind` can be "loved"; the old `lovedOnly` filter is gone, one control for one job. A CODE IN THE LINK: `?pro=CODE` (never `?code=`, sign-in services use that) is read once at start-up by `captureProCodeFromUrl`, website only, and waits in `mc_pro_code` until `runProCode` redeems it after sign-in. RULE: the plan is read FIRST, and an account that has Pro of any kind (paid, a gift, the owner) never spends the code. 400, 403, 404, 409, 410 and 422 are final and say why; anything else keeps it and says so in one line. No server change. OPEN: the server refuses a paid plan, but not a running gift, so a typed code could still replace a later end date (the app hides the box from Pro accounts): close it with the next server release. |
| Web app | **1.672.0** | LIVE on the website 2026-12-28 (the phone apps are still 1.668.0; table, server and web released in that order, by card, after Media's second look). PLAN A VISIT, part 1: search `PLAN A VISIT` in index.html. A plan is NOT a visit with a future date. Own list and cache (`dininglog_plans` = {u, plans, pend}), saved one at a time like meals at home. ONE list of maybes: `MenuDetail` gets `plan` (`planFor`, the soonest one ahead at that place) and reads and writes `plan.maybes` in place of tonight's list, so on the day nothing is copied. Exception: a visit there today and a plan for another day, or a menu opened from Already at the restaurant (`tonightHere(rid)`), then Maybe is tonight's; opened from the plan itself (`planning`) it is always the plan's, and `overlay.planId` says which plan when a place has two. `back` / `planBack` on the overlays bring Back to where the plan was opened. `mergeDuplicatePlaces` moves plans to the kept place. `tAhead` = the plan is for a later day: the bar leads to the plan and the tray does not open. `planToday(rid)` gives the day's visit its people, and `onUnorder` treats those names as not typed by hand. Plans go a week after their day (`PLAN_KEEP_DAYS`). TURN OFF A LINK: a visit keeps `shared.at` (when each link was made) and `shared.off`; a meal keeps `share.links` and `share.off_at`. `myLinks` asks the server once a session, only where the app has no record; null = could not ask, which is never shown as "none". Turning off sends 20 at a time. The long `?visit=` link carries everything inside itself and can't be stopped, so it never gets a button. |
| Server | **0.202.0** | LIVE 2026-12-28. `GET/PUT/DELETE /api/plans` (table `visit_plans`, live since the same day; account deletion covers it). `POST /api/visit-share/off` replaces a page's contents with a short note, so `/v/<slug>` answers 410 and `/api/share/v/<slug>` 404 with `off: true`; publish never gives a turned-off address out again, and stores a new page with `replace=False`, so a failed read can't write over a note that says off. `GET /api/visit-share/mine` lists the member's own links from their owner markers. |
| Web app | **1.671.0** | LIVE on the website 2026-12-27 (the phone apps are still 1.668.0). ASK on History: `AskLogEntry` (box + `askLogIdeas`), `AskLogView` (overlay `askLog`; the conversation lives in the app as `askLog` state, per account, so a visit opened from an answer comes back to it unpaid), `askMyLog` (log as text via `askLogLines`, counts by us via `askLogCounts`, 90,000 characters at most via `askLogPick`). It uses the server's help_me_order route: no server release. Rows under an answer are looked up by us, never the model's words. privacy.html says what it sends. WHY? after Skip = the dish's own `note`; `dishHistory` returns `why`, `skipReason()` puts it in the prompts, `.mi-why` on the menu row. |
| Web app | **1.670.0** | LIVE 2026-12-27 (website only, by card, after Media's look). `MenuModeSwitch` + `MenuOriginal`: Easy read / Original on the menu page and in Log a visit (`pickOrigAt` = the place showing Original). Guest page: `refused()` asks for the order again on a 409, so "placed the order" shows at once and says the late save isn't in it; no timer. |
| Web app | **1.669.0** | LIVE 2026-12-25 (website only, by card). Media's points on 1.668.0: privacy.html lists who helped and who did the dishes; `takeOff` in HomeMealForm asks about a removed dish's photo (closing the question changes nothing); TopBar's History line follows `atHome`. |
| Web app | **1.668.0** | LIVE 2026-12-25 (web only). CREDITS ON A MEAL AT HOME: `by` on a dish stays one text ("A and B"), read with `homeNameList` and written with `homeJoinNames`, so older copies still show it. New text fields on the meal: `kit` (helped in the kitchen) and `wash` (did the dishes). One switch, `share.help`, covers both. The link carries `kit` and `wash`; older pages skip them. |
| Web app | **1.667.0** | LIVE 2026-12-25 (web only). THE HOME ROW: `Special meal at home?` is a third `.nl-door` in `homeDoorsNew`, new look only. `See yours` shows once `homeCount` is over 0 and sets `histKindRef` to "home" before it opens History, which reads it once through `firstKind` and then goes back to All. |
| Web app | **1.666.0** | LIVE 2026-12-25 (web only, no server change; the phone part needs app build 1666000). PHOTOS IN THE PHONE APPS: `nativePickImages` returns Files. `Camera.pickImages` answers with file addresses (`webPath`), never `dataUrl`; the old code read only `dataUrl` and took nothing for a cancel, so album photos never arrived in the apps. One album photo: iPhone uses `pickImages` with limit 1, Android uses `getPhoto` (its `pickImages` treats a limit of 1 as no limit). `getPhoto` (the camera) is refused on iPhone unless Info.plist has `NSPhotoLibraryAddUsageDescription`: added in the native project, and its build.js now stops without it. After a failure the next tap uses the page's file input (`_albumByInput`, `_cameraByInput`). One picker at a time (`_pickingSince`). A PHOTO FOR EACH DISH: `addPhotos(source, dish)` in `HomeMealForm`; names under photos come from `homePhotoName`, and `pn` beside `ph` in the link (links without it still open). Never write an invented image name like photo-dot-jpg in quotes in index.html: the native build looks for that file. |
| Web app | **1.665.0** | LIVE 2026-12-25 (order used: the table, then server 0.201.0, then the web). MEALS AT HOME: search `MEALS AT HOME` in index.html. A meal is NOT a visit, on purpose: over a hundred places in the app, and every copy already on a phone, take it that a visit has a restaurant. Own list, own cache (`dininglog_home_meals` = {u, meals, pend}), saved one meal at a time; `pend` names what the server has not got. `homeMenuModel` works out what the menu shows ONCE, and the page (`HomeMenu`), the picture (`buildHomeMenuBlob`, canvas) and the link all draw from it. The link is a visit link with `hm:1` (`PublishedVisit` hands it to `PublishedHomeMeal`); an app older than 1.665.0 opens it as a plain visit with the title and photos. Photos sit at `photos/home/<meal>_<photo>.jpg`, named when picked, so a dish can point at one before it is uploaded. `name_home_dishes` only suggests: it never says what is in a dish. EXPENSE: `item.ways` = how many shared a dish, the member included. ANDROID: `addAndroidFileShare` gives the web view `navigator.share` for files, and needs @capacitor/filesystem in the build. |
| Server | **0.201.0** | LIVE 2026-12-25, before the web. `GET/PUT/DELETE /api/home-meals`, table `home_meals` (sql/home_meals.sql: run it first), task `name_home_dishes`, `home` on publish-visit, tab icon on the opening pages, the vote's name clash asks for a last name when an initial is already there. Account deletion covers the table. |
| Web app | **1.664.0** | LIVE 2026-12-24 (web first, then the server: keep that order whenever a picture address gets a new `?v=`. `link-card.png?v=2`, `mark-coin.png?v=2` and `page.css?v=1.664.0` already answer with the OLD files, so a server that names them early makes Messages and mail keep the old picture under the new address. Check that all three return the new bytes, the live files are cached 10 minutes, before server 0.200.0). THE NEW LOGO (G3). Three drawings of one mark: `McMark` under 28 px, `McLogo` at 48 px and up (each copy has its own gradient ids through `React.useId`, because two logos on a page must not share them), `McLine` = mark + MENUCAPTAIN. `McLine guest` sits in the router only, above a page somebody opened from a link; a member sees the same screens under the app's own bar. The small `helm` icon stays as the button symbol for Help me order and Ask about it. Brass in every colour theme: it is the brand, not an accent. `link-card.png?v=2` because message apps keep the picture of an address they have seen. The stored pages in l/, m/ and v/ carry the server's `_BOUNCE_STYLE` in full, so a change there means updating them too. |
| Server | **0.200.0** | LIVE 2026-12-24. The logo in `_BOUNCE_STYLE`, `?v=2` on `LINK_CARD_URL` and `_EM_COIN_URL`. No other change. |
| Web app | **1.663.1** | LIVE 2026-12-24 (website only, no server change; the iPhone and Android apps carry 1.663.0). WINE FOR ME, GLASS OR BOTTLE (audit MC-TECH-016): `wineServes(w, list)` says how the MENU sells a wine ({glass, bottle}, true / false / null), from the price text first ("$16/$64", "Btl $110", "$- | $125"), then the section, then the other wines in the section. In `wineForMe`, `entryFor` returns the entry AND its serve: a pick that can't be had the way the diner asked is dropped, with Either a wrong label is put right, and where the menu doesn't say the model's word stands. Road not taken: section names alone, which would drop every wine under a plain "Red Wine" heading. |
| Web app | **1.663.0** | LIVE 2026-12-24 (needs server 0.199.0). DATA: `visit.dishes` = yours and shared (`ours`), `visit.table` = other people's (`who`, `also`), `visit.ate` = shared / own / absent, `receipt.parts` = the check's tax, charge, tip. Everything that means "I had this" reads `tasteDishes`; anything about the evening (spend, search, export, photos) reads `visitAllDishes`. A visit nobody used this on is stored exactly as before. CHECK: `readCheck` sends the visit's own dish names before the menu's; `checkPage` merges by name, never by price; "unsure" offers only names the app sent. YOUR ORDER: `NightSteps`, `MC tonight.nophotos`. LATER PHOTOS: `visit.shared` = {links, friends, sent, left}; `laterPhotos` is what is in neither list; the shared-visit sync now sends only `sent` photos on a visit that has the record. SHARED PAGE: `pub-lead`, `pub-menu-line`, one-row bar. LIMIT, by design: links shared before 1.663.0 can't take later photos. |
| Server | **0.199.0** | LIVE 2026-12-24. `POST /api/visit-share/add-photos`: replaces a shared visit page's contents under the same link for the member whose owner marker is on it (403 otherwise), and adds photos to that member's own rows in friends' Shared with you. Photo links are made on the server from the member's own paths; scanned checks are refused; 15 photos at most; no second email or push. |
| Web app | **1.662.0** | LIVE 2026-12-24 (web only, no server change). A pick is searched only on the menu it came from (`goPickHome`, snapshot `first` and `gone`), because Lunch and Dinner can share dishes at different prices. MENUS AS TABS IN A GROUP ORDER. `groupMenusOf` adds `menus` (id, label, section count) to the snapshot; `groupMenuTabs` reads the tabs from it and returns null when the counts don't add up or the order is older, which keeps the one long list. Section names still carry the menu's name in front, because picks, the tally and the check split read them; `goBareSec` hides it inside a tab. `GroupOrderButton` opens `GroupOrderStart` with `startWith` (the open menu ticked) when the place has several menus and no order is running. `GroupOrderGuest`: `.go-tabbar` pins the tabs and the fold options as one bar; `goPlacePicks` puts picks back by name whenever the menus change, on a restored draft too (they are keyed by row number); it fetches again when the page comes back to the front, never on a timer. `groupSnapshot` is the one cleaner for create and Save menus. `GO_FORM_TOP`: the clock's strip is a border, so a pinned bar stops under it. Road not taken (by card): every menu in every order without asking. PICTURES: `.go-pic` is a button that opens `GoDishSheet` (large picture, source line, words, Add to my order or Take it off), then `PhotoLightbox`; the rest of the row still ticks the dish. Tests test_16620. |
| Web app | **1.661.0** | 1.661.0 LIVE 2026-12-24 (needs server 0.198.0): ONE VOTE EACH. Ballots were keyed to a browser or an account only, so one person with two browsers had two votes. `VoteRoll` (host, open vote, from `voter_rows`) lists each vote with `may_match` and a two-tap Remove (`voteRemove`); against an older server the old one-line list shows. `load()` returns true when the voter's own ballot is gone (`hadVoteRef`), so a removed voter reads "Your vote was taken off this ballot", not "changed on another screen". The name refusal is a 400 with the server's words, because apps before 1.661.0 read 409 as another screen. LIMIT, by design: a shared link cannot prove who holds it, so a false name still gets in until the host removes it. Roads not taken (by card): members only, a personal link per voter. `voteDishClean` keeps # before a digit. Tests test_16610. Before: 1.660.1 LIVE 2026-12-21 (`a12f1c8`, web only, Chris by card "Release after Media", Media signed off): from Chris's first live blind vote. GroupVoteView's bottom button is "Leave voting open" for the host while open, "Back" otherwise (was "Done"). `voteDishClean` takes menu marks (* • · † ‡ ^ ~ # + dashes) off the ends of drafted and typed dish names. `voteSameWords` flags a place whose line and dishes match an earlier one (soft line `.vote-same`, Start still allowed). Dishes help line once, above Mystery A. Tests test_16590 59/59. Before: 1.660.0 LIVE 2026-12-21 (`ffc1ae9`, index.html as signed off at `bb1719c`, pushed after server 0.197.0; Chris by card "Release all now"). Part 2 of the 12-18 batch. Media's two holds fixed in `bb1719c`: Share a link at a place with dish photos opens a step with the tiles first (ShareSheet view "link"); "In your places" says a shared copy. EMAIL BUTTONS: `appLinkToQuery` takes share.menucaptain.com/o/(shares|connections|visit|scan|group) with sv/job/gc/as (safe characters only) and turns it into ?open=; Android manifest has the /o/ intent filter (store build needed). PICKS FROM A TEXTED LINK: `linkFriend`/`linkReply`; PublishedMenu gets `slug`, `myPlaces`, `onOpenPlace`; a signed-in reader of a friend's link sees "Send to <first name>" and the picks go as an in-app reply. IN YOUR PLACES: `.pub-mine` card with Open yours; Save reads "Add this menu to yours". DISH PHOTOS: `placeDishPhotos` (visit dish photos newest per dish, never a check, then own menu dish photos), `signDishPhotos` -> payload `dp:[{n,u}]`; in-app send ticked (`DishPhotoTiles`), public link off until ticked; PublishedMenu shows `.pub-dish-ph` beside a matching dish (https links only), tap for full size. ONE PHOTO, EVERYWHERE: `ownMenuDishPhotos` (own menus only, own uploads only) joins `placeStripPhotos` (caption "Your photo of X, on your menu", Open the menu) and `homePhotoChoices` (pick {path, menu, rest}; `homePickValid` checks the dish still has it); automatic Home pick unchanged. Tests: test_16600 (38), test_be_0197 (23). Before: 1.659.0 LIVE 2026-12-21 (`604beff`, pushed after server 0.196.0, Chris by card "Part 1 after Media"; Media's four points fixed in `604beff`: Add pages wording, no find-it-for-me on Add pages, the review help line, whole-word name check). BLIND VOTE (Chris, 2026-12-20): VoteStart has a Blind vote switch; `voteBlindDraft` drafts each place's line and dishes (cuisine + price, loved dishes, one dish per food section, no drinks, no dish that names the place); `voteNamesPlace` is the same rule the server uses; Start refuses empty or naming words. `voteCreate(..., blind)`. GroupVoteView shows label, teaser and "Dishes:" while open, the name only to the host ("only you see this"), and "Was Mystery A" after close; VoteHost's winner uses `ref_id`. Search box "Search your places or Google"; a 24 hours chip (1440). ADD PAGES (a tester, 2026-12-19): MenuDetail `onAddPages` (beside Refresh, and under •••) opens ScanMenuFlow with `addToMenuId`; `joinPick` ("auto" / "new" / a menu_id) replaces `contJoin`, and the review shows "Where do these pages go?" whenever the place has menus, so a joined scan needs no name. Tests: test_16590 (47), test_16591 (32), test_be_0196_blind (33). |
| Web app | **1.658.1** | BUILT 2026-12-17, release pending. iPhone "<" over a dish (Chris, TestFlight app): `.ovbody` lost `-webkit-overflow-scrolling:touch`, which made the menu body its own layer on iPhone so sheets and the dish card sat under the top bar; DishCard also renders through `ReactDOM.createPortal(card, document.body)`. Reproduced and checked in the iOS Simulator (Safari, iPhone Duo) with a local server of the rig data (scratchpad iosrig/serve.py). The TestFlight app needs a new build to get it. |
| Web app | **1.658.0** | LIVE 2026-12-17 (web only, no server change). A WINE FOR EACH DISH (Chris, by card "Build it in the next batch"): `wineForMe` with way "food" and two or more dishes (`wineDishList`: an array, or text split at commas, semicolons and new lines, never at "and"; six at most) asks for `pairs` (one per dish, dish copied from the list given) or, unless serve is glass, one `bottle` for the table (shown as "Or one bottle for the table"). Drinks are not dishes (`dishIsDrink`). `entryFor` takes the glass or bottle entry of a wine listed both ways, so the price matches the pick. BACK FROM A DISH (Chris, 2026-12-17): DishCard listens for the guard's cancelable `mc:back`, closes its full-size photo or itself, and says no, so the menu stays (test_16581). One request, max_tokens 6000. Each pair must name one of the dishes and a wine on the list; the bottle must be on the list; dishes left over are named in the note. The sheet shows "With <dish>" cards, then "One bottle for the table". I'm having this saves the wine without the dish. Previous: 1.657.0, LIVE 2026-12-14. |
| Backend | **0.198.0** | 0.198.0 LIVE 2026-12-24: one vote each. POST /ballot refuses a guest's new vote (or rename) whose name has voted (`_vote_name_taken`: same words, or a first name alone; any script; accents and case ignored), never a member's; a guest ballot from the same browser moves to the account on the first signed-in save (both existed: the guest one goes after the save). GET returns that guest ballot as `mine` when signed in, and `voter_rows` to the host of an open vote (ref, name, known_as, is_you, may_match; no picks, no device ids). POST /api/group/{code}/ballot/remove {ref}: host only, open votes only. No migration. Tests test_be_0198_onevote. Before: 0.197.0 LIVE 2026-12-21 (`117263c`, health 0.197.0, pushed before web 1.660.0; `_link_friend_owner` names a friend only when exactly one friend owns the link): every email button is `_app_open(screen, ...)` = SHARE_BASE_URL/o/<screen>?<whitelisted keys>; GET /o/{what} 302s to APP_URL/?open=... (unknown screen to APP_URL/, values must be safe characters); AASA lists /o/*. Web push (`_push_open_url`) is unchanged. GET /api/shares/link-friend?slug= answers {friend, name (first name)} only when the link's publisher is the caller's friend (owner markers `_shares/owners/<friend>/m-<slug>`, checked over the caller's friends only, at most 60, never a scan of everyone); POST /api/shares/link-reply re-checks and sends the picks with create_reply (subject menu, key link:<slug>); 403 otherwise. Tests test_be_0197 (23), test_be_0191_links now allows /o/*. Before: 0.196.0 LIVE 2026-12-21 (`666e5a8`, health 0.196.0, pushed before web 1.659.0; whole-word name check in `666e5a8`): BLIND VOTE. `GroupVoteCreateRequest.blind`, `VoteCandidate.teaser/dishes`. A blind vote stores `menu_snapshot.blind`, candidate ids m1..mN with `ref_id` (the app's id), `label` "Mystery A"..; refuses a place with no words or words that name it (`_names_the_place`, the message names the label only). GET /api/group/{code} gives a non-host voter `_vote_voter_cands` (label, teaser, dishes; no name, city, cuisine, note or Google id; `name` = label for older apps) while open, plus `blind` and `is_host`; results carry `label` and `ref_id`. /w/ preview of an open blind vote names nothing. Tests test_be_0196_blind (33). Before: 0.195.0 LIVE 2026-12-13 (`70cb4e0`, health 0.195.0, pushed before the app, same card): SECOND LOOK. When a reading marks any dish with a diet, the same photo is read once more for the symbols only and the answer rides along as `check` (scan jobs, scan-pages and the relay). It gets every dish name and never the first answer. One usage record; a failed or cut short check is an empty `check`, never a failed scan. Only runs when the app sends `check_prompt`. Kill switch `AI_SECOND_LOOK=off` (the app then shows no diet marks on new scans). Before: 0.194.0 LIVE 2026-12-12 (`8bc2f1b`, health 0.194.0, pushed before the app, same card): `_sanitize_shared_menu` keeps `marks` (fixed list MENU_DIET_MARKS) `contains` (30 entries of up to 200 characters, never cut), `can_be` (fixed list MENU_DIET_CAN) and the menu's `diet_key` on shared menus. Push the server FIRST: the old one drops "Contains" from community copies. Old apps ignore the fields. Before: 0.193.0 LIVE 2026-12-09 (`7889067`, health 0.193.0, Chris by card "Once Media signs off"): POST /api/videos/import, a Pro friend's copy of a shared clip under a new id, our own /p/ video links only, 2 per visit; the import route answers 401 without sign-in. 0.192.0 LIVE 2026-12-09 (`445fce0`): video upload in pieces and the FFmpeg converter (720p H.264, poster, original deleted; railpack.json adds ffmpeg). 0.191.0 LIVE 2026-12-09: link files and /i. Before: 0.190.0, Railway, pushed 2026-12-08 from the Mac (`36df437`, health 0.190.0; POST /api/places/city: one Google Geocoding call per new city, kept 30 days in places_cache, not a member search, Text Search fallback if Geocoding is refused for the key). Before it: 0.189.0 (`9a7192e`, in-app purchase webhook, store_subscriptions, get_tier reads store rows) and 0.188.2. Older: Railway, pushed 2026-12-07 from the Mac (`72b90e3`, health 0.188.1, Chris by card "Release it now": the owner backfill Check failed ("Could not read the shared pages") reading the old site visit pages through GitHub, most likely a stale publish token; now listed without the token (public repo), read from menucaptain.com/v/, token only if refused, and if still unreadable the plan goes on with counts.static_unreadable; the read-failure log carries the message; Log 2026-12-07c). Before it: 0.188.0, Railway, pushed 2026-12-07 from the Mac (`cf46d2f`, health 0.188.0, before web 1.641.0; guest_dish_history table (created 2026-12-07 on Chris's card yes: RLS on, no policies, service role only) holds a guest phone's dishes, rating and date for a year, written once per order when the host marks it placed, swept daily, removed with the host's social data on deletion; every guest history route needs the private history key returned only on the submit that creates the guest's row (never to the host); guest dish pictures with caps (20 a guest a day, 100 an order, 30 a minute), illustrations never draw; saves drop companion and shared-by account links whose account is gone (#74 follow-up); Log 2026-12-07a). Before it: 0.187.0, Railway, pushed 2026-12-06 from the Mac (`b59ee93`, health 0.187.0, before web 1.640.0; audit #74 account deletion gaps (Chris by card): a deleted diner's picks leave other group orders at once; a shared content-hash page is deleted only when no other member owns it; deletion clears the member's account id and @handle from friends' visit companions and saved places' shared_by, keeping the typed name; POST /api/admin/share-owners/backfill (count, list, apply with expect_writes; owner only) tags older published pages with their proven owner from photo links, never by @handle; repo history stays, documented; Log 2026-12-06e). Before it: 0.186.0, Railway, pushed 2026-12-06 from the Mac (`ee91ca2`, health 0.186.0 at 21:28 UTC, before web 1.638.0; audit Batch B: list_shares sends the friend's full display name as /api/replies and /api/shares/sent already did (#97.8, pushes and emails keep the first name), share_sign_photos never signs a photos/receipts/ path (#97.17); Log 2026-12-06c). Before it: 0.185.0, Railway, pushed 2026-12-06 from the Mac (`df1b148`, health 0.185.0 at 19:20 UTC, before web 1.637.0; Chris by card: only searches use a member's Google allowance, details and photos still go into the global spend and the breaker but not the 15 free / Pro monthly count, and the per-user cap no longer refuses them (PLACES_KINDS_NOT_COUNTED, enforce_places_limits(counted=False)); Log 2026-12-06b). Before it: 0.184.0, Railway, pushed 2026-12-06 from the Mac (`b28ba39`, health 0.184.0, before web 1.636.0; #78: Who voted? carries vref: references (_vote_guest_ref, a keyed hash of vote and device), /api/guest/identify takes one only with the vote's code, from its host, for a voter in it; a signed-out ballot write with u:/host:/vref: is refused 400; #89: the ballot revision check is the write (INSERT on no base, UPDATE where updated_at = base), clashes 409; Log 2026-12-06a). Before it: 0.183.0, Railway, pushed 2026-12-05 from the Mac (`b261494`, after web 1.628.0; GET /api/group/live?votes=1 adds running votes the caller hosts, every row has kind; GET /api/group/votes, the host's votes from 14 days; #87 a places cache hit refuses a free member over 15 with 402; #84 midpoint keeps to restaurants; Log 2026-12-05d). Before it: 0.182.0, Railway, pushed 2026-12-05 from the Mac (`82700e3`, health 0.182.0 at 04:33 UTC, after web 1.627.0; vote follow-ups: empty ballot refused, base_updated_at 409, accounts out of Who voted?, POST /tiebreak; Log 2026-12-05c). Before it: 0.181.0, Railway, pushed 2026-12-05 from the Mac (`e1b61af`, health 0.181.0 at 04:19 UTC, after web 1.626.1; MC-SEC-007 #78: a vote's reply carries only the caller's own ballot, reserved u:/host: ignored in ?t=, host gets no one else's picks; Log 2026-12-05a). Before it: 0.180.0, Railway, pushed 2026-12-05 from the Mac (`9120af6`, health 0.180.0 at 04:05 UTC; share bounces /l/ /m/ /v/ /w/ /g/ and the not-found pages on `_BOUNCE_STYLE`, Media's sample-bounce.html byte for byte with the brand ring; /u/unsubscribe on page.css; the 24 static l/ m/ v/ stubs carry the same block, web `a548e8a`, no app version change; Log 2026-12-04h). Before it: 0.179.0, Railway, pushed 2026-12-05 from the Mac (`f08e01d`, health 0.179.0 at 03:52 UTC, after web 1.626.0; _email_shell in Media's new email style, byte-identical to email.py notice(); push AFTER web 1.626.0 so mark-coin.png is live). Before it: 0.178.0, Railway, pushed 2026-12-04 evening from the Mac (`75a14f6`, health 0.178.0 at 03:00 UTC 2026-12-05; MC-TECH-014: POST /api/places/nearby-filtered, Near me filters search the whole radius). Before it: 0.177.0, pushed 2026-12-04 from the Mac (`92187de`, health 0.177.0; MC-SEC-006: account deletion also removes profile, friends, blocks, shares, replies, reports, device tokens, hosted group orders, the user's photos on shared visits (a visit passes to a remaining member) and published pages (owner markers under `_shares/owners/`), and unlinks community menus; logs carry no coordinates, location keys or search words. Before it: 0.176.0, pushed 2026-12-04 from the Mac (`e20c345`, health 0.176.0 at 15:17 UTC; GET /api/group/{code} also returns `created_at`, so a guest's kept meal is dated the evening it happened. 0.175.0, `a810480`, 2026-12-04: four more tester bots on `QA_USER_IDS`. Before them: 0.174.0, pushed 2026-12-03 from the Mac (`deca6ca`, health 0.174.0; GET /api/group/{code} gives everyone's order only to the host, anyone with an order in it and invited friends, otherwise picks_hidden and pick_count; Chris: "Release now" by card; Log 2026-12-03g). Before it: 0.173.1, Railway, pushed 2026-12-03 15:57 UTC (`4bd8233`, health 0.173.1 at 15:57:38 UTC, deployment `a2808fa1`; Firecrawl scrapes moved from v1 to v2 before v1 shuts down on 2026-12-10, PR cgramlich/dining-captain-backend#45; Chris: "Release now" by card; released from a cloud session, not the Mac). Before it: 0.173.0, Railway, pushed 2026-12-03 15:01 UTC (`6583ed9`, health 0.173.0; shared visits carry each member's off-menu dishes, `shared_visit_members.off_menu` applied first via the Supabase connector with Chris's yes; Log 2026-12-03c). Before it: 0.172.0, Railway, pushed 2026-11-30 18:21 UTC (`5f65510`, health 0.172.0; the live list by account, your own order on an order's page, full names for invitees; Log 2026-11-30e). Before it: 0.171.0, Railway, pushed 2026-11-30 14:35 UTC (`c1a7b95`, health 0.171.0; GET /api/group/live, the banner's one light call; Log 2026-11-30c). Before it: 0.170.0, Railway, pushed 2026-11-30 13:45 UTC (`08b35e0`, health 0.170.0; the host's order lists who was invited; expired Google photo names refreshed; Log 2026-11-30b). Before it: 0.169.0, Railway, pushed 2026-11-30 12:27 UTC (`ae8200f`, health 0.169.0, clean start; outside testers' findings, release 1: the placed lock, Find the menu, limit wording; Log 2026-11-30a). Before it: 0.168.0, Railway, pushed 2026-11-30 01:33 UTC (`d637713`, Chris: "Deploy now"; health 0.168.0, clean start) (QA test accounts for the outside testers' four bots; Log 2026-11-29f). Before it: 0.167.1, Railway, pushed 2026-11-28 (`c869f37`: a group order's host entering orders for people gives each person their own slot; a write that would replace someone else's order is refused, worded for host, guest or phone; Log 2026-11-28h). Before it: 0.167.0, pushed 2026-11-28 (`d72b02d`: link previews use Media's link picture; group orders get `/g/<code>`; Log 2026-11-28a); `/health` reports `db connected`. Before it: 0.166.1, `illustrations: gemini:gemini-nano-banana-2.1` (0.166.1, 2026-11-17, `191306e`: the clear-background style's prompt and cut redone before the trial ran, the cut is now by shape; still on owner trial only, members still get version 1) |
| Native shell | **1.625.0** | Capacitor 8 work merged into native main and pushed (2026-12-04, `39232fd`, Chris by card "Update the apps"): Capacitor 8.6.3, Android target SDK 36, release signing, iOS version stamped from APP_VERSION by build.js (1.625.0 / 1625000 on both), `PrivacyInfo.xcprivacy`; offline check passed. Android AAB 1.625.0 (1625000) PUBLISHED to Play internal testing 2026-12-04 (replaces 1.624.0); production off until in-app purchase. iOS: not yet on TestFlight (waits on Chris). Before it: 1.620.0, rebuilt on the Mac from web 1.620.0 (2026-12-03, `0e85496`, built, offline check passed, iOS and Android synced, installed on Chris's iPhone Duo; the iOS sync needs a UTF-8 locale for CocoaPods, `LANG=en_US.UTF-8`). Before it: 1.619.0, rebuilt on the Mac from web 1.619.0 (2026-12-03, `69489a3`, built, offline check passed, iOS and Android synced, installed on Chris's iPhone Duo at 19:02 UTC). Before it: 1.618.1, rebuilt on the Mac from web 1.618.1 (2026-12-03, `5042b1c`, built, offline check passed, iOS and Android synced, installed on Chris's iPhone Duo at 18:35 UTC). Before it: 1.618.0, rebuilt on the Mac from web 1.618.0 (2026-12-03, `f092b75`, built, offline check passed, iOS and Android synced; installed on Chris's iPhone Duo 2026-12-03 ~17:50 UTC with Chris's "Install now", it did not open itself because the phone was locked). Before it: 1.617.0, rebuilt on the Mac from web 1.617.0 (2026-12-03, `3a7aa6c`, built, offline check passed, iOS and Android synced; never installed on the Duo). Before it: 1.616.0, rebuilt on the Mac from web 1.616.0 (2026-12-03, `0bca283`, built, offline check passed, iOS and Android synced, installed on Chris's iPhone Duo). Before it: 1.615.0, rebuilt on the Mac from web 1.615.0 (2026-12-03, `60d0b63`, built, offline check passed, iOS and Android synced, installed on Chris's iPhone Duo). Before it: 1.614.1, rebuilt on the Mac from web 1.614.1 (2026-12-02, `e8cdb43`, built, offline check passed, iOS and Android synced). Before it: 1.614.0, rebuilt on the Mac from web 1.614.0 (2026-12-02, `c0518e9`, built, offline check passed, iOS and Android synced). Before it: 1.613.1, rebuilt on the Mac from web 1.613.1 (2026-12-02, `3483826`, built, offline check passed, iOS and Android synced). Before it: 1.613.0, rebuilt on the Mac from web 1.613.0 (2026-11-30, `78afd8b`, built, offline check passed, iOS and Android synced). Before it: 1.612.0, rebuilt on the Mac from web 1.612.0 (2026-11-30, `bc1d445`, built, offline check passed, iOS and Android synced). Before it: 1.611.0, rebuilt on the Mac from web 1.611.0 (2026-11-30, `ea7ee33`, built, offline check passed, iOS and Android synced). Before it: 1.610.1, rebuilt on the Mac from web 1.610.1 (2026-11-30, `8563eaf`, built, offline check passed, iOS and Android synced). Before it: 1.610.0, rebuilt on the Mac from web 1.610.0 (2026-11-30, `921bbc0`, built, offline check passed, iOS and Android synced). Before it: 1.609.0, rebuilt on the Mac from web 1.609.0 (2026-11-30, `84764e6`, built, offline check passed, iOS and Android synced). Before it: 1.608.0, rebuilt on the Mac from web 1.608.0 (2026-11-30, `d951c29`, built, offline check passed, iOS and Android synced). Before it: 1.607.0, rebuilt on the Mac from web 1.607.0 (2026-11-29, `52e2332`, built, offline check passed, iOS and Android synced). Before it: 1.606.0, rebuilt on the Mac from web 1.606.0 (2026-11-29, `4946b3f`, built, offline check passed, iOS and Android synced). Before it: 1.605.0, rebuilt on the Mac from web 1.605.0 (2026-11-29, `a488d91`, built, offline check passed, iOS and Android synced). Before it: 1.604.0, rebuilt on the Mac from web 1.604.0 (2026-11-29, `e24869d`, built, offline check passed, iOS and Android synced). Before it: 1.603.1, rebuilt on the Mac from web 1.603.1 (2026-11-29, `155122c`, built, offline check passed, iOS and Android synced). Before it: 1.603.0, rebuilt on the Mac from web 1.603.0 (2026-11-28, `3fd8029`, built, offline check passed, iOS and Android synced). Before it: 1.602.0, rebuilt on the Mac from web 1.602.0 with `@capacitor/status-bar` 6.0.3 (2026-11-28, `c90594f`, with `welcome-photo.jpg`; the plugin's unsigned device build succeeded at `fe95dcb`, built, offline check passed, iOS-synced), iOS fixes since `c022055`; Chris's iPhone still has 1.591.0 until the next install, **not yet submitted to any store** |

All three repos are clean and level with `origin/main`. Backend `/health` reports ai, places,
stripe and Serper all configured.

**One branch is parked deliberately:** `hold/price-3.99` in `dining-log-app` holds the Pro price
display change ($3.99/mo, $29.99/yr). It is **not** merged. Merge it only when Chris has set the
matching Stripe prices — merging early puts a price on screen that Stripe will not charge.

---

## The map

Three repos, all in the home folder (`~` on the Mac since 2026-11-08; `C:\Users\cjgra\` on the old
PC), all pushed to GitHub under `cgramlich`. Dropbox is `~/Library/CloudStorage/Dropbox` on the Mac.

| Repo | Owns |
|---|---|
| `dining-log-app` | The whole front end. **One file**: `index.html`, ~1.38 MB, React via CDN + Babel standalone. Plus `sw.js` (service worker) and `manifest.json`. |
| `dining-captain-backend` | FastAPI `main.py` (~7,500 lines) + `sql/*.sql` migrations. Supabase for data and photo storage. |
| `menucaptain-native-build` | Capacitor shell. `build.js` precompiles the JSX out of `index.html`, vendors the CDN deps, and stamps the Android version. |

**`index.html` is one file on purpose, and it stays the source**: it is edited, tested and read by the store build as before, and it still
runs by itself. After a push to `main`, `.github/workflows/pages.yml` runs `tools/build_page.js`, which translates the code once (the
same Babel, checked by its sha384) and sends the result, so no phone translates 3.5 MB at every start. A build that stops leaves the live
site as it is. After a release, `node tools/build_page.js --check https://menucaptain.com` says if the live site is that build, and setting
Pages back to "branch main, folder /" is the whole way back.

`verify_compile.js` in the native repo compiles `index.html` and reports the byte count. Run it
after **every** front-end edit — it is the only syntax check the web app has.

---

## How to run, build and deploy

Check the front end still compiles (do this after every edit):

```bash
cd ~/menucaptain-native-build && node verify_compile.js
```

Then check no name is used that is never defined (a typo or a moved function compiles fine and
throws on the phone). It compares the working file with the last commit, so run it BEFORE committing:

```bash
cd ~/menucaptain-native-build && node verify_names.js
```

Deploy the web app — bump `APP_VERSION` in `index.html` **and** `VERSION` in `sw.js` to the same
new value first, then:

```bash
git -C ~/dining-log-app push origin main
```

Confirm it actually went out (GitHub Pages takes ~1 minute):

```bash
curl -s "https://menucaptain.com/?vcheck=$(date +%s)" | grep -ao 'APP_VERSION *= *"[0-9.]*"'
```

Deploy the backend — Railway redeploys on push:

```bash
git -C ~/dining-captain-backend push origin main
```

Confirm the backend is live on the version you pushed:

```bash
curl -s https://web-production-cbd3b.up.railway.app/health
```

Post the release on the audit queue's change log (Chris, 2026-11-29: findings, remediations and other changes all
go through GitHub; major decisions and impasses go to him as `status:needs-chris`). One comment per release on the
pinned issue #4 [MC-OPS-003]: what changed for members, surfaces, versions, commits, the Log reference:

```bash
python3 -I "$HOME/Library/CloudStorage/Dropbox/My AI/CG Apps/MenuCaptain/Audit queue/audit_queue.py" say 4 --file entry.md
```

Rebuild the native bundle after a front-end change:

```bash
cd ~/menucaptain-native-build && node build.js
```

Refresh the promo brief **after both deploys are confirmed live**. It records what is running,
so running it earlier stamps the old version (the page would say the new one is "on its way"):

```bash
cd "$HOME/Library/CloudStorage/Dropbox/My AI/CG Apps/MenuCaptain/MenuCaptain Promo" && ~/.venvs/menucaptain/bin/python make_living_promo.py
```

Then republish `menucaptain-promo-living.html` to the promo artifact
(https://claude.ai/artifact/DXPkph4v7MmRyihNhqQqKX). If it prints `INVENTORY BEHIND`, draft
inventory lines in `living-promo-template.html` for the changes that need one, show them to Chris
(he corrects the wording), then bump `data-inventory-as-of`.

Android builds still need Android Studio, which is only on the PC so far (install it on the Mac
before launch step 4). On the PC, Gradle needs an explicit JDK:

```bash
JAVA_HOME="C:\Program Files\Android\Android Studio\jbr" ./gradlew assembleDebug
```

---

## Decisions, dated, with the road not taken

**This is the section that stops a future session "fixing" something deliberate.**

### Guest identity — never infer a link (2026-08-19 → 20)

A group order identifies a guest by `guest_token`, a **device**, with a free-text name beside it.
Linking that to a person is a whole subsystem, and every part of it refuses to guess.

- **`guest_identities.source` has exactly two legal values, `confirmed` and `account`.** There is
  deliberately no `inferred`, and the CHECK constraint enforces it. The database itself refuses a
  link that no human and no authenticated session stands behind.
- **Keyed on the device token, not the name.** A token is stable across orders, so one
  confirmation covers every future order from that phone. Names are the unreliable half — the
  same person types "Mark", "Mark H", "mark".
- **Rejected: auto-merging on a matching name.** Two Marks at one table is ordinary, and a wrong
  merge writes bad history that produces *no error* — suggestions just quietly describe the wrong
  person. Confirmed links only.
- **A changed name re-opens the question.** If a submission arrives under a name that differs
  from the `seen_as` on an existing link, the backend flags it rather than filing it. That is the
  shared-phone case: somebody handing their phone over to add their own order.
- **A memory-only token is refused outright** (`stable: false` → 400). It dies with the tab, so
  the link would point at something that can never return.

### `likelySamePerson` is narrow on purpose (2026-08-23)

Fires only on word-boundary containment — a lone first name matching the other's first name, or
same first name plus same next initial. It correctly refuses "Baker" vs "Trent Baker" (surname)
and "Baker" vs "Bakery Jones".

**Do not widen it.** Its answer gets acted on — it offers a merge the host taps — so a loose net
produces confident nonsense. If it feels too strict, that is the design. Ten cases are pinned in
the commit message for 1.422.0.

### Order suggestions — privacy is the query, not a note (2026-08-22)

`GET /api/guest/history` searches **only group orders the caller hosted**. You learn what someone
ordered when they ate with you, which you were present for. Their history with anyone else is not
reachable from any endpoint. This is enforced in the query, not in a comment, so it cannot drift.

Name matching **is** allowed on this read path and still refused on the write path. The read
shows the host a suggestion beside the name it came from, and they can judge it; a permanent
merge on the same evidence would be invisible and unfixable.

### `myUsualAt` needs a repeat and two visits (2026-08-19)

"You usually get" counts a dish **once per visit** — ordering two for the table is not a stronger
habit than coming back for it twice — and shows nothing at all until there are two visits and a
repeat. One visit is a record, not a habit. Returning `[]` is correct behaviour, not a bug.

### Dead vote codes live in `localStorage` (2026-08-25)

Three earlier attempts cleared the vote code from the address bar and then from `sessionStorage`.
**Both were overwritten on the next launch**, because the code does not come from the page: iOS
restarts a standalone PWA at its *saved launch URL*, which still carries `?v=`. `replaceState`
rewrites the current history entry and cannot touch what the OS hands the app next time.

So the app stops removing the code and remembers the **answer** instead — a capped list of dead
codes in `localStorage`, which outlives a relaunch. The router ignores those codes however they
arrive. A 404 is safe to treat as final: nothing purges votes, and closed ones still load with
their tally.

### Share links open in-app for people who have an account (2026-08-19 → 25)

The router used to check share parameters *before* checking for a session, so a signed-in person
tapping their own shared visit got the public no-account viewer. Now a device with an account
lands in the real app with the content as an overlay. Everyone else still gets the public viewer
— that is what a share link is *for*, and it must keep working with no account.

The signed-in test is **synchronous** (`configComplete(loadConfig())`, the same question
`PublishedVisit` asks for its Save button), so there is no await and no flash of the wrong screen.

Vote codes are additionally held in `sessionStorage` so a refresh keeps your place in a *live*
vote — that store has no say in what the app loads, so it cannot park anything.

### Notes and "About this place" are two fields (2026-08-19)

Split because they are read at different moments — hours before you set off, the story while
you are sitting there. **And because the Google enrich writes to `notes`** (`"Hours: ..."`), so
anything interesting typed there was liable to be overwritten. Do not merge them back.

### Money is one section; Receipts is inside it (2026-08-19)

Receipts was briefly its own section and that was wrong. A receipt is the evidence for the money,
not a second topic. Split, expense and receipts are one job: settle up, keep the proof, get paid
back.

### A scanned total is an override, and the app says so (2026-08-19)

Scanning a receipt sets the total, which puts the split form in override mode before you touch
anything — so editing tax or tip moves nothing on screen. Rather than silently recalculating
(service charges, comps and corkage are on the bill but not in the items, so the scanned figure
is often *right*), the app shows the disagreement and offers the computed figure as one labelled
tap. **Do not make this auto-correct.**

### The share funnel — what it measures and what it refuses to (2026-09-01)

The share card is the **only** surface in the app that reaches somebody without an account.
"Send to a friend" is not one: it delivers into "Shared with you" and needs an accepted
connection both ways, so both parties already have accounts by construction. Two share paths,
two jobs — do not conflate them.

**The fix that mattered was one line.** The signup button on a shared place page pointed at the
bare homepage, so the recommendation was discarded at the exact moment somebody converted; their
first screen was an empty app rather than the restaurant a friend sent them. It now stores the
page URL and returns them there after signup, with "Add to my places" live.

**Rejected: applying the place automatically after auth.** `doSave` lives inside
`PublishedMenu`, and extracting it would be real surgery in a 1.1 MB file for a marginal gain —
and nothing should be silently written into an account made ten seconds ago. A return plus one
tap gets the same outcome and leaves the choice with the user.

The return target is **one-shot and expires after an hour**. A target found days later is not a
returning visitor; it is a stale redirect that yanks somebody out of whatever they were doing.

**`share_events` records no user id, no IP, no user agent, no referrer.** These readers have no
account and agreed to nothing, so "how many" is the only defensible question. It is a table
rather than a counter because "opened 40 times, saved twice" and "opened twice, saved twice" are
very different products and a counter cannot separate them afterwards.

**`POST /api/share/event` is unauthenticated on purpose.** Requiring auth would count only the
half of the funnel that already converted. Both fields are closed vocabularies and the slug is
stripped, so the worst an abuser gets is an inflated count on a page they already had.

**Recording never raises.** Instrumentation must not be able to break the thing it measures. Note
the consequence: a `200` from `/api/share/event` does **not** prove the row was written. To
verify the write path, query the table.

### A dead vote code must be checked for EVERYONE (2026-09-06)

Five attempts. The first four were each a real fix in a place the reported
failure never reached, and the reason is worth keeping.

`isDeadVote` was nested inside `if (configComplete(loadConfig()))`. A link tapped
from Messages opens in Safari, which has no MenuCaptain config, so the whole
block was skipped and the dead-code list was never consulted - while sitting in
that same browser's storage, correctly populated, because `markVoteDead` runs on
both paths. The answer was always there; only the question was missing.

**The diagnostic that finally settled it was a screenshot with no Back button.**
The in-app overlay has one; the standalone guest ballot does not. That told us
which of the two paths was actually running, which four rounds of reasoning had
not. When a fix "doesn't work", establish which code path the user is on before
writing another one.

### Signature is not a tag; off-menu is not a menu (2026-09-06)

Two shapes of local knowledge, deliberately stored apart from the obvious place.

**`sig` sits beside the menu item, not in `tags`.** Tags drive the dietary
filter, so a signature in there would appear as a chip next to "gluten-free" -
wrong as a filter and wrong as a label.

**Off-menu items live on the PLACE (`r.offmenu`), not on a menu.** A bar with a
main menu, a brunch menu and a drinks list has one set of things that are on
none of them. They join `dishPool` so a thing you learned about can be logged
without retyping it, and each entry is dated with a "Still true" tap because
this is the type where being wrong is most expensive: a stale tip sends somebody
to ask a bartender, out loud, for something that no longer exists.

**Not built, deliberately: the community pool.** Same data model, so it is an
addition later rather than a rewrite. Building moderation, reporting, staleness
and abuse handling for public commentary about real businesses helps nobody
while there is no crowd to fill it.

### "I had this" starts today's visit (2026-09-06)

Marking a dish from the menu writes it to today's visit at that place, creating
the visit if there is not one. That is not a side effect to be nervous about:
you are sitting in the restaurant reading its menu saying you ordered something,
which is what a visit is. Rating and notes stay empty so the record claims only
what is known, and a dish already listed has its note updated rather than being
added twice.

### Dish photos go through the one upload path (2026-09-06)

Pending dish photos resolve at save exactly like visit photos and receipts -
existing paths pass through, pending blobs get a stable path and join the same
`pendingUploads` queue. One mechanism, so the 60-second timeout and the
"Photo 1 of 3" progress apply to them for free and there is no second uploader
to keep in step.

**UI state is kept off the dish object.** A half-resized blob with an object URL
is not saved data; paths are written only at save, so a failed save leaves
nothing pointing at files that were never uploaded.

### The in-app guide is the source of truth; the .md is generated (2026-09-13)

**Amended 2026-09-26:** there was a THIRD copy, in Dropbox under Guides_Help, that nobody
regenerated - three months stale. `export_help.js` now writes it from the same render, best
effort, so it cannot drift again. The Dropbox write failing must never fail a build that has
already produced the repo copy. A copy nothing regenerates is a copy that is wrong; the only
question is how wrong.

The user guide existed twice: `HELP_DOC` inside `index.html` (what people read, under Settings)
and `menucaptain-help.md`, with a comment saying the .md was the source and to re-sync by hand.
**They drifted in both directions.** The in-app copy was far richer in most sections, while four
sections written from 2026-09-06 on (the vote, local knowledge, "I had this", dish photos) had gone
only into the .md, so no user had seen them.

**`HELP_DOC` is now the source.** Edit the guide there, then run `node export_help.js` in
`menucaptain-native-build`, which renders the web version and overwrites the .md. Never edit the
.md by hand.

**Rejected: making the .md the source.** `HELP_DOC` contains build-dependent text
(`${IS_NATIVE ? ...}` hides upgrade wording in the store build), which a plain Markdown file
cannot express.

### Arriving at a place offers the menus other diners left (2026-09-13)

"Already at the restaurant" ends on a "You're all set" screen. With no menu of your own there, it
offered only "Get the menu" (photograph, their site, a link) and never mentioned that a shared
menu might already exist. A code comment claimed the scan flow offered community menus; it never
did. The screen now checks the library and, if anything is there, leads with the same
`CommunityMenuPanel` the place page uses, with **Get a fresh menu instead** underneath.

Only menus somebody chose to share are in the library. A privately saved menu is never offered to
another user, so "I added menus there" does not mean another person will see them.

### An email link survives the sign-in (2026-09-13)

The email button opens `?open=shares` in a browser. A browser with no MenuCaptain sign-in showed
first-time setup, and signing in reloads the page, so the destination was lost and you landed on
Home. The destination is now parked with `rememberAfterSignup` (one-shot, one hour, known
destinations only) and the sign-in screen says why you are there. **The sign-in itself remains**:
a browser cannot see the installed app's session, and only universal links in the native build
remove that.

### "Visit logged" offers Share it (2026-09-13)

New visits only. It opens the same share sheet as the visit card, which states what is sent; it
does not share in one tap from a toast. Edits stay quiet until there is a reason otherwise.

### Every share link opens in the app for an account holder (2026-09-16)

Visits (1.421.0), votes (1.424.0), menus and lists (1.456.0) and group orders (1.458.0) all
follow one rule now: a device with an account opens the link as an overlay inside the app; a
device without one gets the public page. Group orders copy the vote fix whole - code stripped
before the first render, `sessionStorage` for a refresh, a `localStorage` list of dead codes
checked for every visitor - with their own keys (`mc_open_group`, `mc_dead_groups`) so a vote and
an order sharing a code cannot knock each other out. **Chris chose "into the app, on the order"**
over "only stop the stranding" and "jump straight to adding your own items".

### A shared place carries signature marks and off-menu tips (2026-09-16)

Both are labelled as the SENDER's word, not the restaurant's, with each tip's last-confirmed date.
That labelling is the safety of the feature. Signature is one key (`g`) per item because it rides
every item against the 80k payload ceiling; off-menu is capped at eight.

### Places filters are pickers, not button walls (2026-09-16)

City, Cuisine and Sort are one row of buttons that open `PickerSheet` (the + menu's bottom-sheet
look), most-used first, with search past ten options. Chris chose this over "show six, hide the
rest" and over folding filters into search. Non-food Google types (`NOT_A_CUISINE`: Golf Course,
Point Of Interest, ...) are left out of the cuisine list only; the places stay under All cuisines,
and nothing stored is changed.

**Date order is its own drop-down (1.463.0).** Chris rejected newest/oldest living inside Sort,
and chose a separate Date control (Any / Newest first / Oldest first) over a "sort by + order"
pair. A date choice overrides Sort; picking any Sort option resets Date to Any, so the last
control touched always wins.

### "In their words" is not "About this place" (2026-09-16)

A menu scan now also returns `house_story`: text the menu prints about the restaurant itself,
verbatim, capped at 1,500 characters, dropped if under 40, and never invented. It is stored on
the place (`house_story`, `house_story_at`), and a later scan with a story replaces it.

**It is deliberately a separate field from `story` (About this place).** `story` is the user's
own word and travels in the share payload; `house_story` is the restaurant's marketing and its
copyrighted text, so it is private and is NOT in `buildPlacePayload`. Chris chose this over
filling About this place automatically and over keeping it manual. Both cards carry an info icon
instead of explanatory text, at his request.

### Browser-built menu pages: full render, then "take screenshots" (2026-10-21, backend 0.161.0)

Chris's Maghil link (simply-south-irving.maghil.com/restaurant/simply-south-irving/menu/DineIn) failed with
"Couldn't read a menu from that page". The page is an empty JavaScript shell (1,373 bytes, "You need to
enable JavaScript to run this app", empty `<div id="root">`); in a real browser it lists about 400 priced
dishes, loaded from Maghil's own menu service. Chosen by card: `js_app` = an empty JS shell (no real text
plus "enable javascript" or an empty root/app div) or a `_JS_MENU_HOSTS` host (maghil.com, magilhub.com);
it sets `is_ordering_app` (whole page, `waitFor` 8 s). Still no menu after that (or no render possible, e.g.
credits used up): 422 "take screenshots of the menu as you scroll, then add them with Add a menu, then
Library" (`needs_screenshots`). Not built: reading Maghil's menu service directly (its requests use the
app's own encoding; the Olo decision of 2026-07-11). Test `test_js_shell.py` (6). Firecrawl credits were
"low" on /health (67 on 10-19; resets 10-25), the likely reason even the stealth render came back empty.

**DEPLOYED 2026-10-23:** `/health` reports 0.161.0 (found while releasing app 1.578.0): Railway's builds came back
and it deployed main by itself. History: 0.160.0 and 0.161.0 waited on GitHub because Railway paused all new
builds from 2026-10-20 17:03 UTC (then a dashboard/API outage on 10-21), its push webhook did not start a
deploy, and a manual trigger answered "Deploys have been paused temporarily". The Railway connector also
reported "connection invalidated" on 10-21 (Chris must reconnect it in claude.ai connector settings). Once
Railway is back: reconnect, then deploy main (connect-service-source on service web, same repo/branch).

### Food drawings (2026-11-10, app 1.591.0, server 0.165.0)

Chris: "we maintain a database of food illustrations". Decided by cards 2026-11-10 after a paid
side-by-side test (39.5 Higgsfield credits; page https://claude.ai/artifact/Nre84nZ83b2jh6V8zFNW4p):
Google Nano Banana 2.1 in one gouache style, new dishes drawn the moment a menu is read ("I was
hoping for something more instantaneous"), $20 a month limit, the 300 most common dishes first,
everyone gets them. Details and the road not taken: Dropbox `DESIGN-CHANGES.md` F2, and FOOD DRAWING
LIBRARY in the backend's main.py.
- **Server 0.165.0** (commit 7441f0c): tables `dish_illustrations` + `illustration_meter` (applied
  2026-11-10 with Chris's yes; RLS on, no policies, service_role only). `POST /api/dish/illustrations`
  returns ready / pending / none per dish and draws new ones; `GET /api/dish/illustration/<slug>.jpg`
  redirects to a signed link; `POST .../report`; owner tools under `/api/admin/illustrations`.
  Loose key `dish_key()` (sorted words, singular, no units/accents/filler). Inert until
  `GEMINI_API_KEY` is set in Railway. Meter fails closed; cost from Google's usage numbers.
- **App:** `illusLookup` from `MenuDetail` for dishes with no photo (`illusDishesOf`: never drinks
  sections or drinks menus, never a dish with your photo or the restaurant's); asks again every 8 s,
  at most 15 times, only while that menu is open and something is pending. Ready drawings are cached
  on the phone for 7 days (`mc_illus_v1`). `dishPicsFor(it, real, ill)`: a drawing only when there is
  no photo. Row label "Illustration" (italic); card "Illustration, not the real dish" and "Drawing
  doesn't look like this?" (`illusReport`; never spends). `acceptScan` sends a scanned menu's dishes
  at once. Owner: Settings, Food drawings (`IllustrationLibrary`): spend, Review / Reported / Showing /
  Failed, approve, redraw (asks, "about 4c"), reject, "Draw the 300 starting dishes" (asks, "about $10
  to $12, once").
- **Starting list:** `data/illustration_seed.json` in the backend (300 dishes, 17 groups, keys made by
  the same rule; builder `Test harness/seed_build.py` in Dropbox). Page for Chris:
  https://claude.ai/artifact/GMFirxY9VmtEfSoXcNvwNo
- **Roads not taken:** Google's half-price batch (slow, and documented only for another model and the
  older API); OpenAI GPT Image 2 (closer to photo-like at menu size); storing who asked for a drawing.
- **Still to do:** Chris taps "Draw the 300 starting dishes" (his yes to about $10-12); he approves
  them; then the newsletter note can go.
- Tested: server 41 checks against a stand-in database and Google; app 20 checks on the pretend server
  (drawings beside dishes, photos win, drinks never sent, check-again rhythm, report, scan, owner page,
  not-owner); 1.590.0 (38) and 1.589.0 (20) suites still pass.
- **Turned on 2026-11-10:** Chris put `GEMINI_API_KEY` in Railway and set up Google billing (prepaid
  credit with auto-reload; project spend cap $35 a month in AI Studio). The first 56 dishes were
  refused (HTTP 402, credit empty) before the credit landed, then drawn on the first try: $0.0337
  each (83 prompt + 1,120 image tokens, no thinking), about 10 s each, 768 px JPEGs of 40-90 KB.
- **Server 0.165.1** (2026-11-10, `ebea8c5`): HTTP 402 uses no try and pauses drawing 10 minutes at a
  time; NAMED PLATES (a name with no food word, like "Guadalupe") are keyed by name plus food words
  from the description, and not drawn without one. The 14 already drawn were renamed first
  (`sql/dish_illustrations_named_plates.sql`, old keys kept as other names). Tests 56.

### The new look's preview: Stage 1, release 1 (2026-11-21, app 1.593.0)

The redesign (`CG Apps/MenuCaptain/REDESIGN-BUILD-PLAN-2026-11-15.md`; Chris by card 2026-11-15) is
built inside the real app behind **"Try the new look"** (Settings, Appearance). Only
`PREVIEW_LOOK_USER_IDS` see it: Chris, and Kristin (`dffcef30-...`, read from `profiles` by her username
2026-11-20). Members keep today's look until one release switches it on for everyone (Stage 4). Every value
comes from the Media session's `Design review 2026-11/moments/round2/shared.css` and
`REDESIGN-BUILD-BRIEF-from-Media-2026-11-15.md`.
- **How it works:** `<html data-look="new" data-cw="brass|navy|capri|slate" data-mode="light|dark">`.
  - CSS (search "THE NEW LOOK") holds a light set (`--nl-*`) and a dark set (`--nd-*`) for each
    colourway. The mode copies one set into `--n-*`, and today's names (`--bg`, `--text`, `--accent`
    and the rest) point at `--n-*`, so every screen repaints at once.
  - The n- prefix stops the drawings' names colliding with today's `--accent` and `--bg`.
  - "Match my phone" is resolved in `applyLook` and follows the phone live.
  - The head script applies it before the first paint, as it does the theme.
- **Per device, not per account** (localStorage `mc_look`, `mc_look_cw`, `mc_look_mode`). Trying it on
  the iPhone doesn't change another device, and `meta.theme` is never touched, so switching it off is
  today's app exactly. A device left on the preview goes back to today's look once anyone else signs in.
  Road not taken: a server flag per account, which would need a backend release to add a tester.
- **The colourways carry over** (Chris 2026-11-15): Navy & Gold and Slate keep their names, and Warm
  Brown, Forest and Plum start on Brass. The two readability changes to Brass are kept (Chris by card
  2026-11-20): `--dim` #646b78 and `--faint` #8b929e, plus square tick boxes.
- **Typed-in colours, named.** Defaults are today's values, so members see no pixel change. In the new
  look they repaint:
  - `--serif` (59 places; one SVG attribute keeps Fraunces, because var() doesn't resolve there);
  - `--on-accent` (was #1b1714, 51 places) and `--icon-dim` (was #80715f, 28 places);
  - `--accent-rgb` and `--danger-rgb`, Warm Brown's tints, used as `rgba(var(--accent-rgb),0.12)` in
    69 places. They stay orange under every old scheme, as they always were.
  - Left fixed on purpose: canvas drawing (share cards, Year in Food), the crash screen, the THEMES dots.
- **Instrument Serif** (SIL OFL 1.1): self-hosted in `fonts/`, latin and latin-ext, regular and italic,
  about 47 KB, downloaded with Chris's yes 2026-11-20. Its `@font-face` claims `font-weight: 400 700`
  because the face has one weight: a heading at 500 or 600 then uses the real face, not a fake bold.
  Not precached in `sw.js` (members never load it); add it at switch-on.
- **Drawn already:**
  - buttons and chosen chips in solid ink;
  - the tab bar on the page's own ground, sentence-case labels, an accent dot under the current tab,
    an outlined square +;
  - notices as hairline rows with the icon in a thin accent ring (`--on-accent` is redefined inside
    them so their icons are ink).
- **Media's check of 1.593.0 (2026-11-21):** `CG Apps/MenuCaptain/Design review 2026-11/stage-1-checks.md`,
  colours measured from the captures, 11 differences. The base is right (grounds, soft fills, Chris's two
  values, page titles, notices, tab bar, the selected segment, members unchanged). Confirmed in the code:
  - second lines read too faint because today's `--text-faint` (124 places, readable on Warm Brown) maps
    to the new `--n-faint`; the kit puts running text in `--dim` and keeps `--faint` off text;
  - the "Already at the restaurant?" card is tinted by an inline `rgba(var(--accent-rgb),0.08)` fill;
    the kit has no tinted surfaces;
  - links and many icons use `var(--accent)` (389 places), so brass is on text below 4.5:1; the kit keeps
    brass for rings, the tab dot and the count badge, links and icons in ink, links ending in an arrow;
  - the switch is a brass pill (kit: solid ink), and headings below the page title are Outfit bold
    (kit: Instrument Serif).
  Also: grey capitals where the kit has sentence case, notice second lines near-ink, two tab icons
  (target, two people) where the kit has a pin and one person. DECIDED (Chris, 2026-11-21, "Yes, fixes
  first"): items 1 to 8 as 1.593.1 before release 2's shapes (done, next section); Places controls and the
  Appearance swatches (items 9, 10) go with release 2, the Places and Settings header buttons (item 11)
  with release 3.
  **Home's door, two states** (DESIGN-MOMENTS M1, Chris 2026-11-17 "Type only"; Media confirmed 2026-11-21):
  with a visit photo of your own, the door is that photo edge to edge with the serif heading and a white
  "Let's go" (board t01); with none, it is type only, permanently, with no house photo (t01b, `.tdoor`;
  tn2c on first open). It is NOT the welcome photo, which is only the signed-out welcome screen (tn2,
  Stage 3). 1.593.1 shows t01b to everyone as a stopgap until the photo door is built; Media gets captures
  of both states when the photo door is built.
- **Release 2 (BUILT as 1.594.0, see "Stage 1, release 2" above; release 3 is next):**
  - the remaining typed-in colours (white overlays meant for dark grounds, about 20, and the rest);
  - square corners, hairline rows instead of boxes inside boxes, underline fields, sheets;
  - Media's items 9 (Places: serif italic filter tabs with a brass underline, Near me and Map as two
    equal outlined buttons, the filters as a 2 by 2 grid of outlined selects) and 10 (Appearance: four
    square swatches with names, "Default" under Brass, "Match my phone" on one line).
  - From Media's check of 1.593.1 (2026-11-21, items 1 to 8 all confirmed fixed): the no-photo tile
    on Places rows, colour only (icon `--faint`, tile `--soft`; it is a warm brown `#5a5045` at 2.19:1
    on a `#ededed` / `#1b1b1c` tile today). Recoloured in 1.594.0. DECIDED (Chris, 2026-11-22, by card,
    "No tile, as drawn"): in the new look a place with no photo has no tile; its name starts at the edge. The
    pills and filters' `#ededed` / `#1b1b1c` fills go with item 9. t03 splits Places under serif
    headings "Recent" and "Everything else" (the app shows one list). DECIDED (Chris, 2026-11-22, by
    card, "Two sections"): in the new look, Places shows "Recent" (the 3 most recent by visit or add,
    the `recent` list the code already computes) then "Everything else". Not built yet.
  - Release 3 also: the wordmark as the kit draws it, an ink helm (brass today, even in Capri) and
    spaced capitals, MENUCAPTAIN.
  - From Media's check of 1.594.0 (2026-11-22, release 2 confirmed right): the + sheet against t02.
    Row titles in Instrument Serif; one ink rule across the full sheet width where "Find a place" has a
    double hairline; t02's icons (Already at the restaurant a pin, Near me the target, Log a visit a
    pencil, group order two people, collection a bookmark); row hairlines the full sheet width. Media
    also asked about the Places row's favourite star (--dim) against the place page's empty rating
    stars (--faint): t03 draws the row star `.dim` and it is a tap target, so it stays --dim.
  - Release 3 (with Media's item 11, plain ink header icons and a brass-ring badge): `@capacitor/status-bar` (MIT) so the iPhone's clock turns dark on white, the Home Screen
    app's top bar, then an iPhone install.
- Tests: `Test harness/test_15930.py`, 21 checks (members unchanged; the switch only for the preview
  list; light, dark and Match my phone; colourways; the font loads; a reload keeps it before the first
  paint; Kristin; switching off). Captures in `Test harness/shots15930/`.

### Near me filters search the whole radius (2026-12-04, app 1.625.0, server 0.178.0; MC-TECH-014, #91)

Chris, on his iPhone in a dense city: Mexican, 10 mi, $$ to $$$$, Top rated gave "No matches". Cause: Nearby
Search returns only the 20 NEAREST places and cannot filter by price or rating; price, 4-star+ and Top rated were
applied in the phone to those 20. Chris by card: option A (search the whole radius) and leave out places with no
price when a price is chosen.
- Server: `POST /api/places/nearby-filtered` (Text Search): one strict `includedType` (cuisine or venue, none for
  All food, then `_is_food_place`), the chip's words as `textQuery`, `priceLevels`, `minRating` (rounded DOWN to
  Google's 0.5 steps), `openNow`, a rectangle around the radius trimmed back to the circle, DISTANCE for Closest
  else RELEVANCE, up to 3 pages (60). `record_places_call(..., pages=n)`: the member is charged ONE search,
  `p_cost` carries every page so the budget breaker sees the real spend. A page-2 failure keeps page 1. Cache
  24 h (30 min with open now, which is in the key here). `capped` when Google gave 60.
- App: `needsWide` (a price, 4-star+ or Top rated) sends `placesNearbyFiltered`; plain browsing keeps the single
  Nearby call. The in-phone refine still runs, so a chip narrows at once; `wideSig` in `lastSearch` makes the main
  button say "Update results". Notes: "Searched all of X" (or the 60 cap), the 20-cap note only for plain browse.
  `nearMeEmptyHint` names only the filters that are on (it used to suggest 4-star+ when it was off).
- Road not taken: B (popularity rank, keep unpriced places, one call) was cheaper but still capped at 20.
  Auto-searching on every chip tap was not done: three chip taps would be three paid searches.
- Cost: up to 3 Text Search calls (about $0.035 each) per filtered Update, only when those filters are on.
- Tests: `test_be_near_filtered.py` 34/34 (paging, trimming, duplicates, food filter, caching, charging, page
  failures, plain nearby unchanged); `test_16250.py` 24/24 (the chip, Update results, the request, notes, hints,
  back to Nearby when filters are off); 16240 13/13. Captures: `Design screens 1.625.0 near me filters/`.

### Deleting an account removes everything (2026-12-04, app 1.624.0, server 0.177.0; MC-SEC-006, #74)

Found while answering Google Play's Data safety form: the delete endpoint covered 11 tables, the logs carried
precise coordinates and search words, and public pages did not record who made them.
- `_delete_social_data(user_id)`: hosted group orders with their views, ballots and invites (picks and mutes
  cascade); shared visits (memberships go; a visit nobody is left on is deleted; otherwise the user's photos come
  off and `created_by` passes to a remaining member, since the column is NOT NULL); both sides of connections,
  blocks, shares, share_log, share_replies, reports, guest_identities; profiles, device_tokens, group_invites,
  group_order_mutes, places_usage, scan_jobs, update_email_optouts; community_menus.contributor_id set to null.
  A failure raises before the login is removed, so a retry finishes the job.
- `_mark_share_owner`: publishing a menu, visit or list writes an empty `_shares/owners/{user}/{kind}-{slug}`.
  `_delete_public_pages` reads them, deletes the m/v JSON and asks GitHub to delete `l/{slug}.html`. Pages
  published before 0.177.0 have no marker: removed on request (support and privacy pages say so). Git history of
  a list page remains.
- Logs: no lat/lng, cache key, search text (q_len instead) or place names. RULE comment at the log helpers.
- Web: Report under a menu another diner shared (the general sheet, /api/report kind menu, emailed, hides
  nothing; the one-tap counter Chris retired on 2026-10-16 stays retired). The Delete account card names what
  goes and links to support.html#delete-account for what stays. privacy.html names Gemini, OpenStreetMap tiles,
  TinyURL and the fallbacks, the open counts, and the feedback device line.
- Tests: `test_be_0177.py` 28/28, `test_16240.py` 13/13; backend qa 37, 0174 17, 0172 12, group slots 19,
  links 20; web 16230, 16221, 16220, 16110, 16100, 16040 as before. Captures: `Design screens 1.624.0 report and delete/`.

### Closing a group order (2026-12-04, app 1.623.0, server 0.176.0; MC-UX-035, MC-UX-029)

The outside testers: the host's "Close and log this as a visit" did nothing until the order link was opened again,
and then opened on top of whatever came next, so the meal could be logged twice; guests had no way to keep the meal.
Chris by card: guests add it to their visits with one tap on the closed order, nothing unasked.
- The seed hand-off in App (`mc_logvisit_seed`) only looked again when the places changed. A window signal,
  `mc-visit-seed`, now wakes it (`seedTick`); closing an order sends it, so the logger opens at once.
- One visit per meal: when a visit at that place already has the seed's day (or, for today, `tonightDay()`),
  it opens that visit as Edit visit with the order's new dishes and people added, kept only on Save, with "Your
  visit here today, with the order added. Save to keep it." Road not taken: a second Log a visit.
- Guest: a closed order shows a signed-in guest whose own order has dishes "Add this to my visits" (and the line
  "Your 2 dishes, the place and its menu. Rate it if you like, then Save."). One tap seeds the place, the menu from
  the order (`source: "group"`), their dishes and the others as the people, dated by the order's `created_at`. A
  place already saved by that name is used; otherwise the place and menu are added through `commit()`. A guest whose
  order was sent from this phone before signing in is found by the device token. Signed out: "Keep this meal" and
  "Sign in to keep it", which comes back to the order after sign-in. Nothing is saved until Save.
- The "Ordered tonight" mark after closing (#70 item 5) is right: it ends with Rate tonight, still to come.
- Media: the host side as built; the guest block in the serif heading, no underline, both buttons 300 by 46, "Your"
  in the line. Tests: `test_16230.py` 28/28; test_16221, 16220, 16110, 16100, 16040 unchanged, test_16200 apart
  from its version line; backend 0174, 0172, group slots unchanged. Captures: `Design screens 1.623.0 group close/`.

### "I was there" with an empty notebook (2026-12-04, app 1.622.1; MC-UX-045)

The outside testers, on 1.604.0: two accounts with empty notebooks opened a shared visit from Shared with you, tapped
"I was there", and landed on "Add a place first", with no way to record their dish.
- Cause: inside the app, `logMyVisit` (PublishedVisit) wrote the new place straight to storage and handed the seed
  to the app, but the app's own list of places never heard of it, so the logger found no places (or opened on the
  first place in a notebook that had others).
- Fix: the seed now carries the place record and any menu it saved (`placeRec`, `menuRec`). The app's `onLogVisit`
  adds them through `commit()`, which merges with unsaved edits and saves, before it opens the logger. Road not
  taken: a full sync, which keeps a dirty local list over the stored one and could push the new place back out.
- Save writes the visit and ties it to the shared record, as before.
- Media: signed off, no changes. Tests: `test_16221.py` 7/7 (empty notebook, light and dark; Save; a notebook with
  other places). Captures: `Design screens 1.622.1 i was there/`.

### Split a check: the tip is of the whole check (2026-12-04, app 1.622.0; MC-TECH-011, MC-TECH-013)

The outside testers, on 1.619.0. Chris by card: "Split check money" first of the five bundles.
- MC-TECH-011 (Gloria's shape): the scan read $41.98 of a $272.42 subtotal, and a 20% tip came out $8.40. A percent
  tip is now of the whole check before tax: `tipBaseCents` is the dishes read plus the gap the "weren't read" note
  shows (`missingCents`, over $1). The hint names its base (`tipBaseWord`: "= $54.48 on the $272.42 subtotal", "on
  $286.40 of dishes" when no subtotal was read), a dollar tip shows its percent of the same base, whole percents drop
  ".0" (`pctWhole`: "Tip · 20%"), and Recommend a tip is asked on it, the missed dishes listed as one line. Road not
  taken: the dishes read alone.
- MC-TECH-013: Enter by hand with only a total did nothing with a 20% tip and the summary read "Items $0.00 / Tax and
  tip $100.00". With no dish prices (`handTotal`), the field is "Check total, before the tip", the tip goes on top
  ("The check's $100.00, plus your $20.00 tip."), and the summary reads Check, Tip, Total. With Tax filled in, the
  tip is of the check less the tax (`handTaxCents`; a percent is backed out: "= $20.00 on $100.00 before tax" on a
  $108.25 check), so it stays before tax as the guide says (Media's check). Evenly no longer lists the blank line
  Enter by hand starts with.
- Start over clears the way of splitting too, so a new check asks "How are you splitting?" again (MC-UX-034's
  leftover; the people stay, MC-UX-026's retest). A new split's button says Split; Update is for a split reopened from
  a save (MC-UX-044 item 2).
- Guide: two sentences on the tip's base. Media: two word changes and the tax check, then signed off. Tests: `test_16220.py` 23/23; 1.612 to 1.613.1 split tests and `test_16210`
  unchanged. Captures: `Design screens 1.622.0 split tip/`.

### The dish card, refreshed (2026-12-03, app 1.621.0; M5, spec Design review 2026-11/dish-card/SPEC-2026-12-03.md)

Chris by card: "A. Boxes outlined" and How was it? "A choice, then Save". New look only; the order of things on the
card and what each button does are unchanged, except How was it?.
- Look (CSS block "The dish card, M5" and A11): the two boxes are a 1px ink edge, square, no fill, serif headings
  ("Ask about it" with the helm); Pictures and Calories are hairline sections, "~780 cal" at the right of the heading
  (`.dc-kc`, `.dc-mac`); buttons 46px with an ink edge, never dashed; the sparkle on "Estimate from the description"
  is the helm. The close button is a 40px square (taken off the shapes rule's circles list); over a photo its edge
  takes the sheet colour, over a drawing it keeps the hairline.
- The picture is capped at 30vh so both buttons show on open on the folded Duo. A photo runs edge to edge
  (`width:100%`, object-fit cover; with only max-height the aspect ratio shrank it). A drawing (`.dc-hero.ill`) is
  a centred circle, the hero's height less 28px, with the small brush mark under it instead of the dark label;
  drawings are 1:1 cut plates, so covering cropped the rim (Media's check).
- How was it?: Have again / Not again are choices (tap again to clear), saved only by Save; Cancel writes nothing.
  Save passes `exact` (4th argument of onHadThis), so an emptied note or no choice clears the earlier one.
- Focus: Close takes focus only when the card was opened from the keyboard (`lastInputWasKeyboard()`, a capture-phase
  keydown/pointerdown/touchstart tracker). On iPhone a finger tap then `.focus()` matches :focus-visible (checked on
  the Duo simulator), which drew a heavy frame on every tapped card; after a tap the dialog takes focus quietly.
- Help me order's Ask button and answer box take the same outlined look (Ask outlined while nothing is typed).
- The "Left off" line (Media's spec SPEC-left-off-2026-12-03.md, Chris by card): when the allergy net drops a dish the
  answer still names in its visible text, one dim line under the rows: "Left off: Fried Calamari. Check with your
  server." / "..., which lists squid." / several joined with commas and "and", the word in brackets. It shows even
  when every row is dropped. A dish only on the hidden PICKS line gets none. `askLeftWord`, `askLeftText`, `.tt-left`.
- Guide: How was it? now says pick one, then Save. Tests: `test_16210.py` 83/83 (rig serves Media's demo drawing);
  16180 66/66, 16200_ask 13/13, 16190 41/41, 16110 16/16, 16040 44/44. Captures: `Design screens 1.621.0 dish card/`.

### A group order is only for the people in it (2026-12-03, app 1.620.0 with backend 0.174.0; MC-SEC-005)

The outside testers: a closed group order's link, opened signed out, showed everyone's names, dishes and notes. It
was wider than that: anyone the link reached saw them, open or closed. Chris by card: "Privacy, then allergy", in the
words "only the host and the people in the order see picks, notes and names".
- Server (`api_group_get`, comment block "0.174.0 (MC-SEC-005"): `picks` goes to the host (with tokens, as before),
  to a caller with an order on it (their device token `?t=`, or their account `u:<id>`, matched against the pick rows),
  and to a signed-in friend the host invited. Anyone else gets `picks: []`, `picks_hidden: true` and `pick_count`
  (orders sent, not passes). The menu, place, status and host's first name still go to everyone, so the link still
  works as an invitation. Road not taken: hiding it only once the order closes.
- App (GroupOrderGuest): the refresh after sending carries this phone's token (`mineToken`), so a signed-out guest is
  recognised at once. A stranger sees "2 people have ordered. You'll see everyone's order once you add yours." where
  "See everyone's order" was. The privacy line now reads "Only the host and the others in this order see your name
  and order. Nothing else is shared." (it said "shared with whoever started this order", untrue), and is hidden on a
  closed or placed order (MC-UX-044 item 9).
- Media: one round of wording, then signed off. Tests: `test_be_0174.py` 17/17, `test_16200.py` 14/14; 0169 to 0172,
  group slots, `test_16040` 44/44 and `test_16110` 16/16 unchanged. Live check: a closed test order opened with no
  sign-in returns no picks and a count. Captures: `Design screens 1.620.0 group privacy/`.

### Help me order's buttons are its picks (2026-12-03, app 1.620.0; MC-UX-036, MC-UX-042, MC-UX-034 item 2)

The outside testers: after "shellfish allergy", the answer was careful but the "I ordered this" rows under it still
offered two shrimp dishes; a vegetarian ask got side lines as rows; three picks showed four buttons. Cause: the rows
were every menu dish NAMED anywhere in the answer (1.618.0), including ones it warned against.
- The prompt (askMenu) now asks for a last line, `PICKS: A | B` (at most 4): only dishes it recommends, never one it
  warns about, never a side or ingredient line unless asked, never one with an allergy the diner named; `PICKS:` alone
  when it recommends nothing. `splitAskPicks` cuts the line off (the diner never sees it) and keeps `picks` on the
  thread entry; `null` means the line was missing, and then the old name scan stands in.
- The allergy net (`ASK_ALLERGENS`, `askAllergenTests`): when the conversation so far says they can't have shellfish
  (squid and octopus included), peanuts, tree nuts or fish, a row whose name or description plainly has it is dropped,
  whatever the answer listed. It needs a no-word ("allergic", "no", "can't eat", "avoid"...), so "I love shrimp"
  hides nothing. The answer still tells them to ask the server; this is a net, not a promise.
- Media: signed off as built. Tests: `test_16200_ask.py` 13/13, `test_16180.py` 66/66. Captures:
  `Design screens 1.620.0 help me order picks/`. Next (Chris by card): a faint "Left off: ..." line when the net drops
  a dish the answer still names.

### Your places by city (2026-12-03, app 1.619.0; audit #46, MC-UX-028)

Chris, on his folded Duo: a way, to the right of "Your places" on First, where are you? (Home → Already at the
restaurant?, the only way in), to filter his Dallas places from other cities. Media drew A (the city at the right of
the heading), B (city tabs) and C (the heading as the control); Chris chose A by card. Spec:
`Design review 2026-11/places-by-city/SPEC-2026-12-03.md`. Comment block at `CITY_NEAR_M` in AtRestaurantPicker.
- City = `r.location` (or `r.city`), as on the Places tab's City picker. Counts are your places in each, not dismissed.
- Start: the city of your nearest saved place within CITY_NEAR_M (50 km) when location is ALREADY allowed (`here`,
  from positionIfAllowed), with a pin; otherwise All cities. `cityPick` (null | "here" | "all" | a city) lives in
  the picker only: nothing stored, next time starts from where you are.
- The sheet (`.cty-sheet`, n2-sheet): Where I am (sub-line "<city>, from your nearest place"; "Finds your city
  from your location" when not allowed, tapping asks via getGeoOnce; "None of your places are near here" and
  disabled when allowed but nothing within 50 km), All cities, each city with its count, most first.
- Only the list with nothing typed is filtered (`mineAll` from `mineAny`): search covers every city; the nearby
  rows are never filtered; Show all counts within the city. No control with one city. A city whose places are all
  nearby keeps the heading and control with "None of your other places are in <city>."
- Rows drop the city when filtered; under All cities the city's spaces are non-breaking.
- Media: two rounds (greyed Where I am; two wordings), signed off. Tests: `test_16190.py` 41 of 41 (light, dark,
  Duo folded); `test_16150.py` now picks All cities first (its checks are about the whole list), 30/30.
  Captures: `Design screens 1.619.0 places by city/`.

### The Duo's side column: the bar and the toast (2026-12-03, app 1.618.1)

Media's Duo captures of 1.618.0 (`Design screens 1.618.0 at the table/duo/`, made by `Test harness/capture_16180_duo.py`)
showed the at-the-table bar running under the folded Duo's clock column: `.tt-bar` set `left:0; right:0`, so it missed
the 1.596.3 side-column rule. Its camera square sat at 400 to 448 points, past the column's edge at 382.
- `.tt-bar` joins the `.nav, .overlay …` list that sets `left/right: env(safe-area-inset-*)`; `max-width:540px;
  margin:0 auto` still centres it. Folded: bar 0 to 382, camera 316 to 364. Open: unchanged.
- The toast (Media's line) centres on the space between the side columns and is at most 90% of it. A long toast,
  "Took Rigatoni alla Vodka off tonight's visit", folded: 54 to 329.
- The Duo's sizes, measured on the iPhone Duo simulator (iOS 27): folded 466 x 678 points, right 84, bottom 34; open
  951 x 669, bottom 34, no side column. Chromium can't fake safe areas, so the capture script serves a copy with them
  written in (as `test_15963.py` does).
- Chris: "Release now" by card. Tests: capture_16180_duo 34/34 folded and open; test_16180 66/66; 16170 32/32; 16160
  46/46; 15963 (side column) 22/22.

### At the table (2026-12-03, app 1.618.0; audit #44, MC-UX-027)

Chris, from dining out: when the server comes, hunting on the phone pulls him out of the conversation; when the plates
land he forgets the photo; "Log a visit" sounds like an after-dinner job. Media drew A (the top box grown), B (a big-type
sheet) and C (a bar pinned to the bottom of the menu); Chris picked C by card. Comment block at `TONIGHT_KEY`.
- Dish card: "I ordered this" (one tap, `tOrder` -> the parent's onHadThis; starts today's visit, never twice) and
  "Maybe". Once ordered: "How was it?" (the old note / Have again / Not again editor) and "Not ordered after all"
  (parent `onUnorder`: takes the dish off; a visit that was only that order goes too).
- Maybes: per phone, tonight only (`mc_tonight` {d, maybes{rid:[{n}]}, land}); the evening runs to 4 am.
- The bar (`.tt-bar`, fixed, z 65, under sheets): "Thinking about N", then "Your order: ..." with a 48px camera square;
  "N of M plates photographed", "Every plate photographed" (chevron). Hidden while a field has focus or editing dishes.
  Tray: Ordered / Add photo / Change photo, "Also thought about (N)", Something else ("What did you order?": every menu
  here and Off the menu; "Add ..." for a dish that isn't printed).
- Camera: shoots first (`capture=environment`); "Which plate is this?" only with 2+ plates unphotographed. Parent
  `onPlatePhoto`: uploads to the visit, sets the dish's photo and the visit's photos, and the menu dish's photo. The old
  Your order today's calorie estimate per photo is NOT run (an AI call at the table); the card still offers it.
- Reopen: within 3 hours of the first Ordered (`land`), while a plate lacks a photo, launch opens that menu; opening
  another place clears it. No notifications.
- Help me order: the dishes an answer names (matched against this place's menus) get I ordered this / Maybe.
- Words: `tonightWord()`, "tonight" from 4 pm, "today" before, in every at-the-table string and the two visit toasts.
- Also: `.toast{pointer-events:none}` (toasts no longer block the tap under them); the dish card's "Your photo" label
  in white. The old "Your order today" box is gone (its 1.614.0 test no longer applies).
- Media: two rounds, signed off. Tests: `test_16180.py` 66 of 66; 16160 46/46, 16170 32/32. Captures:
  `Design screens 1.618.0 at the table/`. Open: the Duo folded and open (phone off the home network at release);
  follow-up idea (Media): Log a visit opens tonight's visit with the dishes and photos in.

### Firecrawl scrapes on v2 (2026-12-03, server 0.173.1)

Firecrawl stops v1 on 2026-12-10 at 15:00 UTC. From then a v1 call answers HTTP 410, per Firecrawl's notice
to the account of 2026-12-03. The three scrape calls (`_firecrawl_markdown`, `_firecrawl_render`,
`_firecrawl_screenshot`) now go to `FIRECRAWL_SCRAPE_URL` (`/v2/scrape`) through `_fc_scrape_payload`.
The credit check was already on v2.

- **Our proxy words stay ours.** `stealth` is sent as v2's `enhanced` (`_FC_V2_PROXY`). Set `FIRECRAWL_PROXY`
  to `stealth`, never `enhanced`: an unknown word sends no proxy. Logs and `/health` still say `auto` or `stealth`.
- **Two v2 defaults are set back on purpose** (road not taken: v2's defaults):
  - `maxAge 0`. v2 otherwise serves a stored copy of the page up to 2 days old. A menu import reads the page
    as it is now, and a stored copy could be the block page the residential retry exists to get past.
  - `parsers ["pdf"]`. v2 otherwise also OCRs images. Our own vision step reads picture menus.
- The full-page screenshot is `{"type": "screenshot", "fullPage": true}` in v2.
- Chris: "Release now" by card. Commit `4bd8233` (PR cgramlich/dining-captain-backend#45). Health showed
  0.173.1 at 15:57:38 UTC. Clean start; credits read 4,076 of 5,000.
- Tested on a stand-in Firecrawl: 20 checks pass, and four deliberate breaks are each caught. **Not yet seen
  live:** a real menu import on v2. Filter `MENU` in the Railway log to see every scrape path.

### Off the menu: friends' dishes, and the ⋯ panel (2026-12-03, app 1.617.0, server 0.173.0)

Chris chose "Mine now, friends' later", then "I would fix both now" (friends' dishes, and the ⋯ panel Media parked).
- What crosses: ONLY a short list per member per shared meal, `shared_visit_members.off_menu` ([{n, p?, a?, s?}], at
  most 20; `sql/shared_visits_offmenu.sql`), written by that member's own app through `PATCH /api/shared-visits/{sid}`
  `{off_menu}` and returned on every member in the visit's shape. No verdicts, notes or printed dishes.
- `offMenuToShare(visit, restaurant, menusHere)` picks them: dishes on none of the place's menus, or marked special.
  No printed menu saved: specials only. Hidden names skipped; your how-to-ask carried. It cleans exactly as the
  server's `_sv_clean_offmenu` does, so an unchanged list compares equal and is not resent.
- The shared-visit sync sends it (ctx = latest menus and places, `offCtxRef`), only when it changed, and only when my
  member row carries `off_menu` (a 0.172.0 server sends nothing back for it, so nothing is sent).
- `offMenuRows` reads friends back from `loadSharedVisits()` for THIS place (my visit on it, or its Google listing,
  branches too; a record counted once despite its alias ids), skipping their printed dishes unless special. Meta:
  "You, Nov 8 · Elena, Oct 3", newest first, three names then "+N more", first names as you know them.
- Media: on a friend's dish, "It's on the printed menu" says "Riley's visit keeps it" (one other) or "Their visits
  keep it"; the hide is only your list.
- Road not taken: the server reading each member's visit row. It can't tell what is off the menu, and it would
  choose for them what leaves their diary.
- The ⋯ panel in the new look: no fill, no box, rows between --n-line hairlines, ink and --n-dim; Delete keeps red
  words with a plain hairline. Tests: `test_16170.py` 32 of 32, `test_16160.py` 46 of 46. Captures:
  `Design screens 1.617.0 friends off the menu/`.

### Off the menu, and the Drawings switch (2026-12-03, app 1.616.0)

Chris at a restaurant with dishes that aren't printed; Media drew three versions, Chris picked A ("a course of its
own, first in the dishes") and by card: on EVERY menu of the place, open at the top of the first (Main) menu, one
folded line "Off the menu (N)" on the other tabs and in Original.
- `offMenuRows(restaurant, visits, menusHere)`: your visit dishes here that match no dish on any of the place's
  menus (normalised `offMenuKey`), dishes you marked `special`, and adds kept on the place as `offmenu`
  ({id, name, price, ask, kind:"any"|"tonight", date}; the field the old place-page box used, still read by Log a
  visit). `offmenu_hidden` holds names hidden by "It's on the printed menu" or "Remove". Most recent first.
- `OffMenuCourse`: the menu's own course heading (msec-course, brass ✦ between brass hairlines, italic subline, no
  count; Diner keeps no ornament) or, `compact`, the folded line. Rows reuse the dish row classes. Tap: a sheet with
  the row's lines, "I ordered this" (onHadThis), and "It's on the printed menu" or "Remove". Add sheet: Dish, Price,
  How to ask, Any time / Tonight's special. Nothing to list: no course, and "Add a dish that isn't printed" in the ⋯.
- Friends' off-menu dishes from shared visits: built in 1.617.0 with server 0.173.0 (above).
- Drawings switch: Settings, Menus, "Drawings for dishes with no photo" (`mc_show_drawings`, per device, on by
  default). Off: `dishPicsFor` skips the drawing and MenuDetail does not call `illusLookup`.
- Media: two rounds of changes, signed off. Tests: `test_16160.py` 46 of 46. Captures: `Design screens 1.616.0 off the menu/`.
- The ⋯ panel's old `.menu-tools` fill in the new look: done in 1.617.0 (above).

### Your places first at the table (2026-12-03, app 1.615.0)

Chris, at a restaurant: "When I'm at the restaurant and I have the ability to search, why doesn't it allow me to
look through my regular places?" On "Already at the restaurant?" (AtRestaurantPicker, mode "new", atTable) the box
was built for a NEW place: saved places showed only once you typed, at the bottom under "Already in your places",
below both Google buttons (behind the keyboard), and with nothing typed nothing beyond the ones within NEAR_SAVED_M.
- At the table only: typing shows "Your places" right under the box, before the Google buttons; with nothing typed,
  "Your other places" (or "Your places") lists the rest under them, most recent first, MINE_CAP 20 then a small
  centred "Show all N of your places". A place under "Your places nearby" is never repeated. Placeholder: "Search
  your places or Google". The other "new" pickers (group order's "Find the place to order from") are unchanged.
- Explain this menu: "Pick specific dishes" is now "Explain specific dishes" (Chris's card).
- Media: the nothing-typed heading gets .ar-yours-more (padding-top 20px); Show all is btn ghost sm, centred.
- Tests: `test_16150.py` 30 of 30, `test_16030.py` 34 of 34. Captures: `Design screens 1.615.0 your places/`.
- Next: Off the menu, built in 1.616.0 (below).

### Your order today (2026-12-02, app 1.614.0)

A power user, at the table: he marked what he and a friend ordered with "I ordered this", the plates came, and to
put a photo on each dish he had to hunt through the whole menu again.
- MenuView shows a "Your order today" box above "Search this menu": the dishes in `hadToday` (today's visit here)
  that are on this menu, in the order marked. Each row: your photo if any, the name (opens the dish card), and
  "Add photo" / "Change photo" (it replaces the item's one photo), the same `addItemPhoto` flow as the card (estimate, thumbnail onto the menu item).
- Hidden while searching or editing and with nothing marked today; a dish typed in that is not on this menu is
  left out (its photo goes on the visit).
- Media (2026-12-02): inked box with no fill, serif title, plain ink actions (44px), "Photo added today" under a dish
  photographed today (menu-item photo id time, or a photo on today's visit dish). Later: move it under the menu tabs.
- Tests: `test_16140.py` 14 of 14 (light and dark). Captures: `Design screens 1.614.0 order today/`.

### Missing dishes without a subtotal (2026-12-02, app 1.613.1)

MC-TECH-008 #36 retest failed on 1.613.0 (Gloria's partial comp, IMG_5874): the scan read 4 dishes, the $13.98 comp,
tax $22.47 and the $294.89 total, but no subtotal, so 1.612.0's note (which compared against the subtotal) never showed.
The tax read "60.73%", and the only card offered "Use $59.47 instead" (a fifth of the bill).
- With no printed subtotal, `missingCents` comes from the scanned total: total, less the tip it holds, tax, fees and
  the dishes after the comp. The note reads "The check comes to $294.89, and the dishes above, with tax and tip, come
  to $59.47." with "Add $235.42 as a line to assign". With a subtotal, 1.612.0's wording stays.
- While dishes are missing, the "Splitting the total shown… Use $X instead" card and the tax/tip "= %" hints are
  hidden. Evenly splits the whole printed total as before.
- MC-UX-026 #43 (re-scan drops the people): not reproduced (two paths, incl. the tester's: 3 people, Evenly, re-scan
  of a $0 comp); left open at sev 4, asked for a screenshot if it recurs.
- Media signed off; its one note (a missing space between the two sentences, in both versions of the line) is fixed.
- Tests: `test_16131.py` 8 of 8; `test_16120` 19 and `test_16130` 20 still pass. Captures: `Design screens 1.613.1 missing dishes/`.

### Split evenly or by item (2026-11-30, app 1.613.0)

MC-UX-024 #33 (the four-bot tester, severity 2: "no clear choice between an itemized split and an even split";
friends called splitting slow and confusing). Media drew three versions (`moments/round2/screens-split.html`,
picture `split-choice/split-choice-2026-11-30.png`); Chris by card: A, "Ask after the people", and receipts first.
- `mode` state (null | "even" | "item"): once two people are in, "How are you splitting?" (serif 26) with two choice
  rows (Evenly: "Everyone pays the same share of the whole check. Nothing to tap."; By item: "Tap who had each item.
  Tax and tip follow what each person had."), "Choose one to see the split." in italic, and nothing below until one is
  chosen (Start over stays). Then an Evenly | By item switch (`.sp-seg`) with its one line. Taps are kept across
  switches. A totals-only slip starts on Evenly; a split saved before 1.613.0 reopens as By item; Split waits for it.
- Evenly: the items fold into one row ("5 items", the first three names "and 2 more", Show items opens a read-only
  list), "Each pays" in serif 34 with "Three ways, tax and tip included." (+ "Pennies go to the first names." when
  there are odd cents), then tax, tip, total as before. `computeEvenSplit` gives equal shares, the odd cents to the
  first names. By item: today's chips with "Who had it?" and "Shared by everyone" in italic serif.
- "Everyone shares everything" is gone (Evenly is that, said plainly), so MC-UX-021's wrap fix goes with it.
- The summary's first line (`.sp-how`, italic serif 19): "Split evenly, 3 ways" (each person "A third of $80.11, tax
  and tip included") or "Split by item. Tax and tip follow what each person had." (each "items $x · tax and tip $y").
  The shared text starts with the same line. The guide's Split a check section describes the question.
- Media signed off with three fixes: the share by headcount (`splitShareOf`: "Half of", "A third of", "A quarter of",
  "One of 5 equal shares of"; also once in the shared text), "Adds up to the check total, tax and tip included." (no
  spaced hyphen), and the Venmo buttons in ink like Copy (the off-kit blue is gone, also in saved splits).
- Tests: `test_16130.py` 20 of 20; `test_16120` 19 (its helper now picks By item) and `test_16080` 32 still pass.
- Released 2026-11-30 on Chris's "Release now" after Media signed off: web `c7c0906` (live at 20:59 UTC, APP_VERSION and sw.js 1.613.0), native `78afd8b`.
  Captures: `Design screens 1.613.0 split choice/`.

### The testers' real-receipt findings and menu prices (2026-11-30, app 1.612.0)

Round 2 on real receipts (bot 4, Free), Chris: "Start them". Web only; the server is unchanged.
- MC-TECH-006 #34 (Jaya: "No line items found" twice): the photo is a card slip with totals and no dishes.
  `parseReceiptPhotos(..., allowTotalsOnly)` returns `totalsOnly` instead of throwing (the split passes true; the
  visit and group-order dish pickers keep refusing, now with "That photo has the totals but no dishes..."). The split
  makes one "Food and drink" line from the printed subtotal and shows "Totals only, no dishes": split evenly.
- MC-TECH-007 #35 (Gloria's comped to $0.00): the gate says "Nothing to split, it was comped. Add a tip above if
  you're leaving one." (was "Add at least two people and a total to split."); a tip makes it splittable.
- MC-TECH-008 #36 (Gloria's partial comp, 4 dishes of a $272.42 subtotal): the printed subtotal is kept (`scanSub`);
  when the dishes come to more than $1 less, "$X of dishes weren't read" with the figures and "Add $X as a line to
  assign" (a "Missing dishes" line). It replaces the smaller "Unaccounted" note for the same gap. The reader now asks
  for the subtotal BEFORE a comp when both are printed.
- MC-TECH-009 #37 (Gennaro's: 3% surcharge $11.73 + $90 tip read as one $101.73 tip): the reader has `fees` (card
  surcharges and other non-gratuity fees) and `total_includes_tip`; the split has "Service charge and fees" (fee
  state, shared like tax) and the Tip field is the tip alone (`applyTip` and the tip options no longer add svcCents).
  A total printed before the tip gets the tip on top. Splits saved before 1.612.0 (service charge inside the tip) are
  moved on reopening (`legacySvc`), so their totals don't change. The summary names "Tax, fees & tip".
- MC-UX-021 #31 (overlapping Add buttons): "+ Add item" and "Everyone shares everything" overlapped once people were
  added (my 485 px check had no people). They sit in a wrapping row with an 8 px gap.
- MC-TECH-010 #40 (Zaytinya prix-fixe, COTE oysters and short rib): the menu reader looks for a price in a column,
  after leader dots or on the next line; keeps market markers (MP, Market, AQ, SQ) and per-piece or per-ounce units;
  and adds a prix-fixe price as the first item of its section.
- Not in this release: MC-UX-024 #33 (split by item or evenly up front), with Media for drawings, then Chris's card.
- The AI prompt changes are checked live after release on the real Jaya slip and the Zaytinya and COTE menus (no key
  on the Mac by design; a few cents, inside Chris's "under $1").
- Media's check: both notes use the kit's note (`.spl-say`: a 7 px brass dot, a lead in Outfit 15/500, the line in
  --dim 13.5, at the page margin, no card); the missing-dishes button is a full-width outline button; Tax and Tip
  lose the inline clear button (`input.spl-amtin`) so 170.00 and 1240.50 show whole; "Tax, fees and tip" and "Tax
  and tip" (no ampersand), also on the group order's split row. Chris by card: split choice A ("Ask after the
  people"), receipts first; with it a totals-only slip starts in Evenly (Media).
- Tests: `test_16120.py` 19 of 19 (pretend scans shaped like each receipt). Captures: `Design screens 1.612.0 receipts/`.
- Released 2026-11-30 on Chris's "Release now" after Media signed off: web `c1995fe` (live at 20:13 UTC, APP_VERSION and sw.js 1.612.0), native
  `bc1d445`. Server unchanged (0.172.0).
- Live check after release (the demo account in Chris's Chrome, nothing saved): the real Jaya slip read as totals only
  ($622.00 food and drink, tax $65.19, service charge $131.60 apart, tip $170.00 alone, splitting $988.79); Zaytinya's
  Miami Spice lunch read "40 per person" as its first item; COTE's oysters 5/9/19 per piece, caviar per oz and tin,
  Galbi 62 and 78, the feast 82 per person.

### The testers' round-2 retest (2026-11-30, app 1.611.0, backend 0.172.0)

Chris relayed the four-bot tester's round 2 (retest of release 2 on 1.610.1, part 2, and real receipts). Fixed and
confirmed by the tester: MC-UX-003 #8, MC-UX-010 #15, MC-UX-007 #27, MC-UX-018 #23 (one flow). In this release:
- MC-TECH-004 #41 (the banner said "YOU'RE IN" for an account that never joined): 1.610.0 sent the codes the PHONE had
  ordered in, so four accounts sharing a browser got each other's orders. Server 0.172.0 finds your orders from your
  account's own picks (u:<id>) on any device; the app sends no codes (the `mc_go_joined` list is gone); `codes` from
  1.610.x apps is ignored and echoed back as `gone`.
- MC-SEC-004 #38 (after a full sign-out the guest page asked "Is this you, Test Bot Two?"): `clearGroupIdentity()`
  runs on both sign-out paths and removes the guest name, the `mc_go_mine_`/`mc_go_others_` keys, the private guest
  token (a new one is made), unsent drafts and the banner. A signed-in member's order no longer writes the device's
  guest name or `mc_go_mine_` at all: their order is their account's.
- MC-TECH-005 #42 (a guest's typed order and name lost on reload): `GET /api/group/{code}` returns `mine`, the
  caller's own order (by `?t=` token when sent, which is then the only key, else the signed-in account). The guest
  page restores it at once when signed in or for the host's "Order for them", and on a shared phone only after "Yes,
  it's me" (the question now uses the name on that order). Unsent work is kept per tab in sessionStorage
  (`mc_go_draft_<code>:<token>`) and cleared on send, pass and sign-out.
- MC-UX-011 #16 (every invitee "Test" in the host view): invitees carry `profile_display_name` (the full name, else
  @handle). A signed-in guest's name never falls back to the device's guest name and fills in from the profile when it
  arrives late. The vote page uses full names too.
- MC-UX-025 #39: "Has ordered elsewhere" reads "Their past orders elsewhere", and an invited friend's history is
  looked up by their account (u:<id>), not a shared first name.
- Filed, not in this release: MC-TECH-010 #40 (prix-fixe and market prices; a prompt change that needs a paid check
  scan), and the real-receipt findings MC-UX-024 #33 (split by item or evenly, needs Media and Chris), MC-TECH-006 #34,
  MC-TECH-007 #35, MC-TECH-008 #36, MC-TECH-009 #37.
- Tests: `test_16110.py` 16 of 16, `test_be_0172.py` 12 of 12; `test_16100` 56, `test_16090` 30, `test_16080` 32,
  `test_be_0171` 13 (updated to the account rule), `test_be_0170` 7, `test_be_0169` 15, `test_be_qa` 37. Captures:
  `Design screens 1.611.0 retest fixes/`.
- Media signed off (two optional wordings declined: "Their past orders elsewhere" keeps the tester's "past orders";
  the sent line keeps the name the order is under). Released 2026-11-30 on Chris's "Release now": server `5f65510`
  (18:21 UTC), web `c206a18` (live at 18:22 UTC, APP_VERSION and sw.js 1.611.0), native `ea7ee33`.

### The live group order banner (2026-11-30, app 1.610.0, backend 0.171.0)

Chris (2026-11-29): "if there's a group order, it should be very prominent and impossible to miss, almost like a live
banner." By card: "Big on Home, bar everywhere" and "Everyone in it or invited". Media drew five; Chris chose D Brass
plate ("more of a menu captain gold brass polished look", pulse kept). Paused for the four-bot QA, built after release 2.
- Server 0.171.0: `GET /api/group/live?codes=` returns lean rows (code, role host/invited/in, names, expires and
  created times, a count without passes, the host's name for invites, placed) for the orders the signed-in person
  hosts, is invited to, or has an order in (their `u:<id>` token, or a code from this phone). It lists the phone's
  closed or unknown codes as `gone`. One call, never the menu snapshot. Declared before `/api/group/{code}`.
- Web 1.610.0, the new look (everyone's since 1.599.0): `LiveGroupBanner` at the top of Home (replaces the Active group orders card there in the
  new look; the old card stays on You), `LiveGroupBar` in the pinned top bar on the tabs and under a menu's header, and a sheet for two or more.
  `LiveGroupOpener` in App opens the host screen or the guest screen above everything. One store (`LIVE_GO`) asks every
  30 s while an order is live, every 2 min while none is, on return to the front, and when an order changes here
  (`liveGoPoke` in create, submit, placed, close). This phone's orders: `mc_go_joined`, added by `goMineSave`, seeded
  once from the `mc_go_mine_` keys. CSS: `--brass-plate` and `.lvb`, `.lv-*`, `.lvbar` (Media's `.v-plate` rules).
- Calls not on Media's boards (sent to Media with the captures): placed wording; "Be the first to add your order.";
  the existing sheet for the chooser; no bar on the place page or forms; brass in every colourway; up to three Also
  live lines.
- Media's check: D Brass plate right in both modes. Its changes: each Also live row on two lines (name in 500, count and
  time in 400, never cut); a placed order says "Placed · You're hosting" (or "Placed · Taylor's order", "Placed ·
  You're in"), a still dot with no ring, no time or draining line, and the bar reads "Placed"; "Just you so far" when
  you're in alone. Notices stay between the banner and the greeting (Media: fine).
- Released 2026-11-30 on Chris's "Release now" after Media signed off: server `c1a7b95` (14:35 UTC), web `419105e`
  (live at 14:37 UTC, APP_VERSION and sw.js 1.610.0), native `921bbc0`.
- CORRECTION (Media, 2026-11-30): this session first wrote "new look only, preview accounts". Wrong: the new look has been
  every member's since 1.599.0 (`MC_LOOK_EVERYONE = true`), so every member has the banner. The guide followed in
  1.610.1; the promo card (The live banner) and the newsletter note (Never miss a group order) were added the same day.
- Tests: `test_16100.py` 57 of 57, `test_be_0171.py` 13 of 13; `test_be_0170`, `test_be_0169` and `test_be_qa` still
  pass. Captures: `Design screens 1.610.0 live banner/`.

### Outside testers' findings, release 2 (2026-11-30, app 1.609.0, backend 0.170.0)

The rest of the four-bot tester's findings (issues #13 to #31), plus MC-SEC-003 (#20). Chris by card: "Build it as
drawn" (Media's t25c/d/e).
- MC-SEC-003, On the link: `VisitShareSheet` lists every photo the link will show (the visit's photos, or the place's
  photo standing in as "Top picture" when the visit has none), all on; a tap leaves one out (32% dim, empty tick,
  "Left out"); none: "No photos will be shown." `shareVisit(..., photoOpts)` signs and sends only the kept photos
  (and the joinable record's photos), and no hero when the place photo is left out. Every share publishes a fresh
  page. The line under the button keeps "who you were with" (the link shows it; Media's draft left it out).
- Group orders: the server sends the host `invitees` (0.170.0, host-only); invited friends who haven't answered are
  waiting (MC-UX-010; an invitee's own order has token u:<id>); the invite sheet shows Invited and won't resend
  (MC-UX-013). `possessive()` for every "<name>'s"; a signed-in host's own order (u:<id>) is theirs (no stale "Add my
  own order"); "Order for them" no longer reports the person opened it; closed orders drop the notifications nag
  (MC-UX-014). A signed-in guest's default name is their whole display name (MC-UX-011). "To change it, edit your
  picks and tap Save changes." (MC-UX-012).
- The invite banner: "Send friend request", and the message says what happened (MC-UX-004/008). Copied links say
  which link, and the visit one isn't red (MC-UX-005/016). Friends' two little links one per line (MC-UX-007); the
  Settings badge refreshes after an accept and via the gear (MC-UX-006). Pages slide in without the fade (MC-UX-009).
  Dish Add disabled when empty, "Listed" for a duplicate (MC-UX-017). Split: "Tap who had each item..." (MC-UX-018).
  "(none)" reads "Not set" (MC-UX-020). Percent hints to two places (`pctOf`), one "Your plan" plus "Plan and
  billing", the shared-visit bar names the sharer in full (MC-UX-021).
- Missing pictures (Chris's screenshot, 2026-11-30): Google's photo names EXPIRE; places saved a while ago got 400
  "The photo resource in the request is invalid" and showed an empty box. `/api/places/photo` (0.170.0) now asks Google
  for the place's current photos once (photos-only details), retries, and returns the fresh `name`; `GooglePhoto`
  remembers old -> new on the device (`mc_gphoto_fix`). About $0.027 once per expired place, under the Google budget.
- Not changed, answered on the issues: the bottom bar on a place page (full-screen page by design), Home's Change photo
  (needs a visit with a photo), an address at scan-save (on the place page), and two items the search couldn't find
  (buttons clipped at ~485 px, overlapping Add buttons): asked for a screenshot.
- Media signed off with one change: "Share your visit" at 34 px serif 400, like the other sheet titles (`.vs-title`).
- Tests: `test_16090.py` 30 of 30, `test_be_0170.py` 7 of 7; `test_16080` 32, `test_16040` 44, `test_be_0169` 15 and
  `test_be_qa` 37 still pass. Captures: `Design screens 1.609.0 QA fixes 2/`.
- Released 2026-11-30 on Chris's "Release now": server `08b35e0` (13:45 UTC), web `0a6607d` (live at 13:46 UTC, APP_VERSION and sw.js 1.609.0),
  native `84764e6`. The 17 issues are marked released for the tester's retest.

### Outside testers' findings, release 1 (2026-11-30, app 1.608.0, backend 0.169.0)

The four-bot tester sent 26 findings (Chris relays them; they are issues #6 to #31 on the private audit queue). Chris,
by card: "Findings first, banner after"; MC-SEC-002 "Anyone, until it's placed"; MC-UX-019 "Generous, numbers only
near the end"; build only "Copy my invite link" (not split-to-a-friend, not a bot location setting); MC-SEC-003 "Show
and let them remove" (release 2, Media draws the share step).
- MC-SEC-001 (sev 1): a signed-out guest orders with the phone's one guest token and the last typed name, so a second
  person on the same phone replaced the first person's order. `goMineRead/goMineSave` remember the name this phone
  ordered under in a group; when the prefilled name is that, or on the order's list, the form asks "Is this you,
  <name>?" with no send button until answered; "No, add my own" opens the 1.604.0 someone-else form (new token).
  Signed-in callers are never asked (the server gives each account u:<uid>).
- MC-SEC-002: `api_group_submit` and `api_group_pass` refuse a non-host once `placed_at` is set (409, "Ask them to
  reopen it"); the host's own forms (`hostSelf`, "host:" tokens) stay open. The guest page says changes are closed and
  hides the send bar and I'm not eating.
- MC-TECH-002: the receipt prompt reads `discount` (all comps, discounts, voids, coupons, positive); the split has a
  Discount or comp field (from the scan or typed), taken off before tax; `computeManualSplit(..., discount)` lets the
  total sit below the items only by the discount (a misread total is still floored), shared in proportion. The false
  "scanned twice" warning uses the net items.
- MC-TECH-001 (Pecan Lodge): `_find_menu_candidates` drops links inside HTML comments (their dead holiday-shop
  ribbon won); `menu_find` returns the site's own PDF menu when it has no menu page of its own and the best page isn't
  menu-named. `_menu_fetch_core` says a 404 is "not on their website" and points to Find the menu.
- MC-UX-003: Friends, "Copy my invite link" (`https://menucaptain.com/?inv=<handle>&nm=<name>`).
- MC-UX-001: redeeming a code fires `mc-plan-changed`; Your plan re-reads. MC-UX-019: Pro rows say "Plenty left this
  month", from 80% "Running low: resets <date>"; every "unlimited" Pro wording is gone, and a Pro member at the cap is
  told when it resets (it used to say upgrade to Pro). MC-UX-002: the username prompt is remembered per account
  (`usernameNudgeKey`).
- Tests: `test_16080.py` 29 of 29; `test_be_0169.py` 15 of 15; `test_be_qa` 37, `test_be_group_slots` 19,
  `test_be_links` 20, `test_16040` 44, `test_16070` 54 all still pass. Captures: `Design screens 1.608.0 QA fixes/`.
- Guide: the guide file's group-order passage had missed the 1.604.0 wording; it now matches the in-app copy.
- Media's check (2026-11-30): q1, q2, q4 and q5 right. Two changes made: "+ Discount or comp" is the kit's .link
  (Outfit 14/500, ink; accent was 4.1:1), and in the new look the placed notice is the kit's confirmation line
  (`.go-placed`: a 26 px brass ring with the check, "Jamie placed the order. It's on the way.", the dim line under it,
  hairlines, no fill, no green). Today's look keeps its box. test_16080 31 of 31.
- Media signed off; its last note (no "change it any time" intro once placed) is in `33b8baf`, test_16080 32 of 32.
  Released 2026-11-30 on Chris's "Release now": server `ae8200f` 12:27 UTC, web `33b8baf` (menucaptain.com served APP_VERSION and sw.js 1.608.0 at 12:28 UTC), native `d951c29`.

### QA test accounts for outside testers (2026-11-29, backend 0.168.0)

Chris engaged two AI platforms to use the live app as if they were real people, through bot accounts; one tester asked
for a four-bot setup (four Dallas phone users on plus-addresses of Chris's own email, handles @mcbot1..4; the addresses stay out of this public file). Chris, by
card: reach "Each other and you"; plans "Two Pro, two free"; cap "$50 total"; drawings "Draw as for anyone".
- A bot is NOT a stored flag: any account whose signed email matches `QA_EMAIL_RE`, or a user id in `QA_USER_IDS`
  (bots another platform made with other emails; Chris sends their ids). `verify_jwt` remembers the token's email
  (process memory only) so bots are known without a lookup; `qa_user_ids()` pages the auth users (cached 10 min,
  keeps the last good list on failure, retries after a minute).
- Walls: `qa_split` on friend requests (both directions; the owner is outside the wall), worded like a block. Shares
  and group invites go only to friends, so that one wall covers them. `qa_wall` refuses community menus and public lists
  ("Test accounts can't publish to the community."). Leaderboards: members never see bots. Newsletter: bots left out.
- Spending: `enforce_qa_budget` inside `enforce_ai_limits` and `enforce_places_limits`, one $50 across all bots
  (`ai_usage` + `places_usage`, every period), the normal limit message at the cap, fails CLOSED. Firecrawl: 25 menu
  look-ups a day per bot. Drawings unchanged (Chris: as for anyone).
- Watching: one `[QA] user=<id> METHOD /path -> status` line per bot request in the Railway logs; owner debug
  `section=qa` lists the bots' usernames, AI and Google use, and the spend against $50 (no emails).
- Pro codes: two one-use friends-and-family codes in `comp_codes`, labelled "QA bot 1/2", Pro until 2027-01-31,
  redeem by 2026-12-31 (the codes themselves are in the tester note, not here).
- Not built yet: a one-switch cleanup of everything the bots made (account delete leaves profiles, connections,
  shares, group orders, community rows and share pages). Build and dry-run it before the test ends.
- Tests: `Test harness/test_be_qa.py` 37 of 37; `test_be_group_slots` 19/19 and `test_be_links` 20/20 still pass.
- Released 2026-11-30 01:33 UTC on Chris's "Deploy now". The tester note is the audit queue's MC-OPS-004 (#5), by
  Chris's card ("GitHub queue and here"); it carries the two Pro codes.
  `test_be_illus` has one failure (a second owner trial replacing the first) that is the same on 0.167.1.

### A menu that looks like its own: M4 step 2 (2026-11-29, app 1.607.0)

Chris, by card in Media's session: "All four as drawn" and "Yes, in the menu's ⋯". Media's boards
round2/screens-m4.html (t05t Trattoria, t05d Diner, t05b Bistro, t05k Chalkboard); the comparison picture is
Design review 2026-11/m4-menu-styles/menu-styles-2026-11-29.png. DESIGN-CHANGES F2c (2026-11-09): chosen from the scan, not a
switch; never a copy of the logo or fonts.
- The scan's style notes: `menuScanPrompt` (photos only, both the one-request and the per-page prompt) asks for
  `look: {style, confidence, reason}`, part of the same request (the Sonnet floor holds; no extra call or cost).
  `cleanMenuLook` tidies it, `finishDigitizedMenu` keeps it, `mergeMenuPages` and `_mergeMenus` keep the surest
  (`pickMenuLook`), and the four save paths of the add-a-menu flow store `look_auto` (`menuLookAuto`: none from a
  link). `menuLookOf`: the menu's own `look` if set, else the scan's at 0.6 or more (`MENU_LOOK_MIN_CONF`), else
  Plain. Menus scanned before this have no notes and stay Plain; nothing re-reads them.
- The looks: `MenuView` wraps the printed part in `.mlook .mlook-<look>` (new look only); each course carries the
  versions' marks (`.orn`, `small` count, `.line`, `.scrawl`), shown only by their own look. Media's CSS is mapped
  onto the app's classes. Chalkboard sits on slate in both modes (#18191b, dark #1b1c1f), chalk #eeeff0 / #a3a6ab.
- Look: the menu's ⋯ has "Look" (new look only), a sheet with Automatic / Plain / Trattoria / Diner / Bistro /
  Chalkboard and a check on the current one; saved as the menu's `look` through `onSetLook` (synced with the menus).
- The guide (Menus): "A menu that looks like its own".
- Tests: `test_16070.py` 54 of 54, light and dark. Captures: `Design screens 1.607.0 M4 menu looks/`.
- Released 2026-11-29: Chris by card, "As soon as Media signs off"; Media signed off all 15 captures against t05t,
  t05d, t05b and t05k with no changes. Web `1f315eb`, native `52e2332`.

### The Home photo: the best one, and yours to pick (2026-11-29, app 1.606.0)

Released 2026-11-29 (Chris by card: "Once Media confirms"; Media confirmed): web `8df8e61`, confirmed live (`sw.js`
1.606.0, `homeDoorPhotoPath` in the page); native `4946b3f`.

Chris (via Media): "I don't like the photo used when I open the app. it's from one of my visits but not one of my
better ones"; by card in Media's session: "Best photo, and let me pick". Media's spec, all kit parts.
- Automatic (`homeDoorPhotoPath`): the cover (first photo) of the newest visit you loved (`v.loved`); else of the
  newest visit at a place whose average rating is 4.5 or more; else the newest visit's (the M1 rule). Only a visit's
  own photos (never a receipt or dish picture). The type-only door (t01b) still covers no photo or a failed load.
- "Change photo": a glass pill (`.nl-hero-change`, aria "Change Home photo"): 34px tall, the image icon at 16px and
  "Change photo" in Outfit 13/500 white, rgba(0,0,0,.32), at the door's top right, 16px in, centred on the pin's line.
  (Media's check: the first build was an icon-only disc, which barely showed on a dark photo and didn't say "change".) It opens the "Home photo" sheet (`.hp-sheet`): "Choose for me · Your best recent
  photo" with a tick when automatic, then a 3-column grid of every visit photo, newest first, the place under each in
  12px --dim, the current pick ringed in ink (2px inset); 30 at a time with "Show more photos".
- The pick is `meta.home_photo = {path, visit}` in `data/meta.json`, so it follows the account across devices
  (`saveMeta`); `homePickValid` drops it quietly when that visit or photo is gone.
- Tests: `test_16060.py` 28 of 28, light and dark (the three automatic rules, the disc, the sheet, a pick saved and
  shown, the ring, Choose for me, a saved pick on a fresh start, a deleted pick falling back). Captures:
  `Design screens 1.606.0 Home photo/`.

### The menu set like a printed menu: M4 steps 1 and 3 (2026-11-29, app 1.605.0)

Released 2026-11-29 (Chris by card: "Once Media confirms the title"; Media confirmed): web `f3e0a85`, confirmed live
(`sw.js` 1.605.0, `menuCountWords` in the page); native `a488d91`.

Chris, by card (2026-11-29): "M4: the menu and Easy read". Media's brief and boards: t05 (round2/screens-core.html)
for the menu, t21 (screens-d.html) for the guest's rows; not round 1's A-05/B-05. DESIGN-MOMENTS M4: the working menu
stays on top, Easy read becomes the paper moment (type, not paper colour). New look only.
- Step 1, the menu (`MenuDetail`, `MenuView`): the Captured line (Refresh underlined, Translate with a globe); Help me
  order as one inked box (helm, serif heading over the italic line, arrow) with "Ordering together? | Start a group
  order" and "Choosing a wine? | Wine for me" as hairline rows (`.ask-ln`, `.ln-l`, `.ln-r`); Explain the menu with
  full-width buttons (`.explain-card`); the inked Easy read | Original segment (`.mseg`, list and image icons); the
  search line with its icon (`.msearch`); the fold options as italic words with the brass underline (`.fold-pill`, on
  both the menu and the guest form). Each course (`.msec-course`): a 64px double rule, the serif title at 34px
  centred, the count in words (`menuCountWords`: to twenty, then figures; a drinks course counts drinks), the chevron
  at the right. Each dish: the serif name, a dotted leader (`.mdots`), the price without a leading "$" (the row's
  label for screen readers keeps it), the italic description, chips ("♥ Loved"), the 80px picture with a brush for
  a drawing or "Your photo". Rows run edge to edge on the menu screen (`.nl-menu`).
- Moved: a course's tools (rename, move, delete) show only with Edit dishes in the new look; t05's page has none.
- Step 3, the guest's rows (`GroupOrderGuest`): serif course heads at 26px with "· 1 added", hairline rows edge to
  edge, the serif name with its price on the line, the italic description, chips, the inked stepper. No picture
  square: a group order's menu snapshot carries no photos or drawings.
- Icons added from Media's kit: arrow, globe, brush, list.
- Step 2 (trattoria, diner, bistro, chalkboard) waits for Media's drawings and Chris's pick; chosen by the scan's
  style notes (DESIGN-CHANGES F2c), plain for menus scanned before.
- Media's check (same day): the menu's title at t05's 46px at rest, shrinking to 25px once the page scrolls (the
  body's scroll sets `mhead-compact` on the pinned header, `mCompact`); the guest's course chevron at the row's right
  edge; one line under the guest's fold bar (`.fold-bar + .go-gsec` drops the first course's top hairline).
- Tests: `test_16050.py` 52 of 52, light and dark. Captures: `Design screens 1.605.0 M4 menu/`.

### The audit queue on GitHub (2026-11-29, process)

Chris asked for "an audit feedback and remediation loop where you can talk thru github". Findings from the
independent auditors live in the Issues and PRs of the PRIVATE repo `cgramlich/dining-captain-backend`; the rules
are the pinned issue #3 [MC-OPS-002]. Every comment carries a speaker line, because the auditor, Chris and the
developer can post from one GitHub account. The developer checks at every session start, before and after each
release, and on request (`Audit queue/audit_queue.py` in Dropbox), acknowledges, fixes, releases only with Chris's
yes, and posts release evidence; the auditor retests and closes. The auditor's PR #2 is merged locally into backend
main (`4e4f281`) and ships with the next approved backend release. Log 2026-11-29b.

### The group order form says what it does; two on one phone (2026-11-29, app 1.604.0)

Released 2026-11-29 (Chris by card: "Yes, put it live", after Media signed off): web `305e896`, confirmed live
(`sw.js` 1.604.0, `goOthersRead` in the page); native `e24869d`.

Chris, by card (2026-11-29), all three Recommended: Media's wording; invented names in the guide; "Add someone
else's order on this phone". Chris had said the form "feels like you're sending it for the final update group order,
but really, you're just updating their order to the group".
- Words (`GroupOrderGuest`): "Add my order to the group · 3 items", then "✓ You're in the group order, <name>",
  "Change anything, then save." and "Save changes to my order"; "You have changes to save."; the intro "add it to
  the group order"; "Couldn't add your order. Try again." "Placed" and "sent" stay the host's words for the one real
  step (Mark as placed). For someone else (`forSomeone`: the host's Order for them, `asName`, or `forOther`):
  "Whose order is this?", "Their name", "Add <name>'s order" / "Save <name>'s order", "✓ <name>'s order is in the
  group order".
- Two on one phone: since backend 0.167.1 the second person on a phone is refused ("This phone already has …")
  instead of replacing the first. After an order is in, "Add someone else's order on this phone" opens the form for
  them (`forOther`) over a fresh token (`_newGuestToken`), sent WITHOUT the account (signed in, the server would use
  the account's own slot), and kept on the phone (`mc_go_others_<code>`, `goOthersRead/Save`): "Also on this phone:
  Change <name>'s order" reopens it. Not on the host's own order (`hostSelf`): the host has Order for them.
- Names: the guide's "Who is this?" example (Avery, A) and four older comments no longer use first names from
  Chris's group.
- The form doesn't reload a saved order when reopened (it never has); saving again replaces that person's order.
- Media's check (same day): the confirmation line is ink at 500 in the new look (`.go-added`; the kit has no green,
  and --ok was about 2.6:1 on the light foot bar); the write-in lines lose their spaced hyphens ("Write it in: …",
  "Optional. Tap dishes above, …", and the options version without "sent"). The dish list's boxed cards wait for M4.
- Tests: `test_16040.py` 44 of 44, with a pretend server that saves by slot like 0.167.1: the guest form before and
  after, someone else on the phone (both kept), the phone refusal, the host's Order for them twice and each edited
  (all kept), the host refusal. Captures: `Design screens 1.604.0 group order form/`.

### Group orders: one slot per person the host enters (2026-11-28, backend 0.167.1, a fix)

Released 2026-11-28 (Chris: "Yes", in this session): backend `c869f37`, `/health` 0.167.1.

Chris, live: entering orders for people on his own signed-in phone, each save deleted the one before. Cause:
`group_order_picks` is one row per (order_id, guest_token) and every write an upsert; "Order for them" sends
"host:<name>", but `/submit` (and `/pass`) forced every signed-in caller to "u:<uid>", so the host's own order
and everyone he entered shared one row. Fixed on the server, so copies of the app that haven't updated are fixed
too: `_group_write_token` keeps a "host:" token for the order's host; "host:" and "u:" are reserved for anonymous
callers (403); `_group_slot_guard` refuses (409) a submit or pass that would put one person's name over another's
row (same first word, or a prefix of at least 3 letters), worded for the host, a signed-in guest or a phone, with
the name already there. host-pick (the edit sheet) is not guarded (the "Is this G?" relabel renames on purpose).
- What was overwritten before the fix can't be brought back; Chris re-enters with Order for them.
- Open, for Chris (Media's note): two people ordering on one phone now hit the refusal; a follow-up could add
  "Add someone else's order on this phone" (a fresh slot for that name).
- Tests: `test_be_group_slots.py` 19 of 19 (3 of 14 on the old code: it reproduces the bug); `test_be_links.py` 20.

### Pop-ups on the app's sheet (2026-11-28, app 1.603.1, a fix)

Released 2026-11-29 (Chris: "Yes", after Media signed off): web `a7caaf8`, confirmed live (`sw.js` 1.603.1,
`popBgProps` and `PICK_VARIANT_WORDS` in the page); native `155122c`.

Chris's screenshot of a group order's edit sheet (relayed by Media): "Hard to read". The sheet had no
background: the title, the item rows, the note, Remove and the buttons were drawn straight over the page behind,
at the screen's edge. Cause: the pop-up was a `.card` on a scrim, and in the new look every `.card` is a
see-through hairline row (`:root[data-look="new"] .card`, right on a page). Media found eight pop-ups built the
same way; I found a ninth case (Split the check's name list under "Add a name", a card laid over the page).
- Fix: `popBgProps(onClose, z, oldStyle)`, `popCardProps(oldStyle)` and `<PopGrip />`. In the new look a pop-up
  is the app's own sheet (`.sheet-bg` + `.sheet.n2-sheet`, the grip), the one "Choose a menu" uses; in today's
  look the props are the old inline styles, so nothing moves there. The title (`.pop-t`) is the sheet's serif
  heading at 34px; two buttons at the foot (`.pop-acts`) are halves of one width (not `flex:1`, which gave the
  outlined one its 2px of border on top of its share); Remove stays the red link above them.
- The eight: Edit <name>'s order, Invite friends, Which menus? (group order host); Share this place; Send
  <place> to (ShareToConnectionButton); Send your visit to; You already have <place> (PublishedVisit and
  PublishedMenu, a centred box in today's look). The name list: `.card.pop-drop`, the page's ground and an edge.
- Road not taken: a CSS-only fix giving any `.card` in a fixed scrim its surface back. It keeps the bold Outfit
  titles and centred boxes, and the next pop-up written as a card would need its own rule.
- Why the full pass missed it: its 63 captures opened no pop-ups. `test_16031.py` opens all eight over their real
  pages, light and dark (52 of 52), and captures each (`Design screens 1.603.1 pop-ups/`).
- Media's check (same day), then: the pickers' tick boxes (`.go-check`) are the kit's .tick in the new look (ink
  edge; solid ink with the kit's tick when on; a box holds its ✓ only when on, so `:not(:empty)` is on). Split the
  check's names sit in line under the name box (12px sides): laid over the page, the "+ Add item" outline showed
  2px below the list. Share this place's options are hairline rows like the ⋯ sheet (`.share-opt`, `.so-t`,
  `.so-s`), and two of their lines lose a spaced dash and a semicolon. "You already have X": "its menu" or
  "its 2 menus" (`itsMenusWord`), and no Replace when the place has none. `test_16031.py` 78 of 78.
- The test rig's demo names no longer overlap with names in Chris's group (two were swapped for Taylor and Quinn).
- Media also saw, in the same screenshot, the page stop at about 80% of the width with the status items in a white
  strip on the right: to look at on the Duo itself.

### Order lines name the dish (2026-11-28, app 1.603.1, with the pop-up fix)

Released 2026-11-29 (Chris: "Yes", after Media signed off): web `a7caaf8`, confirmed live (`sw.js` 1.603.1,
`popBgProps` and `PICK_VARIANT_WORDS` in the page); native `155122c`.

Chris, on a live group order at The Heights (via Media): "Why does it, for the burger, say 'the burgers' like a
section title, and for the pork chop main course, as a section title?" The lines read "the Main Course - Thick Cut
Pork Chop" and "the Burgers - with steak fries - *Basic Burger". `pickLabel` put the section in front unless the dish
held the section's name minus its last "s": right for "Pizzas" / "Margherita Pizza", wrong for long descriptive
section titles. Media's rule, now (`pickLabel(p, menu)`, `pickSecTidy`, `pickItemTidy`, `menuDupItems`):
- The dish alone, unless it is unclear: the same dish under two sections of this order's menu, or a one-word dish
  that is a variant: a protein, filling, size or style from a short list (`PICK_VARIANT_WORDS`: "Quesadillas -
  Chicken", "Burgers - Classic"). Whole one-word dish names stand alone ("Margherita", "Burrata": Media's check,
  same day, so "Pizze - Diavola" is gone too).
- The section is tidied before it is used: no leading "the", cut at " - " or " (". An order across menus names
  each section "<menu label> - <section>" (`combineGroupMenus`); the label comes off first, known from the
  snapshot's `multi:` id and its "A + B" label, so "Lunch - Quesadillas" tidies to "Quesadillas", not "Lunch".
- The old "the dish already names it" test still runs after tidying.
- Footnote marks (*, †, ‡) come off the dish's ends.
- Callers pass the order's menu: the host (`orderMenu`: Who's ordered, Order so far, the edit sheet) and the
  guest's "See everyone's order". Display only: the saved picks keep their item and section as the menu had them.
- Tests: the rule against 19 cases (Chris's, Media's, an order across menus, the variant words); `test_16031.py` adds a guest with
  The Heights' kind of sections (62 of 62 with the pop-ups); `test_15970.py` 64 of 64.

### Arriving at the restaurant, step 1 (2026-11-28, app 1.603.0)

Released 2026-11-28 (Chris: "Yes", after Media approved): web `2266345`, confirmed live (`sw.js` 1.603.0,
`arShortAddr` in the page); native `3fd8029`.

Chris, 2026-11-28: "Yes, start it". Media's t08 notes: the look, and near-me results listed in place (not the full
Near me screen: at the table its distance, cuisine and price filters are noise). The list already lived on this screen
(`AtRestaurantPicker`, `runNearMe`); this is its look, new look only (`nlPick`: the new look and a find, so Find a
place too):
- Header: Cancel in ink, the title centred in the serif (`.ar-pick .ovhead` grid). The intro in italic serif --dim, and
  its words lose the spaced hyphen in both looks.
- The search line and icon in ink.
- The list (`gListNew`): an Open now switch (the app's `mc-switch`, the kit's `.sw`), "Places near you" in the serif,
  rows nearest first (your places are no longer moved to the top in the new look), your photo when it's one of yours
  (newest visit photo, else the saved photo), the address, `PlaceStatus`, and "Saved · Open" or "+ Add". The same taps
  as before. The manual-add line at the foot, ink and underlined.
- Media's check (same day), two touches: "Your places nearby" above the search (1.589.0) now in the same style as the
  list (`.ar-mine`: the serif heading, rows with your photo, the serif name, the menu-and-distance line, "Open the menu"
  or "Get the menu" in ink without the ›); and addresses in the near-me list as street and city only (`arShortAddr`:
  drops a trailing country, then state with or without ZIP, then a lone ZIP; keeps the last two parts). A long street
  wraps (Media: the street tells two branches apart) but stops at two lines with an ellipsis (`-webkit-line-clamp:2`).
- Tests: `test_16030.py` 34 of 34 (24, plus Media's two touches, a long street name and the two-line cap). `test_15950.py` against 1.602.0: nothing moved. `test_16020` 44.

### Arriving at the restaurant, M3 (2026-11-28, app 1.602.0)

Released 2026-11-28 (Chris: "Yes, put it live"): web `00e40f3`, confirmed live (`sw.js` 1.602.0, `arFitName` in the
page); native `c90594f`.

Chris, 2026-11-28: "Yes, start M3". Step 2 of the arrival (`AtPlaceMenuStep`), in the new look, from Media's t08b
(type-led) and t08c (photo, drawn the same day at my question). Same choices and logic as before, set as a moment.
- **Type-led (t08b)**: the plate with knife and fork (the board's thin line, inline SVG), "You're all set · <cuisine> ·
  <town>", "You're at", the name with a full stop at 84, 64 or 52px, "Now for the good part.",
  the body line, one big 58pt button, the two links and the faint line at the foot. Bar: Back; chat, Settings, Home.
- **Photo (t08c)**: the same photo rules and order as the place page (newest own visit photo here, then the saved
  photo, `plGoodPhoto`); 480pt from the very top, glass discs, the words 22pt from the foot, the name at 72, 56 or 46,
  and Media's raised shade (`.85/.7 at 30%/.52 at 55%/.2 at 70%/.05 at 85%/.3`), measured 4.7:1 or more for every
  word even over plain white. The arrival now receives the place's visits for this.
- **Name size by measurement** (Media's check): `arFitName` picks the largest step at which the longest word, with
  its full stop and the -.5px tracking, fits the line (canvas measureText in the loaded serif, re-measured once
  the font loads), then steps down while the name would take three lines. A letter count missed one long word
  ("Smorgasbord." is 400px at 84 against a 339px line).
- Unchanged: a place that already has a menu goes straight to it (1.589.0, `openAtPlace`), so this screen is for
  places without one. Step 1 ("First, where are you?") is next, as its own release (Media: the look, and near-me
  results listed right there with an Open now switch).
- Tests: `test_16020.py` 44 of 44 (light and dark: both versions, long single words and long names fitting, the shade, links, Just open, places with a menu
  skipping it). `test_15950.py` against 1.601.0: nothing moved. `test_16010` 58. Captures: `Design screens 1.602.0 M3/`.

### The place page, M2 (2026-11-28, app 1.601.0)

Released 2026-11-28 (Chris: "Yes, put it live"): web `b7f2e6e`, confirmed live (`sw.js` 1.601.0, the new code in
the page); native `f557116`.

Media's boards t04 (photo), t04b (no good photo) and t04c (not rated, Google photo only), updated 2026-11-28 with
Chris's card "Heart, ⋯, chat, Settings" (his 2026-10-18 rule that chat and Settings are on every page holds).
New look only, in `RestaurantDetail` (`plTop`, classes `pl-*`); today's header and blocks stay for the way back.
- **The header photo**: the first GOOD one of the newest own visit photo here, then the place's saved photo
  (Chris, DESIGN-MOMENTS M2). Good = at least 750 px wide and a mean relative luminance of at least 0.03
  (`plGoodPhoto`, Media's numbers). Else the type-led header (t04b) on the menu page's bar. A Google photo never
  leads: it follows the buttons, 4:3 inside the margins, with "Photo: <name> (via Google)".
- **The stronger shade** on the photo (Media, after Chris's M1 choice): the 9.5px eyebrow measured 3.3:1 on a bright
  photo with the drawn shade.
- **Header**: Back; heart, ⋯, chat, Settings (with its brass count). ⋯ is a sheet: Share, Want to try ("On your
  Want to try list" when on), Edit place. A new `dots` icon.
- **The italic line**: "Two visits, the last on November 27" (US month-day, the year when not this year); no visits:
  "On your Want to try list" or "Not visited yet". The board writes "14 October"; the app's US style was kept.
- **Score**: the brass ring (`placeRating`) with the parts that are set; none: "Not rated yet" and "Rate it". Both
  open the rating sheet, today's Food, Service and Atmosphere fields until M6 draws the scorecard. The inline
  "Your rating" rows are gone from the page in the new look (rating lives once).
- **Buttons**: Help me order with one menu; "Choose a menu" with two or more, a sheet with one row per menu (the
  serif name, "11 items · Captured Oct 19", a chevron; Media: a scroll six blocks down loses people); "Get the menu" with none. Log a visit beside it, so the Done eating card at the end goes (logging lives
  once, as before).
- **Who and what**: "Last time with Taylor and Riley" from the last visit's companions (initials in brass rings); "You
  loved here" from the loved and have-again dishes, with once, twice, 3 times. The old chips go.
- **The compact bar** (Media, 2026-11-28): once the header has scrolled past the top of the page (`.ovbody`'s
  scroll), a bar on the page's ground with a hairline: Back, the name in Outfit 15px on one line, the four icons.
- The true circles here need the strong rule to stay round (`:is(.pl-ring, ..., .pl-glass)`), like every circle
  in the new look.
- Media re-checked (2026-11-28): all right; one polish, the rating sheet's star rows now share one column (the
  number sits in a fixed 28px slot, `.sr-val`, kept even when empty, new look only).
- Tests: `test_16010.py` 58 of 58 (light and dark: the photo case, the star rows lined up, the compact bar, the menu sheet, the 12pt gap, too small and near-black falling to t04b, the not
  rated Google case, the ⋯ and rating sheets, round circles, nothing clipped). `test_15950.py` against 1.600.0:
  only the place page moved (it now presses the new Back). `test_15970` 64, `test_15990` 22, `test_16000` 18.
  Captures: `Design screens 1.601.0 M2/`.

### Stage 2 begins: Home's photo door, M1 (2026-11-28, app 1.600.0)

Released 2026-11-28 on its own (Chris: "Yes, live now"), ahead of the place page: web `4387e20` (`sw.js` 1.600.0),
native `ede6ddf`. Media re-measured the stronger shade first: heading 6.4:1, line 9.6:1 on the demo photo.

Chris, 2026-11-28: "Yes" to "Start Stage 2 with Home's visit photo and the photo place page?". Home first, in
its own release; the place page (M2, boards t04 and t04b) is next.
- **What**: with a visit photo of your own, "Already at the restaurant?" is your latest visit's photo edge to
  edge (`.nl-hero`, the kit's `.hero`: 272 tall, the drawn gradient, white serif type, a white "Let's go", the
  pin top left). White in both modes on purpose: it sits on a darkened photo, not the page.
- **The stronger shade** (Chris by card in the Media session, 2026-11-28, "Stronger shade (Recommended)"):
  members' own photos are often brighter than the drawn shortrib; Media measured the drawn shade below 4.5:1
  for the line on 2 of 11 photos (ribeye 3.9, the welcome table 3.3). Now `.85 / .55 at 45% / .15 at 75% /
  .25`, which passes on all 11 and on plain white (about 3.4 heading, 5.1 line); the top looks the same.
- **Which photo**: `placeVisitPhotoPaths(visits, 1)`, newest visit first, never a receipt or a dish picture,
  loaded by `getPhotoBlobUrl` like every visit photo. No photo, or a failed load: the type-only door (t01b,
  Chris 2026-11-17) stays; nothing is drawn from an invented picture. The "At <place>?" door stays type only.
- Also Media's polish B: `.look-card > .look-lbl:first-child{ margin-top:0 }`.
- Tests: `test_16000.py` 18 of 18 (light and dark: the shade, the photo door, edge to edge, white type, the latest visit's
  photo asked for, tapping opens the arrival screen, a failed load and no photo both keep the type door).
  `test_15950.py` against 1.599.0: only the Appearance gap moved (plus one check that assumed members were
  on today's look, obsolete since the switch-on; its version hiding now covers 1.6xx). Captures:
  `Design screens 1.600.0 M1/`.

### The switch-on: the new look for everyone (2026-11-28, app 1.599.0)

Released 2026-11-28 (Chris: "Yes, switch it on"): web `7754b7a`, confirmed live (`sw.js` 1.599.0, the flag in
the page, the serif font served); a fresh browser on menucaptain.com got the new look in Dark (Brass), the
welcome with the 1600-wide photo, no page errors. Native `59bfa5a` (its offline check now shows headings in
Instrument Serif, loaded from the app).

Step 4 of the plan (Chris, 2026-11-25, "Short finish, then on"; 2026-11-28, "Links, then switch-on").
- **One flag, set before first paint**: the head script's `var everyone = window.MC_LOOK_EVERYONE = true;`,
  read by `NEW_LOOK_FOR_EVERYONE`. `getLook()` is on for everyone; a device with nothing saved starts in Dark in
  the colourway its scheme maps to (`lookColourwayFor`: Navy & Gold and Slate keep theirs, Warm Brown, Forest
  and Plum to Brass). The head script maps the same way, so there's no flash of today's colours or of Brass for
  a Navy member. Saved choices (Chris's and Kristin's preview) are kept.
- **New members start in Dark too** (Chris by card, 2026-11-28, "Dark too, for now", over "Match my phone"
  and "Always Light"): the food drawings still sit on cream squares until Stage 0's clear-background drawings
  are approved; then new members should move to Match my phone.
- **Settings, Appearance**: the new look's card for everyone, without the "Try the new look" row (Media's full
  pass, item 1); today's scheme list is hidden. Appearance is per device (the account's scheme only seeds the
  colourway). Road not taken: syncing the colourway to the account; possible later.
- Sign-in no longer turns the look off for accounts outside the preview list.
- `sw.js` precaches the four Instrument Serif files. The guide's Settings paragraph is rewritten.
- **THE WAY BACK (this release only)**: set `MC_LOOK_EVERYONE = false` in the head script and release. Every
  device goes back to today's look and the preview switch returns for Chris and Kristin. `test_15990.py` proves
  it, and `test_15950.py` with the flag off matched 1.598.1 pixel for pixel (53 of 53). Delete today's look in
  the release after, once nothing needs it.
- Tests: `test_15990.py` 22 of 22 (members, first paint, sign-in, Settings, Light kept, every scheme, a
  light-mode phone still in Dark, saved choices kept, signed out with N2, the way back); `test_15970.py` 64,
  `test_15980.py` 56 (its two member checks now expect the new look), `test_15981.py` 6, all passing.

### Shared links in the new look (2026-11-28, app 1.598.1, backend 0.167.0)

Released 2026-11-28 (Chris: "Yes, put both live"): web `5b575bc` first (link-card.png served 200 at 32,231
bytes, `sw.js` 1.598.1), then backend `d72b02d` (`/health` 0.167.0, db connected; share.menucaptain.com/g/
serves the preview with the picture, and /w/ uses it too); native `ddbecc0`.

Chris, 2026-11-25, with an iMessage screenshot of a group order link (a dark navy card, the old brass helm,
"MenuCaptain"), chose by card "New card + names, before switch-on"; on 2026-11-28, by card "Links, then
switch-on". Media drew the link picture (`Design review 2026-11/link-picture/`, 1200 x 630, the kit's Dark
ground, the helm in a Brass ring, the wordmark, "Remember every meal.", all inside the centre 630 so
WhatsApp's square crop keeps it).
- **The picture everywhere**: `link-card.png` in this repo. index.html's own tags had no `og:image` at all
  (Messages fell back to the app icon) and now carry it as a large card; welcome.html too. On the server one
  constant, `LINK_CARD_URL`, replaces the app icon on every preview it makes (list pages, menu pages, the vote,
  a visit with no photo), all large cards. Already-published static pages (`l/`, `m/`) keep the old icon
  until they're published again; `/v/` and `/w/` are made on the fly, so they change at once.
- **Group orders get their own preview**, `GET /g/{code}` on the server, like `/w/` for a vote: "Group order:
  <place>", "<first name> started it. Add what you'd like to the order. No app or account needed." ("This
  group order has closed." once closed), then on to `menucaptain.com/?g=<code>`. Only the place and the host's
  first name, never anyone's order. Unknown code, a vote's code or a database error: neutral copy, never a
  500. The create and fetch answers carry `share_url` (`SHARE_BASE_URL/g/<code>`, live: share.menucaptain.com),
  and the host screen shares it, falling back to `?g=` while loading or with an older server.
- Release order: the web first (the picture must be on menucaptain.com before the server points at it),
  then the server. No new keys or settings.
- Tests: `test_be_links.py` 20 of 20 (the page, escaping, closed, vote, unknown code, database down, the
  picture on every preview); `test_be_illus.py` still passes; `test_15981.py` 6 of 6 (tags, the picture file,
  the host sharing `/g/` and the fallback); `test_15950.py` against 1.598.0: 53 of 53.

### Sign-up and first open, N2 (2026-11-27, app 1.598.0)

Released 2026-11-27 (Chris: "Yes live"): web `f3e762e`, confirmed live (`sw.js` 1.598.0, the N2 code in the
page, `welcome-photo.jpg` served 200 at 865,784 bytes); native `feb8707` (build.js copied the photo).

The first thing a new member sees, built from Media's boards (`Design review 2026-11/moments/round2/screens-n.html`,
`png/tn2*.png`) as step 3 of the switch-on plan. New look only; members keep today's `SetupScreen` layout.
- **One component, two layouts.** `SetupScreen` keeps all its state and handlers (sign in, create account with
  the read-back, forgot password); `if (!asOverlay && isNewLook())` returns the drawn layout from the same state.
  Road not taken: a separate component, which would have duplicated the account calls.
- **The welcome photo** (`welcome-photo.jpg`, `N2_WELCOME_PHOTO`): on 2026-11-20 Chris chose "one of your
  photos"; on 2026-11-27 he asked to consider professional ones and picked, from the Media session's second
  Unsplash round, "Italian meal with pizza, pasta, and caprese salad" by Brelyn Bashrum. Unsplash License (read
  2026-11-27): commercial use, no credit required, not to be sold as a photo. Source, licence and the untouched
  download: Dropbox `CG Apps/MenuCaptain/Welcome photo/` (`LICENCE.md`). The app copy is 1600 x 2400, 0.87 MB;
  `build.js` copies it into the phone apps (it scans index.html for image names). Not precached by `sw.js`:
  members never see it before the switch-on.
- **Wording.** New: "Welcome aboard, Captain" and its line, "How it works" with the board's steps ("get the
  menu", no spaced hyphens), "Is this your email?", the "You're in" row, the Your places empty line, the Home
  Screen row ("Add to your Home Screen", "Opens full screen and works offline"). Kept from today: the
  Create account line, "this device" (the screen also runs on the web and Android), the banners' wording, and
  the domain fix offering the whole address ("Use alex@gmail.com"), after which the sheet stays up with the
  fixed address, so the check happens once.
- **Media's touches after checking it** (2026-11-27): "Help me order" kept on one line; the web's Add to Home
  Screen hint is one quiet `.row` + `.tile` above the footer (`InstallRowN2`), opening a sheet of ringed steps
  for the browser in use; browser tab only.
- **First open (tn2c):** after sign-up, the new look shows a one-time "You're in" row on Home (App's
  `welcomeRow`) instead of the toast; the greeting says "Captain" when there's no name; with no places and no
  visits, Home says what will gather under Your places, with "Add your first place".
- Who sees it before the switch-on: a preview device that is signed out (the look follows the device;
  it only turns off when someone outside the preview list signs in).
- Tests: `test_15980.py` 56 of 56 (light and dark: the photo loads at 1600 wide, the hero edge to edge, the
  read-back and domain fix, forgot password, the Home Screen row and sheet, the "You're in" row and no toast;
  members still get today's screen and toast). `test_15950.py` against 1.597.0: 53 of 53. `test_15970.py` 64
  of 64. Captures: `Design screens 1.598.0 N2/`. Media checked N2 against the boards (2026-11-27).

### Media's full pass before switch-on, items 2 to 16 (2026-11-27, app 1.597.0)

Released 2026-11-27 (Chris: "Yes"): web `92dcf4d`, confirmed live (`sw.js` 1.597.0 and the new rules in the
page); native `c33ced2`.

Chris, 2026-11-27, "Ok go" to the next step of the switch-on plan. Media checked all 63 captures of 1.596.1
plus the extra set (the group order host screen, the plan card) and listed 16 must-fix items
(`Design review 2026-11/full-pass-checks-2026-11-25.md`, section A). This release does 2 to 16, all in the
new look (search `1.597.0: Media's full pass` in the stylesheet):
- **Counts** (A2): the sub-page header gear and You's and Settings' Friends and Sharing rows are brass rings
  (the paint as a border, the page inside; a gradient can't be a border colour). Red stays for errors and delete.
- **Colours the kit has no place for** go through variables with today's value as the fallback, so members are
  untouched: `--fav-heart` (the place page's loved heart, A4), `--star-full`/`--star-empty` (every `Stars`,
  A12), and the newsletter frame (`.news-frame`, A14). Prices are ink (A3); the dish card's wide price moved
  from an inline amber to `div.dc-desc.dc-pr-wide`, same colour for members.
- **Controls**: every plain checkbox is the kit's tick (A5); the app's own tick boxes get an ink edge (A6); a
  plain `.btn` is an ink outline (A7, A15: "Scan or upload the check" is solid, "$2.99/month" and "Manage
  subscription" are outlined); chips in a scrolling row keep one line (A8); the leaderboard's On/Off is a
  switch (A9); Loved, Again and Skip are choices (A10); the dish card's close disc is `--soft` (A11).
- **You** (A13): rows, not boxes, through a `.you-list` wrapper (`.yif-entry` boxes rows on other screens too).
- **The group order host screen** (A16, H1 to H7): the kit's form header; serif section heads; one left edge;
  the notifications note as a `.say` line; the split fold points down (up when open); one hairline above it.
  **Each person who ordered is one row you tap to edit** (Chris by card, 2026-11-27, "Tap the row to edit",
  over "Keep both, as plain words"): their order opens in the edit sheet, with "Remove Quinn's order" in
  red inside it, asked once. Was Edit and Remove boxes on every row.
- **Item 1** (Settings' "Only you and Kristin see this") waits for the switch-on release, where it stops
  being true.
- Tests: `test_15970.py` 64 of 64 (light and dark: each item, plus tapping Quinn's row, Remove asked once,
  the sheet closing and Quinn back to "Order for them"). `test_15950.py` against 1.596.3: 53 of 53,
  members' screens pixel for pixel (its version blanking now covers 1.597). Captures in
  `Design screens 1.597.0 new look/` and `Design screens 1.597.0 extra/`, for Media's re-check.

### The phone's side safe areas (2026-11-25, app 1.596.3)

Released 2026-11-25 (Chris: "Yes live"): web `1fb0ec2`, confirmed live (`sw.js`, `APP_VERSION`, the
side-strip rules and the text-size rule in the page); native `7c9b2e7`, installed on the Duo the same day.
Checked on the Duo by Chris 2026-11-27: "the settings gear fits the duo now". Then "Names fit": the
group order names show at the same size, so the cause was iPhone text autosizing.

Chris, with a screenshot from his iPhone Duo's outer screen: "you can't get to the upper right", then "will it
know the phone and adjust it accordingly so it's not just for the duo?".
- **What the Duo does.** On the outer screen in portrait the clock, battery and Wi-Fi sit in a column down the
  right edge. Measured on the Duo simulator (Xcode 27.2, iOS 27.2) with a probe page inside the iPhone app:
  the web view is 466 x 678 points and reports `env(safe-area-inset-right)` about 84pt and `-bottom` about
  34pt, top and left 0. (Read with a red outline drawn at the safe area; a `getComputedStyle` read at load
  said 0, because the insets arrive after load.) Safari on the same screen gives pages a 382-point column
  and reports 0 on every side, so the Home Screen web app may already fit; not checked on a device.
- **What was wrong.** The app only ever used `env(safe-area-inset-top)` and `-bottom`. Nothing read the sides,
  so the top bar (and every pinned screen) ran under the clock column.
- **The fix, for any phone, no device check:** a block at the end of the main stylesheet ("The phone's side
  safe areas"): the body is padded by the left and right insets; the tab bar, full pages and bars pinned to
  the screen (`.nav`, `.overlay`, `.illus-lib`, `.print-overlay`, `.go-overlay`, `.pick-tray`) are narrowed to
  them; dimmed backdrops (`.sheet-bg`, `.dish-card-bg`, `.lightbox`, `.modal-bg`) keep the dim edge to edge and
  pad what sits on them; the lightbox's close button moves in. The same inline on the pinned screens built in
  the code (search `safe-area-inset-left`): six full pages, eleven backdrops, two bottom bars. An ordinary
  iPhone held upright reports 0 on its sides, so it changes nothing there.
- **Also in 1.596.3: text at the app's own sizes.** Chris, on the Duo's group order screen: "the name [one guest] is
  bigger than the name [another]". Both names are `.go-guest-name`, 14px semi-bold, and no other rule touches them. On
  his screen one guest's name and "Who's in on the order?" (14px) showed at about 19, and "Also ordered" (12.5px) at
  about 17.5: the same 1.4x boost on some blocks and not others, the mark of iPhone text autosizing. The app never
  set `-webkit-text-size-adjust`; it now does (100%, on `html`). Not reproduced: a probe page with those rows in the
  iPhone app on the Duo simulator showed no boost with or without it, so this is confirmed only once Chris sees
  the screen on his Duo after release.
- Road not taken: shrinking the iPhone app's web view natively to the safe area. One change, but only for
  the iPhone app, and the strip beside it would need its own colour kept in step with the page.
- Tests: `test_15963.py` 22 of 22. Chromium can't fake a phone's safe areas, so it serves a copy of the app
  with the right inset at 84px and the bottom at 34px at 466 x 678, and checks that nothing tappable reaches
  past x = 382 on Home, the + sheet, Places, a place page, a menu, History, You, Settings and Log a visit, in
  both looks. Run against 1.596.2 it fails from the first screen, so it catches the bug. `test_15950.py`
  against 1.596.2: 53 of 53, members' screens pixel for pixel. `test_15962.py` 14 of 14.

### The new look's Settings is a gear; Stage 1 checked on the iPhone Duo (2026-11-25, app 1.596.2)

Released 2026-11-25 (Chris: "Yes, put it live"): web `4bde606`, confirmed live (`sw.js`, `APP_VERSION`, the
gear in the page); native `176b5a5`, installed on Chris's iPhone Duo the same day.

- **Stage 1 is done.** Chris's phone is now an iPhone Duo ("Chief's iPhone Duo 512G", iPhone19,4, iOS
  27.3). On 2026-11-25 it was linked to the Mac by cable, Developer Mode was turned on, and Xcode was signed in
  to the developer account (it had none, so the Duo couldn't be added to the team's devices; Chris signed in).
  1.596.1 was installed and opened from `mac-iphone-build-and-install.sh`, which now defaults to the Duo and
  stops on a failed install (`setopt pipefail`; before, a failed install still printed DONE). Chris turned on
  the new look and checked it in Light and Dark: "the light and dark mode work". The old iPhone 17 Pro Max
  (also named "...Duo 512") got 1.596.1 too, by mistake, before we knew about the new phone.
- **Settings is a gear again in the new look** (Chris by card, "Back to a gear", recommended, over "Keep the
  sliders"): he noticed the icon had changed. The kit (item 11) drew Settings as sliders; a gear is what
  people look for, and sliders read as "filters", which Places and History also have. `NewLookBar` now draws
  `Icon name="gear"` with the count in its brass ring as before. Members already have the gear. Media to be told
  (its session wasn't running; the note is in `Design review 2026-11/full-pass-request-2026-11-25.md`).
- Tests: `test_15962.py` 14 of 14 (the gear in light and dark, the count, it opens Settings, members' gear);
  `test_15950.py` against 1.596.1: members' 18 screens pixel for pixel, no fails. `verify_compile.js`,
  `verify_names.js` pass.

### The new look: switch on sooner (2026-11-25, Chris by card)

Chris: "can't we release the design now?". By card he chose "Short finish, then on" (recommended) over
"Switch it on now" and "Keep the plan". The build plan (`REDESIGN-BUILD-PLAN-2026-11-15.md`, section
"Changed 2026-11-25") now runs:
1. **Chris looks at it in the web app first** (his words, 2026-11-25: "I want to see it on the html web app
   first"): menucaptain.com or the Home Screen app, Settings, Appearance, Try the new look, including the
   clock and battery in light and dark. The iPhone app install over the Mac's direct connection comes after.
2. **One pass over every screen**, light and dark: `Test harness/capture_newlook_all.py` writes 34 screens
   into `Design screens <version> new look/`. The Media session checks them against the style kit,
   above all the screens never drawn one by one (Year in Food, passport, badges, wine, Pro, help, news,
   the newsletter list, friends, sharing, splits, group order).
3. **The fixes** from that check, and **sign-up and first open (N2)** built from Media's drawings
   (`png/tn2*.png`), with the welcome photo Chris picks from his own (decided 2026-11-20).
4. **The switch-on release** (what was Stage 4): everyone in Dark, Navy & Gold and Slate keep their names,
   Warm Brown, Forest and Plum move to Brass; Instrument Serif added to `sw.js`'s precache. The newsletter
   announces it, benefits first, with real captures.
5. **Then Stage 2's special layouts** (the photo place page, the printed menu, the dish card, the
   scorecard, History's photo strip, Can't decide?, what friends see, photos beside rows, the map card)
   arrive for everyone a few per release, each checked against its drawing. Kristin's notes, when they
   come, shape these.
Each release still needs his yes. The capture script is `Test harness/capture_newlook_all.py` (the
screens_1587 rig, signed in as the owner's id because only preview accounts get the new look, Brass, light
then dark; signed out it shows the new look too, because the look is per device).

### The new look's preview: choice chips and greyed-out buttons (2026-11-25, app 1.596.1)

Released 2026-11-25 (Chris: "Yes"): web `a84754c`, confirmed live; native `eade33c`. Media confirmed both fixes in
the retaken captures. Not yet on Chris's iPhone.

Media's check of 1.596.0 (no board draws Log a visit, so against the kit's parts): the collection chips were 26pt
tall against the kit's 34px `.choice`, and Add with an empty name was a flat #8c8c8c (today's
`.btn:disabled{opacity:0.45}` over the ink), not the kit's `--faint`, so it would not follow the colourways.
In the new look only: `.chips .chip.pick` gets `min-height:34px` (inline-flex, centred), except Places'
`.status-tabs` and `.places-dd`, which are drawn their own way; `.btn.primary:disabled` is solid `--n-faint` with
`--n-onsolid` text at full opacity, and `.btn.ghost:disabled` takes a `--n-faint` edge and text. Members keep
today's chips and the 45% fade. Tests: `test_15960.py` 23 of 23 (4 new: members unchanged, the --faint Add, an outlined one,
34px chips), `test_15950.py` 53 of 53, `test_15953.py` 5 of 5, `test_15951.py` 4 of 4.

### Start a collection while you log a visit (2026-11-25, app 1.596.0)

Released 2026-11-25 (Chris: "Yes, put it live"): web `0794612` and `c952568` (the release docs gate asked for
the email and welcome notes in its wording and a fresh `menucaptain-help.md`, `node export_help.js`),
confirmed live; native `8d8efc8`. Not yet on Chris's iPhone.

Chris, with a screenshot of Edit visit: "Need to be able to create a collection during logging a visit". The
Collections row on Log a visit and Edit visit only appeared once you had a collection, and only offered the
ones you had. Now it always shows, with `+ New collection` (a dashed accent chip in today's look, the
ink-edged chip in the new look): a name field ("Like Paris in May"), Add and Cancel; Enter adds, Escape
closes. A new one is held on the form (`colNew`, [{id, name}], the id made up front with `uid("col")` so
it can be ticked in `colPicks` like any other) and made only when the visit is saved:
`applyCollectionPicks(visit, picks, fresh)` builds the ticked new ones already holding the visit and saves
them with the rest in ONE write of `data/collections.json`, so backing out of the form leaves no empty
collection and nothing can race. A name you already have (any case, spaces tidied) ticks that collection
instead of making a twin. Name only: dates and a cover are added later in the collection (the road not
taken: opening the full New collection sheet from the form would have replaced the form and lost the
visit being logged). Guide: Collections, "Start one while you log". Tests: `test_15960.py` 19 of 19 (log,
edit, log and save from a place page, cancel, a name you have, the new look); `test_15950.py` 53 of 53
(members' other screens pixel for pixel; its version mask now covers 1.596), `test_15953.py` 5 of 5,
`test_15951.py` 4 of 4.

### The new look's preview: the sync bars (2026-11-23, app 1.595.3)

Released 2026-11-25 (Chris: "Yes, put it live"): web `b6eb522`, confirmed live; native `3a3fdfe`. Not yet on
Chris's iPhone. Media checked the four offline captures against the kit: nothing to fix. Media's copy note,
parked for Chris: "Offline - showing your saved data" uses a hyphen as a dash (members see it too);
suggested "You're offline. Showing your saved places and menus."

Media's check of 1.595.2 (Places' row lines right) caught the "Offline - showing your saved data" bar in today's
look inside the new look: cream fill, sand edge, a gold dot and pale gold text at 1.43:1. All `.syncbar` kinds
(offline and not-yet-synced `warn`, `update`, `err`, `busy`, the scan bars) now, in the new look only, draw as
the kit's notice row: no fill, hairlines above and below, ink text (`--dim` while busy, red for an error), and
the dot in the colourway's paint (red for an error). Today's look is unchanged. The kit has no offline board;
this follows Media's suggestion. Tests: `test_15950.py` 53 of 53 (the bars checked by placing one of each kind
on the page), and a History capture at the first visit (`shots15950/9b-...`) for Media.

Then, before release, captures of the app's own offline bar (the browser switched offline,
`Test harness/shots15953/`) showed two strays: on Home the bar sat ABOVE the wordmark bar (the bars are
drawn before `.content`, and Home's bar lives inside HomeView), and on Places it left a 14px gap and a
doubled line above the notices. Now App builds the bars as two fragments, `barsTop` (update, offline,
scans) and `barsSync` (working, error, not yet synced), drawn where they always were when the new look is
off; in the new look they go in front of the notices (`shownNotices`): under Home's bar, and first in a
tab page's content, with `.content .syncbar{margin:0}` and `.syncbar + .req-banner{border-top:0}` so the
run shares single hairlines. The username nudge stays where it was. Tests: `test_15953.py` 5 of 5 (the
real offline bar: members above the content as before; the new look under the bar, one hairline),
`test_15950.py` 53 of 53 again (members pixel for pixel against 1.594.0).

### The new look's preview: rows you can swipe, edge to edge (2026-11-22, app 1.595.2)

Released 2026-11-23 (Chris: "Yes, put it live"): web `a32f248`, confirmed live; native `3f0e0ef`. Not yet on
Chris's iPhone (the Mac still saw it as "unavailable").


Media's check of 1.595.1: the lines between Places rows still stopped at the text edge on screen. The rows'
own boxes were full width, but `SwipeToDelete` wraps each row in a clipping box (overflow hidden, for the red
Delete behind it), which cut them back. Now the wrapper has `className="swipe-wrap"` (no rules for members),
and in the new look inside `.content` it takes the full width while the row inside keeps its 20px padding.
WARNING for tests: measure what is SEEN, the box cut back by every ancestor that clips sideways
(`VIS` in `Test harness/test_15950.py`), not the element's own box, which is how 1.595.1 passed its own check.
Tests: `test_15950.py` 51 of 51 (Places, Home's list and History's visits measured as seen).

### The new look's preview: release 3 fixes and the status bar (2026-11-22, app 1.595.1)

Released 2026-11-22 (Chris: "Keep going", in answer to "Put app 1.595.1 live?"): web `f58770f`, confirmed
live; native `fe95dcb` (the plugin in, iOS pods and Android synced, unsigned iPhone build succeeded).
NOT YET installed on Chris's iPhone (it showed "unavailable" to the Mac).


- **Media's check of 1.595.0:** (1) on the tab pages rules now run the full screen width with the text
  20px in (kit .row, .tdoor, .door): inside `.content` only, `.card` takes margins of -20px and padding
  20px, a list card's rows carry the padding instead, a card inside a card keeps to its parent, and
  `.content` clips sideways (`overflow-x:clip`, which keeps sticky working). The doors and the line under
  Places' tabs run edge to edge too; notices and the search underline stay inset, as drawn. (2) Places
  rows at t03's size: 12px above and below, a 52px picture, the name 20px serif on 1.15, the quiet lines
  on 1.3 (about 86pt name to name, was 111).
- **History is titled "History"** in the new look (Chris, 2026-11-22, by card in the Media session; t12
  redrawn; "Where you have been" stays under it). Today's look keeps "MenuCaptain".
- **The iPhone status bar:** `@capacitor/status-bar` 6.0.3 (MIT) installed in the native project
  (Chris: "Yes, install it", 2026-11-22). The app has always had `UIViewControllerBasedStatusBarAppearance`
  on and set no style, so members get the system's own choice; the plugin sets nothing on its own (no
  config). `setStatusBarForLook` sets "LIGHT" (dark clock) in the new look's light mode, "DARK" in its dark
  mode, and "DEFAULT" when the preview is switched off (1.595.0 had "DARK" there, which members never had).
- Tests: `Test harness/test_15950.py` (48 checks, now with the full-width, row size and History checks;
  members still pixel for pixel against 1.594.0) and `test_15951.py` (4 checks with a stand-in plugin:
  members make no call; LIGHT, DARK, DEFAULT).

### The new look's preview: Stage 1, release 3 (2026-11-22, app 1.595.0)

Chris, 2026-11-22: "keep going" after release 2; released 2026-11-22 ("Yes, put it live"): web `b6b038d`,
confirmed live; native `b5335a5` (without the status-bar package). Preview only; members unchanged (`Test harness/test_15950.py`,
41 checks, 18 member screens pixel for pixel against 1.594.0).

- **The bar (kit t01b, t03, t17; Media's item 11):** `NewLookBar` draws the wordmark (the kit's ink helm,
  "MenuCaptain" set in spaced capitals by CSS so screen readers say the name) and share, chat and Settings
  as plain ink icons, Settings as the kit's sliders with its count in a brass ring (`.nl-badge`). Home
  shows it at the top of the page; the tab pages (`TopBar`) show it as a sticky bar with the large serif
  title and italic line scrolling under it. Road not taken: the whole block sticky (about 150 px of the
  screen) or nothing sticky (Settings one tap away on every screen, nav standard 2026-07-24).
- **Home in the kit's order:** the bar, the notices, the greeting in 38 px serif (`.nl-hello`), then the
  type-only door. Today's header (helm picture, "MenuCaptain", small greeting) shows only in today's look.
- **The + sheet as t02 (Media's check of 1.594.0):** serif row names; rows and hairlines the full sheet
  width; between the groups a hairline, a 10 px gap and one ink rule (`.sheet-gap`); t02's icons through
  an `nlIcon` per row (Already at the restaurant a pin, Near me the target, Log a visit a pencil, group
  order two people, collection a bookmark, Find friends a person with a plus; new `bookmark`, `userplus`,
  `sliders`, `helm` icons); counts in a brass ring (`.nl-count`).
- **Places (Chris, 2026-11-22, by card):** "No tile, as drawn": in the new look a place with no photo has
  no tile and its name starts at the page's edge. "Two sections": ALREADY BUILT since 2026-10-18
  ("Recent", then "Everything else", from 7 places up, not while searching or under Loved); in the new
  look their headings are the serif. Also: a favourite's star is filled ink in the new look, as t03.
- **The status bar:** in the new look's light mode the Home Screen web app asks for the default bar (dark
  clock) in the head script, since "black-translucent" draws a white clock that vanishes on white; dark
  keeps it. `setStatusBarForLook` keeps the meta in step and calls `Capacitor.Plugins.StatusBar.setStyle`
  ("LIGHT" = dark clock), which does nothing until `@capacitor/status-bar` (6.0.3, MIT, about 61 KB) is
  installed in the iPhone app: that install is a download and waits for Chris's yes. NOT YET SEEN on an
  iPhone, either way. Stage 1 ends with an iPhone install and both checked on Chris's phone.

### The new look's preview: Stage 1, release 2 (2026-11-21, app 1.594.0)

Chris, 2026-11-21: "Yes, start release 2"; released 2026-11-22 ("Yes, put it live"): web `466fe12`,
confirmed live; native `46c9644`. Preview only; members unchanged (`Test harness/test_15940.py`
compares nine screens for a member and for Chris with the switch off, 18 in all, against 1.593.1 pixel
for pixel: Home, the + sheet, Places, a place page, History, You, Settings top, Appearance and end).

- **Square corners, one rule:** in the new look every element's corner is 0 (`!important`, so inline
  corners square too), and an allowlist keeps the true circles at 50%: inline `border-radius: 50%`,
  `.dot`, `.spin`, `.chat-dot`, `.reply-dot`, `.dc-x`, `.photo-remove`, `.req-banner-ic`, `.lb-close`,
  `.lb-nav`, `.theme-dot`, `.ab-mini-c`, `.ab-ic`, `.pw-shadow`, `.pw-pointer::after`, the tab dot and
  (until release 3) `.topbar-share`. Count badges keep their pill shape through `.nl-round` and
  `.nav-badge` (999px). Road not taken: squaring ~140 rules by hand. RULE: a new round thing that must
  stay round gets `className="nl-round"` or joins the allowlist.
- **Flat rows:** a `.card` in the new look has no fill, edge or corners, only a hairline under it, and
  rows directly inside a list card line up with the page's text. Buttons are solid ink or an ink
  outline; `.btn.danger` is a red outline. Fields are an underline (`--faint` at rest, ink while typing);
  `.fld .lbl` labels sentence case; the search bar an underline. Chips: hairline and `--dim` when you
  can't tap them, an ink edge when you can, solid when chosen; dish verdicts ink only. Sheets and the
  dish card: square, `--sheet` with `--sheet-edge`, a `--faint` grab, a 45% scrim. Opened pages' titles
  are the serif.
- **Typed-in colours named** (`:root` defaults are today's values, so members see the same colours; the
  new look repaints them): `--err-text` (#e7a99e, 13 error lines) and `var(--danger)` for the 11
  #d9604e lines; `--img-icon`, `--hl-06`, `--hl-08`, `--ic-warm` (place page icons), `--heart`,
  `--star-on`, `--star-off`, `--note-ic`, `--grip-c`. In the new look errors are the kit's red, icons and
  loved hearts ink (red is for errors and delete only), empty stars `--faint`.
- **Media's item 9 (Places, board t03):** `.places-two` makes Near me and Map two equal outlined buttons
  (icons a pin and a folded map, new `map` icon); `.status-tabs` makes All / Want to try / Been serif
  italic tabs with a brass underline; `.places-dd` makes the filters a 2 by 2 grid of outlined selects.
- **Media's item 10 (Appearance, t17):** "Light or dark" and "Colourway" labels; the segment in ink with
  "Match my phone" on one line; the colourways as four square swatches (`.look-cw`) with "Default"
  under Brass. These show only while the preview is on, so their own rules carry the kit's values.
- **The no-photo tile:** colour only (`--soft` tile, `--faint` icon); the layout is still Chris's call.
- Still to come: release 3 (status bar, Home's top bar and the wordmark, header icons and badge);
  Stage 2's screens. Seen and left for those: History's "Start a collection" box (`.yif-entry`) and its
  grey capitals, the place page's "LAST TIME" capitals.

### The new look's preview: the kit fixes (2026-11-21, app 1.593.1)

Chris, 2026-11-21, "Yes, fixes first": Media's check of 1.593.0, items 1 to 8, fixed before release 2.
Released 2026-11-21 (Chris: "Yes, put it live"): web `9a9561a`, confirmed live; native `8156d6e`.
Everything is scoped to `:root[data-look="new"]` or built only when `isNewLook()` is true, so members
see no change. `Test harness/test_15931.py` compares members' Home, Places and Settings (and the owner
with the switch off) with 1.593.0 PIXEL FOR PIXEL, with only the version number blanked; all 8 match.

- **Two roles fixed in the mapping, not on each screen:** `--text-faint` points at `--n-dim` (second
  lines are `--dim`; placeholders get `--n-faint` by name), and `--accent` points at the INK, with
  `--on-accent` the page colour and `--accent-rgb` the ink's (new `--nl-ink-rgb` / `--nd-ink-rgb` per
  colourway). Road not taken: changing the 389 uses of `var(--accent)` one by one. The colourway's paint
  stays on the details that use `--n-accent` by name (notice rings, the tab dot). Three fills that set
  their own text colour for a brass fill (`.mappop-open`, `.amt-seg-b.on`, `.rcpt-check.on`) now take the
  page colour, or they'd be ink on ink.
- **Home's doors:** in the new look Home builds the type-only door (kit t01b, M1) and the "Looking for
  somewhere to eat?" door (`.nl-tdoor`, `.nl-door`): serif headings, `--dim` text, a solid ink "Let's
  go →", ink links ending in →, no tint, no box. Today's cards are untouched for members.
- **Building differently, not just painting:** `isNewLook()` reads the attribute at render time, and
  `applyLook` fires `mc-look` so App draws again when the switch, colourway or mode changes. Used for
  Home's doors, the tab icons (Places a map pin, You one person, new `user` icon), "Browse all" without
  ›, the Places meta line's separator, and where the notices sit: on Home in the new look they are
  passed to HomeView (`notices` prop) and sit under its header, as in the kit; elsewhere, as before.
- **Serif and sentence case by class:** `.card-h` on Settings' card headings (Locations, Find duplicate
  places, Chat with us, Send feedback, Export your history, Try the new look, Blocked people,
  Diagnostics, MenuCaptain Pro), `.nl-row-n` on the names in Home's lists and Find a place. The line
  under a page title is italic serif in `--dim`; `.home-section` and `.set-group` are serif headings;
  the Places meta line is sentence case in two lines ("Vietnamese · Plano", then rating and visits in
  `.meta-2`). A few `!important` marks in that block beat inline font weights and one opacity; release 2
  moves those inline styles into classes.
- **The switch** is an ink outline and knob when off, solid ink with a page-colour knob when on.
  Notices' second lines are `--dim`.
- WARNING for anyone touching the Places meta line: in today's look the separator before the rating
  must stay in the SAME text as the rating. Split into two pieces, the dot moved by a fraction of a
  pixel and the members' comparison caught it.
- Tests: `Test harness/test_15931.py` (pass the folder of a 1.593.0 copy, unpacked with `git archive`),
  37 checks: the 8 member comparisons, every item in light Brass, dark Brass, dark Capri and light Navy
  & Gold, switching off and on from Settings. Captures in `Test harness/shots15931/`.
- Still to come: release 2 (shapes, the remaining typed-in colours, items 9 and 10), release 3 (status
  bar, Home's top bar with the greeting as drawn, item 11). The photo door (t01) when it's built.

### Food drawings on a clear background: the trial (2026-11-15, app 1.592.0, server 0.166.0; redone in 0.166.1, 2026-11-17)

The redesign (`CG Apps/MenuCaptain/REDESIGN-BUILD-PLAN-2026-11-15.md`, Stage 0; Chris by card
2026-11-15, "Yes, test 10") puts food drawings on a CLEAR background: they sit on white by day and on
black at night. Version 1 was painted "on a soft warm cream background" and saved as JPEG, the only
warm surface left in the new look.
- **0.166.1 (2026-11-17), the current version 2.** The Media session found a beige wash painted
  behind the plates on its boards. 0.166.0's cut worked by colour, and run on a real drawing it kept
  part of that wash as a ragged cream edge on black while still calling itself trusted. Its 2026-11-15
  test only looked for hollowed plates; the wash was visible in that test's own sheet and was missed.
  Fixed before the trial ever ran (Chris: "Yes, fix it first", then "Looks good"):
  - **Prompt version 2, rewritten.** A white plate (or bowl) with a thin painted grey rim, seen from
    directly above so it's a true circle, filling almost the whole picture, with nothing painted
    around it (no wash, no strokes, no shadow), as PNG.
  - **The cut is by SHAPE.** `_illus_cutout` (Pillow only) finds the plate's outline with 360 rays
    and fits a circle to it (an upright ellipse, refitted to its inliers four times). It keeps only
    what's inside, squared up, with a smooth edge just inside the rim, as a WebP. A lemon beside the
    plate is cut away.
  - **Refused, so the drawing keeps a plain white square:**
    - paint reaches the picture's edge;
    - the plate isn't round within 2.5%, spans under 55% of the picture, or runs off it;
    - under 70% of the edge lies on the circle;
    - paint runs on past the circle along over 12% of the edge;
    - the outer ring of what would be kept is over half beige. Clean cuts measured at most 44%,
      a wash or shadow 59 to 80%.
  - **Don't go back to a colour cut.** Road not taken: no server cut, just a round crop in the app
    (Media's first suggestion), which shows a white ring on black whenever the plate doesn't fill the
    square exactly. Also not taken: an AI background remover, which would keep a wash faithfully too.
  - **Known limit:** a smooth, perfectly round wash that isn't beige would pass. The prompt rules it
    out, and Chris sees every trial drawing on white and on black.
- **0.166.0 (superseded):** a flood from the picture's edges through near-white pixels, behind a 2 px
  "wall" so a pale rim wasn't hollowed. Trusted when 8 to 88% was cut and the kept part was one piece.
- **RULE:** `ILLUS_PROMPT_VERSION` (1) is what members get; `ILLUS_NEXT_PROMPT_VERSION` (2) is drawn
  ONLY by the owner's trial, `POST /api/admin/illustrations/trial` (10 hard cases from
  `ILLUS_TRIAL_DISHES`, about 34 cents, on the monthly meter, one at a time), stored under
  `_illustrations/_trial/` with a `latest.json` list, outside the library. The app's owner panel
  (Settings, Food drawings, "New look: drawings on a clear background") asks first, then shows them
  On white and On black. Promoting the style is a one-line server release plus a redraw of the 56.
- **The starting 300 wait** while the two versions differ: hidden in the app AND refused by the server
  (409), because an older app copy still shows the button. They are drawn once, in the new style.
- `.webp` picture addresses are served as well as `.jpg` (the extension follows the stored file).
- Tests: `Test harness/test_be_illus.py`, 91 checks since 0.166.1, run with `~/.venvs/mc-backend`
  (created 2026-11-15 on Python 3.12 from `requirements.txt`). They include the cut run on 33 real
  cream-style drawings (none may be cut) and on Media's plates set on white (both must be). The audit
  is `CG Apps/Forever Apps/portfolio-audit/portfolio_audit.py --repo .` (the Mac has no pre-push hook
  for the backend). Clean.

### One restaurant printed several ways is one restaurant (2026-11-13, app 1.591.2)

At Mia's Tex-Mex (2026-11-12, 6:51 PM) Chris scanned 4 photos of ONE restaurant (dinner pages and a
lunch/brunch page) and found three menus at the place, all called Main: 0, 93 and 77 dishes (one scan
job, saved together at 00:53 UTC). Three faults together:
1. `suggestPageGroups` compared printed names exactly, so the place's name printed differently on
   different pages counted as different restaurants and the split was offered (the exact spellings are
   not recoverable: the job's result is cleared once saved).
2. A photo with no dishes (most likely the cover) started a group of its own: the empty menu.
3. The HEADER Save in the scan review only turned grey when `canSave` was false; it still called
   `save()` -> `saveSplit()`. The split's guard (a different place for each restaurant,
   `splitPlacesDistinct`, from 1.567.0) only disabled the BOTTOM Save, so all three went to Mia's.

**Fix.** (1) Names match on words (`printedNameWords`): case, accents, apostrophes and a plural or
possessive "s" set aside, and `PRINTED_NAME_FILLER` words dropped (kinds of place, cuisines, kinds of
menu: Restaurant, Tex-Mex, Cantina, Lunch, Menu...). Two names are one restaurant when one's words are
all among the other's; shortest names first, so a page printing BOTH restaurants matches two and counts
as unnamed. A name of filler words only ("Brunch Menu") is no name. (2) Only a photo with dishes starts
a restaurant; any other photo joins the restaurant its name points to, else the photo before (photos
before any go with the first that has one). (3) `save()` returns at once when `canSave` is false and the
header Save is `disabled` like the bottom one. (4) `splitEmpty`: a restaurant whose photos hold no
dishes keeps Save off with "No dishes were read for X. Put a photo with dishes with it, or keep them as
one menu." The review logs the groups it offers ("Photos name N restaurants: ...").
Chris tidies his three menus himself in the app (rename two, delete the empty one): a database edit
would be undone by the app's next save of the menus collection.

**Roads not taken:** typo-tolerant name matching (unpredictable, as with dish search); merging groups
whose names both match the place chosen above (the three changes already cover Mia's, and it could
glue two restaurants of one hotel). Erring toward one restaurant can only fail to OFFER a split, which
was always one tap ("Keep as one menu" the other way); erring the other way saved one place as several.

Tests: `Test harness/test_15912_groups.js` (22: Mia's spellings, cover, curly apostrophe, filler-only
name, Japon and Jaya still split, a page printing both, a cover naming the second restaurant, another
script) and `test_15912_split.py` (28 on the pretend server, through the Home "ready" bar: Mia's saves
ONE menu of all 7 dishes; Japon and Jaya at one place turn both Saves off and a forced header tap saves
nothing, then save two menus to two places; an empty restaurant turns Save off). The screen test fails
on 1.591.1 (`--app=` an older index.html). The 1.567.0 rule stands: the split is only for two
restaurants, and two menus of one place are "Customize each section".

### Fold bar flush under the header (2026-11-11, app 1.591.1)

Seen in the design-review screenshots (Dropbox `Design screens 1.591/`): scrolled with Expand all, 18 px
of rows showed between the header and the sticky One at a time / Expand all / Collapse all bar. Cause:
a sticky bar parks below its scroll box's PADDING, not its edge (the CSS rule; Chrome and Safari both),
and `.ovbody` has 18px. Fix: `.fold-bar` top is minus `--scroll-pad-top`, which `.ovbody` sets to 18px
and `.go-overlay` / `.print-overlay` (no padding) set to 0. Measured flush (header ends 116, bar starts
116), resting position unchanged; probe `Test harness/probe_fold_strip.py`; 1.590 (38) and 1.591 (20)
suites pass. Road not taken: moving `.ovbody`'s padding into a spacer for all 55 overlays (two of them
set their own padding, and only this bar needed it).

### Menu with pictures (2026-11-09, app 1.590.0)

Chris, 2026-11-08: "What if we created a menu that looks like the menu that was scanned and has pictures
of what dishes might look like?" Talked through and decided by cards on 11-09 (Dropbox `DESIGN-CHANGES.md`
F2), tried as a clickable mockup (Dropbox `Mockups/menu-with-pictures.html`), then "Build it".
- **Rows:** a picture beside each dish (`dishPicsFor`): your photos first (`item.photo`, then visit dish
  photos), then the restaurant's `web_image`, labelled "Your photo" / "Restaurant's photo". The row is a
  button that opens `DishCard` (not while editing dishes, not without an account, e.g. the scan preview).
  A description stops at three lines in the row. Row chips: diet tags, "Had it today", the newest verdict.
- **`DishCard`** (bottom sheet, z-index 140 so it sits over the group order page too): the picture (tap ->
  `PhotoLightbox`), thumbnails, full text, "You and this dish" (`dishHist` in MenuDetail: `dishHistory`
  plus the newest note), I had this (the same `onHadThis`), Ask about it (`askDish` in MenuDetail: the
  same `askMenu`, and it joins `askThread`), Add your photo, See similar on the web (only with no picture;
  the existing Pro-only `/api/dish/images`), Calories (the existing estimates). The buttons that sat under
  every dish (I had this, EST..., the photo buttons) are gone from the rows.
- **Original:** camera scans keep their photos as `menu.scan_photos: [{path, taken}]` at
  `photos/menu-scans/<menu>_<id>.jpg` in the person's own storage (the existing `/api/photos`, no server
  change). `ScanMenuFlow` puts `_scan_pages` (data URLs) on the menus it saves; App `onSave` strips them
  before the commit and `keepScanPhotos` uploads after it, then attaches (a refresh starts fresh, a
  continued page appends, at most 20). A scan opened later from the ready bar or the email: `sendPendingScan`
  keeps its photos on the phone under `scan-pages:<jobId>` (`scanPagesPut`), the scan screen loads them
  (`scanPagesGet`), `collectScanJob` deletes them. MenuDetail shows Easy read / Original (`.auth-switch`),
  pages full width, a tap zooms a page to 220% to pan small print.
- **Never shared:** `sanitizeMenuForShare` and the group order snapshot send sections only.
- **Roads not taken:** Add to group order in the card (it was in the mockup, but the menu page does not
  know which group order you are in); web look-alikes as the row picture (other people's photos read as
  this restaurant's food); a lightbox for Original (it fits a page to the screen, smaller than full width);
  keeping the server's staged scan photos instead of uploading again (needs a server deploy; the app sends
  each page again, about 250 KB).
- **Not yet (F2, later steps):** labelled AI illustrations (draw 20 first, priced, Chris's yes), diners'
  shared photos (opt-in), menus styled like the paper one (with the redesign).
- **Known limits:** an upload that fails at save (offline) leaves the menu without an Original (log: "Scan
  photos not kept"). Photos of a deleted menu stay in storage, as dish photos always have. A phone copy of
  a scan that is never opened stays until the app's storage is cleared.
- Tested at 375 px with the pretend server, 38 checks: rows, the card, Ask, web look-alikes, I had this,
  Original, editing, a menu without Original, a camera scan keeping its photo and clearing the phone copy,
  a scan opened later from the ready bar keeping its photo, nothing wider than the card. The 1.589.0 suite
  still passes (20). Not tested on the iPhone yet.

### Straight to the menu (2026-11-08, app 1.589.0)

Chris: "I always start with home page 'Already at the restaurant.' That is the easiest way for me to pick
a place, as opposed to looking it up, even though I know it's already there in the app." And: "Even though
I have the menu scanned, I still ask for the menu at the restaurant." By card: quicker to ask, not sure the
saved one is current, habit. A saved menu was four taps away (card, See places near me, the place with a
"You already have this place" toast, You're all set, See the menu). Approved by card: "Yes, all of it".
- `positionIfAllowed()` reads location only if already granted (Capacitor `checkPermissions`, else
  `navigator.permissions`), never prompts, caches a fix for 60 s. The position stays on the phone.
- `savedPlacesNear(restaurants, loc, m)` uses the coordinates saved with places. `AT_PLACE_M` 150 m is
  "you are here" (indoor GPS drifts 30 to 80 m); `NEAR_SAVED_M` 800 m lists "Your places nearby".
- Home: within 150 m of a saved place, the first card is "At {name}? Open the menu" with
  `menuFreshLabel` (the date of the menu that OPENS, plus "2 menus"); "Somewhere else?" opens the picker.
  Re-checked when the app comes back to the screen.
- Picker (`atTable`): your saved places nearby lead; Google's nearby list floats saved places first,
  never lists one twice, says "Menu saved ›", and drops the toast at the table.
- App `openAtPlace(id)`: a place with a menu opens its FIRST menu (`orderedMenus` order, the user's drag
  order) with the others as tabs; no menu goes to "You're all set". `AtPlaceMenuStep`'s See the menu
  follows the same rule (it used to send several menus to the place page).
- Road not taken: running Google nearby as the page opens (part of what Chris approved). Each run spends a
  free account's place search (15 lifetime), so new places still wait for a tap; saved places need none.
  Also not done: pinning "Main menu" first (it would override the order people drag menus into).
- Tested at 375 px with the pretend server and location granted / not granted, 20 checks: nothing reads
  location when it is not allowed; Home card at 0 m and not at 390 m; picker order, freshness, distance;
  Google list order, labels and no duplicate; taps open the menu or "You're all set" for a place with none.
  Not tested on the iPhone yet: the native permission check and real GPS indoors.

### Fixes from the 75-screen design pass (2026-11-08, app 1.588.1)

Chris chose "Fix now" for the small items in `DESIGN-CHANGES.md` (Dropbox), leaving layout to the redesign.
- **Bug (item 21):** Add to the community said "You have already shared Main menu here" when only another
  diner had. `isSharedLabel` ignored `cm.mine`. The banner now splits `isSharedByMe` (yours) from
  another diner's. The default tick still treats ANY shared copy as already there, on purpose: it stops
  accidental duplicates; ticking one replaces it, as the row says.
- **Wording (item 22):** the vote count ends with a full stop before "Nobody sees the tally"; the shared-
  visit page reads "Sign in once here and it remembers you"; Find a place's box reads "Search your places
  or Google" (the old text was cut off at 375 px).
- **Guide vs app (item 17):** each checked against the screen, then the one that was wrong changed. App:
  the + sheet says "Split a check" (the screen it opens and the guide already did; "Split the check" stays
  on a visit and on the group order host, where it is a specific check). Guide: diet chips are on the
  place page only; Help me order clears with **Start over** (no x); the button is **Nothing yet - find it
  for me**; a guest passes with **I'm not eating**, near the top of their page; the Places cards show
  Google's rating, and your score orders **Highest rated**. Left for the redesign: favourite is a star on
  Places and a heart on the place page.
- **Real names (item 18):** the Quick group order placeholder is "Lucky Noodle House" and the Help me
  order compare example is "the Cobb salad at Juniper Table" (were two real Dallas restaurants). Code
  comments recording Chris's real Mi Cocina report stay: they are history, not shown to anyone.
- Tested at 375 px with the pretend server, 7 checks: the banner for another diner's and for your own
  shared menu, the vote line, the new placeholder shown and fitting its box.

### The color theme follows the account (2026-11-08, app 1.588.0)

Chris: tapping Tell the group in the iPhone app (Navy & Gold) opened the link in his Home Screen web app
(Warm Brown), and it looked like a different app. "It should follow the account; otherwise, it's
confusing to the user. As long as if I change color schemes and it follows the account after that too."
- Stored as `meta.theme = { key, at }` in the synced `meta` collection: no server change (meta already
  carries Venmo handles and friends' names). `accountThemeKey(m)` validates against `THEMES`.
- A pick in Settings fires `mc-theme-chosen`; App saves it with `saveMeta`. Load applies the account's
  key if it differs from this copy; a `visibilitychange` listener re-reads meta on return to the app.
- First time (no `meta.theme`): only a copy where someone deliberately picked a colour
  (`localStorage dininglog_theme` set, `themeChosenHere`) seeds the account, so a copy still on the
  default can't overwrite a real choice. localStorage remains the instant first paint (pre-render script).
- Road not taken: a profile column (the profile needs a username, which not everyone sets) or a new
  server endpoint. Other display preferences (menu folding, start tab) stay per device for now.
- Tested at 375 px: account navy applied on a default copy; a copy with Forest picked seeded the account;
  a default copy saved nothing; a Settings pick saved `plum` to meta. Return-to-app not driven in the test.

### Links for other people use menucaptain.com; group order "Who is this?" (2026-11-08, app 1.587.0)

- **Store-app share links were broken.** Chris, in the iPhone app: a group order's link read
  `capacitor://localhost/?g=7JCCAKW` and did nothing. Inside Capacitor the page's own address is
  `capacitor://localhost`, and six places built links for OTHER people from `location.origin +
  location.pathname` (group order `?g=`, vote `?v=`, shared visit `?visit=`, shared lists `?list=`
  x3). RULE: they all go through `shareBase()`, which returns `PUBLIC_SITE`
  (`https://menucaptain.com/`) when `IS_NATIVE`, else the page's own address (so preview copies
  still link to themselves). Links that only move around inside the app keep using `location`.
  Universal links (DESIGN-CHANGES item 9) are still needed so a tapped link opens the app.
- **"Who is this?"** Chris listed a guest by name; they ordered on their phone under their initial, landing under Also ordered
  while the listed name showed "opened it". `claimAs` relabels that pick to the host's roster name through
  the existing `host-pick` endpoint (same items), then `guestIdentify` remembers the phone. Shown
  only while someone on the roster is still waiting. `likelySamePerson` now also matches a lone
  initial ("G", "G.") to a name starting with it, and `mergeRosterName` keeps the FULLER name
  (initial: relabel the order; "Baker" vs "Baker Trent": rename the roster as before). Side effect:
  host-pick stamps `host_edited_at`, so the guest may see "The host adjusted your order".
- Also: honest store-app limit copy (the free allowance is lifetime on the server, so no "for now");
  a typed website is saved to a place that had none (`typedSiteRef` -> `opts.website`, never
  overwriting); "Open now" on the Google results of Find a place and AtRestaurantPicker (hides only
  `open_now === false`); "friends" not "connections"; "Read the check" without "(1)"; group-order
  share text "Let's order from X together." (Chris 08-03: the host may be at home).
- **1.587.1:** order notes use `ClearArea` (wraps and grows, same X as ClearInput) on the host's edit sheet
  and the guest form; the group order's See the menu page passes `noGroupOrder` and pins its Back bar
  (content had slid under the iPhone status bar, which iOS blurs). Guest note checked at 375 px.
- Tested: Open now hid the closed result and kept unknown hours (375 px, pretend server);
  `likelySamePerson` cases (A/a. vs Avery true, S false, Baker cases unchanged); code checks. The
  group-order link could not be driven in the test harness; confirm on the iPhone.

### Combine and rename sections (2026-11-08, app 1.586.0)

Chris, at Pizza Italia: a scan saved one beer list under three headings that were only the bar's tap
layout ("BEER TAPS FRONT SIDE", "BEER TAPS BAR SIDE (Cont.)", "BEER TAPS BAR SIDE"), and "It really should
just be every item on all those sections consolidated under draft beer." Saved menus could move or delete
a section but not rename one or fold two together. He chose "Build both" by card.

- **Menu ••• > Combine sections** (2+ sections only): every dish under one heading, the name starting as
  the menu's own (tidy case unless typed). `combineMenuSections`: order kept section by section, the first
  section's other fields kept, duplicates NOT removed (a beer listed twice was listed twice).
- **Rename** at the top of each section's panel (the split icon). `renameMenuSection`: a name matching
  another section on the same menu JOINS it (the dishes go to the end of that section, which keeps its
  place). Matching uses `sectionNameKey` = `sectionHeading` lowercased, so case, the display's quote
  stripping and tidy capitals can't make "the same name" mean two things. Same rule as the scan review
  and the menu Move.
- `MenuView`'s fold reset now also runs when the section COUNT changes: a join renumbers sections, and an
  open section's number would otherwise point at a different one.
- Road not taken: drag-to-reorder or a multi-select merge. The two named actions cover the case Chris hit
  in two taps, and match the Rename/Move cards already on the page (5 Mobbin rename sheets: one field,
  one Save).
- A lone section shows no panel icon (moving the only section out is a rename of the menu), so the
  heading of a one-section menu is renamed by Combine sections only. Fine for now; revisit if asked.
- Visits are untouched (dishes by name). Group-order picks key by "si:ii" while a session is open, so
  combining during a live group order could shift picks; not handled, rare.
- Tested on the Mac at 375 px against a pretend server: join 3 -> 2 sections (4 + 3 = 7, in order), then
  Combine -> one "Draft Beer" section of 12, saved shape checked, no page errors.

### Wine profile (2026-11-07, app 1.584.0, server 0.164.0)

Chris: "a wine profile feature that someone can add. Set up can ask basic questions and allow for
future notes on wines tried and pics of labels. Then the menu can suggest menu scanned wines and even
prompt for notes after that go into profile". By card (all four recommended): the app reads a label
photo, asks for notes **both** after I'm having this and when a logged visit has a wine, **free for
everyone** (the AI calls are metered like the others), and **its own table**.

- **Model.** One object a person, `{profile, wines, updated_at}`, collection `wines` (table `wines`,
  one row a person, FK cascade, RLS on with no policies, `sql/wines.sql`, applied 2026-11-07 with
  Chris's yes and checked). A wine: `{id, name, producer, vintage, grape, region, color, label (photo
  path under photos/wines/), verdict, note, restaurant_id, place, price, serve, date, source, status,
  visit_id, snoozes, snoozed_at}`. Saved like collections, plus a phone copy (`dininglog_wines`,
  dirty flag names the user); saves run one after another and each sends the newest book.
- **Setup** (`WINE_Q`, `WineSetup`): one page of taps, every answer optional. Grounded on Wine
  Folly's traits (sweetness, acidity, tannin, body; oak) and what sommeliers ask (budget, the food,
  dislikes, adventure). Read 2026-11-07, sources named in the code comment.
- **Wine for me** (`wineForMe`, task `wine_for_me`, Sonnet 5.5 with thinking): shows under Help me
  order on any menu at a place whose menus have at least two wines (`sectionIsWine`: by section
  name, "Red"/"White" only as a whole section name, and a menu labelled like a wine list counts its
  country sections). Sends the place, the profile in words, rated wines with notes, what they are
  eating, and up to 300 wines (by-the-glass first). **Every pick is checked against the list** (case
  and accents aside, or a single partial match); an invented wine is dropped and logged, none left
  says try again. The card shows the list's own section and price.
- **Label reading** (`readWineLabel`, task `read_wine_label`, vision, joins AI_TRANSCRIBE_TASKS so no
  up-front thinking): fills only empty fields; vintage must be a year or NV and colour one of five,
  otherwise blank. Photo uploaded at Save through `putPhotoWithRetry` (the one upload path); a
  deleted wine deletes its label photo.
- **Asking for notes** (`WineAskCard` on Home): `pending` (I'm having this) is asked once the app was
  opened after the pick or an hour on; `offer` (a wine on a saved visit, found by `dishIsWine` on the
  place's menus) shows at once, carrying the dish's verdict and note. A wine picked at that place
  within a day is tied to the visit instead of offered twice. Not now = next open; two of those and it
  waits under To rate.
- **Help me order** gets `wineProfileText` as a light hint at places with a wine list, food picks
  untouched.
- **Account deletion** lists `wines` (it also cascades); label photos go with the storage purge.
- **Privacy policy**, wording approved by Chris by card 2026-11-07: "your wine profile and wine notes"
  and "wine label photos" under Your content; what Wine for me, Help me order and label reading send
  under AI features; effective November 7, 2026.
- **Verified.** `wine_test.js` (sliced from index.html, stubbed relay): 37 checks (sections, list
  order, dish detection, when Home asks, visit offers and de-duplication, profile text, per-user
  cache, pick validation, prompt contents, label parsing). `wine_ui.py` at 375 px against a pretend
  server: 25 checks (You row, setup saved, label read and saved with its path, Wine for me on the food
  menu from the separate wine list, I'm having this, Help me order carries the profile, Home asks on
  the next open, one-tap rating, visit offer and Leave it out, + menu). No page errors.
  **Not checked:** a real label photo read by the live model, a real phone.

### Recommend a tip (2026-11-02, app 1.583.0, server 0.163.0)

Chris and Kristin's idea, from a dinner with a bottle of wine: "you really don't need to tip 20% on a
bottle of wine ... a recommended tip would be really cool, maybe in a range, and then it tell you what the
total is". He chose by card that it rests on "best practices, common sense, expectations, traditions, not
deterministic", and that it lives in Split a check and works with no names added.

- **Where:** Split a check, a **Recommend a tip** button under Tax and Tip. The card shows what to add for
  okay, good and great service, each with its percent of the pre-tax items and the Total it makes. A tap
  fills the Tip field (service charge + the chosen tip). It says when the items changed since it was asked.
- **Who judges what:** `recommendTip()` sends the lines, pre-tax subtotal, tax, any service charge, any tip
  already written, party size and the place (name, cuisine, price level, address) to relay task
  `recommend_tip` (Sonnet 5.5, thinking on, like explain_menu). The model returns three whole amounts,
  up to 3 reasons and a note. The app does every sum. Answers are checked: three non-negative numbers,
  sorted, and the high one no more than half the pre-tax bill plus $5, or it says try again.
- **Service charge:** the receipt scan still folds a service charge into Tip, but now also keeps it apart
  (`svcCents`, saved with the split) so the advice knows it is already paid.
- **Grounding written into the prompt (read 2026-11-02):** Emily Post Institute, 15 to 20 percent of the
  pre-tax bill at a sit-down restaurant. On wine the experts split (VinePair: full rate. Wine Spectator,
  St. Louis Magazine: a costly bottle need not carry it), so low end lighter, high end full rate.
- **Not yet:** tried on a real check by Chris. Costs one AI request per tap, metered like the others.

### Group order notifications (2026-10-30, app 1.581.0, server 0.162.0)

Chris, relayed word for word by the newsletter-draft session: "anytime somebody does something on the group
order, that should be a notification like it should not be missed by any means, and it's easy to miss if
you're not just looking for it with that screen open." Decided by card (all four recommendations):

- **Who hears what:** everyone in the order hears every action: the host, everyone invited
  (`group_invites`) and everyone signed in who joined (pick token `u:<uid>`), never about their own actions.
  A link guest with no account cannot be reached (no account to send to; an iPhone allows web
  notifications only from a Home Screen app).
- **Grouped:** `_group_note(code, kind, ...)` queues an action; after `GROUP_NOTIFY_WINDOW_S` (20 s)
  `_group_flush` sends each person ONE message about what OTHER people did ("Taylor sent their order. Alex is
  not ordering."; three lines, then the newest two plus "Plus N earlier updates"), tagged `group-<code>`.
  `sw.js` now honours the tag (with `renotify`), so the newest replaces the last on the phone. In memory,
  one uvicorn worker: a restart inside the window drops that batch. Road not taken: one push per action.
- **Actions:** sent / changed (submit), passed / rejoined, the host editing or removing someone's order
  (that person reads "changed YOUR order"), menu changed, placed / not placed, closed. Not covered: votes
  (ballots) and the host's roster.
- **No notifications on:** an email only for the big moments (placed, closed, the host changed or removed
  YOUR order), only to people with no web subscription. This replaces the old "placed" email to invitees.
  Road not taken: email every action.
- **Tapping** opens `?open=group&gc=<code>&as=host|guest` (`gc`, not `g`, so the no-account `?g=` route is
  untouched): the host's board (new overlay `groupHost`) or your own order. The invite notification uses
  it too (it used to open Home). Parked through sign-in like the other `?open=` links.
- **On the order itself:** `GroupNotifyBar` on the host board and the guest screen (signed-in only; not
  when the host orders for someone, not on the host's own order inside the board): "Never miss a change"
  + Turn on, a Home Screen hint in an iPhone Safari tab, a Settings hint when blocked, and once on a
  switch that mutes this one order.
- **Mute** lives in `group_order_mutes` (`sql/group_order_mutes.sql`; RLS on, no policies, grant to
  service_role). Until that table exists nobody is muted and `GET /api/group/{code}/notify` answers
  `muted: null`, so the app shows no switch. **Applied 2026-10-30** with Chris's yes by card (migration
  `group_order_mutes`; checked: RLS on, 0 policies, service_role can read, add and delete).
- **Still unproven:** web push on a real iPhone (open since 1.571.0). First test = one group order between
  Chris and Kristin. The newsletter line waits for that.
- Tests: `test_group_notify.py` (17, the real server functions against a fake database) and
  `t1581/test.js` (13: link parsing, the mute helpers, sw tag, versions). Compile and names OK.

### AI answers get room to finish (2026-10-27, app 1.580.0)

Chris at Bourbon Steak Orange County (screenshot 10-25, relayed by the weekly-draft session): a Help me order
answer stopped mid-sentence ("The Brendel Cabernet ... ($22 for 6oz) is") and the next began "to finish my
earlier thought". Cause, from the code and the API guide: the server routes the judgement tasks to
`claude-sonnet-5-5` and deliberately sends them no thinking setting (only scans and translations get
`between_tools`, see `_thinking_kwargs`), and on Sonnet 5.5 no setting means adaptive thinking at effort high.
Thinking counts against `max_tokens`, so a 700 cap left roughly a hundred words. No call checked
`stop_reason`. Not confirmed from the server log (the Railway connector is still disconnected), but the
code path and the symptom match. By card ("Give answers room"):

- Caps (ceilings, not spend: only tokens used are billed): Help me order 700 to 4000; the spot picker 220
  to 2000; Explain 800/1200 to 4000/6000; estimate_photo 1500 and 700 to 4000 and 3000; estimate_text 700
  to 3000. Server ceiling is 32000.
- `aiAnswerText(json)` / `aiCutShort(json)`: Help me order and Explain read through it; an answer that still
  runs out ends with "(This answer was cut short. Ask again for the rest.)".
- Not done (option offered, not chosen): telling the server to think less (effort medium) on Help me order
  and Explain for faster answers.
- Test `test_ai_room.js` (12; fails on 1.579.0).

### No "menu is ready" bar for a menu you just saved (2026-10-24, app 1.579.0)

Chris at Lakewood Country Club: he waited for a scan (job de0a64f7: done in 10 s, on screen 2 s later,
saved 2.5 min after that, no email or push sent), saved it as Breakfast, then saw the "your menu is ready"
bar for that same menu; tapping it said "Something went wrong". Cause: closing the scan screen refetches
the waiting list, and that list can arrive before the fire-and-forget `collectScanJob` has reached the
server, so the just-saved job came back as ready. The resumed job was done with its result emptied, and
`scanJobToMenu` treated that as a failure.

- `_collectedScanIds` (module Set) + `waitingScansToShow(list)`: anything this app saved, let go or stopped
  is left off the bar, whatever an early list says. `collectScanJob` also fires `mc-scan-collected`, and the
  App drops that job from the bar at once.
- `scanJobAlreadyTaken(job)` (done with no result, or 404 gone): the scan screen shows **Already saved**
  ("...You'll find it with Lakewood Country Club's menus", **Open <place>**, **Done**) instead of the error.
  `ScanMenuFlow` gets `onOpenPlace`.
- Also found: he saw no way to share it with the community because Lakewood is not linked to Google (no
  `google_place_id`), which hides both the "Share your menu?" card and Add to the community. Chris: the club
  is NOT on Google at all, so it can never be linked. Community menus are keyed by Google Place ID, so a place
  Google doesn't list (private clubs, pop-ups) cannot share with the community today; Send to a friend works.
  A card to show the option with a link step was declined; unchanged. A non-Google community key would be a
  server change (not proposed yet).
- Test `test_scan_bar.js` (13; fails on 1.578.0).

### Help me order compares with another saved place (2026-10-23, app 1.578.0)

Chris at Manny's Tex-Mex: "What is the closest thing to the Rico salad at Mi Cocina here?" Help me order
said it couldn't see Mi Cocina, though his saved Mi Cocina menu lists the Rico Salad ($17.45, fajita
chicken, avocado, bacon...) and he logged it in June as "would order again". It only ever saw the open
menu. By card ("Yes, from my places"):

- **`placesMentioned(text, restaurants, menusByRid, allVisits, here)`** (pure): finds saved places the
  question names (full name, name without a branch, or the short name people say: "Manny's" for "Manny's
  Tex-Mex"; accents folded; possessives handled; the place you are at never counts). At most 2 places.
  For each, dishes on its menus or in your visits that share a TELLING word with the question (not a
  generic dish word like "salad", not a word of a place's name): "Rico Salad" and "Rico Wrap", never
  "Mi Cocina Salad". Up to 4, with price, description and your verdict. No dish named: what you ordered
  there, loved first; failing that, up to 20 dish names from its menus.
- **`elsewhereToPrompt(places, hereName)`**: the note in the prompt, capped at 2,400 characters. It
  keeps picks on the open menu and tells the model not to say it cannot see the other place.
- `runAsk` scans the question plus the last 3 questions, so a follow-up still knows the place.
  `MenuDetail` gets `allRestaurants` and `allMenus`. App only: no server change, so it ships while
  Railway is paused. Other members' shared menus are NOT searched (that needs a server release).
- Help: a paragraph in "Help me order". Test `test_elsewhere.js` (20 checks, runs the real functions
  out of index.html in Node; fails on 1.577.0).

### Switching menus visibly changes the page (2026-10-21, app 1.577.0)

Chris on the menu tabs at Zaytinya (Lunch, Breakfast, Breakfast Table): "highlights that menu, but it
doesn't really do anything." It did switch (title and dishes), but the open Help me order box filled the
screen, so the dishes were out of sight and only the title changed. By card ("Show the menu right away"):

- **Help me order is one line** (`ask-compact`: sparkle, "Help me order", "What are you in the mood
  for?", and the group-order line still at its foot) until tapped; `showAsk` also opens it while there is
  a conversation, a typed question or an answer coming. Tapping focuses the question field.
- **A contents line under the tabs** (`menu-contents`, only with more than one menu): "51 dishes:
  Breakfast Classics, Eggs, Full Breakfast and 4 more", ALL-CAPS names via `printedNameCase`, and
  "See the dishes" scrolls to the first section.
- **A new menu, a clean Help me order:** switching menus clears the previous menu's question and
  answers (keyed on `menu.menu_id`), so lunch answers never sit on the breakfast menu.
- Test `test_menu_tabs.py` (6; fails on 1.576.0); `test_1563_ui.py` (the tabs) still passes.

### A price range names its meal, dinner first (2026-10-20, app 1.576.0, backend 0.160.0)

Chris at Zaytinya: "Most dishes $17 to $24", but only the breakfast and lunch menus were saved, and the
range blended every menu. By card: `priceSummary(books, address)` reads each menu's own book; `menuMeal`
classifies by the menu's NAME (breakfast/brunch/lunch/dinner; drinks, wine, bar, dessert, kids, happy
hour = "other"; anything else, e.g. "Menu", "A La Carte", = "main"). Headline: dinner menus if they make a
range, else main menus (no meal in front, as before), else the day menus ("Breakfast and lunch: most
dishes ..."), else everything. "Other" menus never set it while there is food. A line with more than one
menu's range opens (tap) to each menu's own range. Own places pass `books` per menu; Find a place uses the
server's new per-menu `books` (0.160.0), falling back to the blended `price_book` from an older server.
The community menu row (one menu) is unchanged. NOTE: the 0.160.0 push reached GitHub but Railway did not
start a deploy on its own (no webhook); see the Log. Test `test_price_meals.py` (6; 5 fail on 1.575.0).

### Sharing tidied: who already has it, one row per thing, shorter lists (2026-10-20, app 1.575.0)

Chris sent his COTE visit at dinner (11 friends) and again at 7 AM (9 of them): one shared record (the
0.154.0 fix held), but 9 friends got it twice, emails too, and nothing in the picker said so. He also
asked whether this was the best way to organize Sharing, and how to see that Kristin joined. By card:

- **Picker** (visit and place): `useSentBefore(cfg, open, kind, key)` reads the Sent list when the picker
  opens and marks friends who already have it ("Sent 15 h ago"); `SentBeforeNote` says how many;
  `PickAllRow` (new `sentBefore` prop) becomes "Select everyone who doesn't have it" and merges into the
  current picks. Keyed like `_share_subject_key`: visit = shared record id, place = Google place id.
- **Sent** (`groupSent`): one row per kind + subject_key (else title), newest first; "sent twice/N times",
  everyone once, both send times when opened, Remove takes every row; "Kris was there too" from
  `sharedVisitOthers(sv)` (people who JOINED, which they chose to tell you). Whether a friend SAVED
  something stays unshown: that read receipt was declined 2026-10-13. `SENT_LIST_SHOWN` 20 to 5.
- **Replies:** unread first, five, then "Show all N".
- Tests: `test_sharing_ui.py` (10; all fail on 1.574.0). Collections and group invites keep the old picker.

### The weekly issue without email: a Home card and a notification (2026-10-20, app 1.574.0, backend 0.159.0)

Owen never saw the first issue: delivered (his work address accepted it) and then held by his
company's filter, not even in Junk. Chris chose by card that the weekly news must not depend on email.

- **Home card** `NewsIssueCard` (everyone): "From the Captain's Table / The latest issue is out", with the issue's date,
  **Read it** opens `/news/<issue>.html` in the archive view; ✕ dismisses. Shown for the latest SENT issue
  only (`GET /api/news/latest`: newest `news_sends` row with `finished_at`; a published issue waiting for
  Sunday is never shown early), for 8 days, until read or dismissed (`mc_news_seen` in localStorage).
  **It is a lookup (1.584.2, Chris: "It really should be a lookup"):** it asks again whenever the app comes
  to the front and after the owner sends (`newsTick`). It used to ask once per app open, so on Nov 8 Chris
  sent that issue, went back to Home and still saw "This week's issue is out ... November 1". 1.584.1 tried
  a Sunday calendar rule first; it did not fix the stale answer and was removed.
  NOTE: on release day this showed the first issue (2026-10-14, sent 2026-10-19) to everyone until 2026-10-27.
- **Notification:** after `admin_updates_send` finishes, `_safe_push` to the SAME recipients (opt-outs
  excluded, so the Settings switch covers it): title "From the Captain's Table", body the subject, tap
  opens `?open=news&issue=<date>` (`_push_open_url`, date-only). The app opens that issue (link and push).
- Tests: `test_news_card.py` (11; fails on 0.158.0 / 1.573.0).

### The weekly email switch; DMARC enforced (2026-10-20, app 1.573.0, backend 0.158.0)

Chris asked whether unsubscribing was all or nothing. It never was: the link (and mail apps' one-click
button) only adds the person to `update_email_optouts`, which stops the weekly email and nothing else.
He then asked for a way back that doesn't need the old email's link: **Settings, Email, "Weekly update
email"** (`WeeklyEmailSetting`), backed by `GET/POST /api/updates/subscription` (signed-in person's own
row only; 401 signed out). Hidden when the server can't say; reverts and says so if a save fails.
Tests: `test_weekly_switch.py` (server 4 + app 4; fails on 0.157.0 / 1.572.0).

**DMARC (same day, Chris's yes by card, then "ok let's enforce"):** `_dmarc.menucaptain.com` at Porkbun
is now `v=DMARC1; p=quarantine; rua=mailto:support@menucaptain.com` (was `p=none;` with no reports).
Checked first: a real Resend email in Chris's Gmail showed dkim=pass (d=menucaptain.com, s=resend),
spf=pass (send.menucaptain.com), dmarc=pass; Resend is the only sender (Chris replies to support@ from his
own gmail.com, no "send as"). Why: work addresses miss MenuCaptain mail (Owen's newsletter; earlier the
sign-up verification emails), all accepted (23/23 delivered, 0 bounced) and then held by company filters;
enforcement raises trust, it guarantees nothing. Reports land in Chris's Gmail via the support@ forward:
read them around 2026-11-03. Undo: set `p=none` on that record.

### A menu scan survives a weak signal (2026-10-19, app 1.572.0, backend 0.157.0)

Chris at COTE (Miami), one bar of signal: four photos in ONE `POST /api/scan-jobs` (about 2 MB) ran 193 s,
then Safari gave up ("Load failed"; Railway logged a 499) and the server never saw them; the only way on was
to start again. He chose by card: send the photos one at a time and finish by itself when signal returns.

- **App:** `runOcr` now saves the scan FIRST (`pendingScanCreate`: the photos in IndexedDB under
  `pending-scan:<id>` in the existing `dininglog/photos` store, a small list in localStorage
  `mc_pending_scans` for the bar), then `sendPendingScan` uploads each photo through the ordinary
  `POST /api/photos` to `photos/scan-staging/<id>/<n>.jpg` (90 s timeout each, `fetchWithin`), marks it
  sent, and finally starts the job with `startScanJob(..., staged)`, which swaps each image block for
  `{"source":{"type":"staged","path":...}}` (`stageScanBody`). One send per scan at a time
  (`_scanSending`). No answer, 401/408/409/429/5xx = wait and retry; a 409 (a copy went missing) re-sends
  them all; anything else is shown and the scan is dropped (with its sent copies deleted). Phase
  "waiting" on the scan screen ("Waiting for signal", Done for now / Try now / Stop this scan) and an
  amber bar at the top of the app ("... is waiting for signal (1 of 2 photos sent)", Try now, ✕ with a
  confirm). App-level `resendPendingScans`: at launch, on `online`, on coming to the front, and every
  30 s ONLY while one waits and the app is on screen (a web page on an iPhone cannot send anything while
  closed; the copy says "as soon as MenuCaptain has signal: leave it open, or open it again later").
  Leaving while photos send no longer sets the "interrupted" marker (`SCAN_INFLIGHT_KEY`).
- **Server 0.157.0:** `_scan_resolve_staged` reads each staged photo back from the caller's own
  `photos/scan-staging/` folder (anything else 400; `..` and `//` refused; missing 409) and inlines it
  before the kind checks, so the rest of the job is unchanged; `_scan_delete_staged` removes the copies
  once the job has started. Old apps (photos inline) are untouched.
- Known gap: copies sent ahead for a scan that is never started and never stopped (the phone lost for
  good) stay in that person's storage folder; small, and stopping the scan deletes them.
- Tests: `test_staged_backend.py` (12; fails on 0.156.0), `test_staged_ui.py` (12; fails on 1.571.0:
  good signal, weak signal with 1 of 2 through, reopen finishes it without re-sending, stop deletes).

### Notifications for the Home Screen app; emails say where it waits (2026-10-19, app 1.571.0, backend 0.155.0 and 0.156.0)

Chris: "When I click on her link in the email ... it's just going to Safari. should've go to the actual
app that I have linked to the home screen". On iOS a link NEVER opens a Home Screen web app; Apple hands
it to Safari, which has its own sign-in. No page or email can change that. Chris chose by card: (2) the
email wording now, and (1) notifications, because tapping a notification DOES open the Home Screen app
(iOS 16.4+, once allowed there). The store app's universal links are the long-term answer.

- **Emails (0.155.0):** `_email_shell(where=...)`: a tinted panel "On your phone? Open MenuCaptain from
  your Home Screen. It's waiting under You, then Sharing." comes BEFORE the button, which becomes an
  outlined backup with the browser caveat; the plain-text copy says it too. `WHERE_SHARING` (shared,
  joined, replies), `WHERE_FRIENDS` (requests, accepted), `WHERE_CHAT` (help-chat replies),
  `WHERE_SCAN` (menu ready). Emails with no direction are unchanged. The instruction-only email of
  2026-10-11 stays dead: there is always a button. Test `test_email_where.py` (7 fail on 0.154.0).
- **Notifications (0.156.0):** standard Web Push with NO new dependency: RFC 8291 encryption with
  `cryptography` (matches the RFC's Appendix A example byte for byte) and VAPID signed with `pyjwt`.
  The VAPID key is DERIVED from `SUPABASE_SERVICE_ROLE_KEY` by HKDF (the unsubscribe/photo-link
  pattern): no person handles it, it survives restarts, and rotating the secret rotates it (the app
  re-subscribes on its next launch when `/api/push/web-key` changes; dead subscriptions answer 404/410
  and are deleted). SSRF guard: `/api/push/register` with platform `web` accepts only a well-formed
  subscription on `WEB_PUSH_HOSTS` (web.push.apple.com, fcm.googleapis.com, Mozilla, Microsoft), stored
  canonical so one device is one row. A tap opens the same `?open=` links as the emails
  (`_push_open_url`). Native tokens stay inert. The `device_tokens` table the code had expected since
  the native-push groundwork had NEVER been created: migration `device_tokens_for_notifications`
  (Chris's yes; RLS on, no policies, anon/authenticated revoked, service_role granted, cascade on user
  delete; `sql/device_tokens.sql`). Test `test_webpush.py` (21 checks).
- **App (1.571.0):** Settings, **Notifications**, "On this device" switch (`NotificationsSetting`):
  asks only from a tap, subscribes with the server's key, registers; off unsubscribes and unregisters.
  An iPhone Safari tab is told to add the app to the Home Screen; a denied permission says where to
  allow it. Hidden in the store build (`IS_NATIVE`). Each launch `pushRefresh` re-registers silently,
  never asks. `sw.js` shows the notification and, on a tap, focuses an open window and posts
  `mc-open` (the app follows only same-origin paths) or opens a new one. `swReady` times out so a
  missing worker never hangs Settings. Test `test_push_ui.py` (11 checks; headless Chromium answers
  "denied", so permission and the push service are stood in for).
- NOT yet tested on a real iPhone: Chris to turn it on in the Home Screen app and have a friend share.

### One meal, one shared record (2026-10-19, app 1.570.0, backend 0.154.0)

Chris: "she joined my visit but not sure what i am supposed to see". Kristin joined his Jaya at The
Setai visit and nothing showed. Cause: he had shared the visit three times in one minute and each
share opened its OWN `shared_visits` record (the share screens send `visit.sv`, and a screen still
holding the visit as it was before the first share sends none). She joined the first record; his
visit pointed at the third. 8 visits had duplicates (46 records for 35 visits).

- **Server:** `POST /api/shared-visits` reuses the record the caller's visit is already on
  (`_sv_existing_for`, matched on the caller's own membership, so a friend who joined and later
  shares their own visit of the meal lands on it too). New column `shared_visits.merged_into`:
  `_sv_row` follows it, so old links, inbox rows and invitations land on the live record; join and
  patch then use the live id. `/mine` lists live records only, each with `aliases` (the ids merged
  into it); `/shares/activity` counts a merged id under its live record (`ck()`).
- **Merge (Chris's yes by card):** migration `shared_visits_merge_duplicates`, the same SQL as
  `dining-captain-backend/sql/shared_visits_merge.sql`. The live record is the one the opener's visit
  points at, else most members, else oldest. Members and any photo only a duplicate had move across,
  replies (`share_replies.subject_key`) follow; the duplicate keeps its row as a pointer. Result: 11
  records merged, 0 visits still split, memberships 51 to 40 (13 off duplicates, 2 friends moved).
  Rehearsed first on Docker `postgres:16` (`sv_merge_test.sql`, including a second run changing
  nothing). `shares.payload.sv`, `share_log` and `share_events` were NOT rewritten: the alias
  handles them, and diary rows (`visits.data`) were not touched (the app re-points `sv` itself).
- **App:** the shared-visit cache files a record under its aliases too; the sync re-points a visit
  whose `sv` is an alias; ONE sync at a time (`_svSyncing`), because launching from the email
  started two and copied a friend's photo twice (caught by the test). "Joined your visit" now opens
  the VISIT: email and push go to `?open=visit&sv=<id>` (parked across sign-in like the others),
  the Sharing row has **See the visit** (returns to Sharing), and the edit screen shows "Shared visit
  with ...". No visit of that meal on the phone: Sharing, as before.
- Tests: `test_sv_backend.py` (8 fail on 0.153.0, all pass) and `test_sv_ui.py` (8 fail on 1.569.0,
  all 11 pass). The companion kit (Kristin's copy) has the same bug: tell Chris, never edit it from
  here.

### Link scans: the database refused them; fixed, and the app now falls back (2026-10-19, app 1.569.0)

Found while refreshing the companion kit's schema: `scan_jobs` has `scan_jobs_kind_check` allowing
only 'pages' and 'single', but backend 0.151.0 (2026-10-18) inserts kind 'link'. Every link scan would
have failed with a 500 from the insert, and the app (1.564.0) showed the error instead of reading the
link the old way. The Railway log showed no link job had been tried yet, so nobody hit it. Chris
approved the fix by card: migration `scan_jobs_allow_link` widens the check to
('pages','single','link') (verified with `pg_get_constraintdef`). App: `startLinkJob` now returns null
on any 5xx, so a server fault falls back to `readUrlOnPhone` instead of dead-ending
(`test_link_jobs_ui.py` check 12; fails on 1.568.0). LESSON: a new value written to a column needs a
look at that column's CHECK constraints (`select pg_get_constraintdef(oid) from pg_constraint where
conrelid = 'public.<table>'::regclass`), the same way a new table needs its grant.

Also 2026-10-19: the first newsletter went out 2026-10-19 02:43 UTC (23 sent, 0 failed, `news_sends`)
with "Dear Captain,". The greeting change and "[Preview v10]" came AFTER that, by mistake; the archive
copy was reverted to exactly what was sent (commit "Revert First issue v10"). "Dear friends," starts
with the 2026-10-25 issue.

### Price discovery: what a place costs, before you go (2026-10-19, app 1.568.0, backend 0.153.0)

Chris: most menus online don't show prices, "and I think our community will establish price discovery
for potential diners, and I think that can be a real feature to make known". Measured first (Supabase,
aggregates, 2026-10-19): 90.6% of 11,331 dishes across 155 shared community menus carry a price;
91.8% of 16,961 dishes on 274 photographed menus. "Websites rarely show prices" is NOT measured
(only 2 menus still say "web": see the fix below). He chose by card all three, in order.

**1. A menu remembers how it was captured.** New menus saved `source:"photo_ocr"` even when they came
from a link (only a Refresh kept "web"), so old data can't tell a website from a photo. Every save
path (Replace, one menu, customize, split) now writes `source: result.source || "photo_ocr"` and a new
`taken: "web" | "photo"`. A community share sends `captured_date` and `taken`; the server's
`_sanitize_shared_menu` keeps exactly those two (validated) beside the public sections.

**2. The app shows it.** `PriceLine` renders "Most dishes $40 to $82 · from a diner's photo, Oct 18"
(or "from your photo", "from their website", "shared", "prices as of"). The rule
(`priceRangeOfBook`): the 25th to 75th percentile of food prices, rounded; `isPriceLeftOutSection`
drops drinks, sides, extras, add-ons, sauces, kids (ten $17 sides made Milos read "$17 to $51");
`dishPriceValue` skips market price ("MP+20"), add-ons ("Additional $10", "+$8") and size grids
("30g 218"); fewer than 6 prices say nothing. Currency: `menuCurrency`, then a US street address
("FL 33139") means USD, then a printed "$" is kept. Shown on your own place (under the cuisine line,
from your menus), on each shared menu in "Menus shared here" (and so on "You're all set"), and on Find
a place results via the new `POST /api/community/prices` (max 25 Google place ids; freshest copy per
menu, hidden and blocked copies skipped; returns `price_book` = section names and printed price
strings only, `as_of`, `taken`). The community list also returns `price_book`, `captured_date`,
`taken`. Server hands over strings; the rule lives once, in the app.

**3. Said out loud.** welcome.html gets a card "Real prices, before you go" (no unmeasured claim
about websites). The Oct 25 newsletter leads with it (next-issue-notes).

Tests: `test_price_range.js` (7: skipped strings, left-out and kept sections, Milos $40 to $82 from
24 prices, nothing below 6, drinks-only, unpriced); `test_prices_backend.py` (7: date and how kept,
nothing private, odd values dropped, price book, freshest copy per menu, newest date and "photo",
hidden/blocked skipped; fails on 0.152.0); `test_prices_ui.py` (4: your place, a shared menu, a search
result, nothing without prices; fails on 1.567.0).

### Saving photos apart is for two restaurants only (2026-10-19, app 1.567.0)

Chris, the evening after 1.566.0: "Can we only do the split if there's two different Google places? I
mean, this is a rare deal, so I don't wanna make a big deal of it". So: the offer appears only when the
photos print two or more different restaurant names (as before), the by-hand "Photos from more than one
menu?" link and the manual mode ("Menu 1/2", "+ Another menu", `fromNames`, `addSplitGroup`) are gone,
and Save needs a different place for each restaurant (`splitPlaceKey`, `splitPlacesDistinct`: two
groups at one place show "Choose a different place for each restaurant" and Save stays off). Two
menus of ONE place stay with "Customize each section". Copy now says "Save each restaurant to its own
place" and "These photos come from two restaurants: Japón and Jaya." If dismissed with "Keep as one
menu", one line brings it back ("These photos name Japón and Jaya. Save each to its own place"). The
guide paragraph is now "Two restaurants in one scan". `test_split_scan_ui.py` (7): one place for both
refused, no offer at all for one restaurant without names; 3 fail on 1.566.0.

### Photos from two menus are saved apart, each to its own place (2026-10-18, app 1.566.0)

At The Setai Chris was handed Japón's and Jaya's menus together and scanned all eight photos at
once. Pages merge by section name (`mergeMenuPages`), so both menus' "Signatures", "Raw", "Salads",
"Caviar" and sides blended into single sections that "Customize each section" could not separate.
He approved by card ("Yes, build it"), and chose two places for the two restaurants.

**How.** `scanPagesToMenu` now keeps each photo's own reading on the result as `_pages` (a JSON copy
taken before the merge, which moves and updates items in place). `suggestPageGroups(pages)` groups
photos by the printed `restaurant_name` when two or more different names appear; an unnamed photo
joins the last named group before it (first group if none). On review (new scans only, not a Refresh)
a `split-card` shows each photo (thumbnail, or its number on a resumed scan) with `pageSummary` and
one chip per group, then per group a **Save to** select (`main` = the place above, `rest:<id>`, or
`new` = a new place named after the group, `printedNameCase`, since `toTitleCase` breaks at accents)
and a **Menu name** (Main by default when the groups came from printed names, since each is that
place's menu). `guessGroupDest` sends a group to the place above when its name is in that place's
name, else to a saved place of that name, else the first group to the place above and the rest to a
new place. Without printed names it is offered, not assumed ("Photos from more than one menu? Save
them separately"; two groups, "+ Another menu" up to four). The preview shows each menu separately.
`saveSplit` builds `buildGroupMenu(pages, idxs)` per group (the same merge, on that group's photos),
reuses a same-named menu's id when the duplicate choice is Replace, carries each group's printed
story to its own place, and calls `onSave` ONCE with `opts.extra` for the other places: the App
applies them in the same commit (a second onSave would start from stale menus and undo the first).
Toast: "2 menus saved to 2 places". Only for photos read page by page (2 to 8); the single-request
fallback has no per-photo reading.

Tests: `test_split_scan_ui.py` (7: offered with both names, separate Signatures, a no-name photo
moved by chip, Japón to the place above and Jaya to a new place, each with exactly its own dishes;
with no names it is offered not assumed; two menus at one place) fails on 1.565.0; the 1.563 to 1.565
suites still pass.

### The weekly newsletter: drafted on a schedule, a Home card when it's ready, sent once for good (2026-10-18, app 1.565.0, backend 0.152.0)

Chris: "how do I know when a newsletter/app update is ready to go out every week". Nothing told him:
a draft reached his Gmail only when this session made one. He chose by card: **Sunday** sends (it had
been Thursday), and **both** signals.

**The rhythm.** Wednesday 8 AM Central a scheduled task on the PC (`menucaptain-weekly-draft` in the
desktop app's Scheduled tasks; runs while the app is open, or at its next launch) drafts the coming
Sunday's issue from the MenuCaptain Log and `next-issue-notes.md`, builds it with `make_update.py`
(no `--publish`, so it writes only to `MenuCaptain Updates\out`) and emails "[Preview v1]" to Chris's
Gmail. It never touches the three repos (single writer). Chris replies with changes or approval; this
session revises, then publishes (`--publish`, commit, push) only after his yes. Once published, his
Home shows the card; he taps Send it on Sunday.

**Home card (`IssueReadyCard`).** Owner only, at the top of Home, while the newest published issue
(`news/latest.txt`) is unsent: "From the Captain's Table / This week's issue is ready to send", the
subject, **Read it** (opens that issue's web copy in `NewsArchiveView`, which now takes `url`) and
**Send it** (overlay `newsSend` with the same `UpdateEmailCard` as Settings, so there is one way to
send). Asks once per app open with mode "status"; Back from the send screen bumps `newsTick` and asks
again. Silent on any failure. `NEWS_SITE` constant added.

**Sent stays sent (backend 0.152.0).** `_news_sent_issues` was memory only, so every restart (every
deploy) forgot what had gone out: the "already sent" guard could let an issue go twice. New table
`news_sends` (issue primary key, started_at, finished_at, recipients, sent, failed; RLS on, no
policies, revoked from anon and authenticated, granted to service_role; Chris approved by card).
`_news_claim` inserts the row BEFORE the first email (a duplicate key means already sent); a send
that dies part way keeps its row and is never repeated by itself; the tally is written at the end.
Fail-safe: if the table can't be read or written, nothing is sent (503). Mode "status" reads one row
and lists nobody. `count` reads `already_sent` from the table.

Tests: `test_news_sends.py` (8, real endpoint code against a stand-in table: a send recorded, still
sent after a restart, a second send refused after a restart, database down sends nothing, two sends
at once) fails on 0.151.0 and passes on 0.152.0; `test_issue_card_ui.py` (6: card with subject, Read
it, Send it, gone after sending, nobody else sees it or asks, quiet on server trouble) fails on 1.564.0.

As of 2026-10-18 the first issue (2026-10-14, v9, live on menucaptain.com/news/ and identical to the
approved build) has NOT been sent: the server log shows only the 10-14 preview.

### Menus from a link are read on the server, so you can leave (2026-10-18, app 1.564.0, backend 0.151.0)

Chris asked whether reading a menu by link could also let him walk away (it kept him in the app on
a big page) and approved it by card ("Yes, build it"). A link now becomes a scan job, like photos.

**App.** `textMenuPromptHead()` is the text-menu prompt up to "MENU PAGE TEXT:\n", extracted from
`digitizeMenuFromText` (proved byte-identical, 3,078 characters, by `cmp_prompt.js`), and
`parseTextMenuReply(text)` is its reply parser; both paths use them. `startLinkJob(cfg, url, extra)`
posts `{kind:"link", url, prompt_head, max_tokens:16000, place_name, meta}` and returns null on 404/405
or a 400 "Unknown kind" (an older server), when `runUrl` falls back to `readUrlOnPhone(u)` (the old
body, unchanged). `scanJobToMenu` sends `kind:"link"` results to `linkJobToMenu`: parse each part,
`_mergeMenus`, `attachWebImages`, source "web", `source_url`, title as the fallback name.
`{needs_phone}` (a PDF of pictures) makes the poll let the job go and call `readUrlOnPhone(final_url)`.
`acceptScan` keeps a set `source`, so a Refresh from a link stays "web" (a new menu still saves as
"photo_ocr", as it always has). The working screen has a brief "Opening the page" phase
(`phase === "opening"`), then the usual "You don't have to wait here".

**Server 0.151.0.** `_menu_fetch_core(url, user_id)` is the page reader behind `/api/menu/fetch_text`,
shared with jobs. `ScanJobCreate` gains `url` and `prompt_head`; kind "link" needs a web address and a
prompt ending in "MENU PAGE TEXT". `_link_digest` mirrors the app: one request up to
`LINK_TEXT_ONE_PASS = 20000` characters, halves together beyond that (`_menu_split_point`, the app's
`_menuSplitPoint`), a part that stops at max_tokens split again, `_LinkTooBig` when it can't be.
`_link_unusable(parts)` fails a page with no dishes or unparseable replies in the app's own words, so
no "ready" email goes out for a failure; a `needs_phone` result sends no email either. A failed fetch
logs its diag. One `record_usage` per job, so a whole link counts as one scan (the phone path counted
each part).

Tests: `test_link_jobs_ui.py` (11: job body, walk-away screen, nothing read on the phone meanwhile,
two parts merged on review and save, the job let go, a Refresh staying "web", a picture PDF falling
back to the phone, an older server falling back) fails on 1.563.0 and passes on 1.564.0;
`test_link_digest.py` (10: one request for a small page, four in-order parts for 45k, re-split on
the ceiling, the too-big message, split points identical to the app's via node, the no-menu and
bad-JSON messages).

### The menu page says where you are; chat + Settings on every page; Recent on Places; menu chips when moving (2026-10-18, app 1.563.0)

**Menu page heading.** Chris: "I still get confused that I'm on a menu ... is there a better way to
have people visually lock in". He chose (by card, "Yes, all three"): a gold overline
"MENU · {place}" with the menu's own name large beneath (still the rename control); the place's
menus as pill tabs, current one lit, one-tap switching (`menuTabs` + `onSwitchMenu` from the App,
which re-opens `menuDetail` with the other `menuId`; hidden with one menu); and the six tools
(Share, Refresh, Rename, Split, Move into another menu, Delete) behind ••• (`toolsOpen`, a
`.menu-tools` list that sets the same states the old row did). Translate / Show English stays in
the meta row with "Captured {date}". The `.menu-head` place card (his 2026-10-03 pick) and the
action row are gone; the comments say why.

**Two-row top bar (`.ovhead.tworow`).** When chat + Settings joined the place page its top bar
held six icons and cut long names to a few letters. Chris chose (by card) two rows: Back and the
icons on top, the name large and full width beneath. The menu page uses the same layout, since in
one row its overline cut "ESTIATORIO MILOS MIAMI BEACH" to "ESTIATORIO T…".

**Chat + Settings on every browsing page.** Chris: "we should have access to the settings and chat
support icons on every page". The tabs had them; pages opened from them did not. `NavCtx`
(React context from the App: `onChat`, `chatDot`, `onSettings`, `pendingReqs`) feeds `NavIcons`,
which `HomeBtn` now renders before Home, so all 19 pages with a Home button gain both with no new
props. Find a place, Near me, Dining companions and a collection (Back but no Home) add
`<span className="nav-cluster"><NavIcons /></span>`. Forms and editors (no Home button) get
neither: a tap away would lose typing. Chat opened from a page carries `returnTo` and closing it
returns there (`openChatFrom`); Settings closes the page and opens the Settings tab.

**Recent on Places.** Chris chose (by card) "Latest activity", "list them once": the three places
whose latest of `added_date`, latest visit `date`, or any menu `last_updated`/`captured_date` is
newest, under "Recent", then "Everything else" in the chosen order without them. Hidden while
searching, under Loved, and below 7 places; filters apply. `RestaurantsView` now takes `menus`.

**Menu chips when moving sections.** Chris: "do we want to have a drop down here for existing menus,
plus be able to type". `MenuTargetChips` shows the place's other menus in the per-section move
panel (MenuView gets `moveTargets`) and in Split; a tap fills the name box, and the button reads
"Move into {menu}" when the name matches one. `splitMenuSections` already merges on a matching
name, so the chips are a shortcut, not a second path.

**Update email.** The second button was "Who gets it?"; Chris couldn't tell it was the way to send.
Now **Send to everyone** (it still shows the count and subject first, then **Send to N people**
and a confirm), and the card's line says so.

Playwright (`test_1563_ui.py`, 19 checks): on 1.562.0 Recent, the overline and the place-page icons
fail; on 1.563.0 all pass, including tab switching, the ••• list, a chip moving "Lunch Specials"
into Lunch, chat returning to the menu, and Settings opening from a page.

### Group order inside Help me order; the menu reader stays on the right branch (2026-10-18, app 1.562.0, backend 0.150.0)

**Group order.** Chris: the stand-alone Group order button between Explain the menu and the search
box "looks a little out of place". He chose (by card) a quiet line at the foot of the Help me order
card: "Ordering together? Start a group order" (or "Resume your group order · N in"), the
`variant="line"` form of `GroupOrderButton`. MenuDetail passes `noGroupOrder` to MenuView so the old
button no longer shows there; other MenuView uses are unchanged. Guide updated. Playwright: on 1.561.0
no line and a stray button; on 1.562.0 the line is in the card, the button is gone, and it opens the
host.

**Wrong-branch menus (backend 0.150.0).** Chris added Estiatorio Milos Miami from its menu page and
found eleven desserts that are on no Miami menu. Server log: three times the thin-page step
followed `/location/miami/menu/ -> /location/montreal/menu` (Milos prints no prices, so the page
looked thin, and the location picker offered Montreal as the best menu link). "CHESSE CAKE", the
typo in his menu, is only on Montreal's page. New `_is_other_branch(base, cand)` drops same-site
links that differ from the current page at an inner path segment (a location), inside
`_find_menu_candidates`, so every follow step obeys it. Proved on the saved Milos page: 0.149.0 would
follow Montreal, 0.150.0 follows nothing and reads Miami's own page. Seven rule cases pass
(/restaurant/about -> /restaurant/menu and /menus/dinner -> /menus/lunch still followed). Chris's
Milos menus added on 2026-10-18 hold Montreal's dishes and need re-adding.

The menu-reading screen's line lost its semicolon (Chris: no semicolons).

### Every newsletter issue, from a row on You (2026-10-18, app 1.561.0)

Chris: "Where do they see access to prior feature and fix emails as well as featured restaurants?"
He chose a row on You, plus links at the foot of the email. `NewsArchiveView` (overlay
`newsArchive`) frames the public archive `https://menucaptain.com/news/` (absolute, so the native
apps, which do not bundle news/, show the same page) rather than keeping copies in the app. You's
row: "From the Captain's Table: every issue of our newsletter". The archive and web copies are
written by `make_update.py --publish` (news/index.html and news/<date>.html, new today); in a web
copy, every link except the newsletter's own pages opens outside the frame (target=_blank), so an
add-a-friend link never opens the app inside the app. The email gains a visible "Read every issue"
link under its button, beside the footer's "Read past issues". Featured restaurants (Chris, by
card): a "New at the Table" section inside the weekly email from the 2026-10-22 issue, 1 to 3
places he picks, from menus he shared until more diners share. Playwright: on 1.560.0 no row; on
1.561.0 the row opens the framed archive listing the first issue, and Back closes it.

### Collections on You and in the + menu (2026-10-18, app 1.560.0)

Chris, reviewing the newsletter: Collections "seemed a little obfuscated in my app history tab". He
chose (by card) a Collections row on You plus Start a collection in the + menu. New
`CollectionsListView` (overlay `collections`): a short line on what they are, Start a collection, and
every collection as a row (cover, name, dates and meal count). You's row counts them
(`collectionsCount`). The + menu gains `collectionNew` (the sheet maps straight to overlay types).
Opening a collection or starting one from the list carries `returnTo:{type:"collections"}`, so Back
returns there; deleting one returns there too. History keeps its strip. Guide's Collections
paragraph now starts from the + button and You. Playwright: on 1.559.0 neither the You row nor the
menu item existed; on 1.560.0, 6 checks pass (row, count, list, Back, menu item, form opens).

Promo inventory: the Collections card says where they live, and a new "Finding a place" group
(Already at the restaurant, Find places near me, Find a place, Can't decide?) closes the gap the
video session reported on 2026-10-17: Discovery had no entries.

### The split summary opens at the top (2026-10-18, app 1.559.0)

Found filming: "See the split summary" sits at the foot of the long Split a check form, and
`setStep("result")` swapped the content but kept `.ovbody`'s scroll, so the summary opened with the
first people above the fold. The split overlay now resets its own `.ovbody` to the top on every
`step` change (a `useEffect` on step with a rAF, scoped by `splitRootRef`), the same reset the app
does when any overlay opens. Covers Back and Edit too. Playwright at 393x852: on 1.558.0 the
summary opened at scrollTop 207 after a form scrolled to 1097; on 1.559.0 it opens at 0.

### A tip added after scanning a check goes on top of its total (2026-10-17, app 1.558.0)

Found by the video session filming Split the check on the demo account: scan a check (items 210.00,
tax 17.33, total 227.33), add a 20% tip, and the Total stayed 227.33, "Splitting $227.33", with
"Tax & tip" showing the tax alone. The scan fills `rtotal`, and a filled `rtotal` is the hard-coded
override, so the tip vanished into it (a "Use $X instead" card offered the right figure, but only
if noticed). Most itemized checks are printed before the tip, so shares came out too low.

New `scanAnchor` state ({tipCents} = the tip the scanned check already held, auto-gratuity
included): while set, the split total is printed total + (current tip - scanned tip). So a tip
typed after the scan goes on top, and changing a scanned tip moves the total by the difference.
Typing into Total (or "Use $X instead", Start over, Enter by hand) clears it, and a typed Total is
hard-coded as before. Saved in the split's inputs, so a reopened split keeps the rule; splits saved
before 1.558.0 have no anchor and behave as they did. The double-scan guard compares items with the
PRINTED total, not the tipped one. A line under Total says "The check's $227.33, plus your $42.00
tip." Guide updated. Playwright with a stubbed receipt reply: on 1.557.0, 4 of 6 checks failed
(total stuck at 227.33 for 20% and for $45); on 1.558.0 all 6 pass (269.33, 272.33, typed 300
stays).

Also from the same report: the place rating line said "service a third"; the code weighs it 0.3,
so it now says "food counts half, service 30%, atmosphere 20%", matching the guide.

### Android: system bars match the app; native images; plain sign-in note (2026-10-17, app 1.557.0)

The video session's emulator run of the 1.555.0 debug APK (Android 15) found a GREY status bar
over the dark app. `android/app/src/main/res/values/styles.xml` (native repo) now sets
`android:statusBarColor` and `android:navigationBarColor` to #1b1714 with light icons
(`windowLightStatusBar` / `windowLightNavigationBar` false, via `tools:targetApi`), on the app theme
and the launch theme. All five app themes are near-black, so one colour suits them; the road not
taken was @capacitor/status-bar to follow the theme exactly. targetSdk is 34, so Android 15's
forced edge-to-edge (targetSdk 35) does not apply yet; revisit when targetSdk moves to 35.
Verified on the Pixel_8 emulator: both bars sample #1b1714.

Found on the same screen: **the native apps never had the app's images.** `build.js` copied fonts
but not `helm.png` (broken image beside "MenuCaptain" on Home), `spin-wheel.png` or
`spin-sunset.jpeg` (the Can't decide wheel). Step 7 of build.js now scans index.html for local image
paths, copies each into www/, and STOPS the build if one is missing (proved by hiding helm.png:
exit 1, "BUILD STOPPED"). Verified on the emulator: the helm shows.

Sign-in screen: "Your sign-in is stored only in this browser (localStorage on this device)" said
"browser" inside the native apps and used a programmer's word; now "Your sign-in stays on this
device and is used only to reach your MenuCaptain account."

Note: the Pixel_8 emulator on this PC is signed in to the owner's real account; sign out before
filming anything there.

### The display name example says "Alex R" (2026-10-17, app 1.556.0)

Chris, making the video demo account: the display name field's example read "e.g. Chris G", the
founder's own name, on every new user's sign-up screen. Both places (Pick a username, and the
profile editor) now say "e.g. Alex R", the demo account's invented name.

**Video demo account (2026-10-17, Chris approved by card).** An account for the video studio: Pro through a one-use comp code until 2027-06-30, update emails off, places added by hand (so they never reach the shared menu pool), seeded on 1.557.0 with invented Dallas places by the Demo Account Seed script, which refuses any other account. Its address, user id and the automation browser profile are in the private log (MenuCaptain Log, 2026-12-05l); moved out of this public file on 2026-12-05.

### Calorie estimates on the visit form are a Settings switch (2026-10-17, app 1.555.0)

Chris asked whether the log visit page needs calorie estimates. An aggregate count (no rows read):
143 visits across 9 accounts, 10 with an estimate, all the owner's; no other account has ever used
it, while it put two buttons under every dish and a whole Nutrition section on the busiest form.
Original intent (the June 3 app): "a rough idea of the calories on your plate", a memory, never a
budget; the visit side is the one that knows your portion (plate photo, shared-dish scaling), totals
the meal and writes estimates back onto the menu item. Chris, after the merits: "Make it a toggle".

`caloriesWhenLogging(visits)`: localStorage `mc_calories_when_logging` "1"/"0"; with no choice
made it is ON when `usedCalorieEstimates(visits)` (any visit or dish with an estimate) and OFF
otherwise, so nobody who uses it loses it. Settings, new group **Logging a visit**, row **Calorie
estimates** with the app's first switch (`.mc-switch`, `role="switch"`). Off hides the per-dish
estimate controls, `DishTotal` and the whole-plate Nutrition section; saved estimates are never
touched and History still shows them. Menu calorie tools are unchanged. Kept per device on purpose:
no server change, and the data-derived default carries an existing user to a new phone. Guide gains
**Calories when logging.**; welcome.html's calorie card now says the menu estimates before you order
and one switch lets you estimate your plate. Playwright: 7 checks (default off, default on for a
user with an estimate, switch shown and toggles, form follows, saved estimate intact); on 1.554.0
the default-off check failed and the switch did not exist.

### Cancel on Edit place returns to the place (2026-10-16, app 1.554.0)

Chris: "When i am in a place page and choose edit but then cancel it takes me home instead of back
to place page". The place form's `onClose` cleared the overlay, which shows whatever tab sits
underneath, usually Home. Edit place (and the enrich path) now open with
`returnTo:{type:"restaurant", id}`, and the form's Cancel goes to `overlay.returnTo || null`, the
same pattern as logging a visit from a place. Add place carries no returnTo, so its Cancel still
leaves you where you were. Save already landed on the place. Playwright: on 1.553.0 Cancel left the
place page; on 1.554.0 Cancel and Save both return to it.

### Section headings without their quote marks (2026-10-16, app 1.553.0)

Chris, on a tapas bar's menu: "Why are some in "" quotes". The restaurant printed some headings in
quotes ("Montaditos", "Tapas", "Flautas") and the scan copied them, so they sat beside Charcuterie
without. New `sectionHeading(name)` drops ONE matching pair of wrapping quotes (straight, curly,
the low-high German pair, guillemets, single) and leaves a quote inside a heading alone
('The "Big" One', '"A" and "B"'). **Display only**: stored names, `tr.sec` English headings keyed by
them, and Move or delete a section all keep the scanned name. The road not taken: rewriting stored
menus, which would orphan those English headings. Applied wherever a heading is shown: the menu,
Edit dishes, Move or delete, the visit form's dish picker, Split a menu, Group order, both shared
menu pages (`s.n`), and the dietary list's headings. `sectionDisplayName` (the "In Flautas" line)
already dropped quotes. Tests: 16 cases in Node; Playwright on 1.552.0 failed 2 of 3 (menu and
picker showed the quotes), 1.553.0 passes 3 of 3.

### Photos open on the first tap (2026-10-16, app 1.552.0)

Chris: "Why does some picking photos take multiple clicks to get it to adopt". The visit form's
Camera and Library tiles called `addPhotosFrom`, which awaited `nativePickImages()` before clicking
the hidden file input, even in the browser where there is no native plugin and the call returns
null at once. iPhone Safari opens a file picker only while it still treats the tap as the user's,
so a `click()` after an `await` can be dropped silently, and the second tap works. Now the browser
and Home Screen app click the input synchronously inside the tap; only the Capacitor build awaits
the native picker. A tap while "Preparing photo" is running used to be ignored without a word; it
now toasts "Still adding the photos you picked. One moment." Every other photo input in the app
already clicked synchronously (checked by grep). Tests: a Node test slicing the real function
(4 of 6 failed on 1.551.0, 6 of 6 pass) and a Playwright run (one tap on Library and on Camera
opens the picker; a picked photo appears). Not yet confirmed on Chris's iPhone, so the first issue
does not claim it; it is in `next-issue-notes.md`.

### Documentation catch-up, and the RELEASE DOCS GATE (2026-10-16, app 1.551.0)

Chris: "Do we have all of our documents updated ... I've mentioned this many times" and "How do we
make this a habit instead of me asking you every time". Honest audit: HANDOFF, BRIEFING versions,
the Log and privacy were current; the **guide** still described old behaviour in six places (Home's
Recently added, dietary filters, community menus and a "reports hide menus" line, Sharing, dish
search, the photo count); the **promo inventory** had its as-of stamp bumped every release without
new cards (it still said "Up to eight" photos); **welcome.html** lacked the chat; **next issue's
notes** missed most of Oct 15-16. All fixed in 1.551.0.

**The gate (by card, "Yes, add the release gate").** `tools/release_docs_gate.py`, run by
`.git/hooks/pre-push` (install on a fresh clone: `python tools/install_docs_gate.py`), REFUSES a
push unless, for APP_VERSION at HEAD: `releases.json` has an entry whose guide, promo, email_notes,
welcome and handoff fields each say "updated..." or "n/a: why"; HANDOFF.md shows the version;
the promo inventory's `data-inventory-as-of` equals it (and every version has a promo field, so the
stamp cannot move unaccounted); and `menucaptain-help.md` contains every guide paragraph heading
(the export is fresh). `releases.json` was backfilled honestly for 1.529-1.550. **Rule: never
`--no-verify`; fix the entry.** Proven: it refused HEAD 1.550.0 (no entry, stale stamp) before
this commit.

### "Bar" menu name; first issue redated (2026-10-16, app 1.550.0)

Chris asked whether "bar" should be a menu type or custom. Custom already worked (Other...); by card,
"Bar" joins `LABEL_SUGGESTIONS` after Drinks. He also asked whether the update email was ever sent:
**no** (Railway logs since 2026-10-14 show only the owner preview). By card the unsent first issue
was redated to **October 16, 2026** (`2026-10-14-tiles.json` "when"; nothing else changed),
republished with a new image fingerprint; Chris sends it from Settings > Update email.

### Help chats: the owner's own screen (2026-10-16, app 1.549.0)

Chris tapped his bubble and landed in Sharing among friends' replies: "Is this what I'm supposed to
see?" By card, "Yes, a Help chats screen": `HelpChats` lists only `support` threads, newest first,
unread dotted, "No one has written yet" when empty; tap one for the conversation (`ReplyThread`) and
a Delete. The owner's bubble opens it. Help chats are removed from Sharing's Replies (`ShareInbox`
filters `subject_kind !== "support"`) and from the friends' "replied" banner and Sharing count
(`friendUnread`); a separate banner says "<name> wrote to you · In Help chats" (owner) or "<name>
answered your message · In Chat with us" (others) and opens the chat. **Verified** as the owner: banner,
bubble opens Help chats with only the help conversation, the conversation has a reply box, Sharing's
Replies keep Mark's and drop the help chat, empty state.

### Chat bubble anchored top right (2026-10-16, app 1.548.0)

Chris: "Where is the chat button on the app? ... anchored permanently in the upper right, almost like
the Home icon". By card, "Main screens' top right": a new `chat` icon (speech bubble with dots) sits
between Share and Settings in the Home header and in `TopBar` (Places, History, You, Settings), with an
accent dot (`.chat-dot`) when a support conversation has unread messages (`supportUnread` from the
existing replies list). App asks `/api/support/contact` once a session (`supportOwner`): for the owner
the bubble opens Sharing (where people's chats arrive), for everyone else Chat with us; closing the
chat refreshes replies so the dot clears. Inner screens keep Back and Home. Guide updated.
**Verified** at 430 px: bubble on Home between Share and Settings and in the Places bar, dot with an
unread answer, opens the chat, owner goes to Sharing.

### Refresh is hard to hit by accident (2026-10-16, app 1.547.0)

Chris: "The refresh button is too easy to accidentally hit on the menu". By card, "Off the rows, and
ask first": the place page's menu rows (both copies of the row) no longer carry Refresh, so a row
just opens its menu; the menu screen's Refresh opens an inline "Replace this menu with new photos or
a link? The current one stays until you save the new one." with Cancel / Replace (`confirmRefresh`,
styled like the delete confirmation). Guide updated. **Verified** on screen: no Refresh in rows,
asks first, Cancel stays, Replace opens the scanner.

### "Usually:" for dishes Show English keeps in the original (2026-10-16, app 1.546.0)

Chris: "Why does crema catalana not have english". The translator keeps names people order by
(paella, gazpacho) and the app hides an English line identical to the original; with no description
there was nothing to show. By card: `translateMenu` now asks for an optional `"u"` (a few words on
what the dish usually is) ONLY for a kept name with no description, only when confident, never for
the obvious (brownie); stored as a third entry `[n, d, u]` (kept only for items with no description);
translations carry `v: 2` (`mergeTranslation` keeps v only when both halves have it). MenuView shows
"**Usually:** Catalan custard with a burnt-sugar top" under a kept name with no description. A
translation without v (and not the restaurant's printed English) offers "**Update English** to add
what they usually are (uses an AI request)", which re-translates on tap. Guide updated.
**Verified** on screen (stubbed translator): old translation shows the link and no Usually line;
one request later the line appears under Crema catalana, the link goes, Cheesecake unchanged.

### Dish search finds a section by its name (2026-10-16, app 1.545.0)

Chris, logging at a tapas bar: typing "flauta" offered one dish (whose description says flauta), not
the six under "FLAUTAS": `searchDishes` read names and descriptions, never the section. Now
`dishMeta` carries each dish's section and a fifth rank matches every typed word against name,
description OR section, after name and description matches; such rows read "In Flautas"
(`sectionDisplayName`: quotes dropped, SHOUTED headings in title case). **Verified:**
`test_dish_section.js` (real functions): old version returns only the ham (his exact bug); 7 pass
after. On screen: "flauta" offers all three test flautas, two marked "In Flautas".

### Dietary list names each section's menu (2026-10-16, app 1.544.0)

Chris asked whether a dietary chip on a place covers all its menus (yes: counts and the combined list
come from every menu) and then "Ok please do" to saying which menu each dish is from.
`buildDietMenu`: with two or more menus, sections read "Drinks · Cocktails" (`menuDisplayLabel`, so
"Main" shows as "Main menu"), and same-named sections from different menus no longer merge; one
menu keeps the plain name. **Verified** at 430 px: Main menu · Desserts, Drinks · Desserts and
Drinks · Cocktails, separate (old version merged the Desserts).

### Take back a shared menu; the replaced sharer is told (2026-10-16, app 1.543.0, backend 0.149.0)

Chris: "Can I still remove my own menu? I think I should be able to, and also the user should get an
email if my menu is removed or replaced." By card (asked twice, same answers):
- **Both ways to take a shared menu back.** Deleting a menu (App `onDeleteMenu`) checks the place's
  shared list; if you shared a menu of that name and no other menu of yours there has it, it asks
  "Remove it from Menus shared here too?" and calls `communityRemoveMine`. The share sheet's
  community view marks a menu you shared "shared by you" with **Stop sharing** (your menu stays).
  The orphan "Remove my shared copy" (1.542.0) stays.
- **Email to the person who shared it, when replaced.** `community_menu_publish` first finds the
  copy offered until now (newest of that name at that place, not hidden); after the upsert, if that
  copy was someone else's, `_safe_email_user` tells them a newer one replaced theirs (never who).
  Re-sharing your own sends nothing. Removal sends nothing: only the sharer can remove since 0.148.0.
**Verified:** `test_replace_email.py` (real route): old server fails; 5 pass (first share, own
re-share, replaced, other menu name, hidden copy skipped). On screen: the delete question removes
only that menu's copy; Stop sharing removes your copy and says so.

### Report retired on shared menus; remove your own shared copy (2026-10-16, app 1.542.0, backend 0.148.0)

Chris asked what Report does on "Menus shared here", then: "can't somebody just say they have a newer
menu and override it?" They can, and it already works that way: per menu name the NEWEST copy is the
one everyone sees (older copies stay in the background). Report added little and let one person hide
a good menu (every tap counted, no per-person limit). By card, **"Remove Report"**. Checked live
first: 149 shared copies, none ever hidden, one with a single report (his own).
- Server: the report route answers `{"ok":true,"hidden":false}` and counts nothing (kept so an app
  not yet updated gets a quiet answer); the list still skips any copy at 3+ reports (there are none).
  New `POST /api/community/menus/remove {place_id, label}` deletes the CALLER'S own copies of that
  menu at that place (a blank label counts as "Main", as the list shows it), never anyone else's.
- App: no Report button or "Reported, thanks". Your own copy that is no longer among your menus
  says "You shared this. It is no longer among your menus. **Remove my shared copy**" (asks first).
**Verified:** `test_remove_route.py` (real routes): own Main copies only, blank label included, others'
and other menus untouched, report counts nothing. On screen: no Report; Remove posts
`{place_id, label}` and the row goes while another diner's Drinks stays.

### Chat with us; Sharing marks Seen and clears on reply (2026-10-15, app 1.541.0, backend 0.147.0)

**Chat with us.** Chris: "Is there a way to offer in app chat support with me for now?" By card:
built on the app's own replies (no other company). Server CHAT WITH US: subject kind `support`, one
thread per person with the owner (`OWNER_USER_IDS`); anyone signed in may write to the owner, the
owner may answer only people who have written (`_support_allowed`); support threads list beyond
friends; the existing first-unread email tells each side (subject "X wrote to you in MenuCaptain
chat" to the owner). `GET /api/support/contact` names the owner (first name). No table change: the
`share_replies` constraints don't restrict the kind. App: Settings card "Chat with us" > Start a
chat opens `SupportChat` (a `ReplyThread` to the owner); the owner sees people's chats in Sharing >
Replies and answers there; opened by the owner, the screen says so. Guide updated. **Privacy**
line "Chat with us" approved by card. **Verified:** `test_support.py` (real rules): failed before, 9
pass (anyone to the owner, owner answers writers only, never user to user, contact name); on screen
a message posts to the owner as `support`. Live: 0.147.0, contact route 401 without sign-in.

**Sharing: Seen, and cleared on reply.** Chris (screenshot, a visit still showing View/Dismiss after
he had opened it and replied "Been there"): "Is this supposed to dismiss after i view it?" By card:
opened once, a shared thing shows "Seen" and a plain View button (`mc_shares_seen`, this device);
replied to (a reaction or words, before or after this change), it is dismissed like saving, leaving
its reply door; the conversation stays in Replies. **Verified** on screen: a replied share is
deleted (DELETE) and its conversation remains, Seen styling, viewing marks Seen.

### "Add the founder as a friend" (2026-10-15, app 1.540.0, first issue updated)

Chris: "in the newsletter i would like people to offer to friend me at cjgramlich". The first issue
had NOT been sent (logs: only the owner preview, 2026-10-14), so it gained a section "Add the founder
as a friend" with a link `https://menucaptain.com/?inv=cjgramlich&nm=Chris%20Gramlich` and the path
You > Friends > **@cjgramlich** (handle confirmed to exist, by count). "Up to ten photos" became
"fifteen" so it is true on the day it goes out. `make_update.py` now turns `[text](https://...)` into
a link (https only) and "text (url)" in the plain-text copy. **App:** a plain friend link (no shared
visit) said "<name> shared a visit with you"; it now asks "Add Chris Gramlich as a friend?" with the
"Add Chris" button. Verified on screen.

### Home Screen icon opened the promo page; separate sign-in explained (2026-10-15, app 1.539.0 + welcome.html)

A new user (via Chris): "when I click on the app, it doesn't automatically log me in. The login
goes to create an account which I have already done". Two causes:
1. **welcome.html had no manifest or Apple web-app tags**, so "Add to Home Screen" from the promo
   page (the link Chris sends) made an icon that opens the promo page, whose only button is
   "Create your free account". It now links `/manifest.json`, the touch icon and the app title,
   and a tiny script sends it to `/` whenever it runs as a Home Screen app (`navigator.standalone`
   or `display-mode: standalone`). Its call to action also offers "Already have an account? Sign
   in". (1.538.0's new line inviting people to add it to the Home Screen made this matter more.)
2. **On iPhone a Home Screen app keeps its own storage, apart from Safari**, so the first open asks
   to sign in again. When the sign-in screen runs from the Home Screen it now says so: "Already
   have an account? Sign in below ... same email and password ... No need to make a new account."
   Her account and restaurant were never at risk: they are on the server.
**Later the same day (welcome.html only, by card and Chris's notes):** two new cards, "Prices in
your currency" (after Menus in any language) and "Keep a trip together" (after Share with friends);
"Already have an account? Sign in" on its own 17 px line; the Home Screen hint is now a small block
with iPhone (Share, bottom bar or behind the ••• button) and Android (Chrome's three-dot menu, Add to
Home screen or Install app) steps. Checked at 430 px, nothing wider than the screen.
**Verified** (iPhone identity, 430 px): the promo page as a Home Screen app lands on the app, in
Safari it stays; Sign in offered on it; the note shows from the Home Screen and not in Safari.

### Add to Home Screen, for the people who need it (2026-10-15, app 1.538.0 + welcome.html)

Chris: "Do we show users how to add to home screen?" Yes (sign-in screen, Home before sign-in,
Settings), with three gaps; by card, "Fix all three":
1. The Home card showed only BEFORE sign-in, so signed-in Safari users never saw it. Now: before
   sign-in on every screen as before; after, on the Home tab until installed or closed
   (`mc_a2hs_dismissed`). Never in the store build or once installed.
2. iPhone steps said Share is "at the bottom of Safari"; iOS 26's default compact layout puts it
   behind the ••• button beside the address. Step 1 names both; step 3 says to leave "Open as Web
   App" on if shown.
3. welcome.html: one line under the button, "No app store needed: open menucaptain.com on your
   phone and add it to your Home Screen (in Safari, Share, then Add to Home Screen)."
**Verified** at 430 px with an iPhone Safari identity, signed in: the card shows on Home, both
layouts named, Open as Web App named, absent on History, and stays closed once closed.

### Home: the latest action, and who (2026-10-15, app 1.537.0)

Chris (Home screenshot): "How do I know this came from Owen? ... Maybe the last action? Visit
logged, place added by You, place added by Owen". Each Recently added row now leads with its
latest action: **Visit logged** (a visit on or after the day it was added), else **From Owen** (a
place saved from a friend's share), else **Added by you**; then the day ("Oct 15" this year, with
the year otherwise), cuisine and town.
- **New field `shared_by`** on a restaurant saved from a shared place (`PublishedMenu`) or created
  from a shared visit (`PublishedVisit`): `{u: handle, n: name}` from the share's `by`/`byn`, plus
  `id` (the sender's account) when it was opened in the inbox. Shown as your own name for them
  (`getConnName`), else their first name, else @handle. The user's own data; nothing new is sent
  anywhere.
- **Places saved from a share before this** have no `shared_by`; their menu came in with source
  "shared", so they read **Shared with you**, never a wrong "Added by you" (Houston's today).
**Verified** at 430 px: all five labels (Shared with you, From Owen, Visit logged, Added by you, a
2025 date) and saving a shared place records `shared_by` with the sender's id. The old version
failed 5 of 6.

### Shared things read in order (2026-10-15, app 1.536.0)

Chris (screenshots of a place Owen shared, and of Sharing): "Should we reorder?" By card:
- **"Tell Owen what you think" after the summary**, not above everything. The inbox's open view
  builds `replyCard` and passes it as `replySlot`; each shared page places it where its summary
  ends: a place before its menu (`.pub-menu`), a visit before "The menu", a list under its title,
  a collection under its cover. Pages opened from a link (no sender) show none, as before.
- **Sharing: "Shared with you" first**, then Replies, then Sent.
- His screenshots were cut off on the right: that was Safari zoomed in (about 17% larger), not the
  layout. Rebuilt at 430 px with the same content: nothing wider than the screen.
**Verified** at 430 px: section order Shared with you / Replies / Sent; place and visit both read
summary, then reply box, then menu; no element wider than the screen.

### "In their words" flows as paragraphs (2026-10-15, app 1.535.0)

Chris (screenshot of a shared visit, "This formatting is bad"): the restaurant's story kept the
printed menu's line breaks, shown with `pre-wrap`, so each printed line wrapped again on the phone
and the text went ragged. `reflowStory` rejoins the lines on DISPLAY (place card, the "Read from
your photo" preview, the shared visit page): a paragraph ends at a blank line, or at a line that
finishes a sentence and stops short of 70% of the longest line; a line ending in a hyphen joins
without a space and keeps it. The saved text stays word for word, and stories already saved and
links already sent are fixed. **Verified:** `test_reflow.js` (real function): failed before, 7 pass;
Playwright at 375 px: a made-up 8-line printed story shows as 2 flowing paragraphs.

### Shared photos last while you keep them (2026-10-15, app 1.534.0, backend 0.146.0)

Chris asked what a friend sees opening a shared visit again later. Answer: the same snapshot every
time (a share is a copy: `/v/<slug>` is a content hash; in-app shares store the payload) ... but
**its photos went blank after 30 days**, because `share-sign` handed out 30-day storage links. By
card, "Photos last while you keep them":
- **Server (PHOTO LINKS THAT LAST in main.py).** `share-sign` now returns `SHARE_BASE_URL/p/<token>`.
  The token is the object path plus an HMAC (key derived from the service role key, like the
  unsubscribe links), minted only for the CALLER'S own photos and only when the photo exists.
  `GET /p/<token>` signs a fresh 1-hour storage link (reused up to 50 minutes, in memory, capped at
  5,000) and redirects (302, browser cache 5 minutes). Photo deleted or account gone: signing
  fails, 404. Forged, mangled or path-climbing tokens: 404. No background work.
- **Repair of links already sent:** `GET /api/shares` swaps expiring storage links to the
  SENDER'S own photos (path under `from_user_id/`) for lasting ones as it lists them; links to
  anyone else's photo are left alone. Public `/v/` pages made before 0.146.0 record no sender, so
  they are NOT repaired (doing it safely would need a sender); their expired photos now hide.
- **Import** (a friend logging a shared visit keeps copies) reads our own `/p/` links straight
  from storage.
- **App 1.534.0:** the shared visit, place and collection pages hide a photo that will not load
  (`hideDeadPhoto`) instead of leaving an empty box.
**Verified.** `test_photo_links.py` (real section, pretend storage): failed before, 16 pass
(lasting links only for the caller's existing photos, fresh link on open, one signing per hour,
nearly-expired link replaced, forged / mangled / climbing tokens refused, deleted photo 404,
sender-only repair, other text untouched, import recognises our links). Playwright: a shared visit
with one dead photo shows 2 of 3 tiles (old version: 3 of 3, a broken box). Live: `/health`
0.146.0; `share.menucaptain.com/p/<made-up>` 404. **Privacy policy** (wording approved by Chris by card, effective October 15, 2026): shared photos stay
visible through the link while kept; deleting one stops it; a friend who logs a shared visit keeps a copy.
**Not yet seen end to end with a real photo:**
the first real share after this will be; check the `[PHOTOS] share-sign` log and open its page.

### One card per dish in the visit form (2026-10-15, app 1.533.0)

Chris (screenshot, Edit visit, three desserts): the outline went round each dish's NAME row only,
and its actions (estimate, note, special, add a photo) and photos sat underneath, between two
outlines: "you're not sure if you're doing that for the dish above or the dish below". CSS only:
the card moved from `.dish-row` to `.dish-item`, so one outline holds the whole dish (name and
verdict, then a faint dashed line, then everything that acts on it, its photos and note editor).
No markup changed; the classes are used nowhere else. **Verified** at 375 px with three made-up
desserts: every action button's box lies inside its own dish's card; screenshot in the Log.

### 15 photos a meal (2026-10-15, app 1.532.0)

Chris: "Make it from 10 to 15." `MAX_VISIT_PHOTOS` 10 -> 15 (it was 8 before 1.519.0). **Caught on
the way:** a shared meal's link had its own cap of 12, twice: `signVisitPhotos` signed only the
first 12 and `buildVisitPayload` kept 12, so photos 13 to 15 would have vanished from the friend's
page. Both now follow `MAX_VISIT_PHOTOS`; signing goes in batches of 12, the server's per-request
cap on `/api/photos/share-sign` (unchanged). The 80,000-character link limit has room (15 signed
links are about 6,000). Group visits keep their own 24 between everyone (`SHARED_VISIT_PHOTO_MAX`).
**Verified:** `test_photos15.js` (real functions, fake server that refuses over 12): failed before
(4), passes after (15 signed, in order, 12 + 3, payload keeps all); the visit form shows "0 / 15".

### Photos beside dishes in an Explain answer (2026-10-15, app 1.531.0)

Chris: "under explain this menu or explain this dish, it works really well, but I want the option
to add a photo from the web or like look it up on the web to see what it looks like. We have that
function elsewhere in the app." Built as THAT function, copied from MenuView's photo tier into a
small `DishLookRow` component: under a **Pick specific dishes** answer, "See what they look like",
one row per dish explained, with the same button and words as the menu: See your photo(s) (your
visit photos or the item's photo) > See the restaurant's photo (`web_image`) > See similar on the
web (`dishImages`, `/api/dish/images`, Serper, ~$0.001 a search, cached a day, 40 a day per person).
A real photo is the only one shown; web results are labeled "not this exact dish" and open their
source; **nothing is saved to the dish** (a look-alike is not this restaurant's food, the same
rule as the menu). Nothing is searched until tapped; Hide keeps the results. The whole-menu "How to
order" guide covers courses, not dishes, so it has no photo rows. MenuView's own copy is untouched.
**Verified:** Playwright at 375 px, 9 checks (no rows on the whole-menu guide, a row per picked
dish, the right label per tier, no search until tapped, look-alikes labeled, the restaurant's photo
with no search, hide and show without a second search).

### A place in Malta with no town, and accent-blind place search (2026-10-15, app 1.530.0)

Chris, in Malta: he scanned two menus for Enchanté (Senglea) with the walk-away scan, "it said it
got in there ... but I don't see it". **The scans were fine**: both jobs done, opened and saved;
the server shows the place with 2 menus (Main, 9 sections / 53 dishes; Drinks, 17 / 201) and 1 visit.
Checked with aggregate and non-personal queries only. Two things could hide it, both fixed:
1. Its address "Triq Juan B Azzopardi, L-Isla ISL 1263, Malta". `cityFromAddress` knew no Maltese
   postcode (three letters, four digits, AFTER the town), so the place was saved with NO town, the
   only one of his 125 with an address but no town; a Places list filtered to a town hides it. Now
   read, **only when the address ends in Malta** (the shape is too loose elsewhere). The existing
   sync-time backfill fills a blank town from the address, so his record repairs itself on the
   next open; nothing was changed on the server.
2. Place search compared letters exactly, so "enchante" never found "Enchanté". The Places list,
   Find a place and the restaurant picker now set case AND accents aside (`foldText`, as the dish
   search already did). The picker also searched a `city` field places do not have; it reads
   `location` now.

**Verified.** `test_malta.js` (real functions): failed before (3), 11 pass after (Malta with and
without the postcode space, the shape refused outside Malta, Barcelona, Capri, Dallas and London
unchanged, accent-blind matches). Playwright at 375 px: typing "enchante" in Places finds only the
accented place.

### Show in $: menu prices in your own currency (2026-10-15, app 1.529.0, backend 0.145.0)

Chris: "we need to show a conversion of currency so we can see the menu and it's native currency,
but also to whatever you want to convert it to ... get that spot rate from somewhere cheap". By
card: **behind a switch**, rates from **Frankfurter** (free, no key, no account), which serves the
European Central Bank's daily **reference** rates for 30 currencies (about 16:00 CET on working
days). Not live market quotes and not a card's rate: the app says "about" (≈) and shows the date.

**Server (EXCHANGE RATES in main.py).** `GET /api/fx?base=XXX`, signed in. One EUR-based fetch from
`api.frankfurter.dev/v1/latest?base=EUR`, cached in memory 6 hours, made only when someone asks (no
background loop); any base is worked out as EUR->q / EUR->base. Source down: the last rates with
their date; nothing cached: 503. A currency without a reference rate: 404. **No user data goes to
Frankfurter**: the server asks for the public table with nothing about the user, so no privacy
policy change.

**App.** A "Show in $" chip under Show English, only when the menu's currency is known, has a rate,
and is not already yours. Off until turned on; remembered (`mc_menu_fx`). When on, each price gets
a quiet "≈ $14" under it, and a line shows "€1 = $1.12 on Oct 14  USD ▾"; the code opens the
phone's own picker for any of the 30 (`mc_home_ccy`; default = phone region, else USD). The app
fetches `base=EUR` once and keeps it 6 hours on the phone (`mc_fx`), so changing currency costs no
call. **Which currency the menu is in** (`menuCurrency`): what its prices SAY wins (€, £, CHF,
US$, R$...; a beach bar in Mexico pricing in US$ is not pesos), else the restaurant's country from
its address (COUNTRY_CODES gained AU, NZ, SG, HK, IN, IL, ZA, ID, MY, PH, RO, BG, LU, SK, SI, EE, LV,
LT, CY and UK variants). "$", "¥", "kr" and "C$" alone name nothing. Bulgaria is on the euro since
2026-01-01.

**The rule: a price converts only when it is clearly a price** (`fxPriceText`). One number converts.
Several convert only when EACH is sure: a currency mark beside it, cents, or a size word before it
(glass, bottle, calice, bottiglia, copa, verre, S/M/L...). Skipped: ranges (14-18), portions (1/2),
counts and sizes (6 pcs, 30cm, 0,5 l, x2, "for 2 people"), a mark naming another currency, a
decimal on a won/yen/forint/krona/rupiah menu ("4.5" means 4,500 won), anything under a quarter of
a euro ("45" on a rupiah menu means 45,000), and any line mixing sure and unsure numbers ("2019
€85"). Whole units from 10 up ("≈ $14"), cents below. **Found by the tests before release:** a
"€" between two numbers was claimed by both (a vintage converted), and a capital L for Large was
read as litres.

**Verified.** `test_fx_backend.py` (real section, fake source): failed before, 7 pass (cross rates,
one source call, 404, yesterday's rates when down, 503, no loop). `test_fx.js` (real helpers sliced
from index.html): failed before, 53 pass. `test_fx_ui.py` (Playwright, 375 px, stubbed `/api/fx`):
14 pass (chip only on the Italian menu, nothing fetched until on, rate line, ≈ $18 and ≈ $32,
the wine line size by size, S.Q. untouched, pounds with no new call, remembered, none on a Dallas
menu, off again). Live: `/health` 0.145.0, `/api/fx` 401 without sign in, Frankfurter returned 29
rates plus EUR dated 2026-10-14. **Not done:** the shared and published menu pages (PublishedMenu,
PublishedVisit) do not convert yet; the "paid" amount a visit records is still shown with "$".

### Nightly off-site backups to Cloudflare R2 (2026-10-14, backend 0.144.0)

Chris: "how can we be assured that our data is backed up so they don't lose their pictures and
visits". Before this: Supabase Pro's daily database backups (7 days) and NO copy of any photo, and
nothing outside Supabase. He chose Cloudflare R2 ("Go with cloudflare"), and set up the account
(signed in with GitHub), the free R2 plan ($0; card on file), bucket **menucaptain-backups**, and an
Account API token with **Object Read & Write on that bucket only**. Claude set R2_ACCOUNT_ID and
R2_BUCKET in Railway and placeholders for the two secrets; Chris replaced those himself.

**What runs (BACKUPS in main.py).** Once a night at 09:00 UTC (~4 am Dallas), and once ~2 minutes
after a deploy when the last good run is over 26 hours old:
- `db/<date>.json.gz`: every table the service role can read (from PostgREST's OpenAPI document, so
  new tables are included automatically) plus accounts (id, email, created). **`scan_jobs` is
  excluded** (the policy promises its text is gone within 7 days). The file is READ BACK and every
  table's row count compared; a mismatch is a failure. Kept 30 days.
- `photos/<path>`: new photos only. A photo deleted in the app is removed from R2 29 days after the
  run that first sees it missing, i.e. within 30 days of the deletion.
- `state.json`: last good run and which photos went missing when.
- S3 Signature V4 written with hmac/hashlib (no boto3), tested against AWS's two published examples.
- `/health` `"backup"`: "ok <date>", "failed <date>", "waiting for keys", "not run yet" or "off".
  Kill switch `BACKUP=off`.

**Privacy policy** (wording approved by Chris by card): Cloudflare under service providers, and a
Retention paragraph: nightly copy, kept 30 days, deleted things gone from backups within 30 days,
short-lived scan text never copied.

**First run, live, 2026-10-14 23:55 UTC:** ok; 33 tables, 1,157 rows, 21 accounts, 1.0 MB
compressed, 610 photos copied, 0 failed, 201 s. Keys confirmed present by length only (32 and 64).

**Verified.** `test_backup.py` against the real section: failed before; 17 checks pass (AWS example
signatures, placeholders mean waiting, list pagination, every table paged past 1,000, scan_jobs
excluded, all photos first night and only new ones after, deleted photo kept then removed, old
database copies pruned, a short read-back is a FAILED run, next-run time, no secret in logs).
**Still to do:** a restore drill: download one night's file and load it into a scratch database
to prove it restores, not just that it reads back. And a Cloudflare budget alert is optional.

### Signing out clears the collections copy too (2026-10-14, app 1.528.0)

Found while checking the privacy policy for the backups work: it says signing out clears what the
app keeps on the device, and 1.527.0's `dininglog_collections` (and its dirty flag) survived a sign
out (both sign-out paths, `signOutHard` and Settings' Sign out button, removed only CFG_KEY and
DATA_KEY). Both now remove them. The cache was already tagged with the user id, so another person
never SAW the old copy; this makes the policy literally true. **Rule:** a new localStorage key that
holds account data must be added to both sign-out paths.

### Collections: a trip, or any set of meals (2026-10-14, app 1.527.0, backend 0.143.0)

Chris: "We should allow people to build collections, say, based on a trip, for example, we are on
our honeymoon". By card: **collections with optional dates**, **sharing with friends in the first
version**, and **a new table**. Everything in `COLLECTIONS` in index.html.

- **Model.** `{id, name, start, end, cover, include, exclude, created_at, updated_at}`, visit IDS
  only. With dates, every visit in [start, end] belongs by itself (`end` empty = still travelling,
  today counts), minus `exclude`; `include` adds any visit by hand. `colSetMember` records an
  exclusion for a dated meal and an inclusion otherwise. So meals logged later on the trip join
  without anyone doing anything.
- **Storage.** Server: `collections` in the whole-collection endpoint, one row per person like
  `lists` (table `collections`, FK cascade, RLS, `sql/collections.sql`). App: `collections` state,
  loaded after lists. **Plus a copy on the phone** (`dininglog_collections`, tagged with the user id)
  so a trip abroad on a weak signal still shows them; a save that fails sets
  `dininglog_collections_dirty` = the user id and is PUT on the next open (before reading the
  server's copy) or on the browser's `online` event. The flag names whose changes wait, so another
  person signing in on the phone can never send someone else's collections over theirs.
- **Screens.** History: "Start a collection" line, then a strip of photo cards. Collection page
  (`CollectionView`): cover (tap: choose from its own photos), title, date line, "N meals · N places ·
  N cities", Share / Map / Add meals, Edit in the header (four buttons wrapped at 375 px), favorite
  places (rated 4+), dishes you loved (with Special marks), then day by day ("Saturday, October 10 ·
  Day 1") with each meal's photos, stars, dishes and "Leave out of this collection". Map reuses
  `MapView` with only the collection's places and its name as the title. Log / Edit visit: a
  "Collections" row (chips) when any exist, "Part of X by its dates. Tap to leave it out.";
  the choices ride `extras.collectionPicks` and are applied with the save (`applyCollectionPicks`).
- **Sharing.** `CollectionShareSheet` sends kind `collection` (server allows it, keys it by `cid` in
  the Sent list, replies accept it): per meal place, city, cuisine, date, stars, dishes with y/s
  marks, up to 3 photos (36 in all, signed 12 at a time by `signPhotoMap`), the cover, an optional
  note. NEVER notes, companions, money or dish notes (tested). Friend side: `PublishedCollection` in
  the inbox. Road not taken: a public link page for a collection.
- **Found in passing and fixed:** account deletion never removed saved check splits (no FK, not in
  the list): names and amounts left behind. 0.143.0 deletes `splits` and `collections` too.
- **Privacy policy**, wording approved by Chris by card: a "A collection" line under what travels,
  "or a special" on the visit line, the Sent-list paragraph names collections, "Your content" lists
  collections.

**Verified.** Server `test_collections_backend.py`: the old server refused the name (404); 10 checks
pass (empty for a new user, save and read back per person, one row per person, non-list and
oversize refused, share subject key, share and reply kinds, deletion list). Live: `/health` 0.143.0,
`/api/collection/collections` 401 without sign-in; table checked (RLS on, 0 policies, anon and
authenticated cannot read, service_role can write). App rules `test_collections.js` (sliced from
index.html): 21 checks (open-ended trip runs to today and gathers tomorrow's meal, end date closes
it, exclusion and re-inclusion, hand-picked, date order, date lines, day numbers, stats, payload
fields and marks, 3 photos a meal, cover, NEVER notes/companions/money, unticked photos sign
nothing, 36 cap, real signing 12 at a time). Screens `test_collections_ui.py` at 375 px against a
pretend server: 18 checks (start, create, saved without copying meals, day numbers, highlights,
special mark, leave out, add by hand, share payload and privacy, History strip, visit form row and
leaving out on save, offline save kept and marked, sent on next open, inbox lists and opens the
friend's view). **Not checked:** real photos (the test copy cannot load them), a real phone.

### The weekly update email, "From the Captain's Table" (2026-10-14, app 1.526.0, backend 0.140.0)

Chris: "Should we have a deal where we email users of any feature updates and bug fixes, perhaps
just a weekly update". By card: **"Yes, email everyone"** (with an unsubscribe link in each, over
asking people first). Then, through drafts: "do a graphic of the features" ahead of the details,
link it to "the full promo", add how to send suggestions, and "Everything we should do needs to be
elegant and beautiful because we have high end customers". Users are addressed as **Captain**; the
series is **From the Captain's Table** (card, same day).

**The rhythm (Chris, 2026-10-14): one issue a week, sent on Thursday** (draft ready Wednesday), "with
features bug fixes and other things that we change", drafted from that week's MenuCaptain Log, approved by Chris, previewed with his button,
sent with his tap. The first issue opens with a welcome to the Captain's Table and has the subject
"Welcome to the Captain's Table: ..."; later ones use "From the Captain's Table: ...".

**Built and removed the same day (server 0.141.0 to 0.142.0):** an automatic preview, the server
reading `news/` every 3 minutes and emailing Chris each new version itself. Chris had chosen
"automatic previews" on a card that did not say how; on hearing it, "No, that's ridiculous. You don't
need to check something every 3 minutes." Do not rebuild it. Name the mechanism on a card.

**Making an issue (on the PC).** `CG Apps\MenuCaptain\MenuCaptain Updates\`:
`<date>-whats-new.md` (Subject line + body, approved by Chris), `<date>-tiles.json` (graphic: kicker,
date, one lead feature, four more), `make_update.py <date>` renders `out/<date>.png` (1200 px, navy and
gold, Fraunces + Outfit via headless Chromium), `out/<date>-email.html` and `.txt` (with
`%%UNSUBSCRIBE_URL%%` and `%%POSTAL_ADDRESS%%` left for the server) and a preview picture.
`--publish` copies them to `dining-log-app/news/` and writes `news/latest.txt`; commit and push
separately. The email's graphic and button open **menucaptain.com/welcome.html**, the public promo,
refreshed the same day to the same standard. NEVER link the living promo brief: it is an internal
filming brief with don't-film notes about real people.

**Sending (owner only).** Settings → **Update email** (`UpdateEmailCard`, shown when `isOwner`):
opens on `news/latest.txt`; **Email me a preview**, **Send to everyone** (was "Who gets it?" until 1.563.0), then **Send to N people** with a
confirm. Server `POST /api/admin/updates/send` {issue, mode preview|count|send, expect}:
- fetches the issue from `APP_URL/news/`, refuses one without both placeholders or a subject;
- preview goes to the owner's own account email, subject prefixed "[Preview] ";
- recipients = every auth user with an email, deduped, minus `update_email_optouts`; if that table
  cannot be read NOTHING is sent;
- send refuses when `UPDATES_POSTAL_ADDRESS` (Railway, set 2026-10-14 to the MilSpo Life LLC Dallas
  business address Chris gave) is unset, when `expect` differs from the count, or when the issue was
  already sent in this server run;
- each email: from `news@menucaptain.com`, reply-to `support@menucaptain.com`, its own signed
  unsubscribe link, `List-Unsubscribe` + `List-Unsubscribe-Post` (RFC 8058), 0.6 s apart (Resend's 2/s).
- **Unsubscribe:** `share.menucaptain.com/u/unsubscribe?u=&t=`. GET shows a confirm button only (mail
  scanners open links); POST unsubscribes (page button or a mail app's one-click), with Resubscribe.
  Token = HMAC of the user id, keyed off the service role key (road not taken: a dedicated secret,
  which needs a new Railway variable; rotating the service key breaks old links, the page then says
  to reply instead). New table `update_email_optouts` (user_id, created_at), `sql/update_email_optouts.sql`.
- **Gaps, on purpose:** "already sent" is remembered per server run only (the log is the record);
  no in-app Settings switch for the person yet (the email's link is the switch).
- **Privacy:** two lines added and live the same day, wording approved by Chris by card: "To send you
  an occasional email about what's new in MenuCaptain. Each one has a link to stop them, and stopping
  them doesn't affect emails about your account or things friends send you." (How we use your
  information) and "our occasional update emails" on the Resend line.

**Verified.** `test_news.py` runs the real server section against stand-ins (users, opt-outs, the
published issue, Resend): failed before, 23 checks pass (owner only, date-shaped issue, count dedupes,
preview to owner only, refusals with nothing sent: no address, count changed, opt-out list unreadable,
missing placeholder, already sent; each email's own link and headers; no email address in the log;
unsubscribe page changes nothing on GET, button, resubscribe, one-click, someone else's token).
Live: `/health` 0.140.0, the send answers 401 without sign-in, the unsubscribe page answers. Table
checked (RLS on, 0 policies, anon/authenticated cannot read, service_role can write). App card:
`test_updatecard.py` at 375 px against a pretend server, 6 checks (owner sees it, opens on the newest
issue, count shown, preview message, confirm then send with expect=21, call order). Issue online at
menucaptain.com/news/. **Not yet:** a real preview through the server (Chris's tap) and the real send.
**Tool notes:** the Railway and Resend connectors here cannot take object/array arguments; the Railway
CLI (`railway variable set ... --service --environment --project`) works.

### The name list stops blocking "What you had" (2026-10-14, app 1.525.0)

Chris, with a screenshot of Log a visit, the "Who was with you?" list open over "What you had":
"It won't let me put what I had until I add who I was with, and that list obfuscates the rest of it".

**Cause.** `PeopleTag` drew its suggestions `position:absolute` over the page AND put a full-screen
`position:fixed` layer behind them (zIndex 5) so that "a tap anywhere else closes the list". That layer
swallowed every tap: the first tap on "What you had" only closed the list, and the list itself covered
the dish box. Same family as the dish suggestions fixed in 1.522.0.

**Fix.** The list renders in the page under the box (pushes the rest down), the invisible layer is
gone, and the list closes when the box loses focus (`onBlur`, 180 ms grace). Rows and Done use
`onMouseDown preventDefault` so a tap on a name lands before the blur closes the list.

**Rule for the next dropdown:** no floating lists and no tap-catching layers in a form. In the flow,
close on blur. Two have now cost Chris a screenshot each.

**Verified.** `test_people.py` (headless Chromium at 375 px, made-up names) on the real app: the old
1.524.0 failed 3 checks and could not even tap the dish box ("subtree intercepts pointer events",
exactly the report); 1.525.0 passes all 6: the list opens on tap, is in the page, "What you had"
starts below it, no tap-catching layer, tapping the dish box closes the list and focuses it, tapping
a name still adds it. **Not checked:** a real iPhone.

### A Special switch on each dish (2026-10-14, app 1.524.0)

Chris, with a screenshot of Edit visit: "how do we handle specials? Is it just an item I add, or do I
mark it as a special? I'm not really sure what I see." Answer then: just an item you add; nothing
marked it. Offered by card: an automatic "Not on the menu" label (recommended), a switch, or leave
it. He chose **"Add a Special switch"**.

- Under each dish in Log a visit / Edit visit: **Mark as special** (star icon). Marked, it reads
  **Marked as special** in gold and the dish name gets a gold ✦ (`.special-star`). Tap again to
  unmark. Stored as `special: true` on the visit's dish; unmarking deletes the key (`toggleSpecial`).
- Shown as a gold " · Special" (`dishSpecialMark`, `.special-mark`) on the dish chips in History,
  on the place page's visit cards and on the place's recent-visit chips.
- A shared visit's plate carries `s:1` (`buildVisitPayload`); the friend's page shows "· Special".
  Older links simply have no mark.
- Help me order is told "it was a special, so it may not be offered today" (`dishHistory` keeps
  `special`, the prompt adds the bit).
- The hint under the dish box now ends "...then Mark as special if it was one." Guide updated in two
  places.
- **First design rejected on sight:** an uppercase gold "SPECIAL" pill beside the name. In the narrow
  name column it wrapped onto its own line and pushed the pencil down. Replaced by the ✦ before the
  name. Chris's standard for anything a customer sees (2026-10-14): "elegant and beautiful... first
  class and polished".
- **The road not taken:** labelling automatically any dish not on the place's menus. It can't tell
  tonight's special from a dish the scan missed or an off-menu request.

**Verified.** `test_special.js` runs the real `buildVisitPayload`, `visitSpecial` and `dishHistory`
sliced from index.html: failed 3 of 6 before, all 6 pass after (s:1 on the special only, verdicts
unchanged, history keeps the mark, the prompt line exists). Locally at phone width: marking the
Branzino showed the ✦ and "Marked as special"; Save stored `special: true` and History's chip read
"Branzino al sale · Special"; a shared visit with `s:1` in the inbox showed "· Special" in gold;
unmarking and saving removed the key and the mark. **Not checked:** a real phone.

### Menu scans finish without you (2026-10-14, app 1.523.0, backend 0.139.0)

Chris, after 1.522.0's "stay on the screen" warning: "Yes, we should do the bigger job of having the
scan run without having to stay on the page. That will be a much better experience and some sort of
notification that it's done and instructions to that point". By card he chose **"Email if I'm not
back in 2 min"**, which also approved the new table and the privacy sentence below.

**How it works.** A photo scan is now a job on the server (`SCAN JOBS` in main.py, table
`scan_jobs`, record in `sql/scan_jobs.sql`).
- `ScanMenuFlow.runOcr` sends the photos ONCE (`startScanJob`, `POST /api/scan-jobs`, body from
  `buildScanJobBody`: the same prompts as before; 2-8 photos go page by page with the one-request
  prompt along as `single_prompt`). The server answers at once with an id. The screen then says
  **"You don't have to wait here"** with **Done for now** and **Stop this scan**; the header button
  reads Close. Only the few seconds of SENDING still need the app open (the screen says so).
- The scan screen asks every 3 s (`getScanJob`), and at once when the app returns to the front. App
  asks for the waiting list (`listWaitingScanJobs`, `GET /api/scan-jobs`) on open, on every return,
  when the scan screen closes, and every 12 s while one is running. Bars at the top: "Reading the
  menu for X...", "Your menu for X is ready" with **Review** and ✕ (hides it until the next open; the
  scan is NOT thrown away), or "A menu scan didn't finish" with OK.
- **Review** opens the normal review screen (`resumeJob` prop) aimed at the place and menu it was
  started from (`meta`, checked to still exist). Save or Cancel then tells the server to drop its
  copy (`collectScanJob`, `POST /api/scan-jobs/{id}/collected`). Closing while it is still being
  read leaves it running.
- **The notice:** a finished scan the app has not looked at within 120 s (`SCAN_JOB_EMAIL_AFTER_S`)
  gets ONE email, "Your menu for X is ready", button "Review it" to `?open=scan&job=<id>`, plus a
  push where native is registered (`scan_ready`). The app marks a job seen when it fetches it or
  lists it, so no email goes while the app is open. No email for a failed scan.
- The `?open=scan&job=` link is handled with the other `?open=` links (parked through sign-in) and
  opens the job once data is loaded; a job already saved, cleared or expired says so.

**Decisions inside it.**
- **The page-by-page fallback moved to the server for jobs.** When the pages can't be trusted (a page
  failed twice, ran out of room, unreadable, or two languages), the server reads all photos as one
  request itself, because the photos are there and the phone may be closed. `_pages_unusable`
  mirrors `scanPagesToMenu` / `menuPagesDisagreeOnLanguage`; **keep the two in step.**
- **Counting:** a job is ONE usage record, fallback included, with every token of both readings in
  its cost. The phone-side fallback recorded two calls. The allowance is checked BEFORE the job is
  accepted (`enforce_ai_limits` in the POST), so "out of scans" is said on the scan screen, not in an
  email.
- **Privacy:** photos are never stored, only the model's text and the place name; the result is
  cleared on collect and every row is deleted by an hourly sweep before it is 7 days old
  (`SCAN_JOB_KEEP_S` is 7 days less 2 hours, so "at the latest" holds). privacy.html, AI features,
  effective October 14, 2026: "If you leave the app while a menu is being read, our server keeps what
  was read from it (the text, not your photos) until you open it, and deletes it after 7 days at the
  latest." (approved by Chris on the card).
- **The road not taken:** a queue or worker service. The job lives in the backend process, so a
  deploy or restart during a reading loses it; the row is marked "interrupted" when next asked about
  (running, not being read here, older than 15 min, `SCAN_JOB_STALE_S`) and the app says to scan
  again. Not worth a second service at a few scans a day. **Deploying while someone is scanning
  costs them that scan.**
- `SCAN_INFLIGHT_KEY` (1.522.0) now covers only what still needs the app open: sending photos
  (value `<time>:photos`, its own boot message) and the link / find-it paths, which still read on
  the phone.
- A server without jobs answers 404 and the app reads the menu on the phone as before.

**Verified.** Backend: `test_scanjobs.py` runs the real section against stand-ins (database, provider,
email, push): failed before the change, 39 checks pass after (pages done and kept without photos; one
usage record; email after the grace period with the escaped place name and the right link; no email
when the app looked; fallback with all photos in order; retry then fallback; kill switch; too-long and
provider failures; cancel drops the result; another person's job 404s; junk ids 404; waiting list;
restart rule; 7-day sweep; refusals create nothing; the scan-pages endpoint unchanged). Live after
deploy: `/health` 0.139.0, `/api/scan-jobs` 401 without sign-in. App, locally at phone width
against a stand-in server: a ready job shows its bar on open; Review opens the review screen locked
to Villa Test with the two pages merged; saving made the menu and cleared the server copy; a new
two-photo scan sent kind pages with one photo per page, the one-request prompt, the place and its id;
the waiting screen and Done for now; the "Reading..." bar turned to "ready" on its own; ✕ hid it
without clearing it; the email link opened the review and cleaned the address bar; Cancel on review
let it go; a failed job's bar and OK; a single photo sent kind single; Stop cleared it; a failure
while on screen showed the error; the photos-interrupted message and a gone link's message; no
script errors. **Not checked, needs Chris's phone:** a real scan read on the server, leaving the app
during it, the email arriving.

### Dish suggestions stop covering the page; a scan warns you to stay (2026-10-14, app 1.522.0)

Chris, with a screenshot of Log a visit while typing a dish: "This pop-up is covering the other text,
and also I noticed when it's scanning the menu and I'm waiting if I exit out and come back on my
iPhone it crashes, so maybe there should be a warning to stay on the screen".

**1. The suggestion list sits in the page.** In `VisitForm` the type-ahead list was a card with
`position:absolute` inside the input's row, floating over the "Had a special..." line and the Browse
the full menu button. It now renders after the row closes, in the normal flow, so it pushes what is
below it down while you type and disappears when the box is empty.

**2. Leaving the app mid-scan.** On an iPhone, switching apps or locking the phone during a scan can
make iOS suspend or reload the page; the scan is lost and the restart looks like a crash.
- `ScanMenuFlow`'s waiting screen ("Reading the menu") now carries a card: **Keep MenuCaptain open
  until it's done** / switching apps or locking the phone can stop the scan.
- `SCAN_INFLIGHT_KEY` (`mc_scan_inflight` in localStorage) is set while `step === "working"` and
  removed when the step changes or the screen closes. If it is still there when the app next opens
  (under 30 minutes old), App says once, in the 6-second bar with an OK: "The menu scan stopped when
  you left the app. Scan it again and keep MenuCaptain open until it's done." A log line is written.
- **The road not taken, then taken the same day (app 1.523.0, below):** let the backend finish a
  scan on its own and keep the result for the app to collect on return. It survives anything, but it is much larger. Note the
  server may already have done, and COUNTED, a scan whose result the phone never received.

**Verified.** In the real changed app, locally at phone width: typing "Gno" lists Gnocchi and the Add
row in the page, below the box, with the hint line and the Browse button below the list and nothing
covered; an empty box shows no list. A scan marked as interrupted a minute earlier produced the
message on the next open, cleared the marker, and OK closed it. The warning card on the scan screen
was checked in the source, not rendered (reaching that step needs a real scan). **Not checked:**
iOS actually stopping a scan, which only a phone can show.

### The Back button that hid behind the status bar (2026-10-13, app 1.521.0)

Chris, with a screenshot of a friend's shared menu opened from Sharing: "Still having trouble seeing
the back button on this screen and won't get there".

**Cause.** The page declares `viewport-fit=cover` and `apple-mobile-web-app-status-bar-style
black-translucent`, so in the installed app every page runs UNDER the clock and battery. The standard
header (`.ovhead`) allows for that with `env(safe-area-inset-top)` and is pinned. Six full-screen
views were built by hand as `position:fixed; inset:0; overflowY:auto` and did not use it:
- **Two had their own small "Back" button 12px from the top of the scrolling page** (the shared item
  in `ShareInbox`, and an opened group-order invitation). It sat behind the status bar and scrolled
  away. Both now use `.ovhead` with `BackBtn`, a title ("From <name>" / the restaurant) and `HomeBtn`.
- **Four group-order screens** kept their own controls but started 14px from the very top. Their top
  padding is now `calc(14px + env(safe-area-inset-top))`.

**Rule for the next full-screen view:** use `.overlay` / `.ovhead`, or at the least
`env(safe-area-inset-top)` on whatever is at the top. A desktop browser cannot show this bug: the
inset is 0 there.

**Verified.** In the real changed app, locally at phone width: the shared item opens with a header
reading "From Anna", with Back and Home; the header is at the top before and after scrolling the
page; the Back button is 40px, on top, and tapping it returns to Sharing. **Not checked, and cannot
be on this PC:** the status-bar overlap itself. It rests on `.ovhead` being the same header every
other screen uses. His phone is the test.

### Picks from a friend's menu go back as a reply in the app (2026-10-13, app 1.520.0)

Chris, on a menu a friend had sent him inside the app, first asked what the + beside each dish means,
then: "why can't I send my picks back in the app itself as a reply". By card he chose in-app first,
with text as a backup. No backend change: it reuses `POST /api/replies`.

- **What the + is.** `PublishedMenu` in menu mode (`k:"m"`, not a place recommendation): tap a dish to
  pick it, a note box opens, a tray at the bottom counts the picks. "Send my picks" could only open
  the phone's share sheet with a text, because the screen was built for a public link with no account
  behind it. The one line explaining + sat at the top and scrolled away.
- **Now, opened from Sharing with a known sender:** `ShareInbox` passes `onSendPicks` and `sendToName`.
  The tray's main button reads **Send to <name>** and posts ONE reply
  (`picksReplyText`: "My picks: Dish (note), Dish") on the same subject the reply box above writes
  to, then reloads replies, so the picks show there at once. **or send by text** stays underneath.
- **A public link** gets neither prop and keeps the single "Send my picks" button.
- **The 500-character cap.** The backend cuts a reply at `REPLY_BODY_MAX` mid-word and silently.
  `picksReplyText` ends a long list cleanly with "and N more" (`PICKS_REPLY_MAX = 500`; keep the two in
  step). One enormous note is cut with "..." and the others still counted.
- **Clarity:** the hint now reads "Tap + beside the dishes you'd like, then send your picks to
  <name>." and the + / tick carry "Pick this dish" / "Picked" for screen readers.
- Changing a pick or a note clears "Sent", so a changed list can be sent again.

**Verified.** `scratchpad/test_picks.js`, 18 checks on the real helper and source. Then the real
changed app opened locally at phone width with a stand-in menu from a stand-in friend: hint names
her; two picks and a note; the tray reads "Send to Anna / or send by text" and fits in 375px; the
request that left carried the right friend, subject and "My picks: Roasted duck (no beetroot),
Barbecued octopus"; the button read "Sent" and reset when a third dish was picked. The reply endpoint
itself was stood in for (the static test server cannot take a POST). **Not checked:** a real friend
receiving real picks, and a real phone.

### The backend's libraries are pinned; a visit holds 10 photos (2026-10-13, backend 0.138.1, app 1.519.0)

**1. Pinned libraries (backend 0.138.1).** Chris: "Lock the versions", after being told what the
0.138.0 deploy had shown (see "Found while deploying" below).
- `requirements.txt` now pins all **56** packages with `==`: the 10 that `main.py` asks for by name,
  then the 46 they pull in. The versions are exactly the "Successfully installed" line of the live
  0.138.0 build log, so nothing about what runs changed. The script that wrote the file read it back
  and asserted the 56 pins equal the 56 installed.
- `uvloop` carries `; sys_platform != "win32"` (it has no Windows build; an unmarked pin would break
  `pip install` on this PC).
- **To upgrade, on purpose:** change a version in that file, push, watch the build and `/health`, read
  the startup log. One library at a time. Never go back to `>=`.
- No dependency was ADDED. Two names in the pulled-in set were new to us and were checked on PyPI
  2026-10-13: `httpx2` and `httpcore2` 2.13.1, both BSD-3-Clause, maintained by Pydantic. The rest of
  the pulled-in set was not re-audited for licence here.
- A change to `requirements.txt` always forces a full rebuild (several minutes, not 30 seconds).

**2. Ten photos per visit (app 1.519.0).** Chris asked to consider 8 -> 10. `MAX_VISIT_PHOTOS = 10`.
It is the one number: the visit form, the card's quick Add photo, and the page a friend sees all read
it (6 uses, no hard-coded 8 anywhere). Cost of two more: photos are shrunk to 1200px on the long edge
at JPEG 0.82 before upload, so a full visit grows by roughly half a megabyte; uploads resume; nothing
on the backend counts photos per visit. Unrelated and unchanged: a visit several people joined holds
24 between them (`SHARED_VISIT_PHOTO_MAX`). A friend on an older app version sees the first 8.

**Verified.** Backend: see the deploy check recorded in the Log entry for this date. App: opened
locally on stand-in data: a visit with 8 photos reads "Photos (8 / 10)" and still offers to add; a
visit with 10 shows all 10 on its card. In the same session the 1.518.0 "Share this visit" button was
tapped for real and opened the visit share sheet. **Small wart seen, not changed:** "Add photo" on a
card whose visit is already full opens the picker first and only says it is full after you choose.

### A renamed menu keeps its shared copy; a section can be deleted (2026-10-13, app 1.518.0, backend 0.138.0)

**1. Renamed menus and the community library.** Chris shared a dessert menu, corrected its name, and
the app wanted it shared again: "it's basically the same menu, so try to figure out how to reconcile
that".

*Cause.* `community_menus` is unique on (place_id, LABEL, contributor_id), and the app decides "have I
shared this?" by comparing labels. A local rename therefore made the menu look unshared in three
places at once: the place page's share nudge, the Share sheet's pre-ticked list, and "Menus shared
here", where his own old-named copy appeared as pullable and labelled "From another diner". The only
existing tidy-up (`/prune`) runs AFTER a re-share, so it needed him to do the thing he was objecting to.

*Fix.* The label is the only thing that changed, so the CONTENTS identify the menu.
- Backend: `POST /api/community/menus/reconcile {place_id, menus:[{label, names}]}`. `_plan_reconcile`
  (pure): for each of the caller's copies whose label matches no menu the phone holds, score dish-name
  overlap (Jaccard, lower-cased, spaces collapsed) against each of the phone's menus. At
  `COMMUNITY_SAME_MENU` (0.8) or better, with one clear best match, the copy's label is MOVED to the
  new name. If the caller already has a copy under that name, the old one is dropped instead. Only
  rows with `contributor_id` = the caller are ever touched.
- App: `communityListReconciled(cfg, placeId, localMenus)` replaces the plain list call in the share
  nudge, `CommunityMenuPanel.load` and `ShareSheet`. It reads the library; only if one of YOUR copies
  is an orphan (`communityHasOrphan`) does it send `communityLocalSummary` and read again. Best effort:
  on failure the plain list comes back and share-again still works. The nudge effect's deps now
  include the labels, so a rename is picked up without reopening the page.
- A copy of yours that matches nothing (a menu you deleted) stays in the library, and the panel now
  says "You shared this. It is no longer among your menus." rather than calling it another diner's.

*Cautious on purpose.* Wrongly merging two menus would publish one under the other's name to everyone.
Below 0.8, or with two equal matches, nothing happens. *The road not taken:* a stable id per
contribution kept on the phone. Exact, but nothing already shared has one, so it could not have fixed
the copies that exist.

**2. Delete a section.** Chris: a section can be moved into a menu of its own, "but also there should
be just a delete option when I've done something accidentally redundant".
- `deleteMenuSection(list, menuId, idx)` (pure): null for a missing menu, a bad index, or a menu's
  ONLY section (that is deleting the menu, which has its own button).
- The section's split icon now opens "Move ... / Delete this section instead". Delete is a second tap
  with the item count and "This cannot be undone". Offered only when the menu has more than one
  section. Visits are untouched: a dish logged from the section stays on the visit by name.
- `onDeleteSection` is wired App -> MenuDetail -> MenuView, beside `onSplitMenu`.

**3. Share a visit from its card on the place page.** Chris sent a screenshot of "Visits here" on a
place page: "I can't share from here the visit". A visit could be shared from History, from inside
the visit, and (since 1.512.0) from the place's Share sheet, but not from the card where its photos
are. The card's button row now has **Share this visit**, which opens the same `VisitShareSheet`
(`setShareVisitObj(v)`, already wired in `RestaurantDetail`).

**Found while deploying, NOT fixed: the backend's libraries are not pinned.** `requirements.txt` uses
`>=` everywhere. Most deploys reuse a cached layer and take about 30 seconds. The 0.138.0 deploy
rebuilt from nothing: it took 9 minutes (17:26 to 17:35 UTC) and pulled the newest of everything
(starlette 1.8.0, pydantic 2.14.1, new `httpx2` / `httpcore2` packages, and so on). It started
cleanly and `/health` is fine, but any cold build can pick up a breaking release with no code change
on our side. Pinning to the versions now running (a lock file) would stop that.

**Verified.** Backend `scratchpad/test_reconcile.py`: 17 checks (someone else's copy with the same old
name is not touched; a copy at another place is not touched; half-different contents are not merged;
calling twice changes nothing). App `scratchpad/test_rename_delete.js`: 24 checks, including the real
`communityListReconciled` flow against stand-in network calls. Delete-section tapped through in the
real app locally: confirm, Keep it, then delete, and the saved data showed the section gone.
**Not checked:** the real rename case on his phone. It should resolve itself the next time he opens
that place: watch for `[COMMUNITY] reconciled user=... renamed=1` in the Railway log.

### The screen is "Sharing", and a Sent row counts friends instead of naming them (2026-10-13, app 1.517.0)

Chris, looking at the real Sent list on his phone the same day it shipped: he sends to everyone and
the friend list is growing, so show fewer names with all of them a tap away; and the screen is called
"Shared with you" but now runs both ways, so it is really "Sharing". No backend change.

- **Sent rows.** `sentToLine`: one or two friends are named; three or more read "to 10 friends".
  For one day (1.516.0) it named two and said "and 8 more": every row led with the same two names and
  told him nothing, and three names wrapped to a second line. Each row now has a `Chevron`, because
  nothing showed that a tap lists every name. Tapping still shows all the names and Remove.
- **The screen** (`ShareInbox`) is titled **Sharing**. Inside: **Replies**, **Shared with you** (what
  friends sent, now ALWAYS headed, with "Nothing waiting..." when empty) and **Sent**. Both ways in
  are relabelled: the You-tab entry and the + sheet item read "Sharing".
- **Left alone on purpose:** the Home banner ("3 things shared with you"), the picker's "in their
  Shared with you inbox", and the backend's push and email titles. Those are about what a friend
  SENT you, which is still the name of that section.
- Guide: the three places that told you to open "Shared with you" now say "Sharing".

**Verified.** `scratchpad/test_sent_strip.js` (27 checks now). The real changed app opened locally on
stand-in data: the screen reads Sharing / Shared with you / Sent, a send to ten reads "to 10 friends"
with an arrow, a tap lists all ten. At phone width (375) nothing runs past the edge. **Not checked:**
his phone.

### The Sent list, and the place page's photo strip put in order (2026-10-13, app 1.516.0, backend 0.137.1)

Chris asked on 10-11 and again on 10-13 where he can see what he has shared and with whom, and on
10-12 what the "Photos from your visits" strip is meant to be. Offered both; he said "Build and fix".
The Sent list was approved by card, the option naming the new table, the backend release and the
privacy sentence.

**THE SENT LIST**

*Why there was nothing.* A `shares` row is the friend's INBOX item and is deleted when they save or
dismiss it. A visit in History said "Sent to" with names, but each name dropped off as that friend
acted; a place said nothing; there was no list.

*New table `share_log`* (`sql/share_log.sql`, applied live 2026-10-13 as migration `share_log`): one
slim row per recipient, written at send time: `from_user_id`, `to_user_id`, `kind`, `title`,
`subject_key`, `created_at`. Both user columns cascade from `auth.users`, so account deletion needs no
extra step. RLS on, no policies, granted to `service_role`. Checked after applying: RLS on, 0
policies, anon and authenticated cannot read, the backend can write.
- **It holds no payload** (photos and contents are not kept twice) and **nothing about what the friend
  did with it.** A version showing saved / dismissed / not yet opened was on the card and was NOT
  chosen: it is a read receipt, in both directions.
- `subject_key` = a visit's shared-record id (`sv`, the id its "Sent to" line is keyed by) or a
  place's Google id. NULL for places sent before app 1.512.0, which carried no id; those list by title.
- **Seeded** from the 52 rows then in inboxes (29 visits, 23 places, 14 sends, one sender). Anything a
  friend had already saved or dismissed before 2026-10-13 is gone and is not in the list.

*Backend 0.137.0, then 0.137.1.*
- `POST /api/shares` also writes the log. **Best effort on purpose:** the items are already in the
  inboxes, so a log failure warns (`sent-log insert FAILED`) and the send still succeeds.
- `GET /api/shares/sent`: one entry per SEND. Rows from one send share one timestamp exactly (one
  statement), so (created_at, kind, title) is the key (`_group_sent`). Returns `ids`, `to` (names, not
  de-duplicated: two Annas are two people) and, from 0.137.1, `to_ids` so the app can show YOUR name
  for a friend. Declared before `GET /api/shares` and the `{share_id}` route.
- `POST /api/shares/sent/delete {ids}`: removes the caller's own entries only (scoped by
  `from_user_id` in the same statement). It removes the RECORD; the friend keeps what was sent.
- `/api/shares/activity` reads the log as well as the inbox rows, so a visit's "Sent to" line in
  History stops losing names.

*App 1.516.0.* `SentList` (its own component) at the bottom of the Shared with you screen, under a
"Sent" heading: title, kind, when (`replyWhen`), and `sentToLine` ("to Anna, Ben and 8 more"). Tap to
see every name and "Remove from this list". Shows 20, then "Show all N". On a backend with no list
(404/405) it hides itself. `sentNames` prefers `getConnName(id)` over the profile name.

*Privacy policy* (wording shown on the card): a paragraph under Sharing saying the record is kept, what
is in it and what is not, and that it can be removed and goes with either account. Effective 2026-10-13.

**THE PHOTO STRIP**

*What it was.* Every photo from every visit at the place, meal and per-dish, the first 12, in whatever
order the visits were stored, and a tap opened the viewer on that strip. Chris tapped it expecting his
most recent visit.
*What it is now.* `placeStripPhotos(visits, 12)` (pure): newest visit first (date, then `logged_at`), a
visit's meal photos then its dish photos, no repeats, each remembering its visit. `PhotoLightbox` takes
optional `captions` (parallel to `paths`, which must then have no blanks): under each photo, "From your
visit on <date>" and **Open this visit**, which closes the viewer and calls `onOpenVisit`.
*Not done:* making a tap go straight to the visit. It stays a gallery of the place.

**Verified.** Backend: `scratchpad/test_sent.py`, 24 checks on the real shares section against a
stand-in database (the log holds no payload; clearing an inbox keeps the name; another person's ids
remove nothing; a failing log does not fail a send). Live: `/health` reports 0.137.1 and both new
routes answer 401 without sign-in. App: `scratchpad/test_sent_strip.js`, 23 checks. Then the real
changed app opened locally, signed in on stand-in data: the Sent section listed three sends, a tap
showed all ten names; the strip started with the newest visit, the captions followed the visits, and
"Open this visit" on a June photo opened the June visit. **Confirmed on Chris's phone 2026-10-13 (his screenshot):** the Sent section
lists his earlier sends under Replies, newest first, with kind, date and names. One place sent to
ten on 10-11 shows eight: two friends had dealt with it before the seed, as expected. **Still not
checked:** a NEW send appearing, removing an entry, and the photo strip on his phone.

**Local testing, one more trick.** A path that is both an endpoint and a prefix (`/api/shares` and
`/api/shares/sent`) cannot be a file and a folder at once. Make it a folder holding `index.html` with
the JSON in it: the static server answers the folder with that file.

### The dish search on Log a visit stopped at 8 and read names only (2026-10-13, app 1.515.0)

Chris, at a place with three menus (45 + 122 + 27 = 194 items), could not find something he knew was
on one of them and asked whether "What you had" only searches the main menu. **It always searched
every menu at the place** (`menus[restId]`, all sections). What hid things was the matching. He was
given the three causes and said "Fix the search". No backend change.

**The three causes, all in `VisitForm`'s type-ahead:**
1. `.slice(0, 8)` on the matches, in menu order. A short word filled its 8 from whichever menu came
   first and gave no sign there were more.
2. Only the dish NAME was searched, so typing an ingredient found nothing.
3. Plain `toLowerCase().indexOf`, so "tiramisu" did not find "Tiramisù". (Least likely at his place:
   5 of the 194 names have accents. Aggregate query, 2026-10-12.)

**What it does now** (pure helpers above `dishIsDrink`): `foldText` (lower case, accents removed),
`searchDishes(query, pool, meta, exclude)`, `canonicalDish(typed, pool)`.
- Ranked: the name starts with it; a word in the name starts with it; somewhere in the name; every
  typed word in the name in any order; every typed word in the name OR the description. Ties keep menu
  order. A description match carries `why` (the description), shown under the name.
- All matches are listed, up to `DISH_SEARCH_SHOWN` (40), then "N more - keep typing to narrow it
  down". The list is taller (300px).
- Each row says which menu it is on when the place has more than one (`dishMeta`: name -> menu, desc;
  `menuGroups` items now carry `desc`).
- Typing a dish and pressing Add logs the MENU'S spelling when exactly one name here matches apart
  from case or accents ("tiramisu" -> "Tiramisù", keeping its section). Two candidates are left alone.

**The road not taken:** typo-tolerant (fuzzy) matching. A list that is hard to predict, and a wrong
near-match logged as what you ate is worse than no match.

**Known and accepted:** a description match is a plain substring, so "gin" also finds a drink whose
description says "ginger". It is ranked last and shows the description, so the reason is visible.

**Verified.** `scratchpad/test_dishsearch.js`: 29 checks on the real helpers, on a stand-in place
shaped like his (194 items, three menus), including three that reproduce the OLD behaviour. Then the
real changed app, opened locally signed in on a three-menu place: "gin" lists the cocktail with
"Cocktails" under it; "vodka" finds two drinks by description and shows why; "cocktail" draws 40 and
says "10 more"; "tiramisu" offers "Tiramisù" and Add logs it with the accent. **Not checked:** his real
place on his phone, and what he had actually typed (he was asked; the fix did not wait for it).

### "Select all" in the friend pickers (2026-10-12, app 1.514.0)

Chris: "The [share] friends inside the app function should allow for a select all function." The day
before he had sent one place to ten friends a tap at a time. No backend change.

- **Where:** the three places that list your friends with tick boxes: `ShareToConnectionButton` (send
  a place), `SendVisitToConnection` (send a visit) and `GroupInvitePicker` (invite friends to a group
  order). He asked for the share ones; the invite one got it too because it is the same list doing
  the same job.
- **What:** `PickAllRow`, one row at the top of the list, "Select all N friends". Ticked when everyone
  is ticked; a tap then clears everyone. Hidden with fewer than two friends. It is a row, not a
  button beside the title, so it reads and behaves like the rows under it.
- **`pickAllToggle(conns, pick)`** (pure) builds the new ticks from the LIST, never from the old
  ticks, so somebody who has left the list cannot stay ticked.
- **The button now says how many:** "Send to 10" / "Invite 10" when more than one is ticked
  (`pickCount`). Added because selecting everyone makes a slip expensive: each friend gets the item
  AND an email, and a send cannot be taken back.
- Guide: a short "Sending to several friends at once" paragraph under Sharing a visit.

**Verified.** `scratchpad/test_pickall.js`, 13 checks on the real helpers and source. Then the real
changed app, opened locally signed in with three stand-in friends (the 1.513.0 method below, plus a
static file at `<apiBase>/api/connections` returning `{connections:[...]}` so the picker has friends
to show): Select all ticks all three and the button reads "Send to 3"; unticking one gives "Send to 2"
and unticks the row; a tap when all are ticked clears them and disables Send. **Not checked:** an
actual send to several friends after the change, and a real phone.

### Specials and things not on the menu live on Log a visit only (2026-10-12, app 1.513.0)

Chris: "I don't think we should have specials or not on the menu on the place page. The more I think
about it, it's on the log a visit page, so we need to switch those up." By card he chose "Log a visit
only". He then asked what "the separate tips section" meant, was shown the card a friend sees, and
said "Go remove the box". No backend change.

**What went.**
- `OffMenuCard`, the "Not on the menu / specials" box under the menus on a place page (name, price,
  how to ask, a "Still true" date), and its `onSaveOffMenu` wiring in App. A comment stands where the
  component was.
- `off` in `buildPlacePayload` (a place shared by link or inside the app) and `sp.off` in
  `visitSpecial` (the "what makes this place special" part of a shared visit). `visitSpecialSummary`
  no longer counts specials, and a place whose only "special" content was old tips offers no tick box.

**What stayed, on purpose.**
- `restaurant.offmenu` is still READ in the visit form's dish pool, so names saved earlier are still
  offered when logging a visit. Nothing writes it. When this shipped the whole app held 2 tips, on 2
  places, from one person, out of 158 places (aggregate query, 2026-10-12). Those two can no longer be
  seen or removed anywhere; that was accepted over keeping a box for two rows.
- `PublishedMenu` still DRAWS `data.off` and `data.sp.off`, so shares sent before 1.513.0 show what
  they carried.
- Log a visit already took a typed dish (`Add "x"` / "Not on the menu - a special, perhaps"). New: a
  line under the dish box that says so BEFORE you type: "Had a special, or something not on the menu?
  Type it in and tap Add."

**The road not taken:** keep the friend's tips card, filled from what is typed while logging a visit.
Rejected: a special from months ago would read as a standing tip, and a friend would ask for it.

**Guide and policy.** HELP_DOC: "Off the menu" became a pointer to Logging a visit; the two "these live
on the place" and "Still true" paragraphs went; "Something not on the menu" now says where to type it
and that a friend sees it in what you had; both share descriptions dropped "off-menu tips".
`privacy.html`: the place line dropped "any off-menu tips you recorded"; effective 2026-10-12. The card
option Chris chose named the policy change; the exact sentence was shown to him at release.

**Verified.** `scratchpad/test_specials.js`: 14 checks on the real builders and source, and the same
test FAILED 9 of them against 1.512.0. Then the real changed app was opened locally, signed in on
stand-in data, with one old tip seeded on the place: the place page shows no box; Log a visit shows the
line; typing "Truf" offers the old tip; typing an unknown dish offers the Add row and puts it on the
visit. **Not checked:** a real phone, and a real share sent after the change.

**New, reusable: opening the app signed in, locally, with no account.** Until now anything behind
sign-in was "verified by reading". Make a COPY of `index.html` with `API_BASE_DEFAULT` and
`SUPABASE_URL` replaced by a dead local path (so it cannot reach the live systems), serve it from the
harness, and seed two `localStorage` keys on that origin before loading:
`dininglog_config` = `{apiBase, userId, email, accessToken, refreshToken:"", expiresAt}` with
`expiresAt` far ahead (so no token refresh is attempted), and `dininglog_data` =
`{restaurants:[...], menus:{<placeId>:[...]}, visits:[], locations:[], shas:{}, dirty:{}}`. The app
boots from that cache and shows "Backend GET failed (404)", which is expected. Remove both keys after.

**Found, not built (Chris asked the same day):** the "Photos from your visits" strip on a place page
is every photo from every visit there, meal and per-dish, first 12, NOT sorted by date, and a tap
opens the photo viewer on that strip, not a visit. He taps it expecting his most recent visit.

### Measured: translating the code in the browser costs about 0.8 s per fresh open (2026-10-12, no release)

Chris was told the one-file app is "monolithic" and asked whether to split it. Nothing was built. Two
things were established so the question does not have to be re-argued from scratch.

**The measurement.** Two copies of the committed `index.html` (1.512.0) were served locally with the
same probe (time until `#root` first has a child), signed out, warm cache, four loads each, alternating:
- **Today's page** (Babel in the browser, `data-presets="react"`): app drawn at **832-956 ms**.
- **The same code translated once beforehand, Babel's library tag removed:** **23-39 ms**.
- Same screen in both, no new console errors. Babel's own run on the 1.5 MB script took 690-860 ms in
  Node on the same PC, so nearly all of the gap is the translation itself.
- Also: the library is 588 KB compressed that a first visit no longer downloads, and the page shrinks
  from 431 KB to 381 KB compressed.
- **Limits:** the PC is a very fast desktop (i9-14900KF). No phone was measured; phones will be at
  least this slow and most will be slower. The cost is paid when the app starts fresh, not when it is
  brought back from the background. Only the signed-out screen was timed.
- To redo it: extract the `text/babel` block, `Babel.transform(code, {presets:["react"]})` with
  7.23.6, write it back as a plain `<script>`, drop the Babel `<script src>` tag, and compare.

**The shape, if this is ever reorganised: a modular monolith, never microservices.** One backend and
one web app, released as now, with the source kept in files by area.
- Backend: FastAPI routers, one area per release, no new tools. The tests that cut sections out of
  `main.py` by text search would need adjusting.
- Web app: needs a step before upload that joins the area files and translates them into the single
  `index.html` that is uploaded, so the live site and GitHub Pages do not change. Level 1 (files joined
  in order, same code as today) is low risk. Level 2 (strict boundaries between areas) is a long job.
- **CORRECTION, same day: this step already exists for the store app.** `build.js` in
  `menucaptain-native-build` has always translated the code ahead of time into `www/app.js` and
  dropped Babel ("no CDN, no runtime Babel"). So the store build does not pay the 0.8 s; only the
  WEBSITE does. Chris was first told the step would be new. Doing it for the website means reusing
  that script's steps 1-3, not inventing anything.
- A translate-only step, with no reorganising, gets the speed above by itself. `retainLines` would
  keep error line numbers matching the source. Its risk is a forgotten step uploading a stale file
  (the same family as the stale-stamp bug), so it needs a check before upload.
- BUILT in 1.691.2 (Chris by card, 2027-01-01). Before that: **PARKED.** Chris, 2026-10-12: "Put down for later consideration",
  not committed to. Nothing was built. Do not start it or re-propose it unprompted.

### A starter kit was cut for a separate companion app (2026-10-12, no release)

**Nothing in MenuCaptain changed.** A copy of the app, the backend and the database layout, taken at
app 1.512.0 / backend 0.136.0, was made for a separate app that has its own builder, its own repo and
its own accounts. It is a copy, not a fork: no shared history, no link back. Every address, project id,
key and user id was replaced by a placeholder and a scan of every file confirmed none is left. The
builder and the plain-English record are in the private notes (MenuCaptain Log, 2026-10-12).

**What that means for this session:**
- That project is not ours to edit and must never be pointed at MenuCaptain's systems. Nothing is
  pushed between the two. Ideas travel in words, through Chris, in both directions.
- When a bug is fixed here in code the copy also has (sign-in, connections, shares and replies, photo
  uploads, the AI relay and its meters, the table and function locks), tell Chris so it can be passed on.

**Facts the work established, useful here too:**
- The database has **30** public tables (an earlier count of 31 was wrong), 3 functions of ours, 4
  triggers, one private bucket. `sql/` in the backend repo has NO single file that rebuilds the
  layout; the kit's `00_base_schema.sql` is the only one. It was run in a throwaway Postgres 16 with
  stand-ins for the Supabase-only parts and matched the live layout table by table. It has not been
  run on a real Supabase project.
- Sign-up signs a new person straight in and sends no email, so it depends on "Confirm email" being
  OFF in Supabase. A new project has it on.
- The copy reads three things from settings that this backend still writes into the source:
  `OWNER_USER_IDS`, the CORS origin list, and the publish repo (`PUBLISH_REPO_OWNER` / `PUBLISH_REPO`
  / `PUBLISH_BASE_URL`, with publishing off unless all are set). Candidates to bring back here; NOT
  done, and not needed while there is one owner and one domain.
- Found, not changed: the guide's worked example of a shared page uses a real name and handle. Raised
  with Chris.

### A place sent to a friend is a recommendation with pictures; the Share sheet offers the visit (2026-10-11, app 1.512.0)

Chris sent a screenshot of what a friend received: "This is what a shared visit in the app looks like,
and I don't see any pictures". **It was a PLACE share.** Railway log: `[SHARE] ... sent place to 10` at
15:55Z; no `sent visit` since 10-10. He said "Both" to the two fixes.

**1. The in-app place share was a bare menu.** `ShareToConnectionButton.send` built
`buildMenuPayload` (k:"m") and sent it as kind "place", so the friend saw "A menu on MenuCaptain - tap
the dishes you'd like, then send your picks back", with no photo, rating or loved dishes. (I told Chris
the LINK version already showed photo and rating. Wrong: it showed loved dishes and off-menu tips only.)
- `buildPlaceSharePayload(restaurant, menuList, lovedNames, extras)` (pure) now builds k:"p":
  `buildPlacePayload` (place, combined menu, `loved`, `off`) + `a`, `gpid`, `lat`, `lng`, `rt` (your
  place rating, to the half star, from `placeRating`), `g` (Google's), `ph` (up to 6 signed URLs) or
  `hero`, `by`/`byn`. Private notes, About this place and `house_story` do NOT travel (asserted).
- **Photos:** `placeVisitPhotoPaths(visits, 6)` = newest visit first, no repeats; receipt and per-dish
  photos are never taken. A tick box in the picker, **on by default** (Chris's earlier choice for "what
  makes it special"), says how many. Unticked or none: the place's own saved photo as `hero`. **Never
  Google's photo** (its terms do not allow handing it on; see `signVisitHero`). Signed for 30 days, like
  a visit's. `fillGoogleRating` may spend one Places details call at send time, as the visit share does.
- `PublishedMenu` in place mode renders the rating row (stars with a half) and the photo grid with a
  tap-to-enlarge, the same layout as a shared visit. Link shares carry neither, so nothing renders.
- **Lost on purpose:** the in-app place share no longer offers "tap dishes and send your picks back".
  That flow still exists on a MENU link share and in group orders.

**2. The place's Share sheet never mentioned the visit.** `ShareSheet` takes `visits` and
`onShareVisit`; when there is a visit it shows **Share your visit** (most recent, with its date) under
**Send this place to a friend**, each with a line saying what it carries. `RestaurantDetail` renders
`VisitShareSheet` for it (`shareVisitObj`) and passes `onLinkVisitShared` -> App's `linkVisitToShared`.
The picker text ends "This sends the place, not a visit: what you had and who you were with stay with
you."

**Privacy policy** (wording approved by Chris by card): the place line now lists rating, loved dishes,
off-menu tips and the photos; effective date 2026-10-11.

**Verified:** 17 checks on the real payload builders (`scratchpad/test_placeshare.js`); the REAL
friend's page rendered in the preview from a real payload via `?menu=` (rating, Google score, three
photos, loved dishes, off-menu, menu; no sideways scroll). **NOT run:** the Share sheet and picker
(they need a signed-in app); verified by compile, the undefined-name check and reading.

**Still true:** there is no list of what you have sent (see the finding below).

### A photo that will not upload no longer freezes the visit form (2026-10-11, app 1.511.0)

Chris: on a bad connection the photos stop, a better connection never resumes them, "you gotta cancel
out and restart". He then pointed at FitnessCaptain's fix of the same day and said "fix it".

**Cause.** In the visit `onSave` (App), a failed `uploadPhotoBatch` did `flash(...); return;`. A normal
return reads as success to `VisitForm.save`: its `catch` never ran, `saving` stayed true, and the form
showed "Uploading photo 2 of 5. Keep this screen open." for ever with nothing behind it. Cancel was the
only exit and lost the entry. There was also no retry of any kind, and every Save minted NEW ids.

**Fix, on FitnessCaptain's pattern (its gym scan, v0.153.4: retry transport failures only, twice, after
2 s and 5 s, and say so):**
- `ghPutBinaryFile` marks a network failure or timeout with `err.transport = true`. A refusal from
  the server (any HTTP status) is not marked and is never retried.
- `putPhotoWithRetry` retries a transport failure after `PHOTO_RETRY_WAITS_MS = [2000, 5000]`, telling
  the screen "The connection dropped - trying again (2 of 3)". If `navigator.onLine === false` it calls
  `waitForOnline(PHOTO_OFFLINE_WAIT_MS)` (3 minutes), shows "No connection - waiting for it to come
  back", then pauses 1.5 s (the `online` event fires before requests work) and retries.
- `uploadPhotosResumable(cfg, uploads, shas, onProgress)` is the batch loop, now a top-level function
  so it can be tested; `App.uploadPhotoBatch` calls it. `onProgress(n, total, note)` gained the note.
  `_photosUploaded` (a Set of paths, this session) makes a second Save send only what is missing.
- **Stable names**, without which "skip what already uploaded" could not work: `stablePhotoId(blob,
  prefix)` (a WeakMap) gives each pending photo one id for its life, and `newVisitIdRef` gives a NEW
  visit one id for the life of the form. Both used to be minted inside `save()`, so every attempt
  re-sent everything to new paths and left the earlier copies stranded in storage.
- The visit `onSave` now **throws** on a failed upload; `VisitForm`'s catch clears `saving`, shows why
  under the header (`saveWhy`), and scrolls to it. `saveNote` carries the retry wording to the
  "Uploading photo 2 of 5." line.

**Where MenuCaptain differs from the sibling, on purpose:** it uploads photos one at a time, so it
retries only the photo that dropped; and a retry cannot double-spend, because putting a photo again
overwrites the same file (FitnessCaptain's retried scan can run twice). Photo quality was NOT lowered:
FitnessCaptain's shots are only read by the model, these are keepsakes.

**Covers every photo save**, since all go through `uploadPhotoBatch`: place photo, menu thumbnails,
adding photos to a visit. Their own failure handling was already non-sticking (a toast).

**Verified:** 19 checks on the real functions cut out of `index.html`, against a pretend network
(`scratchpad/test_uploadfix.js`): drop twice then succeed, drop three times and give up, second Save
skips what went up, a 413 is not retried, offline then back, the offline limit, stable ids.
**NOT run: the form itself.** The unlock path (`onSave` throws -> `VisitForm` catch) was verified by
reading. First real weak-signal save should confirm the Save button comes back.

**Road not taken (offered, not chosen):** save the visit first and upload photos in the background,
so the screen need not stay open. It needs photos kept on the phone across a reload and a queue.

**Tool note:** `verify_names.js` flagged the first `new WeakMap()` as an undefined name. It now ignores
the ECMAScript standard built-ins (a fixed list of the language's own names, not an app allow-list).
Browser objects are deliberately still checked.

### A menu with several photos is read with its pages at the same time (2026-10-11, app 1.510.0, backend 0.135.0)

Chris asked what "side by side" meant, liked it, and said "build it". Before: `digitizeMenu` put every
photo in ONE relay request, the model read them in turn, and the wait was the sum (about 135 output
tokens a second). Now, for 2 to 8 photos:

- **App:** `digitizeMenuByPage` sends one `{messages}` per photo to `POST /api/ai/scan-pages`, each with
  the one-page prompt (`menuScanPrompt(true)`: "this is ONE PAGE", report `lang`, and put dishes that
  carry on the previous page's section into a FIRST section named `""`). `mergeMenuPages` folds the
  pages in photo order: the empty-named first section joins the previous page's last section;
  same-named sections anywhere become one (case-insensitive); a dish read twice (overlapping photos,
  same name and same price via `menuPageItemKey`, so "8" = "8,00") is kept once and the fuller
  description wins; same name at a different price stays two dishes. `finishDigitizedMenu` (the old
  tail of `digitizeMenu`, now shared) normalizes both paths to the same shape.
- **Server:** `ai_scan_pages` fans out with `asyncio.gather`, 4 at a time (`_SCAN_PAGES_PARALLEL`), max
  8 pages. **One `enforce_ai_limits` and one `record_usage` for the whole scan**, so it costs ONE call.
  That is why it is a server endpoint and not N relay calls from the phone: the allowance counts
  calls (Chris's 2026-09-22 choice, recorded at `MENU_TEXT_ONE_PASS`). A failed page is retried once
  alone after the gather (parallel bursts are what trip a rate limit); still failing, it returns
  `{"error"}` for that page. `_ai_call_failsafe` now holds the provider call + both fail-safes for the
  relay and scan-pages alike. Log: `[AI] scan-pages done user=.. pages=.. ok=.. retried=.. secs=..
  slowest=.. in=.. out=..`. **Switch off from Railway: `AI_SCAN_PAGES=off`** (404; the app falls back).
- **Falls back to the old single request, never worse than before,** when: the server says no (404,
  older server), a page errored or hit `max_tokens`, fewer pages came back than were sent, or
  **the pages are in different languages** (`menuPagesDisagreeOnLanguage`). That last one is the
  design constraint: only a request that sees every page can pair "the same dish in two languages";
  read apart, every dish would be listed twice. **Cost of a fallback: the pages were already read, so
  that scan counts as two calls.** Logged as `[VISION] Pages not read separately (<why>)`.
- One photo, or more than 8, is read exactly as before.

**Verified:** server, 17 checks on the real endpoint with timed stand-in calls (4 x 0.3 s took 0.31 s,
never more than 4 in flight, one gate, one usage record, retry, kill switch); app, 22 checks on the
real functions cut out of `index.html` by Babel source positions (`scratchpad/test_scanpages_front.js`).
Live endpoint answers 401 with no sign-in. **NOT verified: a real multi-photo scan.** Unknowns only a
real one can answer: whether the model reliably uses the empty section name for a continued section
(if it invents a heading, the merge leaves a stray section), whether parallel calls hit the
provider's rate limit on this account, and whether per-page reading is as accurate as whole-menu
reading. Read the first real merged menu against the paper.

**Diagnosed the same day, NOT fixed (Chris dismissed the card; do not build without his word):**
- ~~Photo upload leaves the visit form stuck.~~ **FIXED in 1.511.0, see the section above.**
- **There is no record of what you sent.** `GET /api/shares` lists only what was sent TO you, and a
  `shares` row is deleted when the friend saves or dismisses it. The History line "Sent to <name>"
  (`/api/shares/activity`) reads those same rows, so a name DISAPPEARS once that friend deals with the
  item; places, menus and lists show nothing at all. A real "Sent" list needs a durable record written
  at send time (a small table, or rows marked handled instead of deleted): a live database change.

### Sonnet 5.5 for every AI task; scans skip up-front thinking; calls are timed (2026-10-11, backend 0.134.0)

Chris: menu scans "take a while", should we move to a newer model? **Decision (his): Sonnet 5.5 across
the board.** He was offered scans-first and "stay on Sonnet 5, fix thinking only" (my recommendation
once the price turned out equal) and chose the full move.

**Measured before changing anything** (Railway log, 22 scans, 10-08 to 10-11, by pairing `POST relay`
with the next `relay success` for the same user): median about 56 s, 9 of 22 over 80 s, longest 210 s.
With the `[COST]` line's token counts: **about 135 output tokens a second**, and a scan is 4,000 to
17,000 output tokens. Scan time is output size divided by that rate.

**What was configured before: nothing.** The relay sent model, max_tokens, messages and system only.
So every task ran on the provider default, which on Sonnet 5 AND 5.5 is **adaptive thinking at high
effort** (Anthropic's thinking table, read 2026-10-11): the model reasons privately first when it judges
that useful, billed as output. Evidence it was happening on scans: the SAME photo scanned twice cost
17,234 output tokens then 11,904; another pair 11,296 then 9,088. Strong evidence, not proof.

**What changed:**
- `AI_MODELS_BUILTIN`: all 8 tasks -> `claude-sonnet-5-5`. Alias `sonnet` -> 5.5; new alias `sonnet-5`.
  **Revert with no deploy: `AI_MODEL_DEFAULT=sonnet-5` in Railway** (or `AI_MODEL_OCR_MENU=...` for one).
- `_thinking_kwargs(task, model)`: for `AI_TRANSCRIBE_TASKS` (ocr_menu, ocr_receipt, translate_menu)
  it sends the setting that stops up-front thinking. **Each model spells it differently and rejects
  the others with a 400:** Sonnet 5.5 = `{"type":"between_tools"}` ("disabled" is a 400); Sonnet 5,
  Opus 5, Sonnet 4.6 = `{"type":"disabled"}`; Opus 5.5 cannot turn it off, so nothing is sent; any
  other model gets nothing. Judgement tasks (help_me_order, explain_menu, estimates, place_about) are
  unchanged. Effort is left at the default everywhere. Switch back: `AI_TRANSCRIBE_THINKING=on`.
- **Fail-safe in the relay**, because neither setting could be tried against the real provider before
  release (the key is only in Railway): a 400 while a thinking setting was sent retries once without
  it; a 404 on the model falls back to `claude-sonnet-5`. Both log `[AI] ... refused` / `not found` as
  errors. Grep for those after the first real scans.
- Relay success line: `[AI] relay success user=.. task=.. model=.. secs=.. in=.. out=.. stop_reason=..`.
- **Cost table corrected.** `AI_PRICES["claude-sonnet-5"]` said $3/$15; the real price is $2/$10 (the
  rise planned for 2026-09-01 was cancelled, per the pricing page). Recorded cost ran 50% HIGH for six
  weeks (a scan logged 19-28 cents, really 13-18). 5.5 added at $2/$10. `_price_for` now takes the
  LONGEST matching prefix, since `claude-sonnet-5-5` also starts with `claude-sonnet-5`.

**FIRST REAL CALLS, 2026-10-11 evening (Railway log, filter `secs=`):** both new settings were
accepted by the provider: no `refused` and no `not found` line, so neither fail-safe fired. One real
menu scan: `task=ocr_menu secs=24.3 in=15608 out=5198` = **214 output tokens a second, against about
135 on Sonnet 5**, and a far smaller answer than the 10,000-17,000 tokens scans were costing (no
thinking tokens). Chris, the same evening: "scanning has gotten a lot faster". Other tasks:
help_me_order 4.0 s, estimate_photo 2.3-4.0 s, all `end_turn`. One scan is one data point; quality was
judged by Chris using it, not checked against paper. That scan went through the relay (one request),
so **scan-pages has still not run for real**.

**Verified before release:** 26 checks on the real sections with a stand-in provider (`scratchpad/test_sonnet55.py`);
live log shows `models in force: ['claude-sonnet-5-5']` and `up-front thinking on scans/translations:
off`. **(At release:) NOT verified: a real AI call on 5.5.** Nothing has run on it yet; the first scan is the test.
Compare its `secs` and `out` with the baseline above, and read the menu it produced for missed dishes
or wrong prices before calling it better. If quality drops, revert first, investigate second.

**Found on the way, not fixed:**
- **Thinking counts toward `max_tokens`.** Help me order asks for 700 and group help for 400, with
  thinking on. One Help me order call on 10-10 20:00Z stopped at exactly 700 (`stop_reason=max_tokens`),
  so an answer was cut off. 5.5's effort levels are recalibrated and may think more. Watch the new
  success line for `stop_reason=max_tokens`; the fix is headroom on those calls or a lower effort.
- **Bigger speed levers than the model:** every photo goes in ONE request and the phone waits for the
  whole answer (no progress shown); and the digitizer's JSON repeats empty keys on every dish
  (`notes`, `calories`, `tags`). Reading pages in parallel, showing dishes as they arrive, or a leaner
  output shape would each cut the wait more than a model swap. Not built; propose before building.
- The app's advisory `VISION_MODEL` constant in `index.html` still says `claude-sonnet-4-6`. Harmless:
  the server routes by task and ignores it.

### Firecrawl credits: who is spending them is UNKNOWN; the balance is now read every 15 minutes (2026-10-11, backend 0.133.0)

The portfolio overview session asked whether this session's testing had spent Firecrawl credits: the
balance fell from 141 to 95 between two of this session's deploys on 10-11 (01:42Z and 11:21Z) with
no menu-from-link call on the live server. **Measured answer: not this session, not this server.**

- This session's transcript: 4,635 tool calls, none a Firecrawl connector call, ever. It never runs the
  backend locally and never reads the key; tests use stand-ins. In the 10-11 window, 111 tool calls,
  none able to reach Firecrawl. On 10-07 it made no tool call between 01:05:39Z and 02:46:59Z, so it was
  idle during the 02:02Z-02:07Z burn Firecrawl emailed about.
- Railway deploy log, 10-11 01:30Z-11:30Z, filter `MENU` (case-insensitive: WEBMENU, FINDMENU, MENUPIC):
  no scrape line. Four balance checks at cost 0.
- **The "tied to deploys" pattern was a sampling artefact.** The balance was read only at startup, 60s
  later and every 12 hours after startup, and each deploy restarts that clock, so a drop could only
  surface at the next deploy.
- **Search blind spot:** `_firecrawl_screenshot` logs under `[MENUPIC]` and its success line does not
  contain the word "firecrawl". Filter `MENU`, not `WEBMENU`, to see every scrape path.

**SUPERSEDED the same evening (backend 0.136.0): back to every 12 hours.** Chris: "you don't have to
check fire crawl every 15 minutes. That seems excessive." The spender had been found by then. Each
12-hour reading logs one line (the change, or "unchanged"). To time a drain again, set
`FIRECRAWL_CHECK_MINUTES` in Railway for a while (floor 5; a typo falls back to 12 h); no code change.

**Change (as first built, 0.133.0):** `_fc_credit_loop` polled every 15 minutes (`_FC_CHECK_EVERY_S`), silently unless the
number changes: `[FIRECRAWL] credits changed A -> B (-N) within the last 15 min` (a warning), plus one
"unchanged" line every 12 hours (`_FC_HEARTBEAT_S`). Cost is 0 credits, measured at every startup; a
nonzero cost still backs off to daily. 10 checks on the real section with a scripted balance series
(`scratchpad/test_fc_watch.py`). **Not yet seen live:** a change line (needs a real drop).

**SOLVED later on 2026-10-11 (reported by the portfolio overview session from Firecrawl's own activity
log; not re-read by this session):** the spender was Chris's own research through the Firecrawl
connector in claude.ai and phone chats, on the same Firecrawl account as MenuCaptain's key. 905 used:
connector 865 (one research run = 725), ChatGPT/Codex 36, **MenuCaptain's own API use 4**.

**Decisions, all Chris, 2026-10-11, in this session:**
- **No second Firecrawl account and no new key** ("I don't wanna mess around with A new API"). The
  overview session had recorded "separate accounts"; he reversed it here. MenuCaptain stays on the one
  shared account with the key already in Railway. Nothing changed on the server.
- **The connector stays on, and Claude asks before every use** ("I can use fire crawl It absolutely
  needs it, but it should ask"). For this session that replaces the old standing rule "never use the
  Firecrawl connector": it may be used when a page cannot be read any other way, after a card with a
  credit estimate. Built-in WebSearch/WebFetch still come first.
- Looked up for the account question and still true: Firecrawl's terms (updated 2026-10-07) are silent
  on second accounts; Hobby is 5,000 credits for $19/month or $190/year (pricing page, 2026-10-11).

**What that means for the app:** the 1,000 monthly credits remain shared with Chris's research. 95 were
left at 13:31Z on 10-11; the period ends 2026-10-25 19:35 UTC. At 0, menu import from a link stops
working on sites that block a plain fetch (camera scans are unaffected). The 15-minute watch is the
early warning: `/health` shows `menu_link_credits` low/out, and the log times every change.

### Replies: on the place page, a way in after saving first, and email links (2026-10-11, app 1.509.0, backend 0.132.0)

Chris asked for the first two known gaps of replies to be closed together, and reported an email link.

**1. A way in after saving first.** Saving a share deletes the inbox item, and the reply box lived on
it, so a friend who saved before saying anything was stuck. `ShareInbox.clearOpened` (every save path,
including "I was there") now calls `onKeepDoor(replyDoorFor(share))` BEFORE the delete. A **door** =
`{uid, name, kind, key, title, place, city, at}`: who shared it, the conversation's subject, and the
place's name/city slugs. App's `keepReplyDoor` stores doors in **`meta.reply_doors`** (one per person per
subject, newest first, cap 200) through `saveMeta`, so they sync with the account like `conn_names`.
**Dismiss leaves no door** (dismissing means "not for me"). Shares saved before 1.509.0 have no door.
Road not taken: stamping `shared_from` onto the saved restaurant record. The save code writes
restaurants in five branches across two components (new, existing match, want-to-try, log-my-visit,
PublishedMenu), each straight to the server; one hook in the inbox was far less to get wrong.

**2. Replies on the place page.** `RestaurantDetail` shows, under the cuisine line, every conversation
about this place: for the SHARER by exact subject key (`replyKeysForPlace`: `place:<where>`,
`menu:<where>`, `menu:<where>:<label>` for each menu, where = name slug + city slug, the same recipe
`replySubject` uses on the friend's phone), and for the FRIEND by door (`replyDoorsForPlace`: same name,
same city unless either side has none). A door with no conversation yet renders `ReplyStarter`
("<name> shared this with you - Reply"), which opens `ReplySheet` with `start` (reaction chips on).
A door also covers a place saved from a friend's VISIT ("Want to try"): its subject stays the visit.
History does the same for a joined visit (door key `visit:<sv>`). Both hold the open conversation as
`{uid, key}` (person + subject), not a thread id, so it can open before anything is said.
**Limit:** if the sharer renames the place or changes its city after sharing, their place page no
longer finds the conversation (it is still under Replies). Keys are built from current name + city.

**3. Email links (backend 0.132.0).** Chris tapped the button in an "accepted your friend request" email
and met a bare sign-in page. **On iPhone a web link cannot open a home-screen web app**; the browser has
its own storage and sign-in. That only ends with the store build (universal links). The fixable part:
the three friend-request emails and the share email linked to bare `APP_URL`, so the sign-in page gave
no explanation and left the reader on Home. They now use `?open=connections` / `?open=shares`, which
the app already handles (`arrivedFor` card: "this opened in your browser, sign in once", then straight
to the screen). Still bare: the group-order "placed" email (no `?open=` destination for an order).

**Verified in the preview** with the real components and the real place-page block sliced out of
`RestaurantDetail`: sharer sees only this place's conversation (another place's is not shown); a door
shows one starter (a door for another place is not shown); the starter opens an empty sheet with
chips; the first reply uses the door's subject key and the starter becomes a preview line; a place
saved from a visit replies under `visit:<sv>`; saving in the real ShareInbox hands over a correct
door and Dismiss hands over none. `verify_names.js` clean. **NOT verified:** App's `keepReplyDoor` /
`saveMeta` write and the History starter (wiring only, not run signed-in); two real accounts; the
real emails.

### Replies between friends, attached to what was shared (2026-10-10, app 1.508.0, backend 0.131.0)

Chris asked whether the app had messaging with friends. It did not. Offered: replies on a shared item,
reactions only, full chat, or nothing. **He chose replies on a shared item.** Full chat was the road not
taken: phone notifications are off, so loose messages would sit unseen, and it raises more store
questions. A conversation here is always two friends + one SUBJECT (a visit, place, menu or list).

**The finding that shaped it:** a `shares` row is an inbox item. `ShareInbox.clearOpened` and Dismiss
DELETE it. A reply hung on that row would vanish the moment the friend saved the thing. So replies have
their own table and name their subject by a key the app builds (`replySubject`): `visit:<shared visit
id>`, `place:<name slug>:<city slug>`, `menu:...`, `list:<title slug>`, plus a title snapshot.

- **Table `share_replies`** (`sql/share_replies.sql`), applied live 2026-10-10 with Chris's yes and
  verified: RLS on, 0 policies, anon/authenticated no access, service_role full. `thread` =
  `<lower uid>|<higher uid>|<subject_key>`, built by the backend only. Both user columns cascade from
  `auth.users`, so account deletion removes them.
- **Backend:** `POST /api/replies`, `GET /api/replies` (all the caller's threads + unread count),
  `POST /api/replies/read`, `POST /api/replies/delete`. Friends only = accepted connection and no block
  either way (`_reply_friends`); both refusals are the same 403 so a block is never revealed. Reading is
  filtered the same way, so unfriending or blocking HIDES a thread without deleting evidence. Delete is
  two deletes pinned to the caller as sender / recipient; either person removes it for both (same rule
  as a share). Body max 500. `reply` is a new report kind: only the recipient can report, and the report
  note carries the words (`[reply said] ...`) because a thread can be deleted before anyone looks.
- **Email (Chris's choice): first unread only.** A reply emails the other person only when they have
  nothing unread in that thread; checked BEFORE the insert; a failed check sends nothing. Push is called
  too but is inert (no `device_tokens` table).
- **App:** `ReplyThread` (messages, reaction chips when `canReact`, input, per-message report) is used
  in three places: a card at the top of the page opened from Shared with you (`tail={3}` folds older
  replies so the thread never buries the thing shared); a **Replies** section at the top of Shared with
  you (opens full-screen, swipe or button to delete); and `ReplyPreviews` + `ReplySheet` on a visit in
  History for the sharer (matched by `visit:<v.sv>`). App holds `replies {threads, unread}`, refreshed
  with `refreshShares`; a Home banner shows when unread changes; the app-icon badge counts it.
  Reactions: Want to go / Looks great / Been there. Only the person it was shared WITH gets the chips.

**Verified:** 31 checks on the real backend section against an in-memory database
(`scratchpad/test_replies.py`: friends only, block hides both ways, third person sees nothing, one
email per unread stretch, escaping, report, delete). The real components rendered in the preview with a
fake server: react, send by Enter, read-marking, refusal message, report sheet, delete, a new thread on
a place. Live endpoints answer 401 without a sign-in. **NOT verified: two real accounts end to end, and
the real email.** First real use should check both.

**Known gaps, on purpose for v1:** ~~a friend who saved a share WITHOUT replying first has no place to
start a conversation later; the sharer of a place sees replies only under Replies~~ **both closed in
1.509.0, see the section above.** Still open: no per-message delete.

**Privacy policy updated in the same release, wording approved by Chris:** replies added; the
shared-visit description corrected (it DOES carry the star rating and dish names); in-app account
deletion described as it is; effective date 2026-10-10. **Store privacy answers:** typed messages
between users are a new content type ("other user content" / messages). Re-check the App Store and
Play data-safety answers before submitting.

**New tool: `menucaptain-native-build/verify_names.js`.** Fails when the working `index.html` uses a
name it never defines that the last commit did not (a typo, or a function moved while still called).
The compile check cannot see those. Run it after `verify_compile.js`, before committing.

### Sign-up: one email box, a two-way switch, and no talk of a confirmation email (2026-10-10, 1.507.0)

Chris watched somebody sign up and it confused them: Create account was hard to find, the screen
seemed to ask them to check their email, and nothing said the account was theirs once they finished.
Re-checked first: `/auth/v1/settings` still reports `mailer_autoconfirm: true`, so no email is sent.

- **Sign in / Create account is a two-way switch** (`.auth-switch`) above the Email field, hidden only
  in the forgot-password view. Create account used to be a text link under a Sign in form. The chosen
  side is outlined, not filled, so the one filled button on the screen stays the action.
- **The second "Confirm email" box is gone** (`email2` state removed). Chris asked to pre-fill it; a
  pre-filled box only copies the first and checks nothing, and its label read as "go and confirm by
  email". He chose one box plus the read-back card. The typo guard is now `emailDomainSuggestion` and
  the read-back card only. The card's button is "Yes, create my account" and its text says the account
  is created on the spot and nothing is emailed. A line above the Create account button says the same,
  because the header has scrolled away by then on a phone.
- **Three false messages removed**, with `pendingConfirmEmail` and the dimmed Sign in button: the
  rate-limit reply ("we just sent your confirmation email"), the no-session fallback ("we sent a
  confirmation link") and the sign-in error ("your email may not be confirmed yet"). Wrong sign-in
  now says "That email and password don't match. Check both, or tap Forgot password."
- **No session back from sign-up** now signs in directly with the credentials just entered; only if
  that fails does it switch to sign-in with "Your account is created. Sign in below...".

**This reverses the 2026-09-28 note below** that the "confirmation is on" branch was left in place on
purpose. Chris asked for it gone. **Tripwire: if email confirmation is ever turned back on in
Supabase, restore a "check your email" path in `signUp` FIRST**, or new people will be told to sign in
to an account that cannot sign in yet.

Checked on the real component in the preview at phone width: switch, one email box, "Did you mean
gmail.com?", the read-back card, no sideways scroll, and no network call before "Yes". **Not run:**
the final "Yes, create my account" tap (it would create a real account) and a wrong-password sign-in
(it would hit the live sign-in with a made-up address). Both are wording changes on existing paths.

### A shared visit says what makes the place special (2026-10-10, 1.506.0)

Chris wanted to share more than the meal. `visitSpecial(restaurant, menuList)` builds
`{ab, src[], sig[], off[], own}` = About this place (<=1200 chars) + up to 3 http(s) sources, signature
dishes (`it.sig`, <=5), off-menu / specials (<=8), and the restaurant's own `house_story` (<=1200);
`buildVisitPayload(..., special)` adds it as `o.sp` unless `special === false`. VisitShareSheet shows one
checkbox, default on, with `visitSpecialSummary` listing exactly what goes; both share paths pass it.
PublishedVisit renders a "What makes it special" card after the meal, each part labelled by whose words
it is. **Decision recorded:** `house_story` was private by design (it is the restaurant's text); Chris
chose to include it on VISIT shares, labelled "from the restaurant". Place shares still do not carry it.
The private `notes` field is never sent (asserted with the switch on and off). No new data category
for the store privacy answers: a shared visit already carried user-authored content.

### Flags on Show English (2026-10-09, 1.504.0)

Chris's idea. When Show English is on, the original dish name carries the restaurant's country flag and
the English name the US flag; the Show English button shows both. Dish NAMES only (descriptions would be
hundreds of flags). **Corrected in 1.505.0:** one pair per dish on whichever line was translated - the
name when its English differs, otherwise the description - because Italian dish names stay Italian and
name-only flags never appeared on Chris's first Italian menu. **Confirmed working on Chris's phone 2026-10-09.** Origin flag = `countryCodeFromAddress(restaurant.address)` (last address segment,
accents folded, English and local spellings in `COUNTRY_CODES`), NOT the menu's language: a Spanish menu
in Mexico gets Mexico's flag. Unknown country -> no flag; a US place -> no origin flag (US on both lines
says nothing). `flagEmoji` builds regional-indicator pairs so the source stays ASCII. Windows renders
flag emoji as letters; check on a phone.

### A visit rename can fix the menu too (2026-10-08, 1.503.0)

When a visit dish's old name matches an item on this place's menu (`findMenuItem`), the Rename dish box
offers "Also fix it on the menu", **unticked by default** (a typo should travel; "medium rare" should
not). Ticked, VisitForm calls `onRenameMenuDish(match, name)` -> App's `renameMenuDish(rid, mid, si, ii,
name)`, the same function Edit dishes now uses (extracted from the MenuDetail JSX), which renames the
menu item and cascades to visits at that place. Road not taken: always fix the menu (personal tweaks
would leak onto it).

### Visit dish rename keeps its photos; a pencil says it's tappable (2026-10-08, 1.502.0)

Tapping a dish name in Edit visit has long opened "Rename dish" (`editDish` / `saveDishRename`); nothing
signalled it, and I told Chris it didn't exist before checking. Now a small pencil follows each name.
**Bug found while checking:** dish photos live in `dishPics` keyed by the lowercased name and the rename
never moved them, so renaming a dish with photos dropped them on save. `saveDishRename` now moves the
entry (capped at `MAX_DISH_PHOTOS`).

### Who a visit was shared with (2026-10-08, app 1.501.0 / backend 0.130.0)

Chris asked how to see who he shared a visit with. In-app sends were already stored (`shares`, payload
carries the visit's shared-record id as `sv`) but never shown; visit LINK opens were not counted at all
(only place links were; I had told him otherwise, and corrected it before building).
`GET /api/shares/activity` returns `{sv: {to:[names], opened, saved}}` for all the caller's shared visits
in one call (History draws every card), scoped to `created_by` / `from_user_id`. The public visit page
now records anonymous `share_events` (kind "visit", slug = sv): "opened" per load in
PublishedVisitLoader, "saved" when someone starts their own visit from a PUBLIC link. History shows
"Sent to ... - link opened N times - saved once" under each shared visit. Counting started 2026-10-08;
3 of 10 early visit sends predate the `sv` id and cannot be matched. Known: the sharer opening their own
link counts. Not on the place page's visit list yet, History only.

### Renaming a menu dish fixes it in your visits there (2026-10-08, 1.500.0)

"Beef Fillet" scanned as "Beef Filler" and was already logged. `onRenameItem` now also renames that dish
in visits to the SAME place (exact old name, plus the picker's "Name (Section)" form), reads visits via
`visitsRef` (a rename straight after logging sees the new visit), and toasts the count. Other places
and hand-typed variants are untouched. Not done: teaching the scan to "correct" misreadings, which
would fight the copy-as-printed rule and could "fix" real unusual names.

### Move a whole menu into another (2026-10-07, 1.499.0)

The way back after a split: `splitMenuSections` refuses to move a menu's last section, so a
one-section split-off menu could never rejoin Main. MenuDetail gets "Move into" (shown when
`otherMenus` is non-empty; target preselected when there is one): App's `onMergeInto` appends the
source's sections to the target, `mergeTranslation`s any translation, removes the source, opens the
target and flashes "Moved into ...". Road not taken: letting Split move the last section out (hides
the way back). New `merge` icon (our own drawing). **Confirmed working on Chris's phone 2026-10-07.**

### Split is findable: info dot + a split icon per section (2026-10-07, 1.498.0)

Chris found Split "not that obvious". An InfoDot sits beside the Split button; each section header in
MenuView gets a split icon (`onSplitSection`, passed only by MenuDetail and only with 2+ sections) that
opens a one-line panel under the section, name prefilled from the section, calling the same
`onSplitMenu([si], name)`. `.msec-head` was a lone `<button>`; it is now inside `.msec-headrow` beside
the icon button (no nested buttons). **Icon: new `split` (our own drawing, a stem branching into two
arrows).** Rendering showed `nodes` reads as Share almost everywhere, so it no longer marks Split.
Group order still uses `nodes`.

### Dish picker: collapsed sections; "/" lists become choices (2026-10-07, 1.497.0)

- Visit-form picker sections start collapsed, one open at a time (`pickOpen`, "menu:section"); a closed
  header shows "N picked". Single-section menus have no header and stay open.
- `choiceParts`: a line with 3+ " / "-separated parts (each <= 60 chars) becomes separate chips; two-part
  names stay whole ("Surf / turf"), unspaced slashes untouched ("AC/DC"). Known imperfection: "Red /
  white / rose wine" -> Red, white, rose wine. Picker only; the saved menu keeps the printed line, so
  `findMenuItem` won't ground a split part's estimate in a menu description.
- Both scan prompts gained an ALTERNATIVES rule (choices on one line -> separate items with the line's
  price; a single slash-named dish stays one), so fresh scans fix it at the source.

### A quiet Translate link on menus that look English (2026-10-07, 1.496.0)

`canTranslate` no longer requires `menuLooksForeign`: any menu not yet confirmed English (`translation.lang
=== "en"`) can be translated. Foreign-looking menus keep the "Show English" pill; others get a small
"Translate" text link in the same place-card spot, so a misjudged foreign menu is never stranded. On a
truly English menu the tap costs one AI request, records `lang:"en"`, and the link disappears for that
menu. Road not taken: the pill on every menu (clutter on English menus).

### A restaurant's own story from a photo (2026-10-07, 1.495.0)

Chris photographed FIRE's "Opposites attract" page and asked where it fits. It belongs in **In their
words** (`restaurant.house_story`), which only ever filled from a menu scan. RestaurantDetail now offers
"Add their story from a photo" / "Replace from a photo" (`onSaveHouseStory`): it reuses `digitizeMenu`
(one AI request, 1600px for small print) and shows the text before saving, because it is presented as
the restaurant's words. Also fixed in Add a menu: a page with **no dishes** used to reach review with zero
sections and save an EMPTY menu (and a re-scan would have crashed on `menusToSave[0]`); now it saves
only the story, is never a replace, and the review card and toast say so.

### The vote that could never be cast (2026-10-07, app 1.494.0 / backend 0.129.0 / DB)

Chris tapped the update banner and got "Where shall we eat?" as an error. Reading the server log
through the Railway plugin unrolled three faults:

1. **Update reload collided with vote links.** `applyUpdate` reloads onto a cache-busting param; it
   was `?v=<version>` since June, and vote links became `?v=<code>` on 2026-08-09. The router's
   `[?&]v=([A-Za-z0-9]+)` read "1.493.0" as vote "1" -> GET /api/group/1 -> 404. Now `?_upd=`, and the
   `v=` / `g=` patterns require the code to end cleanly (`(?=&|#|$)`) because the OLD copy performs the
   reload and the NEW copy parses it; a version-shaped `v=` / `_upd=` is stripped from the address bar.
   `isDeadVote` had masked it: it only drops a code after one failure per device.
2. **No vote ballot could ever save.** `group_orders.id` is uuid; `sql/group_vote.sql` created
   `group_vote_ballots.order_id` as **bigint**. 0 ballots ever, 1 vote created. The vote feature had
   never been tested with real people (see the MenuCaptain memory), which is how it survived.
3. **`group_order_views` never existed live** (`sql/group_seen.sql`, 2026-08-01, never run, and also
   bigint). So "who has opened this order" never worked ("seen not recorded" in the log), and the 30-day
   retention sweep died on it every night (log failures back to 2026-09-30; likely since it shipped
   2026-09-22). The retention promise in the privacy labels was not being kept.

Fixed: migration `group_order_id_types_uuid` (Chris's yes; both tables empty) makes both uuid, creates
the views table with RLS and a service_role grant; repo scripts corrected and the migration kept as
`sql/group_order_id_types_uuid.sql`. The sweep now skips a missing child table (PGRST205) instead of
aborting; any other error still raises. After the redeploy the sweep cleared **46** sessions past
retention to **0**. Swept every table the code names against the live schema: only `device_tokens`
(push) is missing, and push was removed for v1, so it is noted, not built.

**Italy (same release):** detection gains Italian function words (ai, agli, allo, dei, delle, degli,
il, e, nel, sul, sulla), tested on plain Italian (offered) vs an English Italian-American menu (not);
the two-languages rule covers same-line Italian/English and keeps local + English when 3+ languages.

### Menus printed in two languages; Show English at the top (2026-10-07, 1.493.0)

- **Bilingual menus** (La Bona Sort, Barcelona: Spanish pages above English pages). The digitizers'
  new TWO LANGUAGES rule: list each dish once in the local language, return the menu's OWN English as
  `name_en` / `description_en` (section `name_en`), copied word for word, absent on one-language menus.
  `printedEnglish()` lifts them into `menu.translation` (`source:"menu"`, `lang:"printed"`, keyed by
  `trKey` on the normalizer's trimmed wording) BEFORE the normalizer drops unknown fields;
  `_mergeMenus` merges chunk translations; all three save branches attach `result.translation`.
  `mergeTranslation` keeps `source` only when both halves agree. Show English then shows the printed
  English, labelled "English as printed on the menu". Road not taken: asking which language to keep
  (loses one, and pays to AI-translate what the menu already printed). **Untested against a real
  scan of a bilingual board**; the first one is the live test.
- **Placement.** Chris couldn't find Show English (a screen and a half down). It is now a pill in the
  `.menu-head` place card; state + `toggleEnglish` moved to MenuDetail, MenuView takes `showEnglish`.
  Road not taken: an "EN" pill in the sticky fold bar (in reach, but cryptic).

### Places abroad get their city; photo estimates reuse the photo (2026-10-07, 1.492.0)

**Cities.** `cityFromAddress` recognised only a US "City, ST 12345" segment, so every place quick-added
from a search outside the US (Chris, Barcelona) was saved with `location: ""`: no city on the place,
its visits, shared visits (`city: rest.location`) or the city chips. The server's `/api/places/details`
always read cities worldwide from `addressComponents`; only search/nearby quick-adds used the client
parser. Still confidence-gated (a postcode must anchor it; blank beats a guess), now: US and Canada
(city is the segment before), postcode-first in the LAST THREE segments only (Europe, Latin America;
trailing 2-letter province dropped), city-then-postcode (UK, Japan). Earlier segments are the street,
where "1234 Something" is a house number. 19 addresses checked. A sync-time backfill fills BLANK
`location` from the address and writes only when something changed; a typed city is never touched.
`sv.city || cityFromAddress(sv.address)` when logging a visit from someone else's share. Share links
already sent are snapshots and keep the old (blank) city.

**Photo estimates.** Both visit-form estimates always opened the picker even with photos present.
Dish: with dish photos the button reads "Estimate from your photo" and uses the NEWEST (a better shot
added later wins; `alreadyKept` stops it being re-added as a dish photo; the conflict path carries the
flag). Whole plate: thumbnails of the visit's photos, "Which photo shows the food?", plus "Take a new
photo". Guessing the cover was the road not taken (a group-shot cover would loop). `photoSlotBlob`
loads a pending slot from memory or a saved one from the IndexedDB cache, else `ghGetRawFile`.

### Show English on a menu in another language (2026-10-07, app 1.491.0 / backend 0.128.0)

Chris asked how the app handles a restaurant in Spain with Spanish menus. Reading worked and Help me
order / Explain the menu answered in English, but there was no English menu, and **neither digitizer
said anything about language**, so a scan could drift into translating on its own. Decided with him:
translate on tap.

- **Both digitizers** (`digitizeMenu`, `digitizeMenuFromText`) now carry a LANGUAGE rule: keep the
  printed wording, never translate. The menu is the record; English is a separate layer.
- **`translateMenu`**: one relay call per batch of up to ~120 dishes (section boundaries), task
  `translate_menu` (Sonnet 5, routed in backend 0.128.0). Every line goes out with an id (`s2`, `s2i5`)
  and only ids the app sent are accepted back.
- **Stored as `menu.translation = {lang, at, sec:{origSectionName: en}, item:{trKey(name, desc): [enName,
  enDesc]}}`, keyed by ORIGINAL wording, never by position.** Renaming, splitting or reordering can then
  never attach the wrong English; a changed dish just shows none. Positional keys were the road not
  taken: smaller, but silently wrong the first time anything moves.
- Toggle offered when `menuLooksForeign` (30%+ of dishes carry accented letters or es/fr/it/de/pt
  function words) or a translation exists; a translation that comes back `en` marks the menu English
  and hides the toggle for good. Preference remembered per device (`mc_menu_en`).
- Search matches the English. Refresh drops the translation (content replaced); split carries it, and
  a split into an existing menu merges both (`mergeTranslation`).
- **Not yet translated:** shared menus, published pages and the group-order guest page still show the
  original only.
- Verified: 23 checks on the real code with a stand-in relay; rendered on the real stylesheet.

### The server watches its own Firecrawl credits (2026-10-06, backend 0.127.0)

Firecrawl's free 1,000 monthly credits back the menu-from-link fallback. Claude sessions using the
Firecrawl connector burned them to about 15% before anyone noticed (the connector is now off for
sessions; see the `firecrawl-credits-reserved-for-menucaptain` memory). Nobody could read the balance
without handling the key, which lives only in Railway.

`_fc_credit_loop` reads `GET https://api.firecrawl.dev/v2/team/credit-usage` at startup and every
12 hours; `[FIRECRAWL]` log lines carry remaining / plan / period end; `/health` carries only
`menu_link_credits` = ok / low / out / unknown (**exact numbers on the public page was the road not
taken**). Low = under 25% of plan or under 100. Firecrawl's docs are silent on whether the check costs
a credit, so startup measures it (two checks 60s apart): **measured 0**. A 402 from any of the three
scrape call sites flips the state to "out" at once via `_fc_note_refusal`. When credits run out,
imports from hard sites fall back to the normal can't-read path, which offers a screenshot; nothing
crashes. First reading: **142 of 1,000, period ends 2026-10-25 19:35 UTC**. Verified: 17 checks on
the real code with a stand-in Firecrawl, then the live log.

### Refresh dates the menu today; no fake "Main" note; "Edit dishes" (2026-10-04, 1.490.0)

- **Refresh keeps the old date - fixed.** The re-scan branch set `captured_date: presetMenu.captured_date`,
  so a menu pulled in October read "Captured May 30". No recorded reason existed. Now
  `result.captured_date || todayISO()`. **Do not use `last_updated` for this**: tag toggles, renames and
  photos bump it, so it means "last touched". Splits still carry the source's date (they move content,
  they do not re-capture it).
- **"Note from Christopher: Main".** `groupCreate` sends `title: menu.label`; `title` is also the quick
  order's typed note, and the guest page rendered it as "Note from <host>". Fixed on the READING side
  (`hostNote` in GroupOrderGuest: a title equal to `menu_snapshot.label` is no note) so open orders are
  covered and the host's Active group orders list keeps showing which menu. The vote page's `title` is a
  real question and untouched.
- **"Edit names & tags" -> "Edit dishes"**, with "Names, signature dish, diet tags" beside it; the old
  label hid the Signature star it also controls.
- Group orders expire 24 hours after creation: `group_orders.expires_at` defaults to
  `now() + '24:00:00'` (read from the live schema 2026-10-04 with the Supabase plugin). The host's open
  orders list is the **Active group orders** card on Home and You.

### Rename a menu by tapping its name; a mini header on the menu screen (2026-10-03, 1.489.0)

Chris could not find how to rename a menu titled just "Menu". The row pencil had done it for
months, but it was the only unlabelled button among labelled ones, and a bare pencil reads as
"edit the dishes". **The title is now the control** (`.title-btn`: inherits the heading's type,
trailing pencil is the only affordance, `aria-expanded` follows the rename card). Road not taken:
labelling the row button, rejected because that row already wrapped the date on a phone.

He then asked for "a distinguishable mini header". Two options were rendered on the real
stylesheet (accent eyebrow in the top bar vs a tinted card); **he picked the tinted card**
(`.menu-head`): place + captured date in the `.menu-row` tint with the book circle, so the menu
screen looks like opening the card you tapped on the place page. Buttons got their own wrapping
row; the date no longer wraps. The eyebrow was the road not taken: more compact and sticky, but
quieter. A render harness for this screen lives in the session scratchpad, served by the
`menucaptain-harness` entry in the Claude Code folder's `.claude/launch.json`.

### 1.488.0: a raw NUL byte, and a blank strip in the store app (2026-09-29)

`aggregatePicks` keyed its Map on section + a **literal 0x00 byte** + item. Right intent (a
separator no dish name contains), identical runtime value to the escape, so no behaviour change;
the real function sliced from before and after returned identical output. But the byte made
`grep` treat the whole file as binary and print "Binary file matches" instead of lines, which
silently hid results during a search, and would blind any audit tool that greps index.html. Now
the `\u0000` escape; the file has no control bytes. **Check for this after any Python patch
that writes an escape**: `\0`, `\b` and friends become real bytes inside a normal Python string.

Also found: Home wrapped `InstallHint` in a div with a 13px margin. `InstallHint` renders
nothing under Capacitor, but the wrapper still drew a blank band in the native app. Gated on
`!IS_NATIVE`. The rest of the "hide Add to Home Screen in the store app" roadmap item was
already done.

This was also the first ship through the promo refresh step: the builder flagged 1.488.0 as not
yet reviewed, it needed no inventory line, and the stamp moved to 1.488.0.

### The promo brief rebuilds itself every ship (2026-09-29)

Chris wanted the promo "always up-to-date as we're making changes". Decided with him: one page,
three parts, refreshed every ship, Claude drafts and Chris corrects. Built as
`MenuCaptain Promo/make_living_promo.py` + `living-promo-template.html`, published to the
existing promo artifact so the link did not change.

**What regenerates:** the live-status strip (repo versions checked against what the site and the
server report) and What's new, which is **every frontend version bump in its commit subject**.
Frontend only, and that is the privacy design: server-only work (the webhook guard, the function
grants) never bumps the frontend, so it cannot reach a page shared by link. A structural filter,
not a deny-list. The generator also refuses to write if the page would contain a server hostname
or an email address; both checks were proven to fire against copies.

**What stays written:** inventory, cuts, supers, do-not-film. The road not taken was generating
the inventory too: never stale, reads worse, and cannot judge what deserves screen time. The
template carries `data-inventory-as-of`; anything shipped after it is flagged on the page and
printed by the script, which is the check that stops the written half drifting the way the
.md brief drifted three weeks.

**An error found in the old inventory:** "Share a visit" said what you ordered stays private.
Shared visits have always carried dish names (the payload comment was corrected in 1.459.0 but
the promo copy never was). It now says what is really withheld: private notes and what you paid.
Six lines were drafted for 1.474 to 1.487 for Chris to correct. **About this place's Suggest from
the web is listed but untagged**, because it has not yet made a real call.

The old `MenuCaptain-Promo-Brief-2026-09-06.md` is superseded and marked so.

**Sharing is Chris's setting:** the artifact is shared by link, but viewers see a pinned earlier
version, so people he sent it to will not see updates until the pin moves to the live version
(page's Share menu).

### The Stripe webhook now applies only OUR subscriptions (2026-09-28)

FitnessCaptain Pro sells through the same MilSpo Life Stripe account (Chris, 2026-09-28), and
Stripe delivers every event of a subscribed type to **every endpoint on the account**. Found by
the FitnessCaptain session reading our webhook; verified here before acting.

Mostly junk rows keyed by a user id from another Supabase project. **The case that is not merely
untidy**, and which that session did not flag: `customer.subscription.updated/deleted` with no
metadata falls back to `_user_for_customer`. One person buying both apps with one email is ONE
Stripe customer, so cancelling FitnessCaptain would have flipped their MenuCaptain row to
cancelled. The guard runs before that fallback.

`_is_our_subscription` accepts on any one of: the price is ours, the user is already in our
subscriptions table, or the event carries `app=menucaptain` (checkouts now set it on both the
session and the subscription).

**The middle rule is the correction to the suggestion.** Price-only was proposed; it breaks the
day `STRIPE_PRICE_MONTHLY` points at the .99 price, because existing .99 subscribers would
stop matching and silently stop updating. Relevant to `hold/price-3.99`.

**Both degradations accept rather than refuse**, and log: with no prices configured the guard
cannot tell ours from anyone else's, and a failed ownership lookup is not evidence. Refusing
everything would break billing silently, which is worse than the pollution this prevents - the
opposite of the usual fail-closed default, because here the guard is the thing that can be wrong.

### Database functions are locked to the backend (2026-09-29)

The FitnessCaptain session also reported that its `record_ai_usage` was executable by the `anon`
role. **Ours was too, and so was every other public function**: `record_ai_usage`,
`record_places_usage`, `set_updated_at`, `rls_auto_enable` all answered `anon_can_run = true`.
Anyone with the public anon key could have pushed `system_meter` past the monthly AI breaker and
switched AI off for every user, or done the same to the Places breaker. The July RLS work never
covered this: **RLS protects tables, not functions.**

Fixed live 2026-09-29 by Chris in the SQL editor; the statements are now in
`dining-captain-backend/sql/function_grants.sql`. Blanket revoke from `public, anon,
authenticated`, explicit grant to `service_role`, and schema-level default privileges.

**Correction, 2026-10-06: those default privileges did NOT make later functions start locked**, as
this entry originally said. A per-schema default can only add to the global default, and Postgres's
built-in global default grants EXECUTE on new functions to PUBLIC (which includes anon). Verified
read-only against `pg_default_acl`: postgres has a public-schema entry (postgres, service_role) and
no global entry. Found by the portfolio overview session, which had already applied the global fix
to the other nine projects. The missing line is
`alter default privileges for role postgres revoke execute on functions from public;`, now in
`function_grants.sql` with a rolled-back probe that proves it. Existing functions were never
affected. **Applied live 2026-10-06** with Chris's yes, through the Supabase plugin, as migration
`default_function_privileges_private`; probe: `anon=f authenticated=f service_role=t`; the four
existing functions re-checked false/true and no probe function was left behind.

**The grant half is the dangerous one to forget.** Whether `service_role` holds EXECUTE explicitly
or through PUBLIC depends on the project's default privileges, and this project already surprised
us on tables. If a revoke took the backend's access too, nothing would show: `record_usage` and
`record_places_usage` log and swallow by design, so metering would just stop and the breakers
would never trip. **Verified both halves**: anon false AND service_role true on all four. A
before/after on `ai_usage` was tried first and could not tell "no AI call yet" from "metering
broken"; the two-column privilege check settles it without needing a call.

The frontend calls no RPCs (no `.rpc(` or `/rest/v1/rpc` in index.html), so nothing in the app
depended on the anon grant. Trigger functions are unaffected: EXECUTE is checked when a trigger is
created, not when it fires.

### A wrong email is caught at sign-up, all of it (2026-09-28)

With confirmation off, a misspelt address makes an account that works perfectly until a password
reset goes to an address that does not exist. The confirm-email box catches a random slip but not
the SAME slip typed twice, nor autofill filling both boxes wrongly. (That box was removed 2026-10-10,
1.507.0; the two layers below are now the whole guard.)

**Two layers, sign-up only:**
- **`emailDomainSuggestion`** - "Did you mean gmail.com?", live under the Email field. Matches
  against a list of real providers using **optimal string alignment distance**, so two swapped
  neighbours count as ONE slip. Plain edit distance scored "gamil" as two changes, tied it with
  mail.com and suggested nothing - on the commonest way fingers miss. Real providers near big names
  (gmx.com, proton.me, pm.me, me.com, att.net) are listed and never touched; distance 1 for short
  domains, 2 for longer; a tie suggests nothing. 32 checks.
- **A read-back card** before the account is created - Chris's idea. No rule can tell "chirs@" from
  "chris@"; people check an address they are SHOWN more carefully than one they retype. The domain
  correction sits on the same card, so it is one moment of checking, not two.

**The card's primary button is the correction when there is one.** The first render made the big
accent button "Yes, that's right" with the fix in a quiet button above it - a thumb goes to the
accent, so the card would have confirmed the very slip it exists to catch. Caught by rendering it.

**Sign-up only, deliberately:** on sign-in the account itself may carry the misspelling, and
"correcting" it would send the person to an account that does not exist.

**"Already registered" is now good news.** Somebody who signed up, thought it failed (no email) and
tried again got Supabase's raw "User already registered". Now the app switches to sign-in with the
address kept and says the account exists. A second attempt with a CORRECTED address is a separate
account and simply works; the misspelt one is a harmless orphan to delete in Supabase.

`signUp(confirmed)` treats only a strict `true` as a yes: wired to onClick it receives the click
event, which must not count.

### Sign-up sends no email, and now says so (2026-09-28)

Chris reported people signing up who "checked spam and never got the email". Supabase's public
settings (`/auth/v1/settings`) report **`mailer_autoconfirm: true`** - email confirmation is OFF, so
a new account is signed straight in and **no email is sent at all**. There is nothing to arrive.
People expect one because nearly every app sends one.

The three things a "missing email" report actually is, in the order to check them:
1. **Waiting for a confirmation that does not exist** - usually already signed in.
2. **Signed up in the browser, then opened the home-screen app** - iOS gives each its own
   storage, so the app shows sign-in and it looks as though sign-up failed.
3. **A password-reset email**, the one email the app genuinely sends (via Resend). Real causes:
   a typo'd address, the Gmail Updates tab, work-mail quarantine, or **Resend suppressing an
   address that once bounced** - which only the Resend dashboard shows.

Support playbook: ask "did the app let you in after you signed up?"; if genuinely locked out,
check Resend's logs for the address and Supabase > Authentication > Users for the account.

**Built (Chris picked one of four):** the sign-up screen now says there is no confirmation email to
wait for, and a one-time message says it again the moment a new account is in (a localStorage flag
carries it across the sign-in reload). The guide's troubleshooting explains cause #2. **Offered and
not built:** a browser-vs-app line on the sign-in screen, a better reset-email confirmation screen,
and Sign in with Apple.

**Stale comment corrected by this finding:** the sign-up code still carries a "confirmation is on"
branch and copy ("we sent a confirmation link"). It is unreachable while autoconfirm is on, and
left in place deliberately so that turning confirmation back on in Supabase still works.
**SUPERSEDED 2026-10-10 (1.507.0): that branch and its copy were removed at Chris's request; see the
tripwire in the 1.507.0 section.**

### About this place can be drafted from the web, with sources (2026-09-28)

`POST /api/place/about` runs Claude (task `place_about`, Sonnet 5, effort medium) with the
server-side **web search tool** (`web_search_20260209`, `max_uses` 3) and returns two parts - what
the place says about itself, and what people say - plus the sources used. The editor's **Suggest
from the web** APPENDS the draft to the About box; it never replaces what the user wrote, and
nothing saves until the place is saved. Sources persist as `story_sources` / `story_sourced_at`
and are listed, dated, under the About card. They are **not** in the share payload.

**How we got here, because the road not taken matters.** Chris first asked for an AI to "find
something unique". Ungrounded, that invents founders and dishes for small places, and About this
place travels in shares under the user's name. Then "what people are saying" ran into the
2026-09-06 licensing finding - Google forbids caching review content; Yelp, Foursquare and Reddit
forbid derived datasets - which ruled out harvesting reviews into a saved field. Chris clarified
he meant **an AI web search**, which is a different act: a licensed search tool reads public
pages and the model writes a short cited summary, the way Claude, Perplexity and ChatGPT answer
the same question. That is standard practice and a reasonable position, not a legal guarantee.

**Priced before building** from Anthropic's pricing page, read 2026-09-28: web search **$10 per
1,000 searches**, plus results billed as input tokens; Sonnet 5 $2 / $10 per MTok. Estimated
**7-11 cents a tap**, about three ordinary calls. **It counts as three against the allowance**
(Chris's call - the free tier is metered by spend), recorded as one usage row carrying the
tokens and the search cost (`record_usage` gained `extra_cost` so the monthly breaker sees real
spend) plus two rows carrying only the count. `_place_about_room` refuses up front when the call
would not fit - at 73 of 75 a three-call action would otherwise finish at 76.

**Four guards, each for a reason:**
- **Only sources the search actually returned survive.** Any URL the model names that did not
  come back from the search is dropped: a model invents a plausible link as easily as a plausible
  fact.
- **Nothing is better than padding.** It is told to return null for a part it cannot support.
- **Same place, same town.** Small places share names with others elsewhere.
- **Summarise, don't copy** - a few words at most from any one source.

A paused server-tool turn (`pause_turn`) is resumed, bounded at four rounds. Usage is recorded
in `finally`, so a failure part way through still records the searches that were billed.

**Not verified live before shipping:** the API key lives only in Railway, so the endpoint was
tested with a stand-in client (24 checks: both parts, a fabricated source dropped, tool and
effort settings, three usage rows with 2 cents on the first, pause_turn resume summing tokens,
an error-shaped search result, nothing found, prose instead of JSON, 73 vs 72 of 75, a blank
name). The first real tap is the first live call; its cost should be read from the `[ABOUT]`
and `[COST]` log lines and compared with the 7-11 cent estimate.

### A place's menu comes first and looks like a menu (2026-09-28)

Chris opened a place and could not quickly find its menu. Under "Menus (1)" the order was the
panel of menus other diners shared, the dietary chips, the Not-on-the-menu card, and only then the
menu - **fourth**, labelled "Main" with nothing marking it as a menu. "Main" alone reads as a
course or a dining room.

Now: your menus come first, each led by a book icon in an accent circle so the row reads as a
menu before the label is read. `menuDisplayLabel` shows a label of exactly "Main" as **"Main
menu"** and leaves every other label alone - a blanket "+ menu" suffix gives "Wine List menu".
The off-menu card follows the menus, renamed **"Not on the menu / specials"** because a special
is the thing people most want to record there and the old name did not say so. The panel of
menus other diners left drops below your own once you have one; with none it stays on top,
which keeps the 2026-09-13 decision that arriving at a place offers what others left.

**Accent (1.485.0).** Chris picked option A of three rendered mockups: your menu cards carry a
faint accent tint and edge, and the Menus heading gets the same accent bar as form section
headers. Tint via color-mix on var(--accent), so it follows the theme; fixed Warm Brown values
are declared first as the fallback. The rejected options were one tinted panel around all menus
(a box around boxes) and a coloured heading alone (menus still looked like every other card).

### Add a menu asks what you have; links no app may read are caught (2026-09-28)

**The labels.** The three routes were named by mechanism - "Choose / take photos", "Link to a
menu online" - under a card that only talked about photos, so the reader had to translate each
into "is that what I've got?". Chris suggested "I have a link to paste" and the idea generalises:
the screen now asks **What do you have?** and the options answer it - *Nothing yet - find it for
me*, *I have the menu or a screenshot*, *I have a link to paste*. The iPhone slow-photo warning
moved from permanent fine print to the moment it is actually happening.

**The dead ends.** Chris pasted a Google listing for a coffee shop whose menu he could plainly see.
The honest position, which took two corrections to reach:
- It is **not impossible** to read. Google search, Yelp and TripAdvisor are readable with a
  residential render. For Google and the review sites the reason not to is **their terms**, which
  an App Store app has to respect. Facebook and Instagram add a login wall.
- The Places API **does not help**. It has no menu field; what we request is name, address, phone,
  website, rating, price, hours, summary, status and photos. The typed menu on a Google listing
  comes from the owner's Business Profile and is only available to that owner. Following the
  listing's *website* works for places that have one - Pink Coffee's is a Facebook page.
- What the person CAN do is capture what is on their own screen: **screenshot it and add it as a
  photo**. That is theirs, for their own notebook, exactly like photographing a paper menu.

So a pasted Google, Facebook, Instagram, Yelp or TripAdvisor link is caught **on the phone, before
any request**, and gets a card saying why with a **Choose the screenshot** button. "Find it for me"
catches the same thing when a place's only website is a Facebook page. Previously the Google case
cost two paid renders (the bot check reads as a block, which escalates to Firecrawl then stealth)
and ended in a generic no-menu message.

**Scoped to search and profile PATHS, never whole domains** - a cafe genuinely can host a menu on
`sites.google.com` or share a PDF from Drive or Docs, and those must keep working. The backend
refuses the same list as a second line (`_MENU_DEAD_ENDS`), for older app versions and anything
else that reaches the endpoint directly. **Two copies of one rule**: a parity script runs the real
backend function over the same 26 cases as the app's test, including lookalikes (wix.com is not
x.com, myfb.com is not fb.com). Change one list, change both.

### A public About page, in the promo sheet's language (2026-09-27)

Somebody opening a shared visit got a meal and a Create account button and nothing between them.
Chris shared a dinner with friends who wanted to know what the app was, and the only answer
available was to explain it himself by text message. `menucaptain.com/?about` is now that answer,
linked from every shared page beside the sign-in line.

**It was on the wrong bar first (1.478.0).** A shared VISIT has its own sticky footer, separate
from the SignupBridge that menus and lists use, so the one page Chris actually sends friends never
showed the link. The comment three lines from that edit records the SAME miss in 1.434.0: two CTA
surfaces, and a change to one keeps looking like a change to both. Check both whenever either
changes.

**Then it was fine print (1.479.0).** A text link under a paragraph, beside a large orange button,
in the smallest type on the page - everything else in that bar aims at somebody who has already
decided. The question now gets a branded CARD at the END of the visit, in the promo language, and
the fine-print link is gone rather than duplicated. The footer keeps its single job.

**And at the foot of the page it may as well not have existed (1.481.0).** Chris opened a fresh
private window and still could not find it: nobody scrolls somebody else's 94-item menu to the
bottom. It now sits where the VISIT ends and the menu begins - after Directions - which is the
moment a reader has finished the thing they were sent. Three placements in three versions, each
one only visible as wrong once it was in front of a real reader.

**It lives in the app, not anywhere else.** That is the only copy that cannot fall behind the
product, and it is on his own domain rather than a hosting service's.

**Deliberately not the promo brief**, which carries shot lists, a do-not-film list and an
investor line. Different audience entirely: this is for a friend who was handed one meal.

**The first cut was five grey cards of prose** - accurate and completely flat. Chris asked why it
did not look like the promo work, and he was right: a signed-off design for exactly this job
already existed in `MenuCaptain Promo/_promo_print.html` and **I had not looked at it**. The page
now ports that language - the helm mark copied verbatim, the two-tone Fraunces wordmark, the
italic tagline over an accent rule, tiles led by an outline icon in an accent circle, the italic
pull-quote, the pill CTA.

Two deliberate departures from the print sheet: its icons came from a Tabler webfont over a CDN,
and this uses the app's own icon set - same stroked-outline style, no network - and the tiles are
one column on a phone, because most people meeting this page are opening a link from a text.

**The rule this is the second instance of: check for the signed-off sibling BEFORE building, not
after being asked why it looks different.**

### A shared visit collapsed Loved into Again (2026-09-27)

The app has three verdicts and the guide calls them its heart: **Loved** for a standout, **Again**
for something solid, **Skip** for neither. In the app they are even styled apart, pink against
amber.

The share payload set one flag for both and captioned the lot "marks the ones they would order
again", so a dish somebody adored and a dish they merely liked arrived identical, under a label
that was wrong for the first. Chris caught it reading his own shared visit.

The payload now says which: **y:2 loved, y:1 again** - one extra digit per positive dish - and the
shared page uses the same two chip styles the app already uses, with a legend naming only the
marks actually present.

**Older links only ever set y:1, so they keep reading as Again.** That is the safer direction to
be wrong in: it under-claims rather than putting a word in somebody's mouth.

### The check already knew what the table ordered (2026-09-27)

Chris split a five-way dinner item by item, then opened the visit and found "What you had" empty.
Splitting **has always recorded** which line item each person was ticked under - it cannot compute
what anyone owes otherwise - and that map is saved on the visit in `split.inputs.assign`. Nothing
ever read it back.

`splitWhoHadWhat(split)` derives the table's order from what is already stored, so it works on
every split ever taken rather than only future ones. **Nothing new is persisted.**

A visit with assignments offers **Bring in what the table ordered**. It asks which of the names on
the check is you, because **a split has no notion of "me"** - the names are whatever suited the
table that night - and guessing would put somebody else's dinner in your history. Your items
become your dishes; everyone else's render read-only. That division is the point: "What you had"
is yours, and what the table had is a different fact.

**Only companions were ever seeded from a split, and only on a NEW visit.** Chris was on an
existing visit, so even that did not apply.

**Name matching had to be rebuilt, not reused.** `likelySamePerson` compares FIRST names, so it
catches "Kristin" against "Kristin Gramlich" and misses "Witherspoon" against "David Witherspoon"
- and a surname is exactly what people write on a check. `splitNameScore` counts whole words
shared and the best score wins.

**Caught by a test, not by reading:** the first cut refused whenever more than one candidate
matched at all. Correct for "Witherspoon" against two Witherspoons, wrong for "Tori Witherspoon"
against the same two - it matched David on the surname and gave up on a name that could not be
clearer. Ambiguity is a **tie**, not merely more than one candidate.

### Two companions who are one person can be merged (2026-09-25)

Chris's companions list showed **Kristin Gramlich @kristingramlich, 19 visits** and **Kristin, 6
visits** - the same person, split because he tagged her by first name for months before she
signed up. `companionKey` keys on `user_id` when there is one and on the lowercased name when
there is not, so an account arriving mid-history splits that person in two. Nothing in the app
could join them; the only remedy was re-tagging six visits by hand.

**This is structural, not a one-off.** Every unlinked name on that list splits the same way the
day its owner signs up.

`mergeCompanions(visits, fromKey, to)` rewrites the absorbed tags to carry the target's account
and returns a new visits array, or **null when nothing matched** - so the caller can tell "merged"
from "there was nothing to merge" instead of committing a no-op. A visit already carrying the
target keeps one of them; the merge must not tag one person twice on one meal.

Two ways in, per Chris: **"Same person as..."** on anyone, and a **suggestion on the row** driven
by `likelySamePerson` - written for the guest-order work in August and matching exactly this case.
It only suggests **from an unlinked row to a linked one**, the direction that gains an account.

**It suggests and never applies.** Two people genuinely can share a first name, and undoing a
wrong merge means re-tagging every visit. Chris was offered auto-merge and did not take it. The
confirm names both people, the direction and the count, and says plainly that undoing is manual.

### A place is rated on Food, Service and Atmosphere (2026-09-24)

Three half-star raters instead of one. A single overall still exists, because Places sorting,
"highest-rated place", the export and the share card all need one number, and it is **weighted at
Chris's direction: food 0.5, service 0.3, atmosphere 0.2** - a meal is mostly the food.

**Weights renormalise over the parts actually set.** Rate only Food four stars and the place
scores four, not two. The alternative - treating an unrated part as zero - would quietly punish
every place somebody had not finished rating, which is most of them.

**Existing ratings are untouched.** `placeRating` tries the weighted parts, then the old
`my_rating`, then the latest rated visit. An existing 5 stays a 5 until a part is set; nothing was
back-filled, so the app never claims somebody rated three things when they rated one.

**Chris asked for a typed exact number and then withdrew it** once the weighting was settled:
"now that we are averaging them I don't need to type the number". Half-star taps only. The overall
is displayed and never editable - a field you can type into invites it to disagree with its own
parts.

Two clean-ups the change forced, both worth having on their own:
- **Four readers, one rule.** History sorting, Places sorting, the export and `placeRating` each
  carried their own copy of "my_rating wins, else fall back to a visit". Four copies is four
  chances to disagree about what a place scores, and adding a weighting would have meant editing
  all four correctly. They all call `placeRating` now.
- **Two star implementations, one component.** `StarRater` and a copy inlined in the visit form.
  Both screens use `PlaceRatingFields` now. The inlined copy also still had the unfilled-star bug
  fixed in 1.471.0, which is what two implementations gets you.

The guide paragraph for this was already wrong before today - it said you rate each VISIT and that
the number shown is an average labelled "avg", neither true since the rating moved onto the place.
Rewritten rather than left.

### A lit star is filled, and counts say the right word (2026-09-24)

Every glyph in the icon set is drawn as a stroked outline with `fill:none`, so a **lit star was an
amber outline**. Five out of five rendered as five empty stars beside a "5" - the number and the
picture said opposite things, which is what made it visible in Chris's screenshot. `Icon` takes a
`fill` now; only the star passes one.

Separately, "1 visit(s)". `countLabel(n, one, many)` fixes the four places a **count** is on
screen. Deliberately not applied to phrases with no number - "contribute your menu(s)" is a
genuine either, not a pluralisation bug, and rewriting those would be churn.

Both were noticed while reading the recap card for the two bugs below, and neither was asked for
until Chris said to fix everything raised.

### "Most loved dish" was crowning the alphabet (2026-09-24)

Chris's recap read **Most loved dish: Americano**. The list under it was Americano, Black
Manhattan, Black Panther, Blackened Chicken Sandwich, Cadillac Margarita, Carajillo Aveo - strict
alphabetical order, and no chip carried a `xN`. Every count was 1, so the **tiebreak** picked the
winner and the card was really showing "the positively-rated thing whose name sorts first".

A favourite now needs a **repeat**: `crown()` returns the top entry only when its count is above
1. That is the bar `myUsualAt` already sets for "your usual here", so the app means one thing by
favourite. Below the bar the list still shows, relabelled "Dishes you liked" with a line saying
what would promote one. Showing the list was never the problem; calling its first row a favourite
was.

### Drinks are counted apart from food (2026-09-24)

A logged dish stores a name, a note and a verdict - nothing said whether it was food. Cocktails
therefore competed to be the most loved *dish*, which is how a Black Manhattan ended up on that
card.

The menu already knew: the item came out of a Cocktails section. **`addDish` now records that
section** on the dish, and `dishIsDrink` falls back to looking the name up in that restaurant's
menus when it is absent - so history logged before today sorts itself out with no migration.

**Matched on the SECTION name, never the dish name.** "Arnold Palmer", "Dark and Stormy" and
"French 75" are unwinnable by name, and a wrong guess relabels somebody's dinner. Unknown counts
as food for the same reason: a menu we cannot consult must not turn a meal into a nightcap.

### The Discover tab is now "You" (2026-09-24)

It holds Year in Food, the Food passport, People, the Leaderboard, Shares, Connections and splits
- every one of them the user's own record or their own people. Nothing in it discovers a
restaurant; the nearby search that does lives on another screen. Chris raised it himself.

**The internal key stays `"discover"`.** It is persisted in navigation state and used by deep
links; renaming a stored value to match a label is how you break the thing the label was meant to
clarify. Icon moved from the compass to people.

### One fold control on every menu (2026-09-24)

Four screens rendered a foldable menu and each had invented its own rule: your own menu opened
with the first two sections showing, a shared visit all closed, a group order closed only when it
was multi-menu or over twelve items, a shared menu page all open. Same object, four behaviours,
and nowhere to say "just show me everything".

`useMenuFold` + `MenuFoldBar` now serve all four. Three options, exactly as Chris specified:

- **One at a time** - the default. Opening a section closes the one that was open.
- **Expand all** - everything open; sections still fold individually from there.
- **Collapse all** - shuts everything **and returns to one at a time**. Chris's follow-up call:
  collapsing is how you get back to the top of a menu, so it should leave you in the mode that
  keeps you there. It is why there are only two persisted modes for three buttons.

**The mode is remembered per device, the open sections are not.** The mode is a reading
preference, like text size, so it rides `localStorage` (guarded both ways - it can throw in a
private window). Which sections happen to be open resets each time, because section index 3 means
a different course on the next menu.

A search still forces every section open wherever a screen has one - a hit inside a closed section
is a hit nobody finds. That is the only thing allowed to override the mode, and it stays
per-screen because only two of the four screens search.

Deleted along the way: the "first two sections" rule, the ">12 items or multi-menu" heuristic, and
two separate always-open defaults. Four fold implementations became one.


**Anchored (1.469.0).** The row sticks to the top of whatever is scrolling, so on a long expanded
menu the way back to a short list is one tap rather than a scroll to the top. One CSS rule covers
all four: every site puts the bar in a container padded 18px, and none has a sticky header INSIDE
its scroll area, so it sticks at 0 and bleeds 18px either side to let rows pass behind it.
### A closed group order offers to become a visit (2026-09-23)

A closed order already knows the place, the date, who was there and what each of them picked.
Closing now offers **Close and log this as a visit**, which opens the ordinary visit form
pre-filled. **Nothing is written without the host saving it** - orders get closed for plenty of
reasons that are not "we ate", and a silent write would put meals in the diary that never
happened. Chris chose the offer over automatic.

It reuses the `mc_logvisit_seed` channel and the `seedVisit` prop a shared visit already uses,
rather than adding a second way to open a pre-filled visit form. `seedVisit` gained `dishes`.

**The seed carries the place by NAME, not by id.** Of the four places that open the host screen,
one resumes a session by code and holds no restaurant object at all; an id would have left that
one unable to offer this. The reader resolves the name against places that have finished syncing,
and **drops the seed** if no place matches once places have loaded - a seed that cannot resolve
would otherwise retry on every render for ever.

Everyone who picked is seeded as a companion, the host included if they picked. There is no
reliable host marker in the picks, and the visit form is the review step, so the offer says to
check it rather than guessing.

### Group sessions are deleted 30 days after they expire (2026-09-23)

Until now **nothing deleted them**. An expired session was hidden from the UI, but the row, its
picks, its ballots, its view records and the guest names on all of those stayed indefinitely.
Those are other people's names sitting on a host's session, and "kept indefinitely" is not an
answer worth writing on a store privacy form.

A daily task started in `lifespan` sweeps in bounded batches. Chris chose 30 days: long enough to
still log last month's dinner, short enough that names do not accumulate without end.
`GROUP_RETENTION_DAYS` is env-overridable, so it can be tightened without a deploy.

**Children are deleted before the session, and the order matters.** None of the child tables
declare a foreign key, so nothing cascades. Crash halfway with the children gone and you have an
empty session the next sweep finds again; crash halfway with the *session* gone and the children
are orphans no sweep can reach, because every sweep starts from `group_orders`.

### Two sections that invite the wrong box get a panel each (2026-09-22)

On Edit visit, "Who was with you?" and "What you had" both had headings, but their controls are
the same shape - a box with an Add beside it - stacked in a continuous form. That adjacency put a
person in the dish list once already. 1.430.0 added a check that CATCHES the slip; `.secpanel`
removes the invitation, boxing each section so the eye cannot read past the boundary by accident.

**The panel is `--bg-2`, not the `--surface` a `.card` uses.** The first cut reused the card
colour and, rendered side by side against the old layout, the inputs inside disappeared into their
own container - a card normally holds text, and this one holds boxes. `--bg-2` is the step below
`--surface` in all five themes, so the panel recedes and its controls sit proud of it. Worth
remembering the next time a "reuse the card" instinct meets a container full of controls.

### Both estimate buttons name the same act (2026-09-22)

"New estimate from menu photo" sat beside "EST nutrition from DESCR": one act, two vocabularies,
and the longer one wrapped on a phone. It is now **EST nutrition from MENU PIC** - MENU PIC rather
than PHOTO because the button next to it is about the user's OWN photo, and PHOTO would name both.
The pair exists on **two** render paths (with and without icons) and both were changed; changing
one is how two screens end up calling the same thing different names.

### A saved menu can be split up (2026-09-22)

Splitting a scan into several menus existed only on the review screen ("Customize each section"),
which is too late the moment a menu is saved - and the web-menu fix above means one pull can now
bring back a restaurant's whole page, so a single saved menu holds dinner, lunch, drinks and
brunch at once.

**Split** sits beside Rename on the menu card: tick sections, name where they go, they leave.
`splitMenuSections()` is a pure function returning the whole replacement list for that
restaurant, or `null` when the move is not a move - which is what made it testable
(17 checks) without a browser.

Two rules it inherits rather than invents:
- A destination name matching a menu you already have **merges** into it. That is the same rule
  the scan review screen states, so the two places cannot disagree about what a repeated name
  means.
- Moving **every** section out is refused. That is a rename, and doing it as a split would leave
  an empty menu behind. The panel says so rather than silently disabling the button.

### A shared visit opens with the menu folded (2026-09-22)

The courses in a shared visit always folded; they just started open, so someone opening a link to
see what a friend ate scrolled a whole menu to get past it. Every named course now starts shut,
which turns the same block into a contents list: course names with their item counts, opening on
a tap.

A section with **no** name draws no header button, so folding it would put its items out of
reach. Those start open. `useState` takes an initializer function rather than a value, so the
fold map is computed once from the payload instead of on every render.

### The menu chunk is 20,000 characters, not 8,000 (2026-09-22)

`MENU_TEXT_ONE_PASS` was 8,000, chosen for the WAIT: the halves digitize in parallel, so eight
small calls finish in roughly the time of one. What that reasoning missed is that the allowance
counts **calls, not words** (`AI_CALL_CAPS` free = 75 lifetime), so a 199-item menu split eight
ways spent about eight of a free user's seventy-five on one import.

Chris chose the allowance over the wait: a big menu is now two or three calls and about fifty
seconds rather than eight calls and about twenty. 20,000 characters is roughly 6,000 tokens of
JSON, comfortably under the 16,000 the call asks for, and the `stop_reason === "max_tokens"`
re-split still catches a menu dense enough to overrun.

### A web menu is judged on what the page CLAIMS, not on what it shipped (2026-09-22)

A restaurant page can print its menu's section titles and leave the items for JavaScript to fill
in. The direct fetch then reads whichever section happened to be in the HTML, finds real prices
in it, and we accept that as the menu. Chris hit this on a Webflow site that printed 32 section
titles and shipped the items for exactly one: he saved the appetizers and nothing else, with no
sign anything was missing.

The old question was "did we find any prices", which a partly filled page answers yes. The new
one is "did we find prices for everything the page NAMES". A finished menu prices most of what it
lists, so its price markers outnumber its menu headings; a shell inverts that. Measured on the
reported page: **10 price markers against 54 menu headings as fetched, 349 against 237 once a
browser had filled it** (13 items versus 199). `_menu_heading_count()` counts headings that sit
inside menu markup, read from the MARKUP rather than the text, because what we need to know is
what the page promised and that survives when the items never arrive.

A page that looks like a shell is rendered through Firecrawl with `full=True`, using
`_firecrawl_render` so the same call returns the pictures too — a shell's dish photos are in the
rendered markup, never in what we fetched. The existing guard is unchanged: rendered text
replaces the fetched text only when it is at least as menu-like, so a bad render can never
clobber a good page.

**The road not taken:** counting empty containers. It reads like the obvious tell and it is
wrong — the same page after a browser filled it had *more* empty menu-ish divs (11,619) than the
shell did (794). Modern pages are full of empty divs. Measure the content, not the scaffolding.

**Known consequence, not yet addressed:** a whole 199-item menu is ~40k characters, and
`MENU_TEXT_ONE_PASS` (8,000) splits that into roughly eight AI calls. The quota counts CALLS, not
tokens (`AI_CALL_CAPS` free = 75 lifetime), so one big menu import now costs a free user about
eight of their seventy-five. Raising the chunk size trades latency for quota; the 8,000 figure
was a deliberate latency choice, so it is Chris's call and is on the open list.

### The email CTA is a link again (2026-09-03, reversing 2026-08)

It was turned into an instruction ("Open MenuCaptain on your phone to see it")
because on iOS a web link cannot open an installed home-screen app. That
reasoning was correct and the result was still wrong: the email became a dead
end with nothing to press.

It is a button again, with the two changes that make that defensible: it points
at the thing (`?open=shares`) rather than the front door, and the caveat is
stated rather than solved by deleting the button. **A link with a caveat beats
no link.**

### Models and pricing (2026-08, standing)

All six AI tasks run on **`claude-sonnet-5`**. `AI_PRICES` in `main.py` **is the allow-list** —
a model missing from that dict 400s every call that uses it. Adding a model means adding its
price in the same edit. Sonnet is the floor; there are no Haiku routes.

### RLS: enabled, no policies (standing)

Every public table has RLS **on** with **no policies** — only the backend's service role reads or
writes. "Run without RLS" is a critical exposure via the public anon key. Every new table also
needs an explicit `grant all ... to service_role`.

---

## Traps — each one has already cost time

**A new Supabase table 500s with `42501` until it is granted.** Even with default privileges in
place. Every `sql/*.sql` file carries an explicit `grant all on <table> to service_role;` for
this reason. `group_vote.sql` shipped without it once and the ballots endpoint failed in
production.

**Bash heredocs mangle backslash escapes.** A JS regex like `/\s+/` written inside an unquoted
heredoc arrives corrupted. This happened four times in one week. Write patch scripts to a `.py`
file and run the file, or use the Write tool. Always re-read what landed in `index.html`.

**Duplicate top-level function names silently override.** `cityFromAddress` already exists at
`index.html:1268` with six callers. A second definition added later in the file *wins*, silently,
across all of them. Before adding a helper, grep for the name.

**Build the native bundle from the pushed commit, not the working tree.** A bundle was once built
while `hold/price-3.99` was in the tree and shipped a price that was not live. `build.js` reports
the version and byte count — check they match `verify_compile.js`.

**`APP_VERSION` and `sw.js` `VERSION` must move together, every deploy.** If they do not,
installed users silently never update. This is the single most common way a fix appears not to
work.

**iOS resumes a standalone PWA at its saved launch URL.** Not `start_url` — the manifest is
correct and irrelevant here. Anything the app puts in the address bar can come back on the next
launch, and `replaceState` cannot prevent it. Design for "this URL will be handed to me again".

**Controls named after their mechanism disappear.** Three instances so far, all
reported as "the feature is gone" when it never moved: the `auto` link on the
split screen, "New estimate from your photo" (which is how you add a photo), and
a nav bar whose only styled element was the ADD action. Name a control by what
the person gets, not by what the code does - and be especially careful with any
control that CHANGES LABEL between states, which is where all three hid.

**Free-text notes keep being put in single-line inputs.** Four found: the
off-menu note, the "how was it" comment, the vote note, and the dish note. A
comment you cannot read back while typing it is not worth having typed. If a
field can hold a sentence, it is a textarea.

**Never pipe the compile check into a `&&` chain.** On 2026-09-13 `node verify_compile.js 2>&1 |
tail -1 && git commit ... && git push` pushed a syntax error to production (1.453.0, live for a
few minutes). The check failed, but a pipeline's exit status is the LAST command's, and `tail`
succeeded - so the chain carried on. The same pattern had been used for weeks and simply never
failed before. Run the check on its own line and test its exit code before committing. `build.js`
in the native repo does exit non-zero on a bad compile, which is why the store bundle was not
committed that time.

**A corrupt git object in the native repo (2026-09-13).** A push failed with `corrupt loose object`
for the `www/app.js` blob written moments earlier; cause unknown. Repaired without losing anything:
confirm `git hash-object www/app.js` matches the named hash, move the bad object file out of
`.git/objects`, `git hash-object -w www/app.js`, `git fsck`, push.

**A comment describing behaviour is a claim, not a fact.** Twice now a comment asserted
something the code did not do: that the scan screen offered community menus, and that
`menucaptain-help.md` was the guide's source of truth. Both were believed and both caused real
misses. Check the code a comment describes before building on it.

**`fetch` has no timeout of its own.** Photo upload hung indefinitely on a weak connection until
an `AbortController` was added (60s per photo). Any new network call that a user waits on needs
the same treatment.

---

## What is open

**THE MAC IS NOW THE HOME OF MENUCAPTAIN (2026-11-08).** Chris chose it by card in the PC chat ("Yes,
hand over") after 1.585.0 shipped. The **single writer is now the Mac session "MenuCaptain Mac
11-8-26"**, working in `~/dining-log-app`, `~/dining-captain-backend`, `~/menucaptain-native-build`.
**The PC session has stopped writing** to all three repos. Its last commits: `dining-log-app` (this
HANDOFF update), `dining-captain-backend` `f9d4098` (0.164.0, untouched since), `menucaptain-native-build`
`e0937fd` (1.585.0). Everything the Mac needs that lived only on the PC is in
`Dropbox\My AI\CG Apps\MenuCaptain\MOVE-TO-MAC.md`; its first jobs: make the scripts' `C:/` paths
portable, install the release docs gate hook, recreate the Saturday newsletter task (runs Saturday
6 PM Central, next 2026-11-14; disable the PC copy after), fix the one blocking line the portfolio
audit finds in the backend (`GROUP_RETENTION_DAYS`), then one full release as proof before Chris
archives the PC session. The design list is `DESIGN-CHANGES.md` (items 1 and 2 built in 1.585.0;
item 3, rename or combine sections inside a menu, is open; F1 short videos: Chris wants a PLAN
proposed before any build).

**Done on the Mac, 2026-11-08 (Chris: "yes start"):** the scripts' paths are portable (native
`ae60b00`; `tools/release_docs_gate.py` here); a Mac `node build.js` reproduced the PC's 1.585.0 bundle
byte for byte; the release docs gate is installed as this repo's pre-push hook on the Mac; Python tools
(Playwright, Pillow) live in `~/.venvs/menucaptain`; `make_update.py`'s publish path is portable (Dropbox).
Setup for any new Mac: `Dropbox/My AI/CG Apps/MenuCaptain/Machine Setup/` (`NEW-MACHINE.md`,
`setup-mac.sh`), and a Claude scheduled task saves nightly code snapshots into `MenuCaptain/Code Snapshots`.
**Also done 2026-11-08:** the Saturday newsletter task runs on the Mac (`menucaptain-weekly-draft`,
Saturdays 6 PM Central, Mac paths, venv Python; the Nov 8 issue rebuilt word for word) and the PC's
copy is paused; backend **0.164.1** (`9da7271`) reads `GROUP_RETENTION_DAYS` through `_env_int`, so the
portfolio audit (run from its Dropbox copy) is clean.
**Proof release: 1.586.0** (Combine sections and Rename a section), built, tested at 375 px and shipped
from the Mac: web, native bundle and Chris's iPhone. **The move is complete (2026-11-08):** Chris archived
the PC's MenuCaptain session, and combined Pizza Italia's Draft Beer with 1.586.0 on his iPhone.

**The launch plan (agreed in outline 2026-11-08; Chris: design changes first).** One web app feeds the
website, iOS and Android, so a design change lands on all three; building iOS on the Mac changes nothing
for Android, which keeps building on the Windows PC.

1. **Design changes** (next). Chris lists them; look at 3 to 5 Mobbin references first, then build.
   1b. Alongside: a private iPhone build on the Mac (no testers, no Apple review), so the real iPhone
   look (status bar, notch, keyboard) informs the design pass.
2. **Money decisions, by card:** the price (live $2.99/mo and $19.99/yr; working idea $3.99 and $29.99 on
   `hold/price-3.99`) and the free allowance (sized on Haiku; the Sonnet floor made it about 3x dearer).
3. **TestFlight** with Kristin and a few others (internal testers, no Apple review).
4. **Android closed test:** Play Console ($25, MilSpo Life LLC), release keystore into Dashlane. Check
   whether Google's new-account tester rule applies to an organization account BEFORE registering.
5. **In-app purchase** (Apple and Google require it for Pro bought in the app), through RevenueCat, built
   during the test. Public release only with it (Chris, 2026-07-20).
6. **Store listing** refresh (`MenuCaptain Store\`, drafted at 1.376.0): wine, tip and everything since;
   Chris picks subtitle, Google title, age rating (likely 12+, alcohol). Screenshots after the design.
7. **Submit** to both stores.

**Step 1b started 2026-11-08:** a BUILD-ONLY Mac session (macOS 27.2, Xcode 27.2 build 27B52, Node 24, CocoaPods 1.17,
`gh` as cgramlich) put a private build on Chris's iPhone from native `674bfeb` (1.584.2). It sent its changes back as
`MAC-IOS-CHANGES-2026-11-08.md` (MenuCaptain folder); applied here as **`c022055`**:
- **Minimum iOS is now 15.0.** Xcode 27 refuses lower, and Capacitor 6's pods ask for 13.0, so the Podfile's
  post_install raises every pod. iPhones on iOS 13 or 14 cannot install the app.
- **Scene lifecycle** (`Info.plist` manifest + `SceneDelegate` in `AppDelegate.swift`, forwarding links to
  Capacitor). Without it the app stops at launch on iOS 27 when built with the Xcode 27 SDK. Capacitor 8.5's
  own guide makes the same change ("Xcode 27 requires it"); upgrading Capacitor instead is parked.
- The Podfile now lists the five plugin pods, and `DEVELOPMENT_TEAM` is **`HS3XN3K98S`** (MilSpo Life LLC,
  a paid Company team, read in Xcode on the Mac 2026-11-08).
- Open from that build: one "JS Eval error" from Capacitor just before React mounts; the app ran on.
  Under the scene lifecycle on Chris's iPhone (1.586.0, 2026-11-08): **camera and location confirmed working**
  by Chris; **Share confirmed too** (••• > Share this menu opens the iPhone share sheet). All three checks pass.
- **In sync and running (2026-11-08):** the Mac pulled `61e79b6`, dropped its local copies and rebuilt
  from the clean repo. 1.584.2 is installed and running on Chris's iPhone 17 Pro Max, signed by MilSpo Life
  (`HS3XN3K98S`). **Talking to the Mac:** Chris turned on Remote Control, so the Mac session answers
  cross-session messages as **"MenuCaptain Mac 11-8-26"**. After every native bundle push, message it the
  commit and version; Chris then asks it to rebuild the iPhone app. It stays BUILD-ONLY.

**TestFlight on the Mac: proposed 2026-11-08, Chris said "Not yet".** Do not re-propose; he raises it.
When he does: here, stamp iOS `MARKETING_VERSION`/`CURRENT_PROJECT_VERSION` from APP_VERSION in
`build.js` (today every iOS build is 1.0 build 1, so a second upload would be refused), rebuild the
bundle, write a Mac build guide into the native repo. On the Mac, Chris only signs in (Xcode, Apple
developer account, Claude Code, GitHub, Mac password once); a Mac Claude session clones, `npm ci`,
`npx cap sync ios` (CocoaPods needs `LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8`), builds, archives,
uploads. The Podfile and team gaps were closed in `c022055`; the version stamp is the one left. That session is
BUILD-ONLY; code changes come back here. Apple's `xcode` plugin for Claude Code is real (Anthropic's
official marketplace, added 2026-11-06, author Apple Inc., loads from Xcode via
`xcrun agent plugin path --plugin-format claude`).

**Blocked on Chris — nobody else can do these:**
- ~~iOS build machine~~ **resolved 2026-09-15: Chris bought a MacBook Pro.** Next: Xcode on it, then TestFlight
- Google Play Console registration and the Android release keystore
- Store listing details: subtitle, Google title, age rating, demo account
- Stripe prices, then `git merge hold/price-3.99`

**Known bugs, unfixed and deliberate about it:**

**Parked, with reasoning:**
- "Saved by N people" reported back to the sender. Proposed alongside the funnel work and
  deferred: it needs a per-slug count surfaced in the UI, and it is the weakest of the four
  ideas until the funnel numbers show anyone is opening these links at all.
- Reported: the share card image has empty black bands. NOT reproduced - `buildRestaurantCardBlob`
  draws on a tall scratch canvas and crops to the height actually used, so the PNG is trimmed to its
  content. The report came from another session looking at a rendered preview. Needs a screenshot
  of a real sent card before anything changes.

---

## Where authority lives

| Question | Truth |
|---|---|
| Is it deployed, and on what version? | `/health` for the backend; `?vcheck=` for the app. Never a doc. |
| What the code does and why | The comments beside it — see `CODE-READABILITY-STANDARD.md` |
| What is true about the project now | **This file** |
| Numbers quoted to an outside audience | `BRIEFING.md`, which derives from this file |
| Secrets and keys | Railway env and vendor dashboards **only**. Never in chat, never in git. |

**This project has a single writer.** One session edits these three repos. Findings from other
sessions get routed here rather than applied directly, so that changes are made by someone
holding the context in this file.
