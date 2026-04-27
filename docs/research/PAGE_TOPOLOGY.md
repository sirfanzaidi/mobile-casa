# Page Topology

## URL
https://www.core-retail.com/portal/

## Page Title
Mobile Accessories Shop | Core

## Overall Layout
- Fixed header (position: fixed, height: 132.5px)
- Main content area with sections
- Footer at bottom
- Bootstrap-based grid system (container max-width: 1140px at desktop)

## Section Breakdown (Top to Bottom)

### 1. Header (Fixed Overlay)
- **ID:** N/A (header element)
- **Type:** Fixed navigation
- **Z-index layer:** Top overlay
- **Interaction model:** Static (no scroll-triggered changes detected)
- **Height:** 132.5px
- **Contains:**
  - Logo
  - Search button
  - Navigation menu toggle
  - Sign in / Sign up links
  - Customer support link

### 2. Hero Carousel Section
- **ID:** #cat-l1
- **Type:** Flow content
- **Interaction model:** Time-driven (auto-play carousel)
- **Height:** ~286px
- **Contains:**
  - Bootstrap carousel with 4 banner images
  - Mix & Match banner (active)
  - Three Offer banner
  - O2 Banner
  - HP Cables banner
- **Behavior:** Auto-rotating carousel

### 3. Category Grid Section
- **ID:** #cat-l2
- **Type:** Flow content
- **Interaction model:** Click-driven (category navigation)
- **Height:** ~179px
- **Contains:**
  - Grid of category tiles (8-10 tiles)
  - Each tile has image + overlay text
  - Categories: Cables, Charging, Audio, Car, Phone Batteries, Screen Protectors, LCD, Batteries, Bundles

### 4. "Get more with Core" Section
- **ID:** N/A (generic section)
- **Type:** Flow content
- **Interaction model:** Static promotional content
- **Height:** ~228px
- **Contains:**
  - 4 large promotional tiles
  - Each tile is a clickable image

### 5. Footer
- **ID:** #footer-area
- **Type:** Flow content
- **Interaction model:** Static
- **Height:** 307px
- **Margin-top:** 60px
- **Contains:**
  - Information links
  - Payment method icons (Mastercard, JCB, Maestro, Visa)
  - Powered by WorldPay logo

## Responsive Behavior

### Desktop (1440px)
- Container width: 1140px
- Full grid layout
- All sections visible

### Tablet (768px)
- Container width: 720px
- Grid adjusts to fewer columns
- Header remains fixed

### Mobile (390px)
- Container width: full width (no fixed container)
- Single column layout
- Mobile-specific header variant
- Stacked category tiles

## Dependencies
- Header overlays all content (fixed positioning)
- No scroll-snap detected
- No smooth scroll library detected
- Standard Bootstrap carousel for hero section

## Key Interactions
1. **Carousel auto-play:** Hero section rotates through 4 banners
2. **Category tiles:** Click to navigate to product listings
3. **Search button:** Opens search interface
4. **Menu toggle:** Opens mobile navigation menu
5. **Hover states:** Category tiles likely have hover effects (not captured in automated sweep)
