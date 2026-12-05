const $ = s => document.querySelector(s);
const money = n => "$" + n.toFixed(2);
const art = p => p.image ? `<img src="${p.image}" alt="${p.name}">` : `<span aria-hidden="true">${COLLECTIONS[p.collection].icon}</span>`;
let filter = "all", cart = {};
try {
  const saved = JSON.parse(localStorage.getItem("creepCartOccult")) || {};
  for (const id in saved) if (PRODUCTS.some(p => p.id == id)) cart[id] = saved[id];
} catch (e) {}

function renderChips() {
  const all = [["all", "Everything"], ...Object.entries(COLLECTIONS).map(([k, c]) => [k, c.name])];
  $("#chips").innerHTML = all.map(([k, n]) => `<button data-filter="${k}" aria-pressed="${k === filter}">${n}</button>`).join("");
}
function renderGrid() {
  const q = $("#search").value.trim().toLowerCase(), sort = $("#sort").value;
  const list = PRODUCTS.filter(p => (filter === "all" || p.collection === filter) && (p.name + " " + p.text).toLowerCase().includes(q));
  if (sort !== "featured") list.sort((a, b) => sort === "low" ? a.price - b.price : b.price - a.price);
  $("#grid").innerHTML = list.map(p => `<article class="card">
    <button class="art" data-view="${p.id}" aria-label="View ${p.name}">${art(p)}</button>
    <h3>${p.name}</h3><p class="price">${money(p.price)}</p>
    <button class="btn" data-add="${p.id}">Add to cart</button></article>`).join("") || "<p>The cabinet gives no answer. Try another search.</p>";
}
function renderCart() {
  const items = Object.entries(cart).map(([id, qty]) => ({ ...PRODUCTS.find(p => p.id == id), qty }));
  $("#cartCount").textContent = items.reduce((n, i) => n + i.qty, 0);
  $("#subtotal").textContent = money(items.reduce((n, i) => n + i.qty * i.price, 0));
  $("#cartItems").innerHTML = items.map(i => `<li class="row"><span>${i.name}<br><small>${money(i.price)}</small></span>
    <span class="qty"><button data-dec="${i.id}" aria-label="Remove one ${i.name}">−</button> ${i.qty}
    <button data-add="${i.id}" aria-label="Add one ${i.name}">+</button></span></li>`).join("") || "<li>Your cart is empty.</li>";
  try { localStorage.setItem("creepCartOccult", JSON.stringify(cart)); } catch (e) {}
}
function showProduct(id) {
  const p = PRODUCTS.find(x => x.id == id);
  $("#product").innerHTML = `<div class="art">${art(p)}</div><h2>${p.name}</h2><p>${p.text}</p><p class="price">${money(p.price)}</p>
    <div class="row"><button class="btn" data-add="${p.id}">Add to cart</button><button class="btn ghost" data-close>Close</button></div>`;
  $("#product").showModal();
}

document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if (d.filter) { filter = d.filter; renderChips(); renderGrid(); }
  if (d.tile) { filter = d.tile; renderChips(); renderGrid(); $("#shop").scrollIntoView(); }
  if (d.view) showProduct(d.view);
  if (d.add) { cart[d.add] = (cart[d.add] || 0) + 1; renderCart(); if (b.closest("#product")) $("#product").close(); }
  if (d.dec) { if (--cart[d.dec] <= 0) delete cart[d.dec]; renderCart(); }
  if ("close" in d) b.closest("dialog").close();
  if (b.id === "cartOpen") $("#cart").showModal();
});
$("#search").addEventListener("input", renderGrid);
$("#sort").addEventListener("change", renderGrid);
$("#tiles").innerHTML = Object.entries(COLLECTIONS).map(([k, c]) => `<button class="tile" data-tile="${k}"><span class="icon" aria-hidden="true">${c.icon}</span>${c.name}</button>`).join("");
renderChips(); renderGrid(); renderCart();
