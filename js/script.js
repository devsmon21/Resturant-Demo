const products = [
  {
    id: 1,
    name: "በየዐይነቱ የጾም",
    description: "የኣትክልትና ጥራጥሬ ውጤት ለጤናዎ",
    price: 320,
    image: "images/special.jpg",
    category: "Burgers",
    recommendations: [7]
  },
  {
    id: 2,
    name: "የባህል ክትፎ",
    description: "ተመራጭና ተወዳጁ ምግብ የጉራጌ ባህላዊ ምግብ",
    price: 280,
    image: "images/ktfo.jpeg",
    category: "Pasta",
    recommendations: [4]
  },
  {
    id: 3,
    name: "Margherita Pizza",
    description: "Tomato sauce, mozzarella, basil, and olive oil.",
    price: 360,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
    category: "Pizza",
    recommendations: [7, 6]
  },
  {
    id: 4,
    name: "Fresh Garden Salad",
    description: "Seasonal greens, vegetables, and lemon dressing.",
    price: 190,
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=800&q=80",
    category: "Salads",
    recommendations: [5]
  },
  {
    id: 5,
    name: "Chicken Sandwich",
    description: "Grilled chicken, lettuce, tomato, and garlic mayo.",
    price: 300,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
    category: "Sandwiches",
    recommendations: [7]
  },
  {
    id: 6,
    name: "Chocolate Cake",
    description: "Rich chocolate sponge topped with chocolate cream.",
    price: 220,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    category: "Desserts",
    recommendations: [7]
  },
  {
    id: 7,
    name: "Pepsi",
    description: "Chilled Pepsi, a refreshing match for your meal.",
    price: 65,
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=800&q=80",
    category: "Drinks",
    recommendations: [6]
  },
  {
    id: 8,
    name: "Coca-Cola",
    description: "Chilled Coca cola, a refreshing match for your meal.",
    price: 65,
    image: "images/coca.jpg",
    category: "Drinks",
    recommendations: [6]
  },
  {
    id: 9,
    name: "Mirinda",
    description: "Mirinda best chioce for your child!",
    price: 65,
    image: "images/orang.jpeg",
    category: "Drinks",
    recommendations: [6]
  },
  {
    id: 10,
    name: "Sprite",
    description: "Best with Steak and Meat.",
    price: 65,
    image: "images/sprite.jpeg",
    category: "Drinks",
    recommendations: [6]
  },
  {
    id: 11,
    name: "Habeshan Tibs",
    description: "Fresh and well fried steak.",
    price: 650,
    image: "images/tibs.jpeg",
    category: "Drinks",
    recommendations: [6]
  }
];

const restaurantWhatsapp = "251972104741";
const restaurantTelegram = "peton7";
const menuGrid = document.getElementById("menuGrid");
const categoryFilters = document.getElementById("categoryFilters");
const orderItems = document.getElementById("orderItems");
const orderTotal = document.getElementById("orderTotal");
const recommendations = document.getElementById("recommendations");
const recommendationItems = document.getElementById("recommendationItems");
const orderForm = document.getElementById("orderForm");
const orderMessage = document.getElementById("orderMessage");
const shareOptions = document.getElementById("shareOptions");
const whatsappLink = document.getElementById("whatsappLink");
const telegramLink = document.getElementById("telegramLink");
const serviceType = document.getElementById("serviceType");
const tableFields = document.getElementById("tableFields");
const tableCode = document.getElementById("tableCode");
const deliveryFields = document.getElementById("deliveryFields");
const deliveryAddress = document.getElementById("deliveryAddress");
const order = {};
let activeCategory = "All";

function formatPrice(price) {
  return `${price} ETB`;
}

function getCategory(product) {
  return product.category || "Other";
}

function renderCategoryFilters() {
  const categories = ["All", ...new Set(products.map(getCategory))];

  categoryFilters.innerHTML = categories.map((category) => `
    <button class="category-button${category === activeCategory ? " active" : ""}"
      type="button" data-category="${category}" aria-pressed="${category === activeCategory}">
      ${category}
    </button>
  `).join("");
}

function renderMenu() {
  const visibleProducts = activeCategory === "All"
    ? products
    : products.filter((product) => getCategory(product) === activeCategory);

  menuGrid.innerHTML = visibleProducts.map((product) => `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <span class="product-category">${getCategory(product)}</span>
      <div class="product-details">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-footer">
          <span class="price">${formatPrice(product.price)}</span>
          <button class="order-button" type="button" data-product-id="${product.id}">
            Add to order
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderRecommendations() {
  const suggestedIds = new Set();

  Object.keys(order).forEach((id) => {
    const product = products.find((item) => item.id === Number(id));
    (product.recommendations || []).forEach((suggestedId) => {
      if (!order[suggestedId]) {
        suggestedIds.add(suggestedId);
      }
    });
  });

  const suggestedProducts = products.filter((product) => suggestedIds.has(product.id));
  recommendations.hidden = suggestedProducts.length === 0;
  recommendationItems.innerHTML = suggestedProducts.map((product) => `
    <div class="recommendation-card">
      <span><strong>${product.name}</strong> · ${formatPrice(product.price)}</span>
      <button class="order-button" type="button" data-product-id="${product.id}">Add</button>
    </div>
  `).join("");
}

function renderOrder() {
  const selectedIds = Object.keys(order);

  if (selectedIds.length === 0) {
    orderItems.innerHTML = `<p class="empty-order">No items selected yet.</p>`;
    orderTotal.textContent = formatPrice(0);
    renderRecommendations();
    return;
  }

  let total = 0;

  orderItems.innerHTML = selectedIds.map((id) => {
    const product = products.find((item) => item.id === Number(id));
    const quantity = order[id];
    const itemTotal = product.price * quantity;
    total += itemTotal;

    return `
      <div class="order-row">
        <div>
          <strong>${product.name}</strong>
          <div>${formatPrice(product.price)} each</div>
        </div>
        <div class="quantity-controls">
          <button type="button" data-action="decrease" data-product-id="${product.id}" aria-label="Decrease ${product.name} quantity">-</button>
          <span>${quantity}</span>
          <button type="button" data-action="increase" data-product-id="${product.id}" aria-label="Increase ${product.name} quantity">+</button>
        </div>
      </div>
    `;
  }).join("");

  orderTotal.textContent = formatPrice(total);
  renderRecommendations();
}

function addProduct(productId) {
  order[productId] = (order[productId] || 0) + 1;
  clearShareOptions();
  renderOrder();
}

function changeQuantity(productId, change) {
  if (!order[productId]) {
    return;
  }

  order[productId] += change;

  if (order[productId] <= 0) {
    delete order[productId];
  }

  clearShareOptions();
  renderOrder();
}

function clearShareOptions() {
  shareOptions.hidden = true;
  orderMessage.textContent = "";
}

function updateServiceFields() {
  const isDelivery = serviceType.value === "delivery";
  tableFields.hidden = isDelivery;
  deliveryFields.hidden = !isDelivery;
  tableCode.required = !isDelivery;
  deliveryAddress.required = isDelivery;
  clearShareOptions();
}

menuGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".order-button");
  if (button) {
    addProduct(button.dataset.productId);
  }
});

categoryFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) {
    return;
  }

  activeCategory = button.dataset.category;
  renderCategoryFilters();
  renderMenu();
});

recommendationItems.addEventListener("click", (event) => {
  const button = event.target.closest(".order-button");
  if (button) {
    addProduct(button.dataset.productId);
  }
});

orderItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) {
    return;
  }

  const change = button.dataset.action === "increase" ? 1 : -1;
  changeQuantity(button.dataset.productId, change);
});

serviceType.addEventListener("change", updateServiceFields);
orderForm.addEventListener("input", clearShareOptions);

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (Object.keys(order).length === 0) {
    orderMessage.textContent = "Please add at least one item to your order.";
    return;
  }

  const items = Object.keys(order).map((id) => {
    const product = products.find((item) => item.id === Number(id));
    return `- ${product.name} | Qty: ${order[id]} | Unit: ${formatPrice(product.price)} | Line: ${formatPrice(product.price * order[id])}`;
  });

  const formData = new FormData(orderForm);
  const totalPrice = Object.keys(order).reduce((total, id) => {
    const product = products.find((item) => item.id === Number(id));
    return total + product.price * order[id];
  }, 0);
  const now = new Date();
  const pad = (value) => String(value).padStart(2, "0");
  const orderId = `HC-${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}-${Math.floor(Math.random() * 9000) + 1000}`;
  const message = [
    "New Holy Cafes order",
    `Order ID: ${orderId}`,
    `Date: ${now.toLocaleString()}`,
    `Order type: ${serviceType.value === "delivery" ? "Delivery / take-away" : "Dine-in"}`,
    `Customer: ${formData.get("customerName").trim()}`,
    `Phone: ${formData.get("phoneNumber").trim()}`,
    ...(serviceType.value === "delivery"
      ? [
          `Delivery address: ${formData.get("deliveryAddress").trim()}`,
          `Delivery instructions: ${formData.get("deliveryNotes").trim() || "None"}`
        ]
      : [`Table code: ${formData.get("tableCode").trim()}`]),
    "",
    "Items:",
    ...items,
    "",
    `Total: ${formatPrice(totalPrice)}`,
    `Order notes: ${formData.get("orderNotes").trim() || "None"}`,
    `Website: ${window.location.href.split("#")[0]}`
  ].join("\n");
  const encodedMessage = encodeURIComponent(message);

  whatsappLink.href = `https://wa.me/${restaurantWhatsapp}?text=${encodedMessage}`;
  telegramLink.href = `https://t.me/${restaurantTelegram}?text=${encodedMessage}`;
  shareOptions.hidden = false;
  orderMessage.textContent = "Your order message is ready. Choose an app, then tap Send.";
});

updateServiceFields();
renderCategoryFilters();
renderMenu();
renderOrder();
