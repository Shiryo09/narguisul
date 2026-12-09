const CATEGORY_ICONS = {
  "Narguilés": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path d="M9 3h6M12 3v7M8 10h8l2 10H6l2-10z" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  "Essências": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path d="M4 14c2.5-3 6.5-3 9 0s6.5 3 7-1" stroke-linecap="round"/>
    <path d="M4 9c2.5-2.5 5.5-2.5 8 0s5.5 2.5 8 0" stroke-linecap="round"/>
    <path d="M6 19h12" stroke-linecap="round"/>
  </svg>`,
  "Tabacos": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path d="M17 3a4 4 0 0 1 4 4c0 5-4 10-12 14C7 17 5 12 7 7c2-4 6-4 10-4z" stroke-linejoin="round"/>
    <path d="M9 15l6-6" stroke-linecap="round"/>
  </svg>`,
  "Carvões": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path d="M12 3c2 3 5 5.5 5 9.5a5 5 0 0 1-10 0C7 9.5 9 7 12 3z" stroke-linejoin="round"/>
    <path d="M12 12.5c1 1.2 2 2.2 2 3.5a2 2 0 0 1-4 0c0-1.3.8-2.3 2-3.5z"/>
  </svg>`,
  "Acessórios": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" stroke-linejoin="round"/>
  </svg>`
};

const PRODUCTS = [
  {
    id: "narg-triton",
    name: "Narguilé Triton Zip Completo",
    category: "Narguilés",
    price: 489.9,
    badge: "Mais Vendido",
    shortDesc: "Setup pequeno/médio em alumínio anodizado com fluxo leve e vaso fumê.",
    specs: "Marca: Triton Hookah • Altura aprox.: 36 cm • Respiro embutido."
  },
  {
    id: "narg-anubis",
    name: "Narguilé Anubis Little Hero",
    category: "Narguilés",
    price: 289.9,
    badge: "Portátil",
    shortDesc: "Compacto e resistente pra levar pro rolê, com encaixe firme e ótimo fluxo.",
    specs: "Marca: Anubis • Corpo em alumínio • Ideal para sessões rápidas."
  },
  {
    id: "ess-adalya-love66",
    name: "Essência Adalya Love 66 (50g)",
    category: "Essências",
    price: 24.9,
    badge: "Mais Vendida",
    shortDesc: "O clássico mundial da Adalya: melancia, melão, maracujá e toque mentolado.",
    specs: "Marca: Adalya • Peso: 50g • Perfil frutado e refrescante."
  },
  {
    id: "ess-ziggy-mint",
    name: "Essência Ziggy Hapocalyx Mint (50g)",
    category: "Essências",
    price: 15.9,
    badge: "Da Galera",
    shortDesc: "Menta intensa e gelada da Ziggy, perfeita pra fumar pura ou fazer mix.",
    specs: "Marca: Ziggy Tobacco • Peso: 50g • Alta resistência ao calor."
  },
  {
    id: "ess-zomo-strong",
    name: "Essência Zomo Strong Mint (50g)",
    category: "Essências",
    price: 16.9,
    badge: "Clássica",
    shortDesc: "Linha Strong da Zomo com folha escura e frescor marcante do começo ao fim.",
    specs: "Marca: Zomo • Linha Strong • Peso: 50g."
  },
  {
    id: "seda-bem-bolado",
    name: "Seda Bem Bolado Brown King Size Large",
    category: "Tabacos",
    price: 6.5,
    badge: "Clássica",
    shortDesc: "Papel marrom não branqueado, goma arábica natural e queima lenta.",
    specs: "Marca: Bem Bolado • 35 folhas • Tamanho 110 x 44 mm."
  },
  {
    id: "seda-sadhu-kit",
    name: "Seda Sadhu Evening King Size + Piteira",
    category: "Tabacos",
    price: 8.9,
    badge: "Da Galera",
    shortDesc: "Livreto completo da Sadhu com seda ultrafina e piteiras de papel inclusas.",
    specs: "Marca: Sadhu • Seda King Size Slim + 35 piteiras."
  },
  {
    id: "seda-raw-classic",
    name: "Seda RAW Classic King Size Slim",
    category: "Tabacos",
    price: 12.9,
    badge: "Importada",
    shortDesc: "Fibras naturais não refinadas com marca d'água cruzada pra queima uniforme.",
    specs: "Marca: RAW • 32 folhas • Papel translúcido natural."
  },
  {
    id: "tab-amsterdam",
    name: "Tabaco Amsterdam Original (25g)",
    category: "Tabacos",
    price: 29.9,
    badge: "Natural",
    shortDesc: "Tabaco Virgínia destalado de intensidade suave/média, sem conservantes.",
    specs: "Marca: Amsterdam • Pacote zip 25g • Corte fino."
  },
  {
    id: "carv-art-coco",
    name: "Carvão de Coco Art Coco (1kg)",
    category: "Carvões",
    price: 34.9,
    badge: "Queima Limpa",
    shortDesc: "Carvão hexagonal 100% fibra de coco, pouca cinza e sem alterar o sabor.",
    specs: "Marca: Art Coco • Caixa 1kg • Alta duração por ciclo."
  },
  {
    id: "rosh-prohookah",
    name: "Rosh Pro Hookah Gold Phunnel",
    category: "Carvões",
    price: 59.9,
    badge: "Alta Retenção",
    shortDesc: "Cerâmica esmaltada com cuba phunnel que segura o melado e distribui o calor.",
    specs: "Marca: Pro Hookah • Compatível com controlador de calor e alumínio."
  },
  {
    id: "acess-clipper",
    name: "Isqueiro Clipper Jet Flame",
    category: "Acessórios",
    price: 39.9,
    badge: "Resistente",
    shortDesc: "Maçarico compacto original Clipper, recarregável e com chama firme ao vento.",
    specs: "Marca: Clipper • Chama tipo maçarico • Recarregável."
  }
];

