# BrewLab

A free, open-source pour-over brew calculator and timer, fluid bed roaster (SR900, SR800) companion and coffee journal.

**[Open BrewLab →](https://jcains.github.io/BrewLab/)** (works on iPhone, Android and computers; nothing to install)

<p align="center">
  <img src="docs/screenshots/timer.jpg" width="190" alt="Live brew timer counting down a pour, with the scale reading to aim for" />
  <img src="docs/screenshots/recipes.jpg" width="190" alt="Recipe tab: filter by origin and roast level, then pick a recipe card" />
  <img src="docs/screenshots/bag.jpg" width="190" alt="Adding a bag of beans: BrewLab reads the pasted bag description and fills in the details" />
  <img src="docs/screenshots/bean.jpg" width="190" alt="Bean page: grams left, rest day, go-to brew and taste notes" />
</p>
<p align="center">
  <img src="docs/screenshots/dialin.jpg" width="190" alt="Dial-in chart of rating against grind setting" />
  <img src="docs/screenshots/compare.jpg" width="190" alt="Two brews compared side by side, with what changed highlighted" />
  <img src="docs/screenshots/start.jpg" width="190" alt="Starting roast profile generated from a green coffee's details, with the reasons" />
  <img src="docs/screenshots/roaster.jpg" width="190" alt="Roast profile with when to start cooling, target DTR and Auto Stop advice" />
</p>

BrewLab is a single web page with no server, no account and no tracking. Everything you save stays in your own
browser, and once it's opened it works with no internet connection. You can install it to your phone's home screen
like an app.

Made by Jessie Cains ([JCains](https://github.com/JCains)). The original is at https://github.com/JCains/BrewLab, and the live app
is at https://jcains.github.io/BrewLab/. If BrewLab helps your coffee, you can
[buy me a coffee on Ko-fi](https://ko-fi.com/jcains).

## Features

**Brewing**

- **Quick setup:** four questions on first open (grinder, dripper, cup size, whether you roast) set sensible
  defaults. Run it again from **Settings**.
- **Pour-over calculator:** pick your bean's origin and roast level to get matching community recipes, then set
  your dose and ratio to get exact bloom and pour targets. You can also add your own recipes, or turn a
  brew you liked into a recipe card (**Save as recipe** after saving it, or on the brew in the Journal).
  Your recipes come first, newest on the left. When a newer version of a recipe (same name, or saved from the
  same bean and recipe) rates as well or better, the older one is archived; archive any card yourself, and
  restore from "Show archived" at the end of the row.
- **Iced coffee mode:** flash-brew any recipe. BrewLab puts 30–50% of the water in the server as ice, shrinks the
  pours to match and tells you how much finer to grind.
- **Live brew timer:** chimes, vibration and full-screen alerts at each pour. Every pour is paced at your pour speed
  (7 g/s by default in **Settings → Preferences → Default pour speed**; each recipe can set its own on the Dose tab or in the recipe editor, and some built-in recipes come with one, like 3 g/s for the osmotic flow recipe). While you pour it counts down and
  shows what the scale should read, and buzzes when the pour's time is up. If a pour needs more time than the
  recipe allows, the later pours move back. The bloom countdown starts once the bloom pour is done, so an 11 s
  pour with a 40 s bloom puts the next pour at 0:51 (set a slower bloom pour in **Settings → Bloom pour time**).
- **Complete button:** tap it when the water has drained. BrewLab records the total time and the drawdown, and
  compares them with the recipe's target.
- **Hands-free view:** a big, high-contrast timer. Turn your phone sideways while brewing to open it, and switch
  on spoken pour prompts in Settings.
- **Picks up where you left off:** your last recipe, dose, ratio and linked bean come back when you reopen
  the app. If you close it mid-brew, the timer keeps counting.

**Dialling in each bean**

- **Taste and flavour tags:** mark each brew sour, balanced or bitter, thin or heavy, and tag flavours.
- **Next-time tips:** after each brew BrewLab suggests one change (grind finer or coarser on your grinder, a
  ratio change, water temperature, or a slower pour speed for that recipe when a cup is bitter but fast, astringent or
  muddy) and can apply it for you. It weighs the taste and the drawdown time together:
  when they agree the advice is firmer, and when they disagree it suggests a fix other than the grind.
- **Each bean remembers its best recipe:** pick a bean and its highest-rated brew loads, with its tip applied.
- **Bean page:** stock left, ready-to-brew date, go-to recipe, taste and tag tallies, cost per cup and a
  dial-in chart for that bean.
- **Dial-in chart:** rating against grind setting or rest day, with a table view.
- **Compare two brews:** side by side, with what changed highlighted and a one-line summary.
- **Water tracking:** log the water you used (and its ppm); Insights shows whether one water rates better.
- **Refractometer support (optional):** enter a TDS reading to get extraction yield, plotted on a strength vs
  extraction chart with the classic target box. Turn it on in **Settings**.
- **Bean inventory:** bags you buy (with price and a photo) and batches you roast. Each brew takes its dose out,
  and you get a reminder when a bean has rested enough to brew.
- **Low-stock forecast:** warns when a bean is running low and how long your beans last at your brewing pace,
  with a "roast by" date that allows for resting.
- **Freezer:** mark a bag as frozen and its rest days pause until you thaw it.

**Home roasting (fluid bed roaster: SR900, SR800)**

- **Roast companion:** Fan/Power profiles, first-crack and DTR tracking, and weight-loss calculation.
  Import a profile from the roaster's app as a CSV file or a screenshot (read on your device), and
  download any profile back for the roaster's app.
- **Log a roast from the roaster app:** a screenshot of the app's Roast Summary graph fills in first crack,
  drop, their temperatures, DTR and the fan and heat you actually ran (read on your device by colour and
  position). Add the profile file too and it shows where you changed settings by hand.
- **Roast level:** names the level (City to French) from drop temperature and weight loss.
- **Profile coach:** pick a logged roast and the level you're aiming for; it suggests a v2 minute by
  minute, with the reasons.
- **When to start cooling:** every profile shows the temperature to start cooling at for its target level, a target DTR (about 1% lower for naturals, honeys and anaerobics) and, if the profile has a first-crack time, roughly when that will be. It's adjusted to your probe from the first-crack temperatures you've logged, and says whether one of the roaster app's Auto Stop settings (Light 410°F, City 420°F, Medium 430°F, Full City 440°F, Vienna 455°F, French 470°F) lands within 3°F of the target, or whether to cool by hand with Auto Stop set one level higher as a safety net. Once one of your own batches of that coffee (or from that profile's earlier versions) reaches the target level by weight loss, its drop temperature is used instead of the estimate, unless you rate its cups 2★ or less.
- **Temperature climb check:** a roast logged from the summary screenshot keeps its bean-temperature curve. The coach shows how fast the temperature was climbing before, at and after first crack and at the drop, and adjusts the next version if the climb stalled before first crack, sped up into it, stalled during it, or sped up again near the drop. It also flags too little time after first crack (under about 13%) and a profile whose heating time ran out before the target. Starting profiles hold the heat through first crack and keep the heater going a couple of minutes past the planned drop, so Auto Stop or the cool button ends the roast, not the program. When a roast ran too dark, it eases the heat once first crack is under way rather than before it, since an earlier cut tends to stall the crack on a small air roaster.
- **Blends:** green coffees and bought bags have a "More than one origin" tick box, ticked for you when the description says blend, multi-origin or lists components. A blend that names more than one process leaves the process blank. Starting profiles for blends climb steadily with no process tweaks unless you set one, and aim for about 1% more development so the denser beans catch up; the cooling target does the same. Starting brews for blends aim for an even extraction with unhurried pours.
- **When a roast hits its target:** the coach checks drop temperature, weight loss and development, then
  hands over to the cup: rest countdown, Brew this batch, and after 2–3 rated cups either "dialed in" or one
  small change. Mark the profile as yours for that green coffee and BrewLab loads it when you pick that
  coffee. Later roasts on the same profile are compared with the on-target one to show drift.
- **Brew this batch:** suggests water temperature, ratio, grind and agitation for the batch's roast level.
- **Tabs:** the pour-over screen is split into Recipe, Dose, Schedule and Brew (it opens on Brew mid-brew),
  and the roaster screen into Green, Profile, Roast, Coach and Results. BrewLab remembers the last tab you used.
- **Profile versions:** copy any profile as "v2", change one thing, and compare.
- **Roast-to-cup results:** average cup rating for each profile and batch, so you know what to roast again.
- **Printable chart:** Settings or the roaster's Profile step opens a two-page sheet to print or save as a PDF: roast levels with the temperature to start cooling at for your probe, weight loss, weight out and nearest Auto Stop; when to start cooling for each first-crack time; your current profile; your recent roasts with blank rows; and every pour-over recipe worked out for your dose and grinder.
- **Cold weather:** enter the outside air temperature on the Profile or Roast step (kept for 12 hours and saved with the roast; shown in the Journal and the coach). Below 50°F BrewLab suggests a cold-weather version of the profile, and the snowflake button on any profile card makes one: a step more heat before the peak, full heat held until about 2 minutes after first crack, one step less fan after the first two minutes (never below 5), and two extra heating minutes so Auto Stop ends the roast. It sits beside the original and neither archives the other; at 65°F or warmer a cold-weather profile points back to the warm one.
- **Profile versions:** your own profiles come first, newest on the left. When a newer version's roast lands
  closer to its target than the older version's did, the older versions are archived (Undo, or Restore from
  "Show archived" at the end of the row). Profiles marked as yours for a coffee are never archived.
- **Green coffee stock:** each roast takes its charge out of the green coffee it used; with a price, BrewLab
  works out the cost per cup. Paste the seller's description (or pick a screenshot of it) and BrewLab fills in
  origin, process, altitude, variety and the recommended roast range.
- **Starting profile for a new green coffee:** BrewLab uses the best information it has: your own profile for that coffee if you have marked one; else a profile that hit the target on a similar coffee you roasted (same process, with region and altitude counting too); else a starter built on your best roast at about the same batch size (within 25 g; rated cups count most, then a first crack between 7:30 and 9:30 and landing on its own target, and whether it was roasted in the same cold or warm air), adjusted only for how the new coffee differs from that one in process and altitude. With no such roast, or if you choose "Use general rules instead", it builds one from the bean details alone.
- **Starting brew for a green coffee:** tap Starting brew on a green coffee (or "Starting brew for this coffee" on the brew screen once it's roasted) and BrewLab makes a recipe card for it from the roast level, process and altitude: hotter water, a finer grind and steady pours for light, dense, washed coffees; cooler water, a coarser grind and gentler pours for naturals, anaerobics, wet-hulled, decaf and darker roasts. The card's notes explain each choice.
- **Starting brew for beans you bought:** when adding a bag, paste the shop's description or pick a photo or screenshot of the bag or shop page. BrewLab reads the origin, process, altitude, roast level (light, medium-light, medium, dark, or City/Full City names), roast date, weight and tasting notes, then offers a starting brew recipe built the same way, linked to that bag. It's also on the bag's page and in the brew screen's suggestion box.
- **Brewer-aware starting brews:** pick your brewer in Settings or on the "Bought a bag of beans?" card (cone, slower small-hole cone, flat-bottom, thick-filter glass carafe, or a valve dripper used for steeping). Starting brew recipes then change grind, pours and timing for it (and if a starting brew card is selected when you change brewer, BrewLab switches to that coffee's card for the new brewer, with Undo): smaller centred pulses and a touch coarser on a flat bottom, fewer pours on a slow cone, much coarser with about 4:30 total on a thick filter, and one pour, steep and drain on a valve dripper.
  that coffee, then a profile that hit the target on a similar coffee you've roasted (same process, similar
  region and altitude), then a starter built from the bean's details (altitude, washed vs natural and other processes, charge size) with each adjustment explained. Pick any level in the seller's recommended range; BrewLab remembers your choice for that coffee. Use it,
  or download it for the roaster app, then log the roast and the coach takes over.
- **Simple mode:** if you don't roast, hide the roaster entirely (**Settings**).

**Journal and sharing**

- **Journal:** search, filters, insights, CSV export, and undo after deleting. Try it with example data first.
- **Share a brew:** send a link that opens the brew (and your custom recipe) in someone else's BrewLab, with the
  grind converted to their grinder, or share an image card.
- **Backup & restore:** save everything to one file, or straight to Files, iCloud or Drive from a phone.
  BrewLab reminds you if you haven't backed up in 30 days.

## Use it

- **Hosted copy:** open https://jcains.github.io/BrewLab/. On iPhone, open it in Safari and tap
  **Share → Add to Home Screen**. On Android or desktop Chrome, use **Install app**. The Home Screen app keeps its
  own data, separate from Safari, so start there (or move your journal with **Settings → Back up** and **Restore**).
- **One file, no website:** in the app, choose **Settings → Use offline → Download standalone file**. That gives
  you `BrewLab.html`, which opens in any browser straight from your computer.

## Run it on your own computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/<your-username>/brewlab.git
cd brewlab
npm install
npm start          # http://localhost:8080
```

There's no build step for everyday changes: edit `public/index.html` and refresh the page.

## Host your own copy on GitHub Pages

1. Fork this repository (or push it to a new repository of your own).
2. In the repository, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Push to `main`. The workflow in `.github/workflows/pages.yml` publishes the site to
   `https://<your-username>.github.io/<repo-name>/`.

All paths in the app are relative, so it works from a sub-folder like that, or from the root of your own domain.

## Tip button

The **Settings** screen has a Ko-fi tip button. It stays hidden until a link is set. To point it at your own
page, edit one line near the `SUPPORT / TIP JAR` section of `public/index.html`:

```js
const TIP_URL = 'https://ko-fi.com/jcains';
```

Set it to `''` to remove the button.

## Project layout

| Path | Purpose |
| --- | --- |
| `public/index.html` | The whole app: markup, styles and logic. |
| `public/sw.js` | Service worker that saves the app for offline use. |
| `public/manifest.webmanifest`, `public/icons/` | Home-screen app name and icons. |
| `public/fonts/` | Self-hosted fonts (SIL Open Font License). |
| `scripts/serve.mjs` | `npm start`: a tiny local web server with no dependencies. |
| `scripts/build-css.mjs` | `npm run css`: regenerates the Tailwind CSS inlined in `index.html`. |
| `scripts/build-offline.mjs` | `npm run build`: makes the standalone file at `public/download/brewlab-offline.html`. |
| `.github/workflows/pages.yml` | Builds and publishes the site to GitHub Pages. |

### Styling

The page's CSS is [Tailwind](https://tailwindcss.com) compiled ahead of time and pasted between the
`TAILWIND:START` and `TAILWIND:END` markers in `index.html`, so the app needs no CSS download. If you use a Tailwind
class the page didn't use before, run `npm run css` to regenerate it.

## Your data

Entries are stored in your browser's local storage on each device. They're never sent anywhere, except when you
choose to share a brew: the link itself carries that brew's details. Use
**Settings → Backup & restore** to move them between devices, or between the installed app and the standalone file.

## Contributing

- **Found a bug?** [Open a bug report](https://github.com/JCains/BrewLab/issues/new?template=bug.yml).
- **Ideas, questions, recipes and roast profiles:** [Discussions](https://github.com/JCains/BrewLab/discussions).
- **Pull requests** are welcome. Please keep the app dependency-free at runtime and working offline.

## Names and credits

BrewLab is an independent project. It isn't affiliated with or endorsed by any roaster, grinder or coffee
company, or by any person named in it. Product names (such as SR900, SR800 and the grinders) are used only to
say what BrewLab works with. Recipes are credited to the people who published them and are described in
BrewLab's own words; please use the original sources for the full method.

Screenshot import uses [Tesseract.js](https://github.com/naptha/tesseract.js) and the Tesseract English model
(Apache License 2.0), bundled in `public/vendor/` and run entirely on your device.

## License

[MIT](LICENSE), copyright Jessie Cains. You're welcome to reuse and adapt BrewLab; the licence asks that you keep the
copyright notice, so please credit the original. Fonts and icons keep their own licences (see `LICENSE`).
