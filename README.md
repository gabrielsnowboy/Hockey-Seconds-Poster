# SecondSpots

SecondSpots makes posters for **hockey seconds pools** and **hockey player pools** in your browser:

- **Seconds pool** — people buy seconds of the game clock (15 rows, 30 rows, 30 reverse, 30 list or 30 reverse list); a goal scored in your second wins
- **Player pool** — people buy numbers 1–36 (18 rows) or 1–38 (19 rows with goalie), each drawn a random player from the two teams; your player scoring wins

- Add names and tick who has paid ✓
- 📋 Copy open spots — every free number in one line (1-2-3-7-8…) to paste into a post
- 🎲 Pick a random spot, or drop a buyer's name into random open spots
- Choose a table format:
  - **15 rows** (seconds pool): 30 spots of 2 seconds (01/02 … 59/00) in two columns
  - **18 rows** (player pool): 36 numbers (1–36) in two columns, each drawn a random NHL skater
  - **19 rows with goalie** (player pool): 38 numbers (1–38) in two columns, goalies included (each team's goalies are always in the draw)
  - **30 rows** (seconds pool): 60 spots of 1 second (:00 – :59) in two columns
  - **30 reverse** (seconds pool): the same 60 spots, each paired with its reverse on the clock (:01/:59, :02/:58 … :00/:30); :00/:30 and :30/:00 are the same pair, so they always share one buyer and count as one spot (59 spots)
  - **30 list** (seconds pool): 60 one-second spots laid out like a printed sign-up sheet — in each column the second (:00–:59) then the name; no checkmarks, the second's cell turns green when paid
  - **30 reverse list** (seconds pool): the 30 reverse spots (:00/:30, :01/:59 …) in the 30 list sign-up-sheet layout; no checkmarks, the second's cell turns green when paid
  - Each format keeps its own list of names. The Seconds tables never copy names into each other on their own, so you can run several at once (for example a 15-row board and a 30 list board for the same game). If you do want to bring names over, use **⇄ Copy names from …** under **More options**. The player tables (18 ↔ 19 rows) still fill an empty table from the other one.
- Pick any NHL matchup. All 32 teams' 2025–26 logos are built in.
- Set the date, time, prizes and price per spot
- Turn each part of the poster on or off with the switch on its section (table, game & teams, prizes & price, headline)
- Choose **Full poster** or **Plain table** (just the table on white, no theme)
- Choose a theme:
  - **Everyday:** Plain, Gothic romance, Burgundy & gold, Blush & roses, Ice rink, Black & gold
  - **Seasons:** Spring & Easter, Summer, Fall & Thanksgiving, Winter
  - **Holidays:** Valentine's Day, St. Patrick's Day, Canada Day, Halloween, Christmas, New Year's
- Export as **PNG, JPG, WEBP or PDF** in poster (3:4), post (4:5), square or Story (9:16) sizes
- Share straight to Facebook, Instagram and other apps from your phone

Everything you enter stays on your own device. Nothing is uploaded anywhere.

---

## Open the app

**https://gabrielsnowboy.github.io/SecondSpots/**

On a phone, open the link in Chrome or Safari and choose **Install app** / **Add to Home Screen** to use it like a regular app.

---

## Player draw (Players tables)

Players are drawn automatically as soon as you pick the teams and game date: each number on the **Players** tables (18 rows, or 19 rows with goalie) gets a random player, 18 from each selected team (skaters only on 18 rows; the **19 rows with goalie** table draws 19 per team with each team's goalies always included). The players stay hidden: a spot's **🏒 Show card** button only appears once that spot is ticked **Paid**. The card shows the spot number, a jersey in team colours with the player's last name and sweater number, the full name, and the buyer's name with the game — ready to **Share**, save as PNG/JPG or copy and send to the buyer. To stop anyone fishing for a better player, unticking **Paid** on a number gives it a new player from the same team — once. After that the number is locked to that player, however many times Paid is ticked and unticked. When all 36 spots have names, **📋 Export full board** makes one image of every number with its buyer and player (unpaid numbers show 🔒 until paid) — share it or save it as PNG, JPG or PDF. **🆚 Gameday poster** (under **Game & teams**, for every table size) makes a Facebook-ready graphic of the two teams in five layouts — Torn + splash, Diagonal (with faint logo watermarks), Corner split and Laurel (white with a wreathed VS) and Arena (centre ice under the arena lights, golden lightning VS and team name plates) — with each team in its home colours or away white — always as a square 1080 × 1080 gameday post. Changing the teams or the game date redraws the players automatically (buyers and Paid ticks stay); swapping sides keeps the draw. To get a new random lineup for the same game, press **🔄 Refresh players** under **Game & teams**.

### Rosters update themselves every night

Rosters come from NHL.com's free public endpoint `https://api-web.nhle.com/v1/roster/{TEAM}/current`. All 32 rosters (as of Dec 5, 2026) are built into the app and included as `rosters.json`, so the player draw works right away. NHL.com doesn't let web pages read the endpoint directly, so to keep up with trades and call-ups a small GitHub Action downloads all 32 rosters every night and updates `rosters.json`.

If the nightly update isn't set up yet, do this once:

1. Upload the `scripts` folder (with `fetch-rosters.mjs` and `fetch-logos.mjs`) like the other files.
2. The workflow file lives in a hidden folder, which drag-and-drop often skips. In your repository click **Add file → Create new file**, type the name `.github/workflows/rosters.yml`, paste in the contents of that file from the zip, and click **Commit changes**.
3. Go to **Settings → Actions → General → Workflow permissions**, choose **Read and write permissions**, and click **Save**.
4. Open the **Actions** tab, pick **Update NHL rosters and logos**, and click **Run workflow** once. After about a minute `rosters.json` (and the `logos` folder) appear, and from then on they refresh every night.

If rosters can't be loaded (for example in the claude.ai preview), the app shows **Open roster ↗** and **Import file…** buttons: open the NHL link, save the page as a `.json` file, and import it.

## Using it like an app

- **Computer (Chrome / Edge):** click **Install app** in the top-right corner, or the install icon in the address bar.
- **Android:** open the link in Chrome → **⋮ → Install app / Add to Home screen**.
- **iPhone / iPad:** open the link in Safari → **Share → Add to Home Screen**.

After the first visit, the app also works **offline**.

## Money summary

The **Prizes** tab ends with a **Money summary** for the table you're on, updated live: price, spots taken and open, money paid and still owed, what you'd have if everyone named pays, the full-board total, each prize and the prizes total, how many paid spots cover the prizes, and the profit now, if everyone named pays, and with a full board. Profit never shows below $0; when you're short it says by how much.

## OT pot (progressive overtime prize)

In the **Prizes** tab, tick **🏆 OT pot** to add a growing prize for an overtime game-winning goal. Set what was **carried over from past games** and what is **added this game**; the pot (carried over + added) shows on the poster next to the other prizes, for example `SPLIT: $1,200 | LAST GOAL: $2,800 | OT POT: $700`. The amount added this game comes out of this game's money, so the Money summary and Profit count it like a prize.

After the game:
- **No OT winner** → press **🔁 Roll pot to next game**. The whole pot becomes next game's carried-over amount (and a **＋ New set** copies it).
- **Someone scored the OT winner** → press **🏆 OT goal — pot won**. The carried-over amount goes back to $0 and the next game starts a fresh pot.

## Winners

At the bottom of the **Prizes** tab, **🏆 Winners** unlocks once every spot on the table has a name and is ticked Paid. Pick the winning spot for each goal of the **Split** (add as many goals as were scored — the split is shared equally between them; if two goals land on the same second, pick that second again for each goal), the **Last goal**, and the **OT pot** if it's on. The app works out each payout and a total per person (one person can win more than once). **📋 Copy winners post** copies a ready-to-post announcement: the game, then one block per prize with each winning second, name and amount. The OT POT block is only included when the OT pot is on and shown on the poster; if nobody scored in overtime it says the pot rolls over. A spot nobody bought shows as "no buyer" and its share stays with the fundraiser. Each set keeps its own winners.

## Prices per table

Each table remembers its own price. The first time you switch between a 2-second table (15 rows) and a 1-second table (30 rows, 30 reverse), the price is converted so a full board is worth the same — $150 a spot for 2 seconds becomes $75 per second. Change it in **Prizes & price** any time; each table keeps what you set.

## On a computer

Everything fits on one screen: the editor is on the left with tabs for **Squares**, **Game**, **Prizes** and **Style**, and the poster with the export buttons is on the right. Names are listed in two columns, like the poster. Each row reads number · ☑ Paid box · name. Under the totals, **📋 Copy open spots** copies the free spots (for your post) and **📋 Copy names** copies everyone on the selected table, one per line with ✓ for paid. To bring names over from a matching table (15 ↔ 30 rows, 18 ↔ 19 rows), use the copy button under **More options**. Above the list, **Profit** shows the money collected from paid spots minus the two prizes (for example Split and Last goal), it stays at $0 until the prizes are covered. Hover it to see the sum, how much is still needed, and the profit if every spot is sold. Only the editor scrolls when a table is too long for the screen; the poster always stays in view.

The buttons in the corner of the poster preview change its size: **⤢ Expand** gives the poster the whole screen (press **Back to editor** or Esc to return), and **– Collapse** shrinks it to a slim bar so the editor gets the room (**＋ Show poster** brings it back). This works on phones too.

## On a phone

Phone layout: the poster stays at the top of the screen and a tab bar at the bottom switches between **Squares**, **Game**, **Prizes**, **Style** and **Export**, so you see every change without scrolling the page. A crossed-out tab means that part is hidden on the poster.

## Keeping your work

- The app saves your board and logos in the browser automatically.
- **Sets:** when a board fills up, click **＋ New set** at the top of the editor. You get an empty board for the same game, and the full set stays saved. Switch sets with the **Set** menu. The **⋯** button renames, duplicates or deletes a set. When you have more than one set, the poster's date line starts with the set name (for example "SET 2 · Sunday, December 6, 2026"). You can turn this off in the ⋯ menu.
- Click **Save project** to keep a backup file (`.json`). It includes every set, your names, settings and any logos you added yourself. Use **Open project** to load it on another computer or browser. Opening a project in a browser with only an empty starter board replaces it; otherwise the opened sets are added next to yours (a name that already exists gets "(opened)" added), so nothing is overwritten. The app opens the set you last had open when you saved.

## Updating the app later

1. Upload the new files to the repository (they replace the old ones). Usually that's `index.html`, `sw.js` and `README.md`.
2. Open `sw.js` and change `const VERSION = 'v2.32.3';` to a new number, for example `'v2.32.4'`.
3. Commit. People who already have the app see **"A new version of the app is ready — Reload"**.

## Sharp logos

The built-in logos are small pictures, so on big posters (and High-res 2× exports) they can look soft. The nightly GitHub Action also downloads NHL.com's official vector logos into a `logos/` folder; once that folder exists the app uses them automatically and logos stay crisp at any size. To get them right away, open the **Actions** tab on GitHub, choose **Update NHL rosters and logos**, and press **Run workflow**. Logos you upload yourself always come first; if no vector logo is available the built-in one is used.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app |
| `sw.js` | Offline support and update notices |
| `manifest.webmanifest` | Lets the app be installed |
| `icons/` | App icons |
| `og-image.jpg` | Picture shown when the link is shared |
| `scripts/fetch-rosters.mjs` | Downloads the NHL rosters |
| `scripts/fetch-logos.mjs` | Downloads NHL.com's sharp vector (SVG) team logos into `logos/` |
| `.github/workflows/rosters.yml` | Runs both scripts every night and saves `rosters.json` and `logos/` |
| `rosters.json` | Current NHL rosters — the workflow refreshes it every night |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |
