const CART_KEY = "pawloom-preview-cart";
const WAITLIST_KEY = "pawloom-waitlist";
const FILTERS = ["All", "Rainwear", "Fleece", "Accessories", "Playful"];

function money(value) {
  return `&pound;${value}`;
}

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
}

function setCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCartCount();
}

function cartTotal(cart = getCart()) {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function renderCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll("[data-cart-count]").forEach((node) => {
    node.textContent = String(count);
  });
}

function productById(id) {
  return PAWLOOM_PRODUCTS.find((product) => product.id === id) || PAWLOOM_PRODUCTS[0];
}

function addToCart(product, options) {
  const cart = getCart();
  const key = `${product.id}-${options.size}-${options.colour}`;
  const existing = cart.find((item) => item.key === key);
  if (existing) {
    existing.quantity += options.quantity;
  } else {
    cart.push({
      key,
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: options.size,
      colour: options.colour,
      quantity: options.quantity,
    });
  }
  setCart(cart);
}

function renderCollectionCards(category = "All") {
  const grid = document.querySelector("[data-product-grid]");
  if (!grid) return;
  const products = category === "All"
    ? PAWLOOM_PRODUCTS
    : PAWLOOM_PRODUCTS.filter((product) => product.categories.includes(category));

  grid.innerHTML = products.map((product) => `
    <article class="shop-card">
      <a class="shop-card-media" href="product.html?id=${product.id}" aria-label="View ${product.name}">
        <img src="${product.image}" alt="${product.name}" />
      </a>
      <div class="shop-card-copy">
        <p class="product-tag">${product.categories[0]}</p>
        <div class="product-line">
          <h3>${product.name}</h3>
          <span>${money(product.price)}</span>
        </div>
        <p>${product.short}</p>
        <a class="button button-secondary" href="product.html?id=${product.id}">View Product</a>
      </div>
    </article>
  `).join("");
}

function renderCollection() {
  const tabs = document.querySelector("[data-filter-tabs]");
  if (!tabs) return;
  tabs.innerHTML = FILTERS.map((filter, index) => `
    <button class="${index === 0 ? "is-active" : ""}" type="button" data-filter="${filter}">
      ${filter}
    </button>
  `).join("");
  tabs.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      tabs.querySelectorAll("[data-filter]").forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      renderCollectionCards(button.dataset.filter);
    });
  });
  renderCollectionCards();
}

function renderProduct() {
  const root = document.querySelector("[data-product-detail]");
  if (!root) return;
  const id = new URLSearchParams(window.location.search).get("id");
  const product = productById(id);
  const alsoLike = PAWLOOM_PRODUCTS.filter((item) => item.id !== product.id).slice(0, 3);
  document.title = `${product.name} | Pawloom`;

  root.innerHTML = `
    <section class="product-detail product-detail-premium">
      <div class="product-media-block">
        <img class="product-main-image" data-main-product-image src="${product.gallery[0].src}" alt="${product.name}" />
        <div class="gallery-row" aria-label="Product gallery">
          ${product.gallery.map((image, index) => `
            <button class="${index === 0 ? "is-active" : ""}" type="button" data-gallery-image="${image.src}" aria-label="Show ${image.label}">
              <img src="${image.src}" alt="${product.name} ${image.label}" />
              <span>${image.label}</span>
            </button>
          `).join("")}
        </div>
      </div>

      <div class="product-panel product-buy-box">
        <p class="eyebrow">First Drop Coming Soon</p>
        <h1>${product.name}</h1>
        <p class="product-price">${money(product.price)}</p>
        <p class="product-description">${product.description}</p>

        <div class="trust-badges" aria-label="Product trust badges">
          <span>Waterproof</span>
          <span>Easy to Clean</span>
          <span>Made for UK Walks</span>
        </div>

        <p class="launch-note">This is a polished prototype for Pawloom&apos;s first drop. You can add items to a preview cart, but checkout is waitlist-only for now.</p>

        <form class="product-form" data-product-form>
          <fieldset>
            <legend>Colour</legend>
            <div class="choice-row">
              ${product.colours.map((colour, index) => `
                <label class="choice-pill">
                  <input type="radio" name="colour" value="${colour}" ${index === 0 ? "checked" : ""} />
                  <span>${colour}</span>
                </label>
              `).join("")}
            </div>
          </fieldset>

          <fieldset>
            <legend>Size</legend>
            <div class="choice-row">
              ${PAWLOOM_ALL_SIZES.map((size) => `
                <label class="choice-pill ${product.sizes.includes(size) ? "" : "is-disabled"}">
                  <input type="radio" name="size" value="${size}" ${product.sizes.includes(size) && size === product.sizes[0] ? "checked" : ""} ${product.sizes.includes(size) ? "" : "disabled"} />
                  <span>${size}</span>
                </label>
              `).join("")}
            </div>
          </fieldset>

          <label class="quantity-field">
            <span>Quantity</span>
            <input name="quantity" type="number" min="1" max="9" value="1" />
          </label>

          <div class="product-actions">
            <button class="button button-primary" type="submit">Add to Preview Cart</button>
            <a class="button button-secondary" href="waitlist.html">Join the Waitlist</a>
          </div>
          <p class="inline-note" data-added-note hidden>Added to preview cart.</p>
        </form>
      </div>
    </section>

    <section class="product-accordions" aria-label="Product information">
      <details open>
        <summary>Product Details</summary>
        <p>${product.launchNote}</p>
        <ul>${product.features.map((feature) => `<li>${feature}</li>`).join("")}</ul>
      </details>
      <details>
        <summary>Size Guide</summary>
        <p>${product.fit}</p>
        <p>Measure around your dog&apos;s chest and along the back while standing. If between sizes, choose the roomier fit for coats and rainwear.</p>
      </details>
      <details>
        <summary>Materials</summary>
        <p>${product.materials}</p>
      </details>
      <details>
        <summary>Care Instructions</summary>
        <p>${product.care}</p>
      </details>
      <details>
        <summary>Shipping &amp; Returns</summary>
        <p>Pawloom&apos;s first drop is coming soon. Shipping, delivery timings and return windows will be confirmed before launch.</p>
      </details>
    </section>

    <section class="recommended-section">
      <div class="section-heading compact">
        <p class="eyebrow">You may also like</p>
        <h2>More from the first drop preview.</h2>
      </div>
      <div class="mini-product-grid">
        ${alsoLike.map((item) => `
          <a class="mini-card" href="product.html?id=${item.id}">
            <img src="${item.image}" alt="${item.name}" />
            <span>${item.name}</span>
            <strong>${money(item.price)}</strong>
          </a>
        `).join("")}
      </div>
    </section>
  `;

  root.querySelectorAll("[data-gallery-image]").forEach((button) => {
    button.addEventListener("click", () => {
      const main = root.querySelector("[data-main-product-image]");
      main.src = button.dataset.galleryImage;
      root.querySelectorAll("[data-gallery-image]").forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
    });
  });

  root.querySelector("[data-product-form]").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    addToCart(product, {
      colour: form.get("colour"),
      size: form.get("size"),
      quantity: Math.max(1, Number(form.get("quantity") || 1)),
    });
    const note = root.querySelector("[data-added-note]");
    note.hidden = false;
    setTimeout(() => {
      note.hidden = true;
    }, 2200);
  });
}

