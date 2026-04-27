# Header Specification

## Overview
- **Target file:** `src/components/Header.tsx`
- **Screenshot:** `docs/design-references/desktop-full.png`
- **Interaction model:** Static (fixed position, no scroll-triggered changes)

## DOM Structure
The header consists of three main sections stacked vertically:
1. Dark top bar with "Customer Support" and "Sign in/Sign up" links
2. Main blue header bar with logo, search button, and menu toggle
3. Mobile header variant (hidden on desktop)

## Computed Styles (exact values from getComputedStyle)

### Container (.desktop-header)
- position: fixed
- zIndex: 16
- width: 100%
- top: 0
- backgroundColor: transparent (individual sections have backgrounds)
- fontFamily: Roboto, sans-serif
- fontSize: 16px
- lineHeight: 24px
- transition: all

### Top Bar (.ext-dark-topbar)
- backgroundColor: rgb(55, 55, 55)
- color: rgb(255, 255, 255)
- padding: 8px 0px
- fontSize: 15px
- lineHeight: 22.5px
- textTransform: uppercase
- display: block

### Top Bar Container
- padding: 0px 15px
- margin: 0px auto
- width: 100%
- display: flex (via .row)
- justifyContent: space-between (implied by layout)

### Main Header Bar (.head)
- backgroundColor: rgb(0, 147, 208)
- padding: 20px 0px
- display: block

### Main Header Container
- padding: 0px 15px
- margin: 0px auto
- width: 100%
- display: flex (via .row)
- alignItems: center (implied)
- justifyContent: space-between (implied)

### Logo
- Image: /images/core_logo_light_tag_325x145.png
- naturalWidth: 325px
- naturalHeight: 145px
- Display size: scaled to fit header (approximately 150-200px width)

### Search Button
- className: btn search-btn-desktop
- Background: white or light color
- Icon: SearchIcon component
- Hover state: likely slight color change

### Menu Toggle
- className: toggle-trigger
- Icon: MenuIcon component
- Color: white
- Hover state: likely opacity change

## States & Behaviors

### Fixed Position
- **Trigger:** Page load
- **State:** position: fixed, top: 0, zIndex: 16
- **Behavior:** Header stays at top of viewport during scroll
- **Implementation approach:** CSS position: fixed

### Hover States
- **Top bar links:** Color change on hover (likely lighter gray or blue)
- **Search button:** Background color change on hover
- **Menu toggle:** Opacity or color change on hover

## Text Content (verbatim)

### Top Bar Left
- "Customer Support"

### Top Bar Right
- "Sign up for an account"
- "Sign in"

## Assets
- Logo: `public/images/core_logo_light_tag_325x145.png`
- Icons used: SearchIcon, MenuIcon from icons.tsx

## Responsive Behavior
- **Desktop (1440px):** Full header with top bar and main bar visible
- **Tablet (768px):** Same layout, container width adjusts
- **Mobile (390px):** Switch to mobile-header variant (different layout, hamburger menu)
- **Breakpoint:** Layout switches at ~768px

## Additional Notes
- The header has a loader image (loader2.gif) positioned at top: 25%, left: 45% - this appears to be a loading indicator overlay
- Top bar uses uppercase text transformation
- Main header uses Core brand blue: rgb(0, 147, 208)
- Dark top bar uses: rgb(55, 55, 55)
- White text on both colored backgrounds