const FEATURED_KIT = {
  id: "kit-street",
  name: "Kit Sessão Street",
  category: "Narguilés",
  price: 429.9
};

const state = {
  category: "Todos",
  search: "",
  sort: "featured",
  cart: []
};

// DOM Elements
const ageGate = document.getElementById("ageGate");
const ageConfirmBtn = document.getElementById("ageConfirmBtn");
const ageDenyBtn = document.getElementById("ageDenyBtn");
const ageDenyMsg = document.getElementById("ageDenyMsg");

const productGrid = document.getElementById("productGrid");
const emptyState = document.getElementById("emptyState");
const filterTabs = document.getElementById("filterTabs");
const catMenuToggleBtn = document.getElementById("catMenuToggleBtn");
const catMenuPanel = document.getElementById("catMenuPanel");
const catMenuAllBtn = document.getElementById("catMenuAllBtn");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");

const cartOpenBtn = document.getElementById("cartOpenBtn");
const cartCloseBtn = document.getElementById("cartCloseBtn");
const cartOverlay = document.getElementById("cartOverlay");
const cartDrawer = document.getElementById("cartDrawer");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartSubtotal = document.getElementById("cartSubtotal");
const checkoutDemoBtn = document.getElementById("checkoutDemoBtn");

const productModal = document.getElementById("productModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalBody = document.getElementById("modalBody");

const addFeaturedKitBtn = document.getElementById("addFeaturedKitBtn");
const contactForm = document.getElementById("contactForm");
const contactFeedback = document.getElementById("contactFeedback");
const menuToggleBtn = document.getElementById("menuToggleBtn");
const mainNav = document.getElementById("mainNav");
const toast = document.getElementById("toast");

let toastTimer = null;

function formatBRL(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function getCategoryIcon(category) {
  return CATEGORY_ICONS[category] || CATEGORY_ICONS["Acessórios"];
}

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

// Age Gate (+18)
function initAgeGate() {
  if (sessionStorage.getItem("narguisul_age_ok") === "true") {
    ageGate.hidden = true;
    return;
  }

  ageConfirmBtn.addEventListener("click", () => {
    sessionStorage.setItem("narguisul_age_ok", "true");
    ageGate.hidden = true;
  });

  ageDenyBtn.addEventListener("click", () => {
    ageDenyMsg.hidden = false;
  });
}

// Filtering & Rendering Products
function getFilteredProducts() {
  const term = state.search.trim().toLowerCase();

  let list = PRODUCTS.filter((item) => {
    const matchCategory = state.category === "Todos" || item.category === state.category;
    const matchSearch =
      !term ||
      item.name.toLowerCase().includes(term) ||
      item.shortDesc.toLowerCase().includes(term) ||
      item.category.toLowerCase().includes(term);

    return matchCategory && matchSearch;
  });

  if (state.sort === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (state.sort === "name-asc") {
    list = [...list].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }

  return list;
}

function renderProducts() {
  const list = getFilteredProducts();
  productGrid.innerHTML = "";

  if (list.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  list.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.productId = product.id;
    card.innerHTML = `
      <div class="product-card__media">
        <span class="product-card__badge">${product.badge}</span>
        <img src="assets/products/${product.id}.jpg" alt="${product.name}" class="product-card__img product-card__img--primary" loading="lazy" />
        <img src="assets/products/${product.id}-2.jpg" alt="${product.name} — ângulo 2" class="product-card__img product-card__img--secondary" loading="lazy" />
        <div class="angle-switcher" aria-label="Ângulos do produto">
          <button class="angle-btn is-active" type="button" data-angle="0" aria-label="Ângulo 1">1</button>
          <button class="angle-btn" type="button" data-angle="1" aria-label="Ângulo 2">2</button>
        </div>
      </div>
      <div class="product-card__body">
        <span class="product-card__cat">${product.category}</span>
        <h3 class="product-card__title">${product.name}</h3>
        <p class="product-card__desc">${product.shortDesc}</p>
        <div class="product-card__footer">
          <strong class="product-card__price">${formatBRL(product.price)}</strong>
          <div class="product-card__actions">
            <button class="btn btn--ghost btn--sm" type="button" data-view="${product.id}">Detalhes</button>
            <button class="btn btn--primary btn--sm" type="button" data-open-qty="${product.id}">Adicionar</button>
          </div>
          <div class="qty-picker" hidden>
            <button class="qty-btn" type="button" data-picker-dec aria-label="Diminuir quantidade">-</button>
            <span class="qty-picker__val">1</span>
            <button class="qty-btn" type="button" data-picker-inc aria-label="Aumentar quantidade">+</button>
            <button class="btn btn--primary btn--sm" type="button" data-confirm-add="${product.id}">OK</button>
            <button class="qty-btn" type="button" data-cancel-qty aria-label="Cancelar">×</button>
          </div>
        </div>
      </div>
    `;
    productGrid.appendChild(card);
  });
}

function setActiveCategory(category) {
  state.category = category;
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.category === category);
  });
  document.querySelectorAll(".cat-card").forEach((card) => {
    card.classList.toggle("is-active", card.dataset.filter === category);
  });
  renderProducts();
}

