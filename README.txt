# ChargeX Website

A responsive product-launch website built with HTML, CSS and vanilla JavaScript.

## Files
- `index.html` — page content and structure
- `style.css` — design, colours, layout and mobile responsiveness
- `script.js` — mobile navigation and enquiry form behaviour
- `assets/` — your supplied ChargeX product images

## Run it
1. Extract the ZIP file.
2. Open the `ChargeX_Website` folder.
3. Double-click `index.html` to preview it in a browser.
4. For best results, use VS Code with the Live Server extension and choose **Open with Live Server**.

## Important before publishing
1. Open `script.js`.
2. Replace `your-email@example.com` with your real Quasarix contact email.
3. The contact form currently opens the visitor's email application. It does not store or send enquiries to a database. For a real online form, connect a form service or backend.
4. Replace any product images if you have final prototype photographs. The supplied images are used as visual references.

## Publish free
You can publish the folder using GitHub Pages:
1. Create or sign in to GitHub.
2. Create a new public repository, for example `chargex-website`.
3. Upload all files and the `assets` folder (keep the folder structure).
4. Open repository **Settings → Pages**.
5. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
6. GitHub will provide your public website URL after deployment.

This is a front-end demonstration website. It does not process payments, create user accounts or verify product availability.


## New launch features
- WhatsApp enquiry / order buttons are configured for the supplied business number (India country code included). They open a pre-filled enquiry in WhatsApp. This sends an enquiry message; it does not accept payment or confirm an order.
- Product highlights: the three cards are benefit statements, not real customer reviews. Replace them with genuine feedback only after collecting permission from customers.
- The website has no checkout, payment gateway, order database or inventory system. Those need a secure backend/payment provider before accepting real orders.

## Before launch checklist
1. WhatsApp number is already configured in script.js.
2. Set CONTACT_EMAIL in script.js.
4. Replace concept imagery with final prototype photos if available.
5. Replace the product-benefit cards with verified customer reviews when you have them.
6. Test every link and the mobile layout before sharing the website.


## Buying / ordering
The Buy / Order buttons open a WhatsApp message to your configured business number. This is an order enquiry workflow, not an online checkout or payment processor. To accept online payments, connect a trusted payment gateway and a secure backend, and configure real prices, stock, shipping and order confirmation.

## QR code
After publishing the website, open the QR section on the site, paste the public `https://` website URL, choose Generate QR code, then Download QR. Test the downloaded QR with a phone camera before printing it. The QR generator loads its library from a CDN and needs an internet connection.


## Animated hero
The homepage hero uses a built-in SVG/CSS animation of a cute white character walking and tossing a charging cable. No extra image or animation library is required.


UPDATED WALKING CHARACTER ANIMATION
-----------------------------------
The hero section now uses assets/chargex-walking-throw.gif. The 3D character walks with a blue charging cable, throws it away, and continues walking. Keep this GIF in the assets folder when moving or publishing the website.
