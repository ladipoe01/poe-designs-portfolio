---
name: Poe Designs
description: Quiet editorial portfolio for Enoch Olakanmi, warm paper, serif display, olive accents
colors:
  paper: "#e9e6de"
  paper-light: "#f3f1eb"
  paper-deep: "#d9d8ce"
  ink: "#20211e"
  body: "#4c4e46"
  muted: "#53544c"
  olive: "#5a5e47"
  olive-soft: "#b8bd9c"
  interlude: "#4a4c43"
  olive-pale: "#c4c9aa"
typography:
  display:
    fontFamily: "Playfair Display, Georgia, serif"
    fontWeight: 500
    lineHeight: 1.02
  body:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  circle: "50%"
components:
  round-link:
    textColor: "{colors.ink}"
    rounded: "{rounded.circle}"
    size: "54px"
  niche-icon:
    textColor: "{colors.ink}"
    rounded: "{rounded.circle}"
    size: "46px"
---

## Overview
Quiet luxury editorial. Warm off-white paper, subtle grain, big quiet serif headlines with italic olive accent words, generous whitespace, thin rules, small caps meta labels. The dark purple poster world was rejected by Enoch on 2026-12-13 in favour of this feel, modelled on the Rebecca architecture portfolio language without copying its content or images.

## Colors
Paper grounds in three warm steps. Ink is near black green. Olive carries italic accents, rules and small signals only. One deep olive interlude band. No purple anywhere.

## Typography
Playfair Display 500/600 with italics for display. DM Sans for body, labels and controls. Both self hosted in assets/fonts as woff2. Kickers and meta labels are 10px DM Sans, letter spaced, uppercase.

## Layout
Editorial margins, 11vw section padding on desktop, 6vw on mobile. Header with wordmark, small caps nav and a Let's talk link. Typographic hero with topline meta, eyebrow, serif headline, intro and round arrow link, index row at the base. Numbered section kickers with thin top rules. Expandable niche rows: number, serif title with italic last word, short line, round plus button. Panels hold description, honest samples line, and a ruled deliverables list, or piece figures from content.js when work lands.

## Elevation & Depth
Flat paper layering and hairline rules. No shadows, no glass, no gradients. Grain overlay at low opacity for paper feel.

## Shapes
Circles for arrow and plus controls. Square corners everywhere else. Tag chips are square with hairline borders.

## Components
Expandable niche rows with aria-expanded and inert panels. Round links. Text links with underline and arrow. Deliverables as numbered ruled rows. Piece figures with serif captions from content.js.

## Do's and Don'ts
Do keep copy short with no em dashes. Do show only real work. Do not add fake clients, stats, testimonials, stock imagery, or a front-end section. Do not bring back the dark purple world.
