---
name: "TransitPulse"
description: "Clean, Material Design 3-inspired design system for TransitPulse, a smart real-time public bus tracking and ETA mobile application."
---

## Overview

TransitPulse is a smart real-time public bus tracking and ETA mobile application for Android commuters. The visual language follows Material Design 3 principles—white (`#FFFFFF`) backgrounds, deep navy blue (`#0F2D6B`) primary actions, and teal (`#0D9488`) accents—paired with generous whitespace, rounded cards (`16px`), and subtle shadows.

- **Audience & Context:** Daily public transit passengers checking live bus arrivals, nearby stops, route timelines, traffic-aware ETAs, and last-known bus locations during network interruptions.
- **Accessibility Mandate:** High contrast across light surfaces. Status is never communicated by color alone—every status indicator pairs its semantic hue (`Green` for live, `Amber` for stale/delayed, `Red` for offline) with a clear icon and text label. Touch targets are at least `48px` tall/wide.
- **Persistent Patterns:** Every live view surfaces a freshness chip (`Updated 5 sec ago`), a connectivity indicator, and status badges on every bus card.

## Colors

The palette anchors on deep navy blue (`#0F2D6B`) for primary actions, route lines, and active navigation, paired with teal (`#0D9488`) for secondary accents and crisp white (`#FFFFFF`) backgrounds that keep street map tiles and transit data legible.

- **Brand & Status Tokens:** Green (`#16A34A`) for live status, amber (`#F59E0B`) for stale information or delays, and red (`#DC2626`) for offline status.
- **Adaptive Surfaces:** Light and dark mode semantic roles ensure WCAG AA (4.5:1) contrast for all text and container pairings.

```yaml
colors:
  brand-blue: "#0F2D6B"
  action-blue: "#1D4ED8"
  brand-teal: "#0D9488"
  status-active: "#16A34A"
  status-delayed: "#F59E0B"
  status-offline: "#DC2626"
  status-error: "#DC2626"
  light:
    primary: "#0F2D6B"
    on-primary: "#FFFFFF"
    primary-container: "#DBEAFE"
    on-primary-container: "#0F2D6B"
    secondary: "#0D9488"
    on-secondary: "#1D1D1D"
    secondary-container: "#CCFBF1"
    on-secondary-container: "#115E59"
    error: "#DC2626"
    on-error: "#FFFFFF"
    error-container: "#FEE2E2"
    on-error-container: "#991B1B"
    background: "#FFFFFF"
    on-background: "#0F172A"
    surface: "#FFFFFF"
    surface-dim: "#E2E8F0"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F8FAFC"
    surface-container: "#F1F5F9"
    surface-container-high: "#E2E8F0"
    surface-container-highest: "#CBD5E1"
    on-surface: "#0F172A"
    on-surface-variant: "#475569"
    outline: "#64748B"
    outline-variant: "#CBD5E1"
    inverse-surface: "#1E293B"
    inverse-on-surface: "#F8FAFC"
    active: "#15803D"
    on-active: "#FFFFFF"
    active-container: "#DCFCE7"
    on-active-container: "#14532D"
    delayed: "#B45309"
    on-delayed: "#FFFFFF"
    delayed-container: "#FEF3C7"
    on-delayed-container: "#78350F"
    offline: "#DC2626"
    on-offline: "#FFFFFF"
    offline-container: "#FEE2E2"
    on-offline-container: "#991B1B"
  dark:
    primary: "#93C5FD"
    on-primary: "#1E3A8A"
    primary-container: "#1D4ED8"
    on-primary-container: "#DBEAFE"
    secondary: "#5EEAD4"
    on-secondary: "#134E4A"
    secondary-container: "#0F766E"
    on-secondary-container: "#CCFBF1"
    error: "#FCA5A5"
    on-error: "#7F1D1D"
    error-container: "#991B1B"
    on-error-container: "#FEE2E2"
    background: "#0B1120"
    on-background: "#F1F5F9"
    surface: "#0F172A"
    surface-dim: "#0B1120"
    surface-bright: "#1E293B"
    surface-container-lowest: "#090E1A"
    surface-container-low: "#131C31"
    surface-container: "#1E293B"
    surface-container-high: "#273549"
    surface-container-highest: "#334155"
    on-surface: "#F1F5F9"
    on-surface-variant: "#94A3B8"
    outline: "#64748B"
    outline-variant: "#334155"
    inverse-surface: "#F1F5F9"
    inverse-on-surface: "#0F172A"
    active: "#4ADE80"
    on-active: "#052E16"
    active-container: "#14532D"
    on-active-container: "#DCFCE7"
    delayed: "#FBBF24"
    on-delayed: "#451A03"
    delayed-container: "#78350F"
    on-delayed-container: "#FEF3C7"
    offline: "#9CA3AF"
    on-offline: "#111827"
    offline-container: "#374151"
    on-offline-container: "#F3F4F6"
```

## Typography

**Inter** is used across all headings, body copy, labels, and large tabular ETA readouts (`28px–32px`, bold) so arrival times scan effortlessly at arm's length. **JetBrains Mono** supports vehicle plate numbers, coordinates, and sync logs.

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  eta-lg:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  eta-md:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Mobile screens use a `390x844` fluid frame with `16px` horizontal page margins, `48px` minimum touch targets on all interactive controls, and a persistent bottom navigation bar (`64px`–`72px` height). Desktop Admin views use a `1440x900` shell with a fixed `240px` left sidebar and `64px` top bar.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 32px
  page-margin: 16px
```

## Elevation & Depth

Elevation follows Material 3 tonal layering paired with soft, diffused ambient shadows (`0 4px 20px rgba(15, 23, 42, 0.08)` for floating map controls and `0 -8px 28px rgba(15, 23, 42, 0.12)` for bottom sheets). Cards sit cleanly on `surface-container-lowest` (`#FFFFFF` in light mode) over `surface` (`#F8FAFC`), avoiding heavy borders.

## Shapes

Generous rounded corners soften transit data and keep the interface approachable: `16px` (`lg`) on cards and sheets, `12px` (`md`) on buttons and inputs, `24px` (`xl`) on top edges of bottom sheets and modals, and `full` (`9999px`) on status badges, filter chips, and map markers.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and functional. Taps and chip toggles respond within `120ms`, while bottom sheets and drawers decelerate smoothly over `240ms`. Live GPS location dots pulse gently only to indicate active telemetry.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Calm, direct, and reassuring—even during delays or connectivity loss.
- **Capitalisation:** Sentence case for all headings, buttons, and labels (`Search bus number or route`, `Nearby stops`, `Start trip`).
- **Numbers & Relative Time:** Always use `tabular-nums` for ETAs (`6 min`), distances (`120 m`), and timestamps (`Updated 8 sec ago`).
- **Status Copy:** Pair every status color with an icon and clear label (`Active`, `Delayed`, `Offline`, `No GPS`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
