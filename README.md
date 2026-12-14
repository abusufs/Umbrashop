# ☂️ UmbraShop

**A direct-to-customer marketplace concept for South African artisans.**

🔗 **Live demo:** https://abusufs.github.io/Umbrashop/

<!-- After deploying, add screenshots to /screenshots and uncomment: -->
<!-- ![Home page](screenshots/home.png) -->
<!-- ![Shop page](screenshots/shop.png) -->
<!-- ![Checkout](screenshots/checkout.png) -->

## The problem

Many South African artisans sell through middlemen and lose a large share of their profit because they cannot reach customers directly. UmbraShop is a front-end e-commerce solution that gives them a direct route to market, while promoting South African culture and tracking community impact (5% of every order goes to artisan training).

> **Note:** this is a university project (UCT, INF3014F). Products, artisans and statistics are fictional, and no real payments are processed.

## Features

- **Product catalogue** with category filters, sorting (price, on sale) and search by name, artisan, category or location
- **Product detail pages** with artisan story and community-impact statement
- **Shopping cart** (slide-out sidebar, quantity controls, persists per browser tab)
- **Wishlist** saved across visits using `localStorage`
- **Checkout** with form validation (email, phone, address), delivery options and promo code (`UMBRA10`)
- **Order confirmation** with order number, itemised summary and artisan donation amount
- **Order tracking** page (look up an order by number)
- **Help centre:** FAQ, returns policy, contact and "Become an Artisan" forms
- Responsive layout, custom 404 page, accessible semantic markup

## Tech stack

HTML5 · CSS3 (custom properties, grid, flexbox) · Vanilla JavaScript (ES5-style, no frameworks) · Web Storage API (`sessionStorage`, `localStorage`) · GitHub Pages

## Project structure

```
├── index.html          Home: hero, categories, featured products, artisans, impact
├── shop.html           Catalogue with filters, sorting and search
├── product.html        Product detail (reads ?id= from the URL)
├── wishlist.html       Saved products
├── checkout.html       Delivery details, validation, promo code
├── confirmation.html   Order summary
├── help.html           Track order, FAQ, returns, contact, artisan sign-up
├── 404.html            Custom not-found page
├── data.js             Product data + cart, wishlist and order logic (shared by all pages)
├── styles.css          Shared design system
├── docs/               Project report
├── legacy/             Earlier prototype files
└── screenshots/        Images used in this README
```

## Run locally

No build step needed. Either double-click `index.html`, or serve the folder:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Key engineering decisions

- **Single source of truth:** all product data and cart/wishlist/order logic live in `data.js`, so every page stays consistent.
- **State without a backend:** the cart uses `sessionStorage`, while the wishlist and orders use `localStorage`.
- **Data-driven rendering:** product cards and detail pages are generated from the `products` array. Adding a product means adding one object.
- **Safe output:** user-supplied text is escaped before being inserted into the page.

## What I'd build next

- Backend and database (Node/Express or Spring Boot + PostgreSQL) for real products, accounts and orders
- Payment gateway integration (e.g. PayFast, Stripe)
- Artisan dashboard to manage listings and see earnings
- Automated tests and a CI pipeline

## My contribution

<!-- TODO: say exactly what you built (e.g. "Designed and built the full front end: ..."). Recruiters read this part. -->

## Author

**Sufyaan Daniels**: BSc Computer Science & Information Systems, University of Cape Town (graduating March 2027)
GitHub: [@abusufs](https://github.com/abusufs) · LinkedIn: <!-- your link -->

## License

MIT, see [LICENSE](LICENSE).
