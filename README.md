# Portfolio template

A React portfolio you finish by editing text files, not components. Built for
the portfolio assignment: a public link, a 10-15 sentence professional summary,
and your projects written up so a stranger can check them.

You do not need to know React to finish this. If you do know React, nothing is
hidden from you.

---

## Contents

1. [What you get](#1-what-you-get)
2. [Install it](#2-install-it)
3. [Fill in your content](#3-fill-in-your-content)
4. [The four fields that make a project checkable](#4-the-four-fields-that-make-a-project-checkable)
5. [Images and graphical abstracts](#5-images-and-graphical-abstracts)
6. [Equations, code and diagrams](#6-equations-code-and-diagrams)
7. [Change the look](#7-change-the-look)
8. [Animations](#8-animations)
9. [Check your work](#9-check-your-work)
10. [Put it online](#10-put-it-online)
11. [Before you submit](#11-before-you-submit)
12. [When something breaks](#12-when-something-breaks)
13. [How the project is organised](#13-how-the-project-is-organised)
14. [Licence and credits](#14-licence-and-credits)

---

## 1. What you get

Five pages, plus one page per project:

| Page | What is on it |
| --- | --- |
| **Home** | Name, headline, a 2-3 sentence pitch, your best work. Readable in seconds. |
| **About** | The 10-15 sentence summary, skills with evidence, experience, education. |
| **Projects** | All case studies, filterable by topic. |
| **Projects / one project** | The full case study at its own address, so you can send a recruiter straight to it. |
| **Evidence** | Thesis, papers, talks, teaching, open-source contributions, certificates. |
| **Contact** | Email, your AI-use note, and the licences of everything you reused. |

And:

- A **results table** per project with named `Metric / Result / Baseline / Variation / Runs` columns, so a missing baseline is visible instead of hidden.
- A **limits** section per project — what did not work and what you did not test.
- **CRediT contributor roles**, the vocabulary academic publishing uses to say who did what in team work.
- A **graphical abstract** per project, with an editable template at publication size.
- Optional **LaTeX equations** (KaTeX), **syntax-highlighted code** (Shiki) and **architecture diagrams written as text** (Mermaid).
- Five colour themes, light and dark, all contrast-checked by the tests.
- A background animation, a cursor ring, a loading screen and page transitions — all switchable from one file, and all disabled automatically if the visitor has asked for reduced motion.
- `npm test` — **77 checks** against your content, the page structure, accessibility and colour contrast.

### What it deliberately does not have

- **No contact form.** A form needs a server to receive the message. On a static host that means a third-party service that can quietly break, and it brings the submitted message inside GDPR. A visible email address always works.
- **No blog.** Write elsewhere and link to it from the Evidence page.
- **No analytics.** Add it if you want, but it needs a cookie notice under GDPR and it is not worth that on a portfolio.

---

## 2. Install it

### What you need first

**Node.js 20.19+, 22.12+ or 24+.** Check:

```bash
node -v
```

If that prints a version, you are fine. If it says `command not found`, install
the LTS build from [nodejs.org](https://nodejs.org), then **close and reopen
your terminal**.

> On macOS, if `node -v` prints `Library not loaded: ... libicui18n.*.dylib`,
> your Node install is broken rather than missing. Run `brew reinstall node`.

**A code editor** — [VS Code](https://code.visualstudio.com) if you have none.

### Get it running

```bash
cd portfolio-template
npm install        # once, about a minute
npm run dev        # starts the dev server
```

Open the address it prints, usually <http://127.0.0.1:5173>.

Leave `npm run dev` running while you work; the browser updates every time you
save. `Ctrl+C` stops it.

> If the browser shows nothing, start it with
> `npm run dev -- --host 127.0.0.1`. On some machines the server otherwise
> binds only to IPv6 and `localhost` resolves to IPv4.

---

## 3. Fill in your content

**Everything you edit is in `src/content/`. You never need to open another folder.**

| File | What is in it |
| --- | --- |
| `profile.ts` | Name, headline, pitch, **the 10-15 sentence summary**, links, email, AI note, credits, and which pages to show |
| `projects.ts` | Your projects, as case studies |
| `evidence.ts` | Thesis, papers, talks, teaching, open source, certificates |
| `skills.ts` | Skills with levels and evidence, plus spoken languages |
| `education.ts` | Degrees |
| `experience.ts` | Jobs, teaching, research, societies |
| `theme.ts` | Colours and fonts |
| `effects.ts` | Animations, each switchable |
| `types.ts` | The rules the other files follow. You do not edit it, but **read the comments** — every field is explained, with how long it should be |

The template arrives filled in with a fictional student, Anna Kovács. That is
deliberate: see a finished version before you replace it. Work top to bottom.

### Do the summary first

It is the graded part. `profile.ts` contains a 12-slot scaffold in a comment —
who you are, background, strengths, best project, second project, working style,
what you do now, what you are learning, tools, what you want, your plan, contact.

Five rules that separate this from filler:

1. **First person**, one tense throughout.
2. **At least one real number.** One figure beats three adjectives.
3. **Name real tools** — "PyTorch and DuckDB", not "modern technologies".
4. **Every claim must be backed by something on this site.** That is the question to take to your mentor teacher.
5. **Read it aloud.** If you would not say a sentence in an interview, cut it.

Cut these words: *passionate, enthusiastic, cutting-edge, leverage, seamlessly,
journey, ever-evolving, team player, hardworking, detail-oriented.* `npm test`
looks for them.

The About page shows a live sentence count while `npm run dev` is running, and
the tests fail if you are outside 10-15.

### Then the projects

Three to five, done properly. A reader assumes your weakest entry is
representative, so your weakest entry is the one that decides.

What counts: your thesis, coursework you took past the brief, a paper you
reproduced, a hackathon entry, a tool you built because something annoyed you, a
competition you wrote up. It does not need to be paid work or original research.

**Write the `problem` field first, and write it without naming a single tool.**
If you cannot say why the problem was worth solving, nothing after it has
anything to stand on.

---

## 4. The four fields that make a project checkable

These are the ones people skip, and the ones that matter most.

### `metrics` — a number with something to compare it to

```ts
metrics: [
  {
    label: 'Macro F1',
    value: '0.87',
    baseline: '0.71 (logistic regression)',
    variation: '+/- 0.012',
    runs: 'mean of 5 seeds',
    note: 'Macro-averaged F1 on the held-out test split.',
  },
]
```

The table on the page has a column for each of those. An empty `baseline` is
visible to everyone, including you. If you do not know what your baseline was,
you do not yet know whether your project worked.

### `teamSize`, `contributions`, `roleDetail` — your actual share

```ts
teamSize: 'Team of 4',
contributions: ['Data curation', 'Software', 'Validation', 'Visualization'],
roleDetail:
  'I owned the data pipeline and the evaluation harness. Two teammates ' +
  'implemented the model and the training loop; the fourth ran the literature review.',
```

`contributions` uses the standard CRediT roles — the editor will list the valid
ones. Named roles are harder to overstate than free text. On team projects this
is the first thing an interviewer asks about, and they can tell when it is
inflated. Name teammates only with their agreement.

### `limits` — what did not work

Required. What you did not test, which conditions or groups are untested, what
you would try next. This is the section that cannot be bluffed, and the one an
interviewer goes to first.

A project that did not work is still a case study. *"We reached 0.78 where the
paper reported 0.82, and these three underspecified steps account for the
difference"* is a stronger entry than a vague claim of success.

### `credits` — the licence of anything you reused

Datasets, pretrained models, third-party code. Many research datasets are
research-use-only and may not be redistributed — check before you commit one to
a public repository.

`aiUse` sits alongside these: which AI tools you used, for what, and **how you
checked the output**. The last part is what makes the disclosure worth anything.

---

## 5. Images and graphical abstracts

Anything in `public/` is served from the root. A file at
`public/images/avatar.jpg` is referenced as `/images/avatar.jpg`.

### Your photo

Save as `public/images/avatar.jpg`, then in `profile.ts`:

```ts
avatar: '/images/avatar.jpg',
```

Square, at least 400×400, face filling the frame. Delete the line to hide it.

### Graphical abstracts

One image that lets a reader understand a whole project in about ten seconds.
Not a screenshot, not decoration. The standard shape:

```
INPUTS  ->  WHAT YOU BUILT  ->  OUTPUT  ->  THE HEADLINE NUMBER
```

Rules:

- Flow left to right. Five boxes at most.
- **Put the number in the picture.** The result box is the point.
- Colour **your** contribution; leave what you did not build in grey.
- Nothing below 13 px — it will be half size on a phone.
- No red-green pairs, and never colour as the only signal.

**Easiest route:** copy `public/images/abstract-template.svg` to
`public/images/projects/<your-project>/abstract.svg` and edit the text in VS
Code. It is a commented text file already at the right size.

**Size is not arbitrary:** the template is **1340 × 536 px (2.5:1)**, which
clears Elsevier's stated minimum for a graphical abstract (1328 × 531 at
300 dpi) — so the same file works in a paper submission. Cell Press asks for
1200 px square instead; publishers disagree, so follow your target venue.

**Prefer to draw it?** [draw.io](https://app.diagrams.net),
[Excalidraw](https://excalidraw.com), Figma, Inkscape or Penpot — and **export
as SVG** into the same folder. SVG stays sharp at any size, weighs a few
kilobytes, and Git shows a real diff when you change it.

Then point the project at it:

```ts
graphicalAbstract: {
  src: '/images/projects/your-project/abstract.svg',
  alt: 'Describe what the figure shows, in one sentence.',
  caption: 'Name the method and the headline result.',
},
```

`alt` is not optional — it is what a screen reader reads and what appears if the
image fails. The tests fail without it.

### PDFs

CV at `public/cv.pdf`, linked as `/cv.pdf`. Papers in `public/papers/`.

---

## 6. Equations, code and diagrams

All three are optional per project. Each is loaded only on pages that use it.

**An equation** — for the one formula that genuinely helps a reader:

```ts
keyEquation: 'L_\\tau(y, \\hat{y}) = \\max(\\tau(y-\\hat{y}), (\\tau-1)(y-\\hat{y}))',
equationNote: 'The quantile loss, trained at tau = 0.05 and 0.95 to produce the interval bounds.',
```

`equationNote` is required if you set an equation. An unexplained formula is
decoration.

**A code excerpt** — the interesting part, not boilerplate:

```ts
codeSample: {
  language: 'python',   // python, typescript, javascript, bash, sql, yaml, json
  caption: 'Say what the reader should notice here.',
  code: `def rolling_origin_splits(df, n_splits, horizon):
    ...`,
},
```

To add a language, add it to **both** `LANGS` and the import list in
`src/components/CodeBlock.tsx`. Only the listed grammars are bundled — the
convenient `import { codeToHtml } from 'shiki'` pulls in every language and
added about 10 MB to the build output.

**An architecture diagram**, written as text:

```ts
architecture: `flowchart LR
  A["Input"] --> B["Your model"]
  B --> C["Output"]`,
```

Mermaid renders it in the browser, so you can edit one box without redrawing an
image, and it follows your theme. Use it for the system shape; keep the
graphical abstract for the story.

---

## 7. Change the look

Open `src/content/theme.ts` and change one line:

```ts
export const ACTIVE_PRESET = 'carbon-amber'
```

| Preset | Look |
| --- | --- |
| `carbon-amber` | Default. Near-black, signal amber. |
| `carbon-cyan` | Cooler, more clinical. |
| `oxide-violet` | Sharp corners, deep violet. |
| `paper-light` | Light. What the theme button switches to. |
| `paper-warm` | Warm, editorial. |

`ALTERNATE_PRESET` is what the light/dark button switches to; set it to `null`
to remove the button.

To build your own, copy a preset, rename the key, change the values. There are
about twelve. Every component reads from them, so you cannot half-change a theme.

Two rules the presets follow, and you should too:

- **One vivid accent.** `brand` is for links, buttons and key numbers. `accent` is for **charts and figures only**, never for interface state. Two competing accents is the fastest way to make a dark theme look like a toy.
- **On a light theme the page is a tone and the panels are lighter.** A near-white page with near-white panels gives a layout no structure — every card dissolves into the background.

If you change colours, `npm test` re-checks contrast. It enforces 4.5:1 for body
and secondary text, and that `brand` and `accent` differ in **luminance** as well
as hue, so a figure still works printed in black and white.

---

## 8. Animations

All in `src/content/effects.ts`. Set any to `false` and the component stops
rendering entirely — nothing is downloaded for it.

| Effect | Default | Note |
| --- | --- | --- |
| `background` | on | Drifting shapes on a canvas. Stops when the tab is hidden. |
| `cursor` | on | Ring that follows the pointer and grows over clickable things. Mouse only. |
| `preloader` | on | Loading screen, capped at 500 ms. See below. |
| `transitions` | on | Fade between pages, stagger lists in. |
| `typewriter` | **off** | Types the headline out. |

**Every one of these is overridden by the operating system.** If a visitor has
"reduce motion" switched on, all of them are disabled regardless of what you
set. That is a WCAG requirement, not a preference — for some people movement
causes nausea or triggers migraine. The tests assert it.

Two notes worth reading:

- **The preloader is the one effect with a measurable cost.** A loader covering
  your content becomes the thing the browser measures as Largest Contentful
  Paint, which should be under 2.5 s. This one renders the page underneath
  immediately and fades after 500 ms or when fonts are ready, whichever is
  sooner — it never enforces a minimum. Set it to `false` if you would rather
  have the score.
- **The typewriter is off for a reason.** Until it finishes, a visitor cannot
  read your role, which is the one job the home page has.

---

## 9. Check your work

```bash
npm test
```

77 checks on **your content**, not the code:

- summary is 10-15 sentences, first person, contains a number, no filler words
- every project has a problem, approach, result and **limits**
- every headline metric has a **baseline**, and every metric says how it was run
- team projects name what others did
- every figure has alt text
- skills only cite projects that exist
- the Evidence page never claims a paper is further along than it is
- every theme passes contrast, in both light and dark
- exactly one `<h1>` per page, no skipped heading levels
- external links carry `rel="noopener"`
- the effects honour reduced motion

```bash
npm run check    # lint, then tests, then a production build
```

While `npm run dev` is running, the browser console (`F12`, or `Cmd+Option+J` on
a Mac) shows the same checks plus softer suggestions — projects with no metrics,
example content you have not replaced. None of it appears on the deployed site.

---

## 10. Put it online

### Build it

```bash
npm run build     # creates dist/ -- that folder is your whole website
npm run preview   # serves dist/ exactly as a host would
```

In preview, **click a project, then press reload.** If it still works, routing
is configured correctly.

### Netlify, drag and drop

1. Go to <https://app.netlify.com/drop>
2. Drag the **`dist`** folder.
3. You get a live URL. Make a free account to keep it, and rename the site under **Site configuration → Change site name**.

> Drag **`dist`**, not the project folder. Dragging the project folder uploads
> your source code and serves a blank page.

To update: `npm run build` again, drag `dist` again.

### Netlify from Git (better)

Push to GitHub or GitLab, then **Add new site → Import an existing project**.
The settings are already in `netlify.toml`, so leave the defaults. Every push
rebuilds.

### Why `netlify.toml` matters

Your project pages exist only in the browser — React Router creates them after
the page loads. There is no such folder on the server. Without the redirect rule,
opening `/projects/something` directly, reloading it, or following a link you
shared returns **404**. The rule tells the host to answer every request with
`index.html` and let the router work out what was wanted.

This is the single most common way a deployed student portfolio is broken, and
the people whose portfolios are broken usually do not know.

| Host | What you need |
| --- | --- |
| Netlify | `netlify.toml` (included) |
| Render | Choose **Static Site**, not Web Service. Add a Rewrite: `/*` → `/index.html` |
| Cloudflare Pages | Works automatically if you have no top-level `404.html` |
| Vercel | `vercel.json` with a rewrite of `/(.*)` → `/index.html`. Hobby plan is non-commercial only |
| GitHub Pages | No rewrites. Project sites also live under `/repo-name/`, so set `base` in `vite.config.ts` |

Check the free-tier terms on the day — they change.

### After your first deploy

Put your real URL in `src/content/profile.ts` (`site.url`) and in `index.html`
(the `og:url` and `og:image` tags), then build and deploy once more. Otherwise
your link previews will be wrong.

---

## 11. Before you submit

Content:

- [ ] Summary is 10-15 sentences, first person, with a real number
- [ ] 3-5 projects, each with problem / approach / result / **limits**
- [ ] Every headline metric has a baseline
- [ ] Team projects state your own part and what others did
- [ ] Skill levels are honest — each one is interview material
- [ ] `credits` filled in wherever you reused a dataset, model or template
- [ ] Your AI-use note is accurate
- [ ] No example content left: search for `your-username`, `example.com`, `Anna Kovacs`

Rights and privacy:

- [ ] No teammate's, user's or interviewee's personal data without their consent
- [ ] No confidential employer or university material
- [ ] No secrets or API keys in the repository
- [ ] Every dataset and model licence checked before redistributing
- [ ] Your own repositories have a LICENSE file — without one, nobody may reuse your code

Technical:

- [ ] `npm test` passes
- [ ] `npm run build` completes
- [ ] Every link opens the right page — click all of them
- [ ] Reloading a project page works **on the deployed site**
- [ ] Readable on a phone (`F12` → device toolbar)
- [ ] Tab through with the keyboard: focus always visible
- [ ] Your name is in the browser tab title

Then:

- [ ] Open the live URL in a private window, proving it is public
- [ ] Upload the link to Canvas

---

## 12. When something breaks

**`npm install` fails** — delete `node_modules` and `package-lock.json`, run it again.

**`command not found: npm`** — Node is not installed, or the terminal was open before you installed it. Reopen it and run `node -v`.

**Blank white page** — open the console (`F12`). The first red line names the file and the line. It is almost always a missing comma or an unclosed bracket in a file you just edited in `src/content/`.

**Browser shows nothing at all** — `npm run dev -- --host 127.0.0.1`.

**Red squiggle in VS Code** — hover it. The message names the field you forgot. Required fields are in `src/content/types.ts`.

**An image does not appear** — the path starts from `/`, not from `public/`. A file at `public/images/x.png` is `/images/x.png`. Check capitalisation: a deployed Linux server is case-sensitive even though your Mac is not.

**404 on a project page after deploying** — the SPA rewrite rule is missing. See [section 10](#10-put-it-online).

**Port 5173 in use** — `npm run dev -- --port 5174`.

**Works locally, broken when deployed** — run `npm run preview` instead of `npm run dev`. That serves the real production build and will reproduce it.

**An equation, diagram or code block shows as plain text** — the library failed to load. Each has a readable fallback on purpose, so a failure never leaves a blank space. Check the console.

---

## 13. How the project is organised

```
portfolio-template/
├── public/                      served from the root of your site
│   ├── images/
│   │   ├── abstract-template.svg      <- copy this per project
│   │   ├── avatar.svg
│   │   └── projects/<slug>/abstract.svg
│   ├── papers/                  your PDFs
│   └── favicon.svg              tab icon (change the initials)
│
├── src/
│   ├── content/                 ◀── YOU EDIT ONLY THIS FOLDER
│   │   ├── profile.ts           name, headline, pitch, THE SUMMARY, AI note, credits
│   │   ├── projects.ts          case studies
│   │   ├── evidence.ts          thesis, talks, open source, certificates
│   │   ├── skills.ts            skills with evidence, spoken languages
│   │   ├── education.ts
│   │   ├── experience.ts
│   │   ├── theme.ts             colours and fonts
│   │   ├── effects.ts           animations
│   │   ├── types.ts             the rules, with explanations
│   │   └── index.ts             collects it all, runs the self-check
│   │
│   ├── components/
│   │   ├── Sidebar.tsx          identity + navigation
│   │   ├── ui.tsx               Page, Section, MetricTable, FigureBlock, Callout
│   │   ├── ProjectCard.tsx
│   │   ├── Equation.tsx         KaTeX
│   │   ├── CodeBlock.tsx        Shiki
│   │   ├── Architecture.tsx     Mermaid
│   │   ├── SkillsView.tsx  SkillRadar.tsx   Recharts
│   │   ├── LinkPill.tsx    BrandIcons.tsx
│   │   └── effects/
│   │       ├── AnimatedBackground.tsx
│   │       ├── CursorLayer.tsx
│   │       ├── Preloader.tsx
│   │       └── Motion.tsx       page transitions, stagger, typewriter
│   │
│   ├── pages/                   Home, About, ProjectsPage, ProjectDetail,
│   │                            Evidence, Contact
│   ├── test/                    the 77 checks
│   ├── App.tsx                  routes
│   ├── main.tsx                 entry point
│   └── index.css                design tokens and base styles
│
├── netlify.toml                 deploy settings and the SPA redirect
├── index.html                   tab title and link-preview tags
└── package.json
```

### Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with live reload |
| `npm test` | Check your content and that the pages render |
| `npm run test:watch` | Same, re-running as you edit |
| `npm run lint` | Check the code |
| `npm run build` | Produce `dist/`, the folder you deploy |
| `npm run preview` | Serve `dist/` as a real host would |
| `npm run check` | Lint, test and build in one go |

### What it is built with

| Package | Why |
| --- | --- |
| React 19 | The UI library |
| Vite 8 | Dev server and build. No framework conventions to learn |
| TypeScript | Tells you about a missing field while you type, not after you deploy |
| Tailwind CSS 4 | Styling, reading the tokens in `index.css` |
| React Router 7 | A separate address per page and per project |
| `motion` | Page transitions and stagger, disabled under reduced motion |
| `lucide-react` | Interface icons |
| `recharts` | The skills radar, lazily loaded |
| `katex` | Equations, lazily loaded |
| `shiki` | Code highlighting, only the languages you list |
| `mermaid` | Architecture diagrams, lazily loaded |
| Fontsource | Self-hosted fonts — no Google Fonts request, so nothing to disclose in a privacy notice |
| Vitest + Testing Library | The 77 checks |

---

## 14. Licence and credits

This template is yours to use, change and deploy as your own portfolio.

Third-party material in it:

| What | Author | Licence |
| --- | --- | --- |
| GitHub and LinkedIn icon paths (`BrandIcons.tsx`) | Simple Icons contributors | CC0 1.0 |
| Interface icons | Lucide contributors | ISC |
| Space Grotesk | Florian Karsten | SIL OFL 1.1 |
| IBM Plex Sans, IBM Plex Mono | IBM | SIL OFL 1.1 |
| Layout and palette approach (sidebar, dark base with one accent) | Ryan Balieiro, [react-portfolio-template](https://github.com/ryanbalieiro/react-portfolio-template) | MIT — influence only, no code reused |

Those are also listed on the Contact page, which is where attribution belongs:
visible text, not a comment in the source.

**Before you reuse any template you find elsewhere, open its LICENSE file.**
A repository with no licence is all rights reserved and you may not reuse it.
Some popular portfolio templates are GPL-3.0, which would require you to publish
your own portfolio under GPL-3.0 with source. Others, such as HTML5 UP, require a
visible credit line. And never publish a template with the original author's
name, photo or text still in it.