function toggleCatMenu(forceOpen) {
  const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : catMenuPanel.hidden;
  catMenuPanel.hidden = !shouldOpen;
  catMenuToggleBtn.classList.toggle("is-open", shouldOpen);
  catMenuToggleBtn.setAttribute("aria-expanded", String(shouldOpen));
}

// Cart Logic
function addToCart(product, qty = 1) {
  const safeQty = Math.max(1, qty);
  const existing = state.cart.find((item) => item.id === product.id);
  if (existing) {
    existing.qty += safeQty;
  } else {
    state.cart.push({ ...product, qty: safeQty });
  }
  renderCart();
  const label = safeQty > 1 ? `${safeQty}x ${product.name}` : product.name;
  showToast(`${label} adicionado à sacola.`);
}

function updateCartQty(id, delta) {
  const item = state.cart.find((entry) => entry.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((entry) => entry.id !== id);
  }
  renderCart();
}

function renderCart() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCount.textContent = String(totalCount);
  cartSubtotal.textContent = formatBRL(subtotal);

  if (state.cart.length === 0) {
    cartItems.innerHTML = `<p style="color: var(--text-muted); text-align: center; margin-top: 2rem;">Sua sacola está vazia.</p>`;
    return;
  }

  cartItems.innerHTML = "";
  state.cart.forEach((item) => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item__info">
        <strong>${item.name}</strong>
        <span>${formatBRL(item.price * item.qty)}</span>
      </div>
      <div class="cart-item__qty">
        <button class="qty-btn" type="button" data-qty-dec="${item.id}" aria-label="Diminuir quantidade">-</button>
        <span>${item.qty}</span>
        <button class="qty-btn" type="button" data-qty-inc="${item.id}" aria-label="Aumentar quantidade">+</button>
      </div>
    `;
    cartItems.appendChild(row);
  });
}

function openCart() {
  cartOverlay.hidden = false;
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartOverlay.hidden = true;
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

// Product Quick-View Modal
function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  let modalQty = 1;

  modalBody.innerHTML = `
    <img id="modalMainImg" src="assets/products/${product.id}.jpg" alt="${product.name}" class="modal__img" />
    <div class="modal__thumbs" aria-label="Ângulos do produto">
      <button class="modal__thumb is-active" type="button" data-thumb="assets/products/${product.id}.jpg">
        <img src="assets/products/${product.id}.jpg" alt="${product.name} — ângulo 1" />
      </button>
      <button class="modal__thumb" type="button" data-thumb="assets/products/${product.id}-2.jpg">
        <img src="assets/products/${product.id}-2.jpg" alt="${product.name} — ângulo 2" />
      </button>
    </div>
    <span class="eyebrow">${product.category} • ${product.badge}</span>
    <h3 id="modalTitle">${product.name}</h3>
    <p class="modal__meta">${product.shortDesc}</p>
    <div class="modal__specs">
      <strong>Especificações:</strong><br />
      ${product.specs}
    </div>
    <div class="modal__footer">
      <strong class="product-card__price">${formatBRL(product.price)}</strong>
      <div class="modal__buy">
        <div class="qty-picker">
          <button class="qty-btn" type="button" id="modalQtyDec" aria-label="Diminuir quantidade">-</button>
          <span class="qty-picker__val" id="modalQtyVal">1</span>
          <button class="qty-btn" type="button" id="modalQtyInc" aria-label="Aumentar quantidade">+</button>
        </div>
        <button class="btn btn--primary" type="button" id="modalAddBtn">Adicionar à Sacola</button>
      </div>
    </div>
  `;

  const modalMainImg = document.getElementById("modalMainImg");
  modalBody.querySelectorAll(".modal__thumb").forEach((btn) => {
    btn.addEventListener("click", () => {
      modalMainImg.src = btn.dataset.thumb;
      modalBody.querySelectorAll(".modal__thumb").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
    });
  });

  const modalQtyVal = document.getElementById("modalQtyVal");
  document.getElementById("modalQtyDec").addEventListener("click", () => {
    modalQty = Math.max(1, modalQty - 1);
    modalQtyVal.textContent = String(modalQty);
  });
  document.getElementById("modalQtyInc").addEventListener("click", () => {
    modalQty += 1;
    modalQtyVal.textContent = String(modalQty);
  });

  document.getElementById("modalAddBtn").addEventListener("click", () => {
    addToCart(product, modalQty);
    closeProductModal();
  });

  productModal.hidden = false;
}

function closeProductModal() {
  productModal.hidden = true;
}

// Event Listeners
catMenuToggleBtn.addEventListener("click", () => {
  toggleCatMenu();
});

catMenuAllBtn.addEventListener("click", () => {
  setActiveCategory("Todos");
  toggleCatMenu(false);
});

filterTabs.addEventListener("click", (event) => {
  const btn = event.target.closest(".filter-tab");
  if (!btn) return;
  setActiveCategory(btn.dataset.category);
});

document.getElementById("categoriesGrid").addEventListener("click", (event) => {
  const card = event.target.closest(".cat-card");
  if (!card) return;
  setActiveCategory(card.dataset.filter);
  toggleCatMenu(false);
});

searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderProducts();
});

sortSelect.addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderProducts();
});

resetFiltersBtn.addEventListener("click", () => {
  state.search = "";
  searchInput.value = "";
  state.sort = "featured";
  sortSelect.value = "featured";
  setActiveCategory("Todos");
});

productGrid.addEventListener("click", (event) => {
  const angleBtn = event.target.closest("[data-angle]");
  if (angleBtn) {
    const card = angleBtn.closest(".product-card");
    const media = card.querySelector(".product-card__media");
    media.classList.toggle("is-alt", angleBtn.dataset.angle === "1");
    card.querySelectorAll(".angle-btn").forEach((b) => b.classList.remove("is-active"));
    angleBtn.classList.add("is-active");
    return;
  }

  const openQtyBtn = event.target.closest("[data-open-qty]");
  if (openQtyBtn) {
    const footer = openQtyBtn.closest(".product-card__footer");
    footer.querySelector(".product-card__actions").hidden = true;
    const picker = footer.querySelector(".qty-picker");
    picker.querySelector(".qty-picker__val").textContent = "1";
    picker.hidden = false;
    return;
  }

  const decBtn = event.target.closest("[data-picker-dec]");
  if (decBtn) {
    const valEl = decBtn.parentElement.querySelector(".qty-picker__val");
    const next = Math.max(1, Number(valEl.textContent) - 1);
    valEl.textContent = String(next);
    return;
  }

  const incBtn = event.target.closest("[data-picker-inc]");
  if (incBtn) {
    const valEl = incBtn.parentElement.querySelector(".qty-picker__val");
    valEl.textContent = String(Number(valEl.textContent) + 1);
    return;
  }

  const cancelBtn = event.target.closest("[data-cancel-qty]");
  if (cancelBtn) {
    const footer = cancelBtn.closest(".product-card__footer");
    footer.querySelector(".qty-picker").hidden = true;
    footer.querySelector(".product-card__actions").hidden = false;
    return;
  }

  const confirmBtn = event.target.closest("[data-confirm-add]");
  if (confirmBtn) {
    const product = PRODUCTS.find((p) => p.id === confirmBtn.dataset.confirmAdd);
    const footer = confirmBtn.closest(".product-card__footer");
    const qty = Number(footer.querySelector(".qty-picker__val").textContent) || 1;
    if (product) addToCart(product, qty);
    footer.querySelector(".qty-picker").hidden = true;
    footer.querySelector(".product-card__actions").hidden = false;
    return;
  }

  const viewBtn = event.target.closest("[data-view]");
  if (viewBtn) {
    openProductModal(viewBtn.dataset.view);
  }
});

addFeaturedKitBtn.addEventListener("click", () => {
  addToCart(FEATURED_KIT);
});

cartOpenBtn.addEventListener("click", openCart);
cartCloseBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

cartItems.addEventListener("click", (event) => {
  const dec = event.target.closest("[data-qty-dec]");
  if (dec) {
    updateCartQty(dec.dataset.qtyDec, -1);
    return;
  }
  const inc = event.target.closest("[data-qty-inc]");
  if (inc) {
    updateCartQty(inc.dataset.qtyInc, 1);
  }
});

checkoutDemoBtn.addEventListener("click", () => {
  if (state.cart.length === 0) {
    showToast("Sua sacola está vazia. Adicione itens para continuar.");
    return;
  }
  state.cart = [];
  renderCart();
  closeCart();
  showToast("Pedido registrado! Em breve a equipe entra em contato.");
});

modalCloseBtn.addEventListener("click", closeProductModal);
modalBackdrop.addEventListener("click", closeProductModal);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeCart();
    closeProductModal();
    toggleCatMenu(false);
  }
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("contactName").value.trim() || "Visitante";
  contactFeedback.textContent = `Valeu, ${name}! Sua mensagem foi enviada.`;
  contactFeedback.hidden = false;
  contactForm.reset();
});

menuToggleBtn.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
});

mainNav.addEventListener("click", (event) => {
  if (event.target.matches(".nav__link")) {
    mainNav.classList.remove("is-open");
    menuToggleBtn.setAttribute("aria-expanded", "false");
  }
});

function initHeroCarousel() {
  const carousel = document.getElementById("heroCarousel");
  const track = document.getElementById("heroCarouselTrack");
  const prevBtn = document.getElementById("carouselPrevBtn");
  const nextBtn = document.getElementById("carouselNextBtn");
  const dotsWrap = document.getElementById("heroCarouselDots");
  if (!carousel || !track) return;

  const slides = track.querySelectorAll(".carousel-slide");
  const dots = dotsWrap.querySelectorAll(".carousel-dot");
  let index = 0;
  let timer = null;

  function goToSlide(nextIndex) {
    index = (nextIndex + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === index));
  }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(() => goToSlide(index + 1), 4000);
  }

  function stopAuto() {
    clearInterval(timer);
  }

  prevBtn.addEventListener("click", () => {
    goToSlide(index - 1);
    startAuto();
  });

  nextBtn.addEventListener("click", () => {
    goToSlide(index + 1);
    startAuto();
  });

  dotsWrap.addEventListener("click", (event) => {
    const dot = event.target.closest("[data-slide]");
    if (!dot) return;
    goToSlide(Number(dot.dataset.slide));
    startAuto();
  });

  track.addEventListener("click", (event) => {
    const slide = event.target.closest("[data-product]");
    if (!slide) return;
    const productId = slide.dataset.product;

    state.search = "";
    searchInput.value = "";
    setActiveCategory("Todos");

    const targetCard = productGrid.querySelector(`[data-product-id="${productId}"]`);
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
      targetCard.classList.add("is-highlighted");
      setTimeout(() => targetCard.classList.remove("is-highlighted"), 1800);
    }
  });

  carousel.addEventListener("mouseenter", stopAuto);
  carousel.addEventListener("mouseleave", startAuto);

  startAuto();
}

// Init
initAgeGate();
initHeroCarousel();
renderProducts();
renderCart();
