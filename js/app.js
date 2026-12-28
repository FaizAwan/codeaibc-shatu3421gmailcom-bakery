/* Meethi Bakery — demo data + interactivity. Saara data sample hai. */

// ---------- Sample menu data (demo) ----------
const MENU = [
  { name: "Chocolate Truffle Cake", price: 2800, cat: "cakes", desc: "Rich chocolate ganache ke saath — 1 pound se." },
  { name: "Vanilla Fresh Cream Cake", price: 1500, cat: "cakes", desc: "Halki aur taaza vanilla cream, 1 pound." },
  { name: "Red Velvet Cake", price: 3200, cat: "cakes", desc: "Cream cheese frosting ke saath, 1 pound." },
  { name: "Zeera Biscuits", price: 700, cat: "biscuits", desc: "Crispy zeera biscuits — per dozen." },
  { name: "Butter Cookies", price: 900, cat: "biscuits", desc: "Melt-in-mouth butter cookies — per dozen." },
  { name: "Chocolate Chip Biscuits", price: 850, cat: "biscuits", desc: "Chocolate chips ke saath — per dozen." },
  { name: "Milk Bread (Large)", price: 250, cat: "bread", desc: "Soft white bread, roz subah taaza." },
  { name: "Bun (Sweet)", price: 60, cat: "bread", desc: "Naram meetha bun — per piece." },
  { name: "Burger Buns (Pack of 6)", price: 180, cat: "bread", desc: "Burger ke liye fresh buns." },
  { name: "Samosa", price: 50, cat: "namkeen", desc: "Aloo wala crispy samosa — per piece." },
  { name: "Chicken Patty", price: 90, cat: "namkeen", desc: "Spicy chicken filling — per piece." },
  { name: "Veg Patty", price: 70, cat: "namkeen", desc: "Sabzi wala patty — per piece." }
];

// ---------- Birthday cake gallery (demo) ----------
const GALLERY = [
  { name: "Rainbow Birthday Cake", price: 3500, tone: "rainbow" },
  { name: "Chocolate Drip Cake", price: 4200, tone: "drip" },
  { name: "Flower Cream Cake", price: 3000, tone: "flower" },
  { name: "Unicorn Cake", price: 5500, tone: "unicorn" },
  { name: "Chocolate Fudge Cake", price: 2800, tone: "fudge" },
  { name: "Photo Print Cake", price: 4800, tone: "photo" }
];

// ---------- FAQ (demo) ----------
const FAQ = [
  {
    q: "Order kitne din pehle karna chahiye?",
    a: "Normal cakes ke liye 1 din pehle, custom ya bade cakes (3+ pounds, photo print, unicorn) ke liye 2–3 din pehle order karein."
  },
  {
    q: "Delivery charges kitne hain?",
    a: "Sheher ke andar delivery Rs 200 hai. Rs 5,000 se upar ke order par delivery free hai (demo policy)."
  },
  {
    q: "Kya cake par naam likh sakte hain?",
    a: "Ji haan! Order form me 'Haan' select karein — icing par naam likhne ka charge Rs 100 hai."
  },
  {
    q: "Payment ka tareeqa kya hai?",
    a: "Pickup par cash, delivery par cash on delivery. Demo website hai — online payment available nahi."
  }
];

// ---------- Helpers ----------
const fmtPKR = (n) => "Rs " + n.toLocaleString("en-PK");
const $ = (sel) => document.querySelector(sel);

function showToast(msg) {
  const toast = $("#toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove("show"), 3500);
}

// ---------- Mobile nav ----------
const navToggle = $("#navToggle");
const siteNav = $("#siteNav");
navToggle.addEventListener("click", () => {
  const open = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});
siteNav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  })
);

// ---------- Menu render + filter ----------
function renderMenu(cat) {
  const grid = $("#menuGrid");
  const items = cat === "all" ? MENU : MENU.filter((m) => m.cat === cat);
  $("#menuEmpty").hidden = items.length > 0;
  grid.innerHTML = "";
  items.forEach((m) => {
    const li = document.createElement("li");
    li.className = "menu-item";
    const head = document.createElement("div");
    head.className = "menu-item-head";
    const h3 = document.createElement("h3");
    h3.textContent = m.name;
    const price = document.createElement("span");
    price.className = "menu-price";
    price.textContent = fmtPKR(m.price);
    head.append(h3, price);
    const p = document.createElement("p");
    p.textContent = m.desc;
    const tag = document.createElement("span");
    tag.className = "menu-tag";
    tag.textContent = m.cat;
    li.append(head, p, tag);
    grid.appendChild(li);
  });
}

$("#menuFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll("#menuFilters .chip").forEach((c) => {
    c.classList.toggle("is-active", c === btn);
    c.setAttribute("aria-pressed", String(c === btn));
  });
  renderMenu(btn.dataset.cat);
});

