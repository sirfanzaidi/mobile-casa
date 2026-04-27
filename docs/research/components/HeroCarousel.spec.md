# Hero Carousel Specification

## Overview
- **Target file:** `src/components/HeroCarousel.tsx`
- **Screenshot:** `docs/design-references/desktop-full.png`
- **Interaction model:** Time-driven (auto-play carousel with indicators)

## DOM Structure
Bootstrap carousel with:
- Outer container (.carousel)
- Inner container (.carousel-inner) with overflow hidden
- 4 carousel items (.carousel-item), one active at a time
- Carousel indicators (dots) for navigation
- No prev/next arrow controls

## Computed Styles (exact values from getComputedStyle)

### Carousel Container
- position: relative
- width: 100% (357px at mobile, scales to container)
- height: auto (aspect ratio maintained by images)
- marginBottom: 4px
- display: block
- overflow: visible
- fontFamily: Roboto, sans-serif
- fontSize: 16px
- lineHeight: 24px

### Carousel Inner (.carousel-inner)
- position: relative
- width: 100%
- height: auto
- overflow: hidden
- overflowX: hidden
- overflowY: hidden
- border: 1px solid rgb(221, 221, 221)
- display: block

### Carousel Item (.carousel-item)
- position: absolute (inactive items)
- position: relative (active item)
- width: 100%
- display: block
- transition: transform 0.6s ease-in-out (Bootstrap default)

### Carousel Item Image
- width: 100%
- height: auto
- display: block
- objectFit: cover (to maintain aspect ratio)

## States & Behaviors

### Auto-play Carousel
- **Trigger:** Time-based (auto-advance every 5 seconds - Bootstrap default)
- **State A (current slide):** opacity: 1, transform: translateX(0)
- **State B (next slide):** opacity: 0 → 1, transform: translateX(100%) → translateX(0)
- **Transition:** transform 0.6s ease-in-out
- **Implementation approach:** Bootstrap carousel JavaScript or custom React carousel with useEffect timer

### Carousel Indicators
- **Trigger:** Click on indicator dot
- **Behavior:** Jump to corresponding slide
- **Visual state:** Active indicator has different background color
- **Implementation approach:** Click handlers on indicator buttons

### Slide Content
Each slide is a full-width banner image with no text overlay

## Carousel Items (in order)

### Slide 1: Mix & Match Banner
- Image: `public/images/mm-banner-2025.png`
- Alt: "Mix&Match"
- Natural dimensions: 1000x276px
- Active on page load: true

### Slide 2: Three Offer Banner
- Image: `public/images/three-banner.png`
- Alt: "Three Offer"
- Natural dimensions: 1440x396px
- Active on page load: false

### Slide 3: O2 Banner
- Image: `public/images/o2-banner.png`
- Alt: "O2 Banner"
- Natural dimensions: 1440x396px
- Active on page load: false

### Slide 4: HP Cables Banner
- Image: `public/images/HP Cables M&M Banner.png`
- Alt: "Even better cables"
- Natural dimensions: 1440x397px
- Active on page load: false

## Assets
- Banner 1: `public/images/mm-banner-2025.png`
- Banner 2: `public/images/three-banner.png`
- Banner 3: `public/images/o2-banner.png`
- Banner 4: `public/images/HP Cables M&M Banner.png`

## Responsive Behavior
- **Desktop (1440px):** Full-width carousel, images display at natural aspect ratio
- **Tablet (768px):** Full-width carousel, images scale proportionally
- **Mobile (390px):** Full-width carousel, images scale proportionally, height adjusts to maintain aspect ratio
- **Breakpoint:** No layout changes, just image scaling

## Additional Notes
- Uses Bootstrap carousel classes and behavior
- Auto-advances every ~5 seconds
- Has indicator dots at bottom for manual navigation
- No prev/next arrow controls visible
- Border: 1px solid rgb(221, 221, 221) around carousel
- Images have varying aspect ratios but all display full-width
- Carousel should pause on hover (Bootstrap default behavior)
