---
version: alpha
name: AgriConnect — Harvest Ledger
description: A daylight-first, mobile agricultural trading design system.
colors:
  primary: '#18543C'
  on-primary: '#FFFFFF'
  primary-soft: '#E5F0E8'
  accent: '#EBC36B'
  on-accent: '#382B13'
  canvas: '#F8F8F3'
  surface: '#FFFFFF'
  text: '#17251E'
  text-secondary: '#526158'
  border: '#DCE3DB'
  control-border: '#77867B'
  success: '#17633D'
  success-soft: '#E5F0E8'
  warning: '#805000'
  warning-soft: '#FFF1D1'
  error: '#A52A31'
  error-soft: '#FCE9E9'
  info: '#24558A'
  info-soft: '#E9F1FA'
  focus: '#24558A'
typography:
  display: {fontFamily: Manrope, fontSize: 36px, fontWeight: 700, lineHeight: 44px, letterSpacing: -0.02em}
  headline: {fontFamily: Manrope, fontSize: 28px, fontWeight: 700, lineHeight: 36px}
  title: {fontFamily: Manrope, fontSize: 22px, fontWeight: 700, lineHeight: 30px}
  section: {fontFamily: Noto Sans, fontSize: 18px, fontWeight: 600, lineHeight: 26px}
  body: {fontFamily: Noto Sans, fontSize: 16px, fontWeight: 400, lineHeight: 24px}
  body-strong: {fontFamily: Noto Sans, fontSize: 16px, fontWeight: 600, lineHeight: 24px}
  label: {fontFamily: Noto Sans, fontSize: 14px, fontWeight: 600, lineHeight: 20px}
  caption: {fontFamily: Noto Sans, fontSize: 13px, fontWeight: 400, lineHeight: 20px}
  number: {fontFamily: Manrope, fontSize: 32px, fontWeight: 700, lineHeight: 40px, fontFeature: '"tnum" 1'}
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  base: 16px
  lg: 20px
  xl: 24px
  xxl: 32px
  section: 40px
  margin: 20px
  gutter: 12px
  columns: 4
rounded:
  small: 8px
  input: 12px
  card: 16px
  sheet: 24px
  full: 9999px
motion:
  feedback: {duration: 120ms, timingFunction: ease-out}
  screen-enter: {duration: 260ms, timingFunction: 'cubic-bezier(0.2, 0, 0, 1)'}
  sheet-enter: {duration: 300ms, timingFunction: 'cubic-bezier(0.2, 0, 0, 1)'}
  screen-exit: {duration: 180ms, timingFunction: ease-in}
components:
  button-primary:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.on-primary}'
    rounded: '{rounded.input}'
    height: '56px'
  input:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.text}'
    rounded: '{rounded.input}'
    height: '56px'
  produce-card:
    backgroundColor: '{colors.surface}'
    rounded: '{rounded.card}'
    padding: '{spacing.base}'

## QA contract

Review every journey at 360×800, 390×844 and 430×932. Use 48 px minimum
interactive targets (56 px for primary actions), WCAG AA contrast, visible
focus, keyboard-safe scrolling, reduced motion, and native-script wrapping.
Run `./scripts/qa-offline.sh` for functional regression, JavaScript syntax and
snapshot lint. Live Cloud edits require an additional OpenPencil lint and
visual inspection; see `docs/AI_WORKSPACE.md`.
---
# AgriConnect / Harvest Ledger

## Overview
Working brand, subject to client approval. Warm, capable and grounded. Duolingo-inspired guided onboarding, Apple-inspired restraint, marketplace-grade trading and financial clarity. No copying of brand assets or interface layouts. Android-first; responsive to iOS. Growers and buyers are business peers using the same account and shared visual system. Light mode first for outdoor use; do not auto-invent a dark palette.

## Colors
Forest green is the sole primary action color in either mode. Harvest gold adds warmth in illustrations, onboarding highlights and sparing brand accents; never make it a competing transaction CTA. Warm canvas with white surfaces. Semantic green/amber/red/blue are reserved for meaning and accompanied by labels and icons; never convey meaning by color alone. Border is decorative; use control-border for input outlines and interactive boundaries. White text on primary, dark text on gold. Verify WCAG AA contrast in actual combinations, including disabled and focus states.

