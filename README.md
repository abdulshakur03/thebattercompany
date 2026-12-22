# theBatter — Artisanal Cakes & Breads

A responsive storefront website for **theBatter**, an artisanal bakery based in Karu, built with React, Vite, and Tailwind CSS. Customers can browse freshly baked cakes and breads, filter by category, view the gallery, build an order with custom inscriptions, and send their order directly via WhatsApp.

## Features

- **Full-Width Hero Slideshow** — Cross-fading slideshow showcasing cakes, breads, and cupcakes with 4-second auto-advance, pause on hover, preloaded images, desktop arrows, and clickable indicators.
- **Cakes & Breads Catalog** — Dedicated sections for **Our Cakes** (6 signature cakes) and **Our Breads** (6 freshly baked loaves) with Naira (`₦`) pricing and direct WhatsApp ordering.
- **Category Filters** — Working **All / Cakes / Breads** filter tabs for quick browsing.
- **Interactive Order Cart** — Add multiple items, adjust quantities, include custom cake inscriptions and delivery details, and check out with a pre-filled WhatsApp message.
- **Gallery & Lightbox** — Showcase of bakery creations with a full-screen preview modal.
- **Responsive Design** — Styled for mobile, tablet, and desktop with brand colors (`#5C2410` chocolate brown, `#B95A22` burnt orange, `#FFFBF2` warm cream) and typography (`Playfair Display` & `Poppins`).

## Tech Stack

- **React 19** (`.jsx` / `.js` components)
- **Vite 8**
- **Tailwind CSS 4** (`@tailwindcss/vite`)
- **Lucide React** icons

## Project Structure

```text
├── index.html
├── package.json
├── public/
│   ├── logo.png                                    # Brand icon (favicon & footer)
│   └── assets/aistudio/thebatter-06.jpg_7af7520b.jpeg  # Full navbar logo
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css                                   # Theme tokens & Tailwind setup
    ├── data/catalog.js                             # Business info, products, WhatsApp builder
    ├── hooks/useRevealOnScroll.js
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── CakeMenu.jsx                            # Cakes, breads & filters
        ├── Perks.jsx
        ├── Gallery.jsx
        ├── LightboxModal.jsx
        ├── HowItWorks.jsx
        ├── Testimonials.jsx
        ├── CtaAndFooter.jsx
        ├── CartModal.jsx
        ├── OrderToast.jsx
        ├── BrandIcons.jsx
        └── ResilientImage.jsx
```

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

The app runs locally at `http://localhost:3000`.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite dev server on port `3000`. |
| `npm run build` | Builds the production bundle into `dist/`. |
| `npm run preview` | Previews the production build locally. |
| `npm run lint` | Runs TypeScript check (`tsc --noEmit`). |
| `npm run clean` | Removes build output (`dist`). |

## Deployment (Vercel)

This app is a static frontend and requires **no API keys or environment variables** to run.

1. Push the repository to GitHub (make sure `public/` and its logo files are committed).
2. Import the repository into [Vercel](https://vercel.com/).
3. Use the default Vite settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy.

## Customization

Edit `src/data/catalog.js` to update:

- Phone/WhatsApp number and default order message
- Instagram handle, business hours, and store address
- Cake and bread products, descriptions, images, and prices
- Gallery items and customer reviews

## Contact & Store Info

- **Location:** Oyibo Crescent, Zamani Estate, Abacha Road, Karu.
- **Hours:** 7am – 9pm Daily
- **Phone / WhatsApp:** 09100004757
- **Instagram:** [@thebatterllc](https://instagram.com/thebatterllc)
