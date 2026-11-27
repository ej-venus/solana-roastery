# Solana Roastery — Online Storefront

An artisanal Philippine specialty coffee & brewing essentials online storefront built with **React + Vite**, **React-Bootstrap**, and **React Router**.

## Features & Pages

- **Home (`/`)**: Hero Call-To-Action advertising the flagship *Barako Reserve* roast with direct buttons to the Product Page and Shop, brand highlights, and featured picks.
- **Shop (`/shop`)**: Listing of 6 coffee beans, brewing hardware, and stoneware drinkware items with category filters and links to individual product pages.
- **Product Detail (`/product/:id`)**: Full product description, highlights, specifications, quantity selector, and a layout-only **Add to Cart** button.
- **About (`/about`)**: The group's origin story and owner/member profiles.
- **Contact Us (`/contact`)**: Store location, hours, phone/email details, and an interactive contact form.

## Running Locally

```bash
npm install
npm run dev
```

## Customizing Group Members & Store Details

Edit `src/data/storeData.js` to update `TEAM_MEMBERS`, `OUR_STORY`, `PRODUCTS`, or `STORE_INFO`.
