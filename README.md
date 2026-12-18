# Nahon Restaurant and cafe

Static, responsive Amharic restaurant website built with HTML, CSS, and vanilla JavaScript. No build tools, server, or payment service are required.

## Test locally

Open `index.html` in a browser or use VS Code Live Server. Product photos stored in `images/` use local relative paths. Some menu photos still use Unsplash URLs.

## Customize restaurant and developer details

Edit the `RESTAURANT`, `DEVELOPER`, and `SOCIAL_LINKS` objects near the beginning of `js/script.js`.

- Restaurant address, phone, optional email, WhatsApp, Telegram, and opening hours are configured in `RESTAURANT`. The business email row stays hidden until you provide a public address.
- Current public phone is `+251 902 153 505`; order/contact messages use WhatsApp `+251 972 104 741`. No restaurant email was provided, so the contact form prepares a WhatsApp message instead.
- Facebook, TikTok, and Instagram URLs are blank until supplied; Telegram is configured as `@peton7`.
- Developer name, email, and Telegram are set. Add a profile photo path, public address, profile URL, and developer website URL to `DEVELOPER` when available.
- The contact form prepares a WhatsApp message; it does not send automatically or use an email backend.

## Add or edit products

Edit the `products` array in `js/script.js`. Each product needs a unique `id`, `name`, `description`, numeric ETB `price`, and `image` path or URL. `category`, `featured`, and `recommendations` can also be edited. The current array has 11 items (7 foods and 4 drinks); add at least 9 foods and one drink to meet the requested 16 foods and five drinks.

## Ordering and payment notes

Orders are prepared as WhatsApp or Telegram messages for the customer to review and send. Order IDs are generated in the browser for this static demo, so they are not centrally guaranteed to be unique. Telebirr/CBE is an order preference only; the site never collects payment or marks it complete.

Before sharing, set real restaurant social URLs, developer photo/address/profile/website links, and review all product names, descriptions, prices, and local image paths.
