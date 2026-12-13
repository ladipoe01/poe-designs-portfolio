---
name: Poe Designs
description: Colourful Lagos poster portfolio for Enoch Olakanmi, purple anchored, playful and direct
colors:
  purple: "#341a8a"
  purple-deep: "#241058"
  violet: "#6c3df4"
  coral: "#d93415"
  yellow: "#ffc61a"
  teal: "#0b7a79"
  pink: "#e85d9e"
  green: "#1f7a4d"
  cream: "#fff6e9"
  cream2: "#ffedd6"
  ink: "#1d1430"
  body: "#463d5c"
  muted: "#6a6184"
typography:
  display:
    fontFamily: "Playfair Display, Georgia, serif"
    fontWeight: 500
    lineHeight: 0.98
  body:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  card: "16px"
  pill: "999px"
  circle: "50%"
---

## Overview
Nigerian print poster energy meeting a premium portfolio. Deep purple hero and contact blocks, coral tilted marquee, warm cream middle, yellow interlude, and fourteen niche rows each with its own accent colour. A rotating circular badge, short punchy copy in Enoch's voice. The warm off-white editorial world was rejected by Enoch on 2026-12-13 as too white and generic, along with its template headers and kickers. Wuraola Olaibi's site is the reference for personality and distinctiveness, spirit only, not layout or assets.

## Colors
Purple anchors, from his Behance banner. Supporting palette: coral, yellow, teal, pink, green, violet, blue and gold accents cycling through niche rows. Cream is a warm ground between colour blocks, never the whole story.

## Typography
Playfair Display with italic colour accent words for display. DM Sans bold for buttons, chips and labels. Fluid clamp type, content capped at 1440px, lovely from 360px phones to 1920px wide screens.

## Layout
Purple poster hero, huge headline, WhatsApp and work CTAs, rotating badge on larger screens. Tilted coral marquee of niche names. Short intro statement. Expandable niche rows with coloured number discs and accent titles. Yellow interlude with dot texture. Profile with coloured tool chips. Purple contact with huge headline.

## Motion and Texture
Signature motion, added 2026-12-13 after Enoch called the colourful version too common and pointed at Wuraola Olaibi's animation. Principle borrowed, nothing copied: the poster reacts to the hand. Hero headline letters jump, tilt and change colour near pointer or touch. Poster shapes (pink ring, yellow star, halftone dots, teal zigzag, coral plus) float and parallax at different depths. Hero sticker pills were removed 2026-12-13 at Enoch's word; the headline carries the hero alone. CTAs are magnetic on fine pointers. Desktop gets a capped cursor ink trail in palette colours. The marquee is JS driven: scroll velocity speeds, reverses and skews it. The circular badge rotation is scroll linked. Niche rows flood with their accent colour on hover, focus and open; the number disc spins a full turn on open; drawer contents cascade in from alternating sides with spring easing. Contact actions and niche opens throw a small shape burst. Springs use cubic-bezier(.2,1.55,.32,1) family, never linear fades alone. Grain overlay and palette gradient washes stay. Reduced motion gets a calm static site: no JS motion layer, no trail or bursts, instant drawer state, shapes still. Vanilla JS and CSS only, no libraries. Whole-site interactivity added 2026-12-13 after Enoch opened it and asked for the total site at hero-hover level: every display headline (intro, work, interlude, profile, contact) has the same touch-reactive jumping letters, deep palette on light grounds; interlude and contact carry their own floating poster shapes that parallax, with one shape per section fleeing the finger; tool chips are buttons that pop and throw shape bursts; deliverable rows poke back with dot swell and burst, piece images tilt; profile fact blocks tilt in 3D on fine pointers; copy-email button with copied feedback and burst works with or without motion; socials each hop in their own colour; palette gradient scroll-progress bar; wordmark and nav links spring; playful back-to-top pill. HTML plus CSS plus JS about 16.2KB gzipped.

## Do's and Don'ts
Do keep copy short, direct and playful, no em dashes. Do show only real work. Do not add fake clients, stats, testimonials, stock imagery, or a front-end section. Do not return to the white editorial world or generic kicker headers.
