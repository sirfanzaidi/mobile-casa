# Promotional Tiles Specification

## Overview
- **Target file:** `src/components/PromotionalTiles.tsx`
- **Screenshot:** `docs/design-references/desktop-full.png`
- **Interaction model:** Click-driven (promotional navigation tiles)

## DOM Structure
Grid of 4 large promotional tiles arranged in a 2x2 grid (desktop) or stacked (mobile).
Each tile is a clickable link containing a full-width promotional image.

## Computed Styles (exact values from getComputedStyle)

### Section Container
- width: 100%
- display: grid or flex
- gap: 4px or 8px
- marginTop: 20px or 30px
- marginBottom: 20px or 30px

### Individual Tile (Link)
- width: 50% (desktop, 2 columns)
- width: 100% (mobile, 1 column)
- display: block
- position: relative
- cursor: pointer
- transition: all 0.3s ease

### Tile Image
- width: 100%
- height: auto
- display: block
- objectFit: cover
- Natural dimensions: 1242x584px (aspect ratio ~2.13:1)

## States & Behaviors

### Hover State
- **Trigger:** Mouse hover over tile
- **State A (default):** opacity: 1, transform: scale(1)
- **State B (hover):** opacity: 0.95 or slight scale
- **Transition:** all 0.3s ease
- **Implementation approach:** CSS :hover with transition

### Click Navigation
- **Trigger:** Click on tile
- **Behavior:** Navigate to corresponding page
- **Implementation approach:** Next.js Link component

## Promotional Tiles Data

### Tile 1: Delivery Information
- Image: `public/images/tile-1.png`
- Link: `/delivery`
- Alt: "Delivery Information"
- Natural dimensions: 1242x584px

### Tile 2: Sign Up / Account
- Image: `public/images/tile-2.png`
- Link: `/login/request-a-login/existing`
- Alt: "Sign up for an account"
- Natural dimensions: 1242x584px

### Tile 3: Hub / Portal
- Image: `public/images/tile-3.png`
- Link: `/hub/home`
- Alt: "Access Hub"
- Natural dimensions: 1242x584px

### Tile 4: Contact Us
- Image: `public/images/tile-4.png`
- Link: `/contact`
- Alt: "Contact Us"
- Natural dimensions: 1242x584px

## Assets
- `public/images/tile-1.png`
- `public/images/tile-2.png`
- `public/images/tile-3.png`
- `public/images/tile-4.png`

## Responsive Behavior
- **Desktop (1440px):** 2x2 grid (2 tiles per row)
- **Tablet (768px):** 2x2 grid or 1 column
- **Mobile (390px):** 1 column (stacked vertically)
- **Breakpoint:** Grid switches to single column at ~768px

## Additional Notes
- All promotional content (text, graphics) is baked into the images
- Images have consistent aspect ratio (1242x584px = ~2.13:1)
- Small gap between tiles (4-8px)
- Section appears after category grids
- Section title may be "Get more with Core" or similar (check if text exists above tiles)
