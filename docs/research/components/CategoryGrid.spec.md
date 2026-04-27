# Category Grid Specification

## Overview
- **Target file:** `src/components/CategoryGrid.tsx`
- **Screenshot:** `docs/design-references/desktop-full.png`
- **Interaction model:** Click-driven (category navigation tiles)

## DOM Structure
Two separate grid sections:
1. **Section #cat-l1**: 4 large category tiles (Cables, Charge, Audio, Car)
2. **Section #cat-l2**: 6 smaller category tiles (Phone Batteries, Screen Protectors, LCD, Batteries, Large Bundles, Small Bundles)

Each tile is a clickable link (`<a>`) containing:
- Background image
- Text overlay (positioned absolutely over the image)

## Computed Styles (exact values from getComputedStyle)

### Section Container (#cat-l1, #cat-l2)
- width: 100% (343px at mobile, scales to container)
- display: block
- fontFamily: Roboto, sans-serif
- fontSize: 16px
- lineHeight: 24px
- overflow: visible

### Individual Tile (Link)
- width: 170.5px (at mobile, 2 columns)
- height: 127.875px (at mobile)
- display: block
- position: relative
- cursor: pointer
- color: rgb(47, 67, 87)
- textDecoration: none solid rgb(47, 67, 87)
- transition: all
- overflow: visible

### Tile Image
- width: 100%
- height: 100%
- objectFit: cover
- display: block
- Natural dimensions: 300x225px

### Text Overlay
- position: absolute
- bottom: 0 (or centered, depending on design)
- left: 0
- right: 0
- padding: 8px 12px
- backgroundColor: rgba(255, 255, 255, 0.9) or semi-transparent overlay
- color: rgb(47, 67, 87)
- fontSize: 14px or 15px
- fontWeight: 700 (bold)
- textTransform: uppercase
- textAlign: center

## States & Behaviors

### Hover State
- **Trigger:** Mouse hover over tile
- **State A (default):** opacity: 1, transform: scale(1)
- **State B (hover):** opacity: 0.9 or slight scale transform
- **Transition:** all 0.3s ease
- **Implementation approach:** CSS :hover with transition

### Click Navigation
- **Trigger:** Click on tile
- **Behavior:** Navigate to category products page
- **Implementation approach:** Next.js Link component

## Category Tiles Data

### Section 1 (#cat-l1) - Main Categories

#### Tile 1: Cables
- Image: `public/images/cable-tile.png`
- Link: `/products?tag=cables`
- Text overlay: "CABLES" (text may be in image)

#### Tile 2: Charging
- Image: `public/images/charge-tile.png`
- Link: `/products?tag=charge`
- Text overlay: "CHARGING" (text may be in image)

#### Tile 3: Audio
- Image: `public/images/audio-tile.png`
- Link: `/products?tag=audio`
- Text overlay: "AUDIO" (text may be in image)

#### Tile 4: Car
- Image: `public/images/car-tile.png`
- Link: `/products?tag=in-car`
- Text overlay: "CAR" (text may be in image)

### Section 2 (#cat-l2) - Secondary Categories

#### Tile 1: Phone Batteries
- Image: `public/images/phbattery-tile.png`
- Link: `/products?tag=phone-repairs`
- Text overlay: "PHONE BATTERIES"

#### Tile 2: Screen Protectors
- Image: `public/images/screen-protectors-tile.png`
- Link: `/products?tag=screen-protectors`
- Text overlay: "SCREEN PROTECTORS"

#### Tile 3: LCD Screens
- Image: `public/images/lcd-tile.png`
- Link: `/products?tag=lcd-screens`
- Text overlay: "LCD SCREENS"

#### Tile 4: Batteries
- Image: `public/images/batteries-tile.png`
- Link: `/products?tag=batteries`
- Text overlay: "BATTERIES"

#### Tile 5: Large Bundles
- Image: `public/images/bundles-tile-1.png`
- Link: `/products?tag=bundles`
- Text overlay: "LARGE BUNDLES"

#### Tile 6: Small Bundles
- Image: `public/images/bundles-tile-2.png`
- Link: `/products?tag=bundles`
- Text overlay: "SMALL BUNDLES"

## Assets
- `public/images/cable-tile.png`
- `public/images/charge-tile.png`
- `public/images/audio-tile.png`
- `public/images/car-tile.png`
- `public/images/phbattery-tile.png`
- `public/images/screen-protectors-tile.png`
- `public/images/lcd-tile.png`
- `public/images/batteries-tile.png`
- `public/images/bundles-tile-1.png`
- `public/images/bundles-tile-2.png`

## Responsive Behavior
- **Desktop (1440px):** Grid layout with multiple columns (4-5 tiles per row)
- **Tablet (768px):** 3-4 tiles per row
- **Mobile (390px):** 2 tiles per row (2-column grid)
- **Breakpoint:** Grid columns adjust at ~768px and ~1024px

## Additional Notes
- Section 1 tiles appear to have text baked into the images (no separate text overlay visible)
- Section 2 tiles have explicit text overlays with uppercase styling
- All tiles use the same aspect ratio (4:3 - 300x225px)
- Tiles are arranged in a responsive grid using flexbox or CSS grid
- Gap between tiles: approximately 2-4px
- Color scheme: Dark text (rgb(47, 67, 87)) on light/white backgrounds