function renderCart() {
  const root = document.querySelector("[data-cart-page]");
  if (!root) return;
  const cart = getCart();
  if (!cart.length) {
    root.innerHTML = `
      <section class="empty-state">
        <p class="eyebrow">Preview cart</p>
        <h1>Your preview cart is empty.</h1>
        <p>This is a preview cart. Pawloom&apos;s first drop is coming soon.</p>
        <a class="button button-primary" href="collection.html">View First Drop</a>
      </section>
    `;
    return;
  }

  root.innerHTML = `
    <section class="cart-layout">
      <div>
        <p class="eyebrow">Preview cart</p>
        <h1>Your Pawloom preview cart</h1>
        <p class="muted">This is a preview cart. Pawloom&apos;s first drop is coming soon.</p>
        <div class="cart-list">
          ${cart.map((item) => `
            <article class="cart-item">
              <img src="${item.image}" alt="${item.name}" />
              <div>
                <h3>${item.name}</h3>
                <p>${item.colour} / Size ${item.size}</p>
                <div class="cart-qty">
                  <span>Qty ${item.quantity}</span>
                  <button type="button" data-remove-item="${item.key}">Remove</button>
                </div>
              </div>
              <strong>${money(item.price * item.quantity)}</strong>
            </article>
          `).join("")}
        </div>
      </div>
      <aside class="cart-summary">
        <span>Subtotal</span>
        <strong>${money(cartTotal(cart))}</strong>
        <p>No payment will be processed. Checkout opens a preview-only flow.</p>
        <a class="button button-primary" href="checkout.html">Checkout Preview</a>
        <a class="button button-secondary" href="waitlist.html">Join the Waitlist</a>
        <button class="button button-ghost" type="button" data-clear-cart>Clear Cart</button>
      </aside>
    </section>
  `;

  root.querySelector("[data-clear-cart]").addEventListener("click", () => {
    setCart([]);
    renderCart();
  });
  root.querySelectorAll("[data-remove-item]").forEach((button) => {
    button.addEventListener("click", () => {
      setCart(getCart().filter((item) => item.key !== button.dataset.removeItem));
      renderCart();
    });
  });
}

function renderCheckout() {
  const root = document.querySelector("[data-checkout]");
  if (!root) return;
  const cart = getCart();
  const delivery = cart.length ? 3 : 0;
  root.innerHTML = `
    <section class="checkout-layout checkout-preview">
      <div class="checkout-form">
        <p class="eyebrow">Checkout preview</p>
        <h1>Preview checkout for Pawloom&apos;s first drop.</h1>
        <p class="muted">This page shows how checkout could feel after launch. It does not collect payment or create an order.</p>
        <form>
          <h2>Contact information</h2>
          <label>Email<input type="email" autocomplete="email" /></label>
          <h2>Shipping address</h2>
          <div class="form-grid">
            <label>First name<input type="text" autocomplete="given-name" /></label>
            <label>Last name<input type="text" autocomplete="family-name" /></label>
          </div>
          <label>Address<input type="text" autocomplete="address-line1" /></label>
          <div class="form-grid">
            <label>City<input type="text" autocomplete="address-level2" /></label>
            <label>Postcode<input type="text" autocomplete="postal-code" /></label>
          </div>
          <h2>Delivery method</h2>
          <div class="method-card">
            <strong>Standard UK delivery</strong>
            <span>Prototype estimate - ${money(delivery)}</span>
          </div>
          <h2>Payment status</h2>
          <div class="method-card muted">Payment is intentionally disabled until Pawloom&apos;s first drop is ready.</div>
          <button class="button button-disabled" type="button" disabled>Payment coming soon &mdash; join the waitlist</button>
          <a class="button button-secondary" href="waitlist.html">Join Waitlist Instead</a>
        </form>
      </div>
      <aside class="order-summary">
        <h2>Order summary</h2>
        ${cart.length ? cart.map((item) => `
          <div class="summary-line">
            <span>${item.name}<small>${item.colour} / Size ${item.size} / Qty ${item.quantity}</small></span>
            <strong>${money(item.price * item.quantity)}</strong>
          </div>
        `).join("") : `<p class="muted">No preview cart items yet.</p>`}
        <div class="summary-line">
          <span>Delivery</span>
          <strong>${money(delivery)}</strong>
        </div>
        <div class="summary-total">
          <span>Preview total</span>
          <strong>${money(cartTotal(cart) + delivery)}</strong>
        </div>
        <p class="muted">No real order, payment, or fulfilment will be created.</p>
      </aside>
    </section>
  `;
}

function setupWaitlist() {
  const form = document.querySelector("[data-waitlist-form]");
  if (!form) return;
  const note = document.querySelector("[data-waitlist-note]");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const list = JSON.parse(localStorage.getItem(WAITLIST_KEY) || "[]");
    list.push({ ...data, createdAt: new Date().toISOString() });
    localStorage.setItem(WAITLIST_KEY, JSON.stringify(list));
    form.reset();
    note.hidden = false;
  });
}

renderCartCount();
renderCollection();
renderProduct();
renderCart();
renderCheckout();
setupWaitlist();
