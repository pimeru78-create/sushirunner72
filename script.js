// ====== НАСТРОЙКИ ======
const CONFIG = {
  maxPhone: "79504858786",
  maxChatUrl: "https://max.ru/u/f9LHodD0cOIyV6_WqtaiJGiMDx-qXwkSMbn7ebMdlMWl2eGzOk8WztJqZN0"
};

// ====== ЗОНА ДОСТАВКИ (МЕТКИ НА КАРТЕ) ======
const DELIVERY_POINTS = [
  { name: "д. Падерина", lat: 57.0826, lng: 65.4453 },
  { name: "Слобода", lat: 57.1206, lng: 65.4946 },
  { name: "Ново Комарово", lat: 57.0946, lng: 65.5090 }
];

// ====== СОСТОЯНИЕ КОРЗИНЫ ======
const cart = {}; // id -> { item, qty }

function findItemById(id) {
  for (const cat of MENU) {
    const found = cat.items.find(i => i.id === id);
    if (found) return found;
  }
  return null;
}

function addToCart(id) {
  const item = findItemById(id);
  if (!cart[id]) cart[id] = { item, qty: 0 };
  cart[id].qty += 1;
  renderCart();
  renderMenu();
}

function changeQty(id, delta) {
  if (!cart[id]) return;
  cart[id].qty += delta;
  if (cart[id].qty <= 0) delete cart[id];
  renderCart();
  renderMenu();
}

function cartTotal() {
  return Object.values(cart).reduce((sum, e) => sum + e.item.price * e.qty, 0);
}

function cartCount() {
  return Object.values(cart).reduce((sum, e) => sum + e.qty, 0);
}

// ====== РЕНДЕР МЕНЮ ======
function renderMenu() {
  const menuEl = document.getElementById("menu");
  const navEl = document.getElementById("categoryNav");
  menuEl.innerHTML = "";
  navEl.innerHTML = "";

  MENU.forEach((cat, idx) => {
    const anchorId = "cat-" + idx;

    const navLink = document.createElement("a");
    navLink.href = "#" + anchorId;
    navLink.textContent = cat.category;
    navEl.appendChild(navLink);

    const section = document.createElement("section");
    section.className = "menu-category";
    section.id = anchorId;

    const h2 = document.createElement("h2");
    h2.textContent = cat.category;
    section.appendChild(h2);

    const grid = document.createElement("div");
    grid.className = "menu-grid";

    cat.items.forEach(item => {
      const card = document.createElement("div");
      card.className = "dish-card";

      const qty = cart[item.id] ? cart[item.id].qty : 0;
      const controlHtml = qty > 0
        ? `<div class="qty-control">
             <button data-action="dec" data-id="${item.id}">−</button>
             <span>${qty}</span>
             <button data-action="inc" data-id="${item.id}">+</button>
           </div>`
        : `<button class="add-btn" data-action="add" data-id="${item.id}">Добавить</button>`;

      const photoHtml = item.img
        ? `<img src="${item.img}" alt="${item.name}" loading="lazy" class="zoomable" data-action="zoom" data-id="${item.id}">`
        : item.emoji;

      card.innerHTML = `
        <div class="dish-photo" style="background:${item.color || "#f3ede4"}">${photoHtml}</div>
        <div class="dish-body">
          <div class="dish-name">${item.name}</div>
          <div class="dish-weight">${item.weight}</div>
          <div class="dish-desc">${item.desc || ""}</div>
          <div class="dish-footer">
            <div class="dish-price">${item.price} ₽</div>
            ${controlHtml}
          </div>
        </div>
      `;
      grid.appendChild(card);
    });

    section.appendChild(grid);
    menuEl.appendChild(section);
  });

  menuEl.querySelectorAll("[data-action]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const action = btn.dataset.action;
      if (action === "add" || action === "inc") addToCart(id);
      if (action === "dec") changeQty(id, -1);
      if (action === "zoom") openLightbox(id);
    });
  });
}

// ====== ЛАЙТБОКС (УВЕЛИЧЕНИЕ ФОТО) ======
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");

function openLightbox(id) {
  const item = findItemById(id);
  if (!item || !item.img) return;
  lightboxImg.src = item.img;
  lightboxImg.alt = item.name;
  lightboxCaption.textContent = item.desc ? `${item.name} — ${item.desc}` : item.name;
  lightbox.classList.add("open");
}

function closeLightbox() {
  lightbox.classList.remove("open");
}

lightbox.addEventListener("click", closeLightbox);
document.getElementById("lightboxClose").addEventListener("click", (e) => {
  e.stopPropagation();
  closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

// ====== РЕНДЕР КОРЗИНЫ ======
function renderCart() {
  const itemsEl = document.getElementById("cartItems");
  const emptyEl = document.getElementById("cartEmpty");
  const summaryEl = document.getElementById("cartSummary");
  const totalEl = document.getElementById("cartTotal");
  const countEl = document.getElementById("cartCount");
  const mobileBtn = document.getElementById("mobileCartBtn");
  const mobileTotal = document.getElementById("mobileCartTotal");

  const entries = Object.values(cart);
  itemsEl.innerHTML = "";

  if (entries.length === 0) {
    emptyEl.style.display = "block";
    summaryEl.style.display = "none";
  } else {
    emptyEl.style.display = "none";
    summaryEl.style.display = "block";
    entries.forEach(({ item, qty }) => {
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <img class="cart-item__emoji" src="${item.img}" alt="${item.name}">
        <div class="cart-item__info">
          <div class="cart-item__name">${item.name} × ${qty}</div>
          <div class="cart-item__price">${item.price * qty} ₽</div>
        </div>
        <button class="cart-item__remove" data-id="${item.id}">Убрать</button>
      `;
      itemsEl.appendChild(row);
    });
    itemsEl.querySelectorAll(".cart-item__remove").forEach(btn => {
      btn.addEventListener("click", () => {
        delete cart[btn.dataset.id];
        renderCart();
        renderMenu();
      });
    });
  }

  const total = cartTotal();
  totalEl.textContent = total + " ₽";
  countEl.textContent = cartCount();
  mobileTotal.textContent = total + " ₽";
  mobileBtn.classList.toggle("visible", cartCount() > 0);
}

// ====== ОТКРЫТИЕ / ЗАКРЫТИЕ КОРЗИНЫ ======
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}
function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

document.getElementById("cartOpenBtn").addEventListener("click", openCart);
document.getElementById("mobileCartBtn").addEventListener("click", openCart);
document.getElementById("cartCloseBtn").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// ====== ДОСТАВКА / САМОВЫВОЗ ======
const addressLabel = document.getElementById("addressLabel");
const addressInput = addressLabel.querySelector("input");
document.querySelectorAll('input[name="delivery"]').forEach(radio => {
  radio.addEventListener("change", (e) => {
    if (e.target.value === "pickup") {
      addressLabel.style.display = "none";
      addressInput.required = false;
    } else {
      addressLabel.style.display = "flex";
      addressInput.required = true;
    }
  });
});

// ====== ФОРМИРОВАНИЕ ТЕКСТА ЗАКАЗА ======
function buildOrderText() {
  const form = document.getElementById("orderForm");
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const deliveryType = form.delivery.value;
  const address = form.address.value.trim();
  const comment = form.comment.value.trim();
  const payment = form.payment.value;

  let text = "Новый заказ с сайта Суши Раннер\n\n";
  Object.values(cart).forEach(({ item, qty }) => {
    text += `• ${item.name} × ${qty} — ${item.price * qty} ₽\n`;
  });
  text += `\nИтого: ${cartTotal()} ₽\n\n`;
  text += `Имя: ${name}\n`;
  text += `Телефон: ${phone}\n`;
  text += deliveryType === "delivery" ? `Доставка по адресу: ${address}\n` : `Самовывоз\n`;
  text += `Оплата: ${payment === "card" ? "картой" : "наличными"}\n`;
  if (comment) text += `Комментарий: ${comment}\n`;

  return text;
}

function validateForm() {
  const form = document.getElementById("orderForm");
  if (!form.checkValidity()) {
    form.reportValidity();
    return false;
  }
  if (cartCount() === 0) {
    alert("Корзина пуста — добавьте блюда из меню");
    return false;
  }
  return true;
}

document.querySelectorAll(".send-btn[data-channel]").forEach(btn => {
  btn.addEventListener("click", () => {
    if (!validateForm()) return;
    const text = buildOrderText();

    navigator.clipboard.writeText(text).then(() => {
      alert("Текст заказа скопирован. Сейчас откроется чат с нами в MAX — вставьте текст и отправьте его.");
    }).catch(() => {
      alert("Не удалось скопировать автоматически. Текст заказа:\n\n" + text + "\n\nСейчас откроется чат с нами в MAX — вставьте текст вручную.");
    }).finally(() => {
      window.location.href = CONFIG.maxChatUrl;
    });
  });
});

// ====== ЗАКАЗ ПО ЗВОНКУ ======
function buildCallSummary() {
  let text = "Хочу заказать:\n";
  Object.values(cart).forEach(({ item, qty }) => {
    text += `• ${item.name} × ${qty} — ${item.price * qty} ₽\n`;
  });
  text += `\nИтого: ${cartTotal()} ₽`;
  return text;
}

document.getElementById("callOrderBtn").addEventListener("click", (e) => {
  if (cartCount() === 0) {
    e.preventDefault();
    alert("Корзина пуста — добавьте блюда из меню, чтобы продиктовать заказ по телефону");
    return;
  }
  navigator.clipboard.writeText(buildCallSummary()).catch(() => {});
});

// ====== КАРТА ЗОНЫ ДОСТАВКИ ======
function initDeliveryMap() {
  const mapEl = document.getElementById("deliveryMap");
  if (!mapEl) return;

  if (typeof L === "undefined") {
    // библиотека карты не загрузилась — показываем хотя бы направления доставки
    const fallback = document.createElement("div");
    fallback.className = "delivery-map__fallback";
    fallback.textContent = "Доставка: " + DELIVERY_POINTS.map(p => p.name).join(", ") + ", по Тюменскому району";
    mapEl.appendChild(fallback);
    return;
  }

  const map = L.map(mapEl, {
    scrollWheelZoom: false, // колесо мыши листает страницу, а не карту
    dragging: !window.matchMedia("(pointer: coarse)").matches // на телефоне карта не перехватывает свайп
  });
  map.zoomControl.setPosition("topright");

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
  }).addTo(map);

  DELIVERY_POINTS.forEach(point => {
    L.marker([point.lat, point.lng], {
      interactive: false,
      icon: L.divIcon({
        className: "map-pin-wrap",
        html: `<span class="map-pin"></span><span class="map-pin__label">${point.name}</span>`,
        iconSize: [26, 26],
        iconAnchor: [13, 31] // остриё метки стоит точно на точке
      })
    }).addTo(map);
  });

  map.fitBounds(L.latLngBounds(DELIVERY_POINTS.map(p => [p.lat, p.lng])), { padding: [56, 56] });
}

// ====== ВЫСОТА ШАПКИ (ОТ НЕЁ ЛИПНЕТ НАВИГАЦИЯ КАТЕГОРИЙ) ======
const headerEl = document.querySelector(".header");
function syncHeaderHeight() {
  document.documentElement.style.setProperty("--header-h", headerEl.offsetHeight + "px");
}
if ("ResizeObserver" in window) new ResizeObserver(syncHeaderHeight).observe(headerEl);
window.addEventListener("resize", syncHeaderHeight);

// ====== СТАРТ ======
renderMenu();
renderCart();
initDeliveryMap();
syncHeaderHeight();
