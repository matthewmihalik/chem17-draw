# Orgo Draw Grader — Chem 17 Exam 3

A single-page web app for studying Chem 17 Exam 3 (Modules 8–10, Lectures 23–31) on an iPad with an Apple Pencil. You get a question, draw your structure / mechanism / synthesis on a dot-grid canvas, tap **Grade my drawing**, and Claude (vision) scores it 0–10 against a hidden rubric, tells you exactly what's right and wrong, and lets you ask follow-up questions about the feedback.

**Coverage (56 questions):** alkene additions (HX, hydration, oxymercuration, hydroboration, rearrangements) · halogenation / halohydrins / epoxidation / epoxide opening / dihydroxylation · EAS mechanisms, Friedel–Crafts, directing effects, multistep aromatic synthesis · enols, enolates, kinetic vs thermodynamic, α-halogenation · enolate alkylation, acetoacetic & malonic ester syntheses, enamines · aldol addition/condensation, crossed, intramolecular, retrosynthesis · Michael, 1,2 vs 1,4, Robinson annulation · Claisen, Dieckmann, crossed Claisen.

## Files

```
index.html            the app (layout + styles)
app.js                canvas, reaction-scheme rendering, grading, settings, progress
questions.js          question bank — edit this to add questions
smiles-drawer.min.js  structure renderer (SMILES → SVG), vendored
ketcher/              Ketcher structure editor (EPAM, Apache-2.0), prebuilt static bundle
README.md
```

No build step. The `ketcher/` folder is a prebuilt bundle (≈15 MB, loads only when you first open Build mode, cached afterwards).

## Deploy to GitHub Pages (5 minutes)

1. Create a new repository on GitHub (e.g. `chem17-draw`). Public is fine — there is nothing secret in these files.
2. Upload `index.html`, `app.js`, `questions.js` (and this README) to the repo root. On GitHub: **Add file → Upload files**.
3. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. After a minute your site is at `https://<your-username>.github.io/chem17-draw/`.

On the iPad, open that URL in Safari, tap **Share → Add to Home Screen**. It then launches full-screen like a native app.

## Set up grading (one time, on the iPad)

**No API key needed if you open the claude.ai-hosted copy** — there, grading runs on the viewer's own claude.ai account (it asks once for permission and counts as ordinary chat usage). The GitHub Pages copy can't do that, so it needs a key:

1. Get an Anthropic API key at <https://console.anthropic.com> → **API Keys** → Create key. You'll need a little credit on the account (a few dollars lasts a long time).
2. In the app, tap **⚙︎ Settings**, paste the key, pick a model, tap **Done**.

The key is stored only in that browser's `localStorage`. It is never written into the repo and never sent anywhere except `api.anthropic.com`. **Never paste the key into `app.js` or commit it** — a public repo with a key in it will get the key stolen within minutes.

Grading uses prepaid API credit, not your claude.ai subscription. Rough cost per grade: Sonnet ≈ 1–2¢, Haiku well under 1¢, Opus a few cents. A 50-question study session on Sonnet is about a dollar.

## Using it

- **Draw / Build** toggle in the toolbar. *Draw* is the Pencil canvas. *Build* is a ChemDraw-style editor (Ketcher) — click atoms and bonds, use the ring templates along the bottom, the element list on the right. **Load reactants** drops the question's starting material in so you only have to modify it. **Stamp onto canvas** pastes what you built onto the Draw canvas so you can add curved arrows and charges with the Pencil. Grading sends whatever you have in both — a built structure, a hand drawing, or a stamped structure with hand-drawn arrows.

- **Apple Pencil draws, fingers scroll** (default). Turn off "Apple Pencil only" in Settings to draw with a finger or mouse.
- Pressure changes line weight. Four ink colors (black for structures, red for arrows/charges, blue/green for annotations work well for the grader).
- **Undo / Redo / Clear / + space** in the toolbar. The grader only sees the area you drew in (auto-cropped), so you don't need to worry about blank space.
- **Hint** gives a nudge; **Reveal key** shows the answer. Use the **notes** box for anything easier to type than draw ("meso", "E1cB", reagent names).
- **Grade — show the answer** reveals the key under your drawing so you can compare for free; mark yourself **Got it / Partly / Missed it** to track progress with no usage, or tap **Check my work with Claude** for a real graded critique (that's the only step that uses Claude).
- After grading, type a follow-up in **Ask the grader** — it still sees your drawing, so "why is my arrow in step 2 wrong?" works.
- **Generate fresh questions** (in Progress, and offered automatically once every question is attempted) asks Claude to write 10 new exam-style problems for your selected lectures — with drawn schemes and hidden rubrics — and saves them on your device. Structures that don't parse are dropped; *Delete generated* removes them all. Costs ~10–15¢ a batch.
- **Progress** shows per-lecture averages and flags questions scoring under 7 to redo. **Shuffle** randomizes; Settings lets you restrict to specific lectures.

## Adding or editing questions

Open `questions.js`. Each entry looks like:

```js
{
  id: "L29-07", lecture: 29, topic: "Aldol", type: "mechanism",   // type: product | mechanism | synthesis | concept
  prompt: "What the student sees.",
  hint:   "Shown when they tap Hint.",
  key:    "Shown when they tap Reveal key.",
  rubric: "Hidden. Tell the grader exactly what earns full / partial / no credit.",
  answer: [["CC(C)(Br)CC", "2-bromo-2-methylbutane"]],   // structures drawn in the answer panel (products, intermediates)
  scheme: {                                   // drawn above the prompt, exam-style
    left:  ["CC(C)=O", "O=Cc1ccccc1"],        // reactant SMILES (or "?" for retrosynthesis)
    over:  "NaOH", under: "H2O, heat",        // text above / below the arrow ("?" = give reagents)
    right: "?",                               // "?" box, a text label, or [[smiles, label], ...]
    extra: [["CC(=O)Cl", "acetyl chloride"]], // optional labelled structures shown underneath
    ask:   "mechanism + product"              // optional small caption
  }
}
```

Structures are drawn from SMILES by smiles-drawer; use `[C@H]`/`[C@@H]` for wedges and `/` `\` for E/Z.

The rubric is what makes grading accurate — be concrete about regiochemistry, stereochemistry, which intermediates must appear, and common wrong answers to penalize. Good sources for new questions: the Section 8–10 practice problems, PSets 8–10, and the Exam 3 practice exams once they're posted on Canvas.

## Troubleshooting

- **"Add your Anthropic API key in Settings first"** — the key field is empty on this device/browser (keys don't sync between Safari and the Home Screen app, or between devices).
- **401 / authentication error** — key is wrong or revoked.
- **400 "credit balance is too low"** — add credit in the Anthropic console.
- **Grader says the drawing is blank** — the crop found no non-eraser strokes; draw something, then grade.
- **Drawing lags** — close other tabs; the canvas redraws fully on undo, which is fine for normal drawings but slow if you scribble thousands of strokes.
