# STEFA Product Frontend

The customer and admin pages of **STEFA**, an online shop for leather watch straps. The pages are Laravel
Blade views with JavaScript and CSS, and they talk to the STEFA API.

- Backend API: https://github.com/casiken123-cyber/stefa-product-backend
- Full project copy: https://github.com/casiken123-cyber/my-first-app

This repository holds the whole Laravel project, because Blade pages only run inside Laravel.
The pages themselves are in `resources/views` and `public`.

Pages
| Page | What it does |
|---|---|
| Shop (`/shop`) | Browse straps, filter by category, lug width, leather, colour and quick-release, sort by price, open a details popup, write reviews |
| Cart (`/cart`) | Change quantities and remove straps |
| Checkout (`/checkout`) | Shipping details and payment method |
| Orders and profile (`/profile`) | Order history, delivery notifications, edit profile and photo |
| Login and sign up (`/login`) | One login page for customers and admins, plus forgot and reset password |
| Admin terminal (`/admin`) | Dashboard, users, admin accounts, categories, products, inventory, orders, reviews and sales report |

 Highlights
- Shop built around the lug width, with a short guide on how to measure it.
- Leather and colour filters where you can type a word or pick a suggestion.
- "Show more" paging, a mobile Filters button, and a stock limit in the cart.
- Product cards and dialogs can be used with the keyboard.
- Admin dashboard with a 7-day sales chart, orders by status, recent orders and a sales report.
- Brown and gold design (brown `#603E1E`, pale gold `#F1D9A8`, glowing gold `#FFC34D`) with Fraunces, Inter and IBM Plex Mono fonts.

 Technologies
- Laravel 13 Blade views
- JavaScript (`fetch` for API calls), HTML and CSS
- Laravel Sanctum tokens, stored in the browser after login
- SQLite database through the Laravel API



## Team
- Leader: Ken A. Casiño
- Members: Junvelle Cortel, Reynaldo Arnado, Orlan Yamot, Kent Kyle Dag-on, Joven Tolentino
