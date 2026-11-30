# START HERE

Your portfolio, in three commands. Full detail is in `README.md` — read that
when you get stuck or want to go further.

---

## 1. Run it

```bash
./start.sh
```

That checks your Node version, installs what it needs the first time, starts the
server and opens your browser.

**On Windows, or if the script will not run:**

```bash
npm install
npm start
```

Leave it running while you work. Every time you save a file, the page updates.
`Ctrl+C` stops it.

> **Nothing in the browser?** Use `http://127.0.0.1:5173`, not `localhost`.

---

## 2. Put your content in

**Everything you edit is in `src/content/`. You never need to open another
folder.**

| File | What goes in it |
| --- | --- |
| `profile.ts` | Your name, headline, **the 10–15 sentence summary**, links, email |
| `projects.ts` | Your projects, as case studies |
| `evidence.ts` | Thesis, talks, teaching, open source, certificates |
| `skills.ts` | Skills, and the languages you speak |
| `education.ts` | Degrees |
| `experience.ts` | Jobs, teaching, research, societies |
| `theme.ts` | Colours and fonts |
| `effects.ts` | Animations, each one switchable |

The site arrives filled in with a **fictional student, Anna Kovács**. That is
deliberate — see a finished version before you replace it. Work top to bottom
and swap her content for yours.

### Do these first, in this order

1. **`profile.ts` — name, headline, email.** Takes two minutes and makes it
   yours.
2. **`profile.ts` — the summary.** This is the graded part. There is a 12-slot
   scaffold in the comments. The page counts your sentences for you.
3. **`projects.ts` — one project, start to finish.** Write the `problem` field
   first, and write it **without naming a single tool**.

### The four fields people skip, which are the ones that count

| Field | Why |
| --- | --- |
| `metrics` with a **baseline** | A number with nothing to compare it to persuades nobody |
| `teamSize` + `contributions` + `roleDetail` | On group work this is the first thing an interviewer asks |
| `limits` | What did not work, and what you did not test. The field that cannot be bluffed |
| `credits` | The licence of any dataset, model or code you reused |

A project that did not work is still a case study. *"We got 0.78 where the paper
reported 0.82, and here is what accounts for the difference"* beats a vague
claim of success.

---

## 3. Check it, then publish it

```bash
./deploy.sh
```

That searches for leftover example content, runs **82 checks** on your content
and accessibility, builds the site, and then tells you exactly how to upload it.

**On Windows:**

```bash
npm run check
npm run build
```
then drag the `dist` folder onto <https://app.netlify.com/drop>.

Drag **`dist`**, not the project folder. Dragging the project folder uploads
your source code and serves a blank page.

---

## Before you submit

- [ ] Summary is 10–15 sentences, first person, with at least one real number
- [ ] No example content left — `./deploy.sh` checks this and will stop you
- [ ] 3–5 projects, each with problem / approach / result / **limits**
- [ ] Every headline metric has a baseline
- [ ] Team projects say what *you* did and what others did
- [ ] No teammate's or user's personal data, nothing confidential, no API keys
- [ ] Your real URL is in `profile.ts` and `index.html` after your first deploy
- [ ] Open a project page on the live site and **press reload** — still works?
- [ ] Open the site on your phone
- [ ] Open the URL in a private window, proving it is public
- [ ] Link submitted on Canvas

---

## If it breaks

| What you see | What to do |
| --- | --- |
| Blank white page | Press `F12`, read the first red line. It names the file and line — almost always a missing comma in `src/content/` |
| `command not found: npm` | Install Node from [nodejs.org](https://nodejs.org), then **open a new terminal** |
| On a Mac: `Library not loaded ... libicui18n` | `brew reinstall node` |
| Red squiggle in VS Code | Hover it. The message names the field you forgot |
| An image does not show | Paths start from `/`, not `public/`. A file at `public/images/x.png` is `/images/x.png`. Capitalisation matters once deployed |
| 404 on a project page after deploying | `netlify.toml` did not get uploaded. See README section 10 |
| Works locally, broken when published | Run `npm run preview` — that serves the real built site and will reproduce it |

`README.md` section 12 has the longer list.

---

## What you are allowed to do with this

Yours to use, change and publish as your own portfolio. Third-party fonts and
icons in it are credited on the Contact page, which is where attribution
belongs.

**If you swap in a template you found elsewhere, open its LICENSE file first.**
A repository with no licence is all rights reserved and you may not reuse it.
Some popular portfolio templates are GPL-3.0, which would force you to publish
your own portfolio under GPL-3.0 with its source. Others require a visible
credit line. And never publish a template with the original author's name,
photo or text still in it.
