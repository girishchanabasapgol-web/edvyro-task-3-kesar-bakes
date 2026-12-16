# Kesar Bakes — Interactive JavaScript Features (EdVyro Task 3)

**Student:** Girish Chanabasappagol  
**Project:** Web Development — Task 3

## Project overview
A responsive bakery menu and order-building page. Menu cards are generated from a JavaScript array, customers can filter by category, add products to a cart, change quantities, apply an offer code, and keep their cart after refreshing. The enquiry form validates the fields before showing a confirmation message.

## Features delivered
- **Dynamic menu:** All menu cards are rendered from `menu-data.js`; no product cards are hard-coded in the HTML.
- **Category filters:** An All button and one filter for each menu category. The selected filter uses `aria-pressed`.
- **Cart:** Add products, increase/decrease quantities, remove lines, and show a live rupee total.
- **Quantity rules:** Each orderable item is limited to 1–20 units. A quantity of zero removes the item.
- **Custom cake enquiry:** Custom birthday cake cannot be added to the cart; its Enquire button selects it in the enquiry form.
- **Offer code:** `FIRSTBITE` (case-insensitive) applies 10% off, rounded to the nearest rupee.
- **Delivery note:** Free delivery applies when the amount payable after discount is more than ₹800, within 5 km. Otherwise, the page shows how much more is needed.
- **Persistent cart:** Cart contents are saved in `localStorage`; invalid saved data is safely ignored.
- **Enquiry form validation:** JavaScript checks name, phone, item, quantity, date, collection method and delivery address. Errors are shown beside fields and focus moves to the first invalid field.
- **Accessibility:** Keyboard-operable buttons, descriptive image alt text, accessible labels, `aria-pressed`, and a polite live region for cart updates.
- **Responsive design:** Layout adapts to mobile and desktop; reduced-motion preferences are respected.

## Project files
- `index.html` — page structure and enquiry form
- `styles.css` — responsive styling
- `menu-data.js` / `menu.json` — supplied menu data
- `cart.js` — pure cart, price, storage and form-validation functions
- `app.js` — DOM rendering and event handling
- `cart.test.js` — automated Node.js tests
- `images/` — supplied compressed WebP menu images

## How to run
Open `index.html` in a browser, or use VS Code Live Server.

For the automated tests, open a terminal in this project folder and run:

```bash
node --test
```

**Test result:** 8 tests passed, 0 failed (Node.js test runner).

## Important business rules
- Prices use whole rupees and Indian digit grouping.
- `FIRSTBITE` gives 10% off the subtotal, rounded to the nearest rupee.
- Free delivery is available only when the discounted amount payable is above ₹800 and within 5 km.
- No delivery fee is invented for orders below the free-delivery threshold; the page shows the amount needed to reach it.
- Custom birthday cake requires at least 24 hours' notice.

## Live page
After publishing with GitHub Pages or Netlify, paste the public URL here: **[Add live URL after deployment]**

## Screenshots
Add one mobile screenshot (360 px wide) and one laptop screenshot after testing in a browser.

## Limitations
This is a front-end practice project. The enquiry form validates the information and displays a confirmation in the browser; it does not transmit or store orders. Connect a real form service or backend before using it for a real bakery.
