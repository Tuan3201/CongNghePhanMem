const products = [
  {
    id: 1,
    name: "Chim Vẹt Xanh",
    category: "Vẹt",
    price: 850000,
    description: "Chim vẹt xanh khỏe, thông minh và dễ huấn luyện. Phù hợp nuôi trong nhà.",
    image: "https://images.unsplash.com/photo-1519160558534-57926d98ad09?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    name: "Chim Chào Mào",
    category: "Chào Mào",
    price: 620000,
    description: "Chào mào thuần chủng, giọng hót ngọt, dáng đẹp và thân thiện.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    name: "Chim Hoàng Yến",
    category: "Hoàng Yến",
    price: 750000,
    description: "Chim hoàng yến vàng rực rỡ, dễ nuôi và thích hợp cho người mới bắt đầu.",
    image: "https://images.unsplash.com/photo-1548207867-8a58c3ee7a46?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 4,
    name: "Chim Câu Mỏ Vàng",
    category: "Chim Câu",
    price: 690000,
    description: "Chim câu mỏ vàng hiền lành, dễ chăm và phù hợp với không gian yên tĩnh.",
    image: "https://images.unsplash.com/photo-1525909002-9670b63ceca8?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 5,
    name: "Chim Sẻ Cảm",
    category: "Chim Sẻ",
    price: 320000,
    description: "Chim sẻ dễ thương, nhỏ gọn và thích hợp cho người nuôi chim cảnh.",
    image: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 6,
    name: "Chim Họa Mi",
    category: "Họa Mi",
    price: 980000,
    description: "Chim họa mi rực rỡ, giọng hót hay, đa dạng màu sắc.",
    image: "https://images.unsplash.com/photo-1528013770375-1eb7300b8270?auto=format&fit=crop&w=900&q=80"
  }
];

const categories = ["Tất cả", "Vẹt", "Chào Mào", "Hoàng Yến", "Chim Câu", "Chim Sẻ", "Họa Mi"];
let activeCategory = "Tất cả";
let cart = [];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilters = document.getElementById("categoryFilters");
const cartCount = document.getElementById("cartCount");
const cartPanel = document.getElementById("cartPanel");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const cartToggle = document.getElementById("cartToggle");
const closeCart = document.getElementById("closeCart");
const modalOverlay = document.getElementById("modalOverlay");
const closeModal = document.getElementById("closeModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalDescription = document.getElementById("modalDescription");
const modalPrice = document.getElementById("modalPrice");
const modalAddBtn = document.getElementById("modalAddBtn");

function formatPrice(value) {
  return value.toLocaleString("vi-VN") + " đ";
}

function createProductCard(product) {
  return `
    <article class="card">
      <img src="${product.image}" alt="${product.name}" />
      <div class="card-body">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="card-meta">
          <div class="price">${formatPrice(product.price)}</div>
          <button class="button primary" data-id="${product.id}">Mua ngay</button>
        </div>
      </div>
    </article>
  `;
}

function renderProducts(items) {
  productGrid.innerHTML = items.map(createProductCard).join("");
  document.querySelectorAll(".card button").forEach((button) => {
    button.addEventListener("click", (event) => {
      const id = Number(event.currentTarget.dataset.id);
      openProductModal(id);
    });
  });
}

function renderCategoryFilters() {
  categoryFilters.innerHTML = categories
    .map(
      (category) => `
        <button class="filter-button ${category === activeCategory ? "active" : ""}" data-category="${category}">${category}</button>
      `
    )
    .join("");

  document.querySelectorAll(".filter-button").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderCategoryFilters();
      renderProducts(getFilteredProducts());
    });
  });
}

function getFilteredProducts() {
  const keyword = searchInput.value.trim().toLowerCase();
  return products.filter((product) => {
    const matchesCategory = activeCategory === "Tất cả" || product.category === activeCategory;
    const matchesKeyword =
      product.name.toLowerCase().includes(keyword) ||
      product.category.toLowerCase().includes(keyword) ||
      product.description.toLowerCase().includes(keyword);
    return matchesCategory && matchesKeyword;
  });
}

function updateCartPanel() {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalCount;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p>Giỏ hàng trống. Chọn sản phẩm bạn thích nhé.</p>`;
    cartTotalEl.textContent = formatPrice(0);
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <span class="item-title">${item.name}</span>
          <span class="item-qty">Số lượng: ${item.quantity}</span>
        </div>
        <div><strong>${formatPrice(item.price * item.quantity)}</strong></div>
      </div>
    `
    )
    .join("");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotalEl.textContent = formatPrice(total);
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const cartItem = cart.find((item) => item.id === productId);
  if (cartItem) {
    cartItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCartPanel();
  openCartPanel();
}

function openCartPanel() {
  cartPanel.classList.remove("hidden");
}

function closeCartPanel() {
  cartPanel.classList.add("hidden");
}

function openProductModal(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  modalImage.src = product.image;
  modalImage.alt = product.name;
  modalTitle.textContent = product.name;
  modalCategory.textContent = `Loại: ${product.category}`;
  modalDescription.textContent = product.description;
  modalPrice.textContent = formatPrice(product.price);
  modalAddBtn.dataset.id = product.id;
  modalOverlay.classList.remove("hidden");
}

function closeModalOverlay() {
  modalOverlay.classList.add("hidden");
}

function handleSearch() {
  renderProducts(getFilteredProducts());
}

function handleCheckout() {
  if (cart.length === 0) {
    alert("Giỏ hàng hiện đang trống.");
    return;
  }

  alert(`Cảm ơn bạn đã đặt hàng!\nTổng đơn: ${formatPrice(
    cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )}`);
  cart = [];
  updateCartPanel();
}

searchInput.addEventListener("input", handleSearch);
cartToggle.addEventListener("click", openCartPanel);
closeCart.addEventListener("click", closeCartPanel);
checkoutBtn.addEventListener("click", handleCheckout);
modalAddBtn.addEventListener("click", (event) => {
  addToCart(Number(event.currentTarget.dataset.id));
  closeModalOverlay();
});
closeModal.addEventListener("click", closeModalOverlay);
modalOverlay.addEventListener("click", (event) => {
  if (event.target === modalOverlay) {
    closeModalOverlay();
  }
});

renderCategoryFilters();
renderProducts(getFilteredProducts());
updateCartPanel();
