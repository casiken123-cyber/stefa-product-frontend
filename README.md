# STEFA Product Frontend

React catalog for STEFA leather watch straps. It reads straps from the Laravel API
(`stefa-product-backend` / `my-first-app`) and lets an admin add, edit and delete them.

## What it shows
- Strap cards with lug width, leather, colour and stock
- Filters for category, lug width, leather (type or pick), colour (type or pick) and quick-release
- Strap details page with specifications and a lug width tip
- Admin login, then add, edit and delete straps with all strap fields
- "Show more" paging, 12 straps at a time

## Run it
1. Start the Laravel API (Herd serves it at `http://my-first-app.test`).
2. Copy `.env.example` to `.env` and check `VITE_API_BASE_URL`.
3. `npm install`
4. `npm run dev` and open the address Vite prints.

## Related repositories
- Backend API: https://github.com/casiken123-cyber/stefa-product-backend
- Full Laravel project with the Blade shop and admin pages: https://github.com/casiken123-cyber/my-first-app

Built with React, Vite, Material UI and Axios.
