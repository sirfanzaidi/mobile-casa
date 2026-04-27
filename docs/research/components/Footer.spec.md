# Footer Specification

## Overview
- **Target file:** `src/components/Footer.tsx`
- **Screenshot:** `docs/design-references/desktop-full.png`
- **Interaction model:** Static (informational links and payment icons)

## DOM Structure
Footer with multiple sections:
1. Information links section
2. Terms & Conditions links section
3. Payment methods icons
4. Powered by WorldPay logo
5. Copyright text (if present)

## Computed Styles (exact values from getComputedStyle)

### Footer Container (#footer-area)
- marginTop: 60px
- height: auto (834px at mobile)
- fontFamily: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif
- fontSize: 16px
- lineHeight: 24px
- color: rgb(33, 37, 41)
- backgroundColor: likely light gray or white
- padding: 40px 0px or similar
- display: block
- textAlign: left

### Footer Section Headings
- fontSize: 18px or 20px
- fontWeight: 700 (bold)
- marginBottom: 16px
- textTransform: uppercase (possibly)

### Footer Links
- fontSize: 16px
- lineHeight: 24px
- color: rgb(33, 37, 41) or link blue
- textDecoration: none
- display: block
- marginBottom: 8px
- transition: color 0.3s ease

### Footer Links Hover
- color: rgb(0, 147, 208) (Core blue)
- textDecoration: underline (possibly)

### Payment Icons Container
- display: flex
- alignItems: center
- gap: 8px or 12px
- marginTop: 24px

### Payment Icon Image
- height: 40px (Mastercard, JCB, Maestro, Visa)
- height: 33px (WorldPay logo)
- width: auto
- display: inline-block

## Footer Content

### Information Section
- **Heading:** "Information"
- **Links:**
  - About us → `/about2`
  - Delivery & Returns → `/delivery`
  - Privacy Policy → `/privacy`
  - Modern Slavery Policy → `/modern-slavery-policy`

### Terms & Conditions Section
- **Heading:** "Terms & Conditions"
- **Links:**
  - Accessories → `/accessories-terms`
  - PAYG SIMs → `/sims-terms`

### Account Section (if separate)
- **Links:**
  - Activate your account → `/login/request-a-login/existing`
  - Contact us → `/contact`

### Payment Methods
- **Icons (in order):**
  1. Mastercard (`public/images/WP_ECMC.gif`) - 62x40px
  2. JCB (`public/images/WP_JCB.gif`) - 52x40px
  3. Maestro (`public/images/WP_MAESTRO.gif`) - 62x40px
  4. Visa Debit (`public/images/WP_VISA_DELTA.gif`) - 63x40px

### Powered By
- WorldPay logo (`public/images/poweredByWorldPay.gif`) - 139x33px
- Link: http://www.worldpay.com/support/

## States & Behaviors

### Link Hover
- **Trigger:** Mouse hover over link
- **State A (default):** color: rgb(33, 37, 41)
- **State B (hover):** color: rgb(0, 147, 208), textDecoration: underline
- **Transition:** color 0.3s ease
- **Implementation approach:** CSS :hover

## Assets
- `public/images/WP_ECMC.gif` (Mastercard)
- `public/images/WP_JCB.gif` (JCB)
- `public/images/WP_MAESTRO.gif` (Maestro)
- `public/images/WP_VISA_DELTA.gif` (Visa Debit)
- `public/images/poweredByWorldPay.gif`

## Responsive Behavior
- **Desktop (1440px):** Multi-column layout (3-4 columns for link sections)
- **Tablet (768px):** 2-3 columns
- **Mobile (390px):** Single column, stacked sections
- **Breakpoint:** Layout switches at ~768px

## Additional Notes
- Footer has significant top margin (60px) to separate from main content
- Payment icons link to respective payment provider websites
- WorldPay logo links to WorldPay support
- Footer background may be light gray (rgb(241, 241, 241)) or white
- All links use standard text color with hover effect
- Footer sections may be separated by borders or spacing
