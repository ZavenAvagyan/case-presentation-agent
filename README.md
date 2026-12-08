# CaseCraft Studio — AI Case Competition Presentation Tool (v1 Prototype)

A web prototype that guides teams from a raw business case prompt to an assertion-driven, evidence-backed, editable presentation deck (`.pptx`).

> **Prototype Disclaimer:** All preloaded cases (*HarborLeaf Cold-Chain Grocers* and *CivicPulse Micro-Transit*), exhibits, quantitative claims, and citation URLs are **fictional sample content**. v1 runs 100% locally in offline prototype mode with **no paid AI APIs, no live web scraping, and no proprietary case competition documents**.

## 6-Stage Methodology

1. **Case Brief & Mandate:** Capture the case prompt, governing decision question, target KPI thresholds, binding constraints, and multi-stakeholder / judge lenses.
2. **Epistemic Case Analysis:** Separate stated case facts, working assumptions, and open questions from **diagnostic root causes** and **second-order hidden implications**. Claims start as `Hypothesis (Unverified)` and cannot be marked `Supported` until backed by at least one linked evidence item.
3. **Research & Source Registry:** Pair factual and quantitative claims directly alongside source citations and explicit *"So What?"* strategic design implications.
4. **Constrained Solution Comparison:** Score both *in-case proposals* and *beyond-the-case alternatives* across weighted criteria and Stage 1 constraint checks.
5. **Storyline, Outline & Readiness Rubric:** Build a BLUF recommendation, SCR (`Situation -> Complication -> Resolution`) narrative, and assertion-titled Main + Q&A Appendix slides checked against a 100-point case competition readiness rubric.
6. **16:9 Interactive Preview & Editable `.pptx` Export:** Edit slide text inline on a 16:9 canvas with source footnotes, epistemic caution badges, and speaker/Q&A defense notes, then export a clean, animation-free editable PowerPoint file via `pptxgenjs`.

## Tech Stack

- **React 19 + TypeScript + Vite**
- **Tailwind CSS v4 + Lucide React**
- **`pptxgenjs`** for client-side & CLI editable `.pptx` generation

## Getting Started

```bash
npm install
npm run dev
```

To regenerate the sample `.pptx` file from the command line (`sample-output/HarborLeaf_Sample_Case_Presentation.pptx`):

```bash
npm run export:sample
```
