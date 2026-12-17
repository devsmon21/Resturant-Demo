# Holy Cafes

A static, mobile-friendly restaurant ordering website. It uses no backend, bot token, server, or paid hosting. The site prepares an order message and opens WhatsApp or Telegram; the customer reviews it and taps Send.

## Order sharing

- WhatsApp opens a message to `+251 972 104 741`.
- Telegram opens a draft addressed to `@peton7`.
- The website does not send messages automatically or confirm that the restaurant received them.
- Orders include a browser-generated order ID and date, customer and service details, item quantities/prices, total, and website link.
- Customers can choose dine-in (table code) or delivery (address and optional instructions).
- Menu categories and demo recommendations are included; Pepsi is a sample item priced at 65 ETB.

The WhatsApp number and Telegram username are configured near the top of `js/script.js`. The order message uses the website's current page URL automatically, so it will use the GitHub Pages address once published without needing a repository-specific path. While testing locally, the link will be your local address and won't be accessible to the restaurant owner.

## Add a menu item

Add another object inside the `products` array in `js/script.js`. Use a unique `id` and include `name`, `description`, `price` (a number in ETB), and `image`. `category` and `recommendations` are optional; without a category the item appears under “Other,” and without recommendations it has no suggested add-ons.

```js
{
  id: 8,
  name: "Iced Coffee",
  description: "Chilled coffee with milk.",
  price: 120,
  image: "https://example.com/iced-coffee.jpg"
}
```

## Open the website

Open `index.html` in a browser. The menu and order summary run in the browser, and menu photos are loaded from Unsplash.