## Typography
Manrope for display, headings and financial numbers; Noto Sans for body and controls. Noto Sans Tamil and Noto Sans Devanagari for respective scripts (evaluate native typography, 1.4–1.6 line heights). No forced tracking in Indic scripts. Enable tabular numerals where supported. Avoid uppercase microcopy, tiny text and excessive weight variation. Main information >=16; metadata >=13; respect system scaling. Test glyphs, wrapping and rupee signs for all locales.

## Layout
Reference frame 390x844 logical units; test 360x800 and 430x932, plus large text. Four-column grid, 20px margins, 12px gutter. 4px rhythm. 48x48 minimum hit targets; primary buttons 56px. Keep bottom actions above system safe area; let forms scroll with keyboard. Onboarding: top back/progress, title, short supporting copy, content/action, sticky footer. Trading: top contextual mode, clear title, prioritized task, compact list and labeled navigation. Maintain a consistent nav: Home, Market/Inventory (role-specific label), Deals, Account. Notifications via header. Use consistent routes and preserve per-mode state. Full-width form sections or rows over endless card grids.

## Elevation & Depth
Flat by default; hairline dividers and surface contrast for grouping. One restrained shadow only for sheets or overlays. No glass, blurred blobs, glowing accents, gradient buttons or decorative dashboards. Photographs retain natural colors; no text overlay on noisy images.

## Shapes
Inputs and buttons 12px; cards 16px; top corners of sheets 24px. Pills only for tags, small state badges and segmented controls. Icon family: Lucide, 24px standard, consistent 2px stroke, labels on nav. Original flat editorial illustrations: crates, produce, hands, routes, simple scenes; no mascot imitation. Real fruit photography, consistent crops and aspect ratios; licensed assets only.

## Motion & Micro-interaction
Feedback 120ms, navigation 260ms, sheets 300ms, exit 180ms. Use short progress transitions, selection feedback and confirmation checkmarks. A one-time subtle celebration for a closed deal, not confetti for routine edits. No loops, forced animations or delays in trading. Reduced-motion uses instant or opacity-only transitions. Keep data stable during refresh.

## Voice & Content Strategy
Clear, respectful, businesslike and encouraging. Sentence case. Canonical vocabulary: Grower, Buyer, Lot, Bid, Counter quote, Deal, Contact unlock, Subscription, Wallet. Example: 'Make a bid', 'Accept ₹50/kg', 'Send counter quote', 'Add funds'. State outcome before commitment: 'Accepting closes this deal and deducts 100 kg.' Never imply payment for produce, shipping, escrow or quality assurance by AgriConnect. Use ₹5,000, ₹50/kg, 100 kg, and local time with expiry date. Clearly distinguish asking rate, competitor rate, user's current offer, quantity, total and expiry. Use dummy identity/contact values in prototype. Errors explain cause and recovery; empty states explain what to do next.

## Components
Button (primary, outline, text, destructive; enabled/pressed/loading/disabled/focused); field (empty/filled/focus/error/disabled); phone, OTP, document upload with replace/retry; language choice; progress bar; mode switch; bottom navigation; search and filters; image-led produce tile and compact row; inventory quantity indicator; money/quantity inputs with units; offer comparison; anonymized bid row; negotiation timeline; expiry label; summary and confirmation sheet; contact locked/unlocked; notification row; plan card; wallet ledger row; empty/error/offline/loading states. Figma variants must bind variables and auto layout; avoid detached instances. Maintain coherent distinction of actions and financial values.

## Do's and Don'ts
- Do prioritize the next meaningful action and use actual trade data, not invented engagement metrics.
- Do support save/resume and clear private-document collection explanations in onboarding; exact production rules require signoff.
- Do use role switch, not separate accounts or separate brand colors.
- Do expose bid expiry, price comparison and remaining inventory without disclosing competitor identity.
- Do verify text scaling, contrast, keyboard, back navigation, screen reader names, low bandwidth and reduced motion.
- Don't include seller rejection, cart checkout, produce payment, ratings, fake verification badges, chat, delivery tracking or escrow unless the client explicitly expands scope.
- Don't invent a subscription charging rule or a privacy promise where the client answers conflict; use the assumptions register in the companion brief.