// ---------- Gallery render ----------
function renderGallery() {
  const grid = $("#galleryGrid");
  GALLERY.forEach((c) => {
    const card = document.createElement("article");
    card.className = "gallery-card";
    const ph = document.createElement("div");
    ph.className = "ph";
    ph.setAttribute("role", "img");
    ph.setAttribute("aria-label", c.name + " — demo image, apni photo lagayein");
    const span = document.createElement("span");
    span.textContent = "Demo photo — " + c.name;
    ph.appendChild(span);
    const body = document.createElement("div");
    body.className = "gallery-card-body";
    const h3 = document.createElement("h3");
    h3.textContent = c.name;
    const price = document.createElement("span");
    price.className = "menu-price";
    price.textContent = fmtPKR(c.price);
    body.append(h3, price);
    card.append(ph, body);
    grid.appendChild(card);
  });
}

// ---------- FAQ render ----------
function renderFaq() {
  const list = $("#faqList");
  FAQ.forEach((f) => {
    const item = document.createElement("div");
    item.className = "faq-item";
    const btn = document.createElement("button");
    btn.className = "faq-q";
    btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = '<span></span><span class="faq-icon" aria-hidden="true">+</span>';
    btn.querySelector("span").textContent = f.q;
    const ans = document.createElement("div");
    ans.className = "faq-a";
    ans.hidden = true;
    ans.textContent = f.a;
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      ans.hidden = open;
    });
    item.append(btn, ans);
    list.appendChild(item);
  });
}

// ---------- Order form: live total ----------
const SIZE_PRICE = { "1": 1500, "2": 2800, "3": 4000, "5": 6500 };
const FLAVOUR_PRICE = { chocolate: 300, vanilla: 0, redvelvet: 500, coffee: 400 };
const NAME_PRICE = 100;
const DELIVERY_PRICE = 200;

function calcTotal() {
  const size = $("#cakeSize").value;
  const flavour = $("#cakeFlavour").value;
  const writeName = document.querySelector('input[name="writeName"]:checked').value === "yes";
  const mode = document.querySelector('input[name="orderMode"]:checked').value;

  let total = 0;
  const lines = [];
  if (size) {
    const p = SIZE_PRICE[size];
    total += p;
    lines.push(["Cake (" + size + " pound)", p]);
  }
  if (flavour) {
    const p = FLAVOUR_PRICE[flavour];
    total += p;
    lines.push(["Flavour: " + flavour, p]);
  }
  if (writeName) {
    total += NAME_PRICE;
    lines.push(["Naam likhna (icing par)", NAME_PRICE]);
  }
  if (mode === "delivery") {
    total += DELIVERY_PRICE;
    lines.push(["Delivery charges", DELIVERY_PRICE]);
  }

  const list = $("#summaryList");
  list.innerHTML = "";
  if (lines.length === 0) {
    const li = document.createElement("li");
    li.className = "summary-empty";
    li.textContent = "Size aur flavour chunein — total yahan dikhega.";
    list.appendChild(li);
  } else {
    lines.forEach(([label, p]) => {
      const li = document.createElement("li");
      const l = document.createElement("span");
      l.textContent = label;
      const r = document.createElement("span");
      r.textContent = fmtPKR(p);
      li.append(l, r);
      list.appendChild(li);
    });
  }
  $("#totalPrice").textContent = fmtPKR(total);
}

["#cakeSize", "#cakeFlavour"].forEach((sel) => $(sel).addEventListener("change", calcTotal));
document.querySelectorAll('input[name="writeName"], input[name="orderMode"]').forEach((r) =>
  r.addEventListener("change", calcTotal)
);

// Naam field sirf tab zaroori jab "Haan" select ho
document.querySelectorAll('input[name="writeName"]').forEach((r) =>
  r.addEventListener("change", () => {
    $("#cakeName").required = document.querySelector('input[name="writeName"]:checked').value === "yes";
  })
);

// ---------- Order form submit (demo only) ----------
$("#orderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const err = $("#formError");
  err.hidden = true;

  const size = $("#cakeSize").value;
  const flavour = $("#cakeFlavour").value;
  const date = $("#cakeDate").value;
  const name = $("#custName").value.trim();
  const phone = $("#custPhone").value.trim();
  const writeName = document.querySelector('input[name="writeName"]:checked').value === "yes";
  const cakeName = $("#cakeName").value.trim();

  if (!size || !flavour || !date || !name || !phone) {
    err.textContent = "Mehrbani karke saare zaroori fields bharein (size, flavour, date, naam, phone).";
    err.hidden = false;
    return;
  }
  if (writeName && !cakeName) {
    err.textContent = "Aap ne 'Haan' select kiya hai — cake par likhne wala naam bhi likhein.";
    err.hidden = false;
    return;
  }
  if (!/^0?3\d{2}[- ]?\d{7}$/.test(phone.replace(/-/g, ""))) {
    err.textContent = "Phone number theek nahi lag raha — jaise 0300-1234567.";
    err.hidden = false;
    return;
  }

  showToast("Shukriya " + name + "! Ye demo order hai — asli booking ke liye call ya WhatsApp karein.");
  e.target.reset();
  calcTotal();
});

// ---------- Init ----------
renderMenu("all");
renderGallery();
renderFaq();
calcTotal();
$("#year").textContent = new Date().getFullYear();

// Date input: aaj se pehle ki date na chale
$("#cakeDate").min = new Date().toISOString().split("T")[0];