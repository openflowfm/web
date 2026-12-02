# open[flow] web

The open[flow] marketing site: small and static, in the "Quiet" design: one neutral typeface, white and grey on near-black, and colour only from the footage. visual[flow] and its teaser on the first screen, the three apps below it. No framework, build step, dependencies or remotely loaded fonts.

## Local preview

Requires Node.js 22 or newer.

```sh
npm run dev
```

It listens on `PORT` when set (a launcher such as `.claude/launch.json` with `autoPort` sets it), otherwise on a free port from the OS, and prints the URL. The local server binds to loopback only.

## Edit and check

- `dist/index.html` contains the page content and native About disclosure.
- `dist/styles.css` contains the responsive layout and theme.
- `dist/assets/openflow-mark.svg` is the open[flow] mark (grey brackets, white wave), used in the header and as the favicon.
- `dist/assets/fonts/` holds Inter Tight (400, 500, 600), Latin woff2 from Fontsource (~70 KB), with its SIL Open Font Licence text.
- `dist/assets/homepage-concept.png` is the supplied concept used for labelled product preview panels.
- `dist/assets/video/` holds the visual[flow] teaser as served on the page: 1080p (~15 MB) and a 720×1280 vertical cut (~12 MB), two-pass H.264 with `+faststart`, a poster frame, and `visual-flow-still.jpg` (a frame from the drop) for the visual[flow] card.
- `dist/assets/xlive/xlive-flow-demo.jpg` is a real screenshot of xlive[flow]'s demo session, for its card.
- `dist/xlive/index.html` is the xlive[flow] product page; `dist/xlive/app/` isn't in the repo: `scripts/xlive.sh` builds the app there (see Deployment).
- `dist/apps.json` and `dist/assets/family.js` are the app family list and the links built from it (see below).
- `media/` holds the 1080p masters of the teaser (landscape and 1080×1920 vertical), in Git LFS. They aren't deployed.

```sh
npm run check
```

The check validates local asset references, section links, unique IDs and basic metadata. It is not a browser or accessibility audit.

## Deployment

GitHub Pages publishes `dist/` through `.github/workflows/pages.yml`. Pull requests run checks; pushes to `main` run checks and deploy. Pages must use **GitHub Actions** as its publishing source. No build dependencies or secrets are required; deployment uses GitHub's scoped workflow token.

xlive[flow] has a product page at https://openflow.fm/xlive/ (`dist/xlive/index.html`): the
visual[flow] layout, with the real app running live in a large window where the teaser is,
loaded with its demo session, and its download buttons. The app itself is at
https://openflow.fm/xlive/app/. It isn't in the repo: both workflow jobs run
`scripts/xlive.sh` first, which clones [openflowfm/xlive](https://github.com/openflowfm/xlive)
at its latest published release (main until there is one; `XLIVE_REF` overrides it), builds
it with npm and copies its `dist/` to `dist/xlive/app/`. Publishing an xlive release
re-deploys this site through a `repository_dispatch` of type `xlive-release` (or run the
workflow by hand). To preview it locally, run `scripts/xlive.sh` once, then `npm run dev`.

URL: https://openflow.fm/ (the custom domain, set in the repo's Pages settings; with an
Actions-published site there is no `CNAME` file). https://openflowfm.github.io/web/
redirects there.

All local asset URLs are relative, so the site works at the domain root and under the
`/web/` project path alike.

DNS for `openflow.fm` (at Namecheap) points at GitHub Pages:

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (one record each) |
| AAAA | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` (one record each) |
| CNAME | `www` | `openflowfm.github.io.` |
| TXT | `_github-pages-challenge-openflowfm` | the value from the org's Pages settings, which verifies the domain for the openflowfm organisation |

Once the records resolve, GitHub issues the certificate and "Enforce HTTPS" can be turned
on in the repo's Pages settings.

## Content and design

Capabilities come from each app's own repository, and each app card links there: [openflowfm/set](https://github.com/openflowfm/set), [openflowfm/visuals](https://github.com/openflowfm/visuals) and [openflowfm/mix](https://github.com/openflowfm/mix). xlive[flow] is marked "Runs in Your Browser" and links to the app at `./xlive/`; its card image is a real screenshot of the demo session, not a concept. The About section links to the visual[flow] engine notes. visual[flow] is marked "Source on GitHub" because its source is public and builds, and its button reads "Explore the Source"; set[flow] and mix[flow] are marked "Coming Soon". The site makes no release or download claims beyond that.

The copy tells one story, the "Second Life" voice: the visualizer that lit up 2001, rebuilt 25 years later for the stage. The first screen leads with what's out, centred: a status chip, visual[flow] as the headline, the pitch, a white "Explore the Source" pill and a dark "Meet the Suite" pill, and the teaser below, playing muted (started from script, and not at all for visitors who ask for reduced motion). The teaser is sized to the viewport's height, so the whole film is in view without scrolling at 1080p (1920×930 inside the browser: 871×490, caption ending 906 px down). On short desktop screens (under 820 px tall) the copy moves beside the film instead, so a 1366×680 laptop gets 768×432 rather than a strip; on phones the film follows the copy, full width. The suite row below, "The Whole Flow", shows the four apps as borderless panels, image first, each with its channel colour as its status dot; the two to come fade their concept preview at the bottom, lifting on hover.

The "Quiet" design follows the restraint of dark product landing pages such as Lovable's Paymark template (one neutral face at weight 500, white pills, colour from imagery and light) after the lime "Signal" design still read as AI; the copy came from a copy review that picked the heritage story. Product panels use CSS viewports into the supplied concept image, with visible Concept preview labels; they are not actual app screenshots. Research included [Siteinspire](https://www.siteinspire.com/), [teenage engineering](https://teenage.engineering/products) and [Smörgåsbord](https://smorgasbord.studio/). Their product focus and quiet navigation informed the direction; no layouts or assets were copied.

The visual[flow] teaser is real footage, not a concept: every frame is drawn by the visual[flow] engine from the music, and the edit is made in Remotion. Its source, cut lists and how to re-render it are in [openflowfm/visuals `teaser/`](https://github.com/openflowfm/visuals/tree/main/teaser). The presets it shows are from the Cream of the Crop MilkDrop pack, by their authors. The music is a placeholder beat until there is a real track.

## The app family: `apps.json`

`dist/apps.json` (served at https://openflow.fm/apps.json, with CORS open as on all of
GitHub Pages) lists the open[flow] apps people can get today. Each app reads it to show
**More from open[flow]**: the other apps, each with its page and downloads. To add an app to
every other app's list, add an entry here; the apps don't need a release for it.

Each entry has `id`, `name` (the word before `[flow]`), `line`, `colour` (its channel colour),
`page` and `repo`. Each of its `downloads` has a `label`, an `os` (`mac`, `windows` or `linux`)
and an optional `note`, plus either a fixed `url`, or an `asset` pattern (a regular expression)
that the app matches against the latest published release of the entry's `release` repo,
for builds whose file names carry the version. `npm run check` validates the file.

On the site, `dist/assets/family.js` (a module, no dependencies) reads it for any page: a
`<section data-family data-self="<id>">` gets a card for every other app, and an
`<a data-download="<id>" data-os="mac|windows|auto">` gets that app's download for that OS
(`auto` picks the visitor's and relabels it), keeping its static href if anything fails.

## Licence

MIT; see [LICENSE](LICENSE).
