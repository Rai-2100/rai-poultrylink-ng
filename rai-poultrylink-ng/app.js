let allListings = [];

function renderListings(listings) {
  const grid = document.getElementById("listingGrid");
  const empty = document.getElementById("emptyState");

  if (!listings.length) {
    grid.innerHTML = "";
    empty.classList.add("show");
    return;
  }
  empty.classList.remove("show");

  grid.innerHTML = listings.map(item => {
    const cat = categoryMeta(item.category);
    const msg = `Hi, I saw your "${item.title}" listing on NaijaPoultry Market. Is it still available?`;
    const wa = whatsappLink(item.phone || "", msg);
    return `
      <article class="tag-card">
        <div class="tag-top">
          <span class="tag-category">${cat.icon} ${cat.label}</span>
        </div>
        <h3 class="tag-title">${escapeHtml(item.title)}</h3>
        <div class="tag-price">${formatNaira(item.price)}<span class="unit">/ ${escapeHtml(item.unit || "unit")}</span></div>
        <div class="tag-meta">
          <span>📍 ${escapeHtml(item.state || "—")}</span>
          <span>📦 Qty: ${escapeHtml(String(item.quantity ?? "—"))}</span>
        </div>
        ${item.description ? `<p class="tag-desc">${escapeHtml(item.description)}</p>` : ""}
        <div class="tag-actions">
          <a class="btn btn-primary" href="${wa}" target="_blank" rel="noopener">WhatsApp Seller</a>
          <a class="btn btn-outline" href="tel:${escapeHtml(item.phone || "")}">Call</a>
        </div>
      </article>
    `;
  }).join("");
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function applyFilters() {
  const cat = document.getElementById("filterCategory").value;
  const state = document.getElementById("filterState").value;
  const q = document.getElementById("filterSearch").value.trim().toLowerCase();

  const filtered = allListings.filter(item => {
    if (cat && item.category !== cat) return false;
    if (state && item.state !== state) return false;
    if (q && !(`${item.title} ${item.description || ""}`.toLowerCase().includes(q))) return false;
    return true;
  });
  renderListings(filtered);
}

function loadListings() {
  db.collection("listings")
    .orderBy("createdAt", "desc")
    .limit(100)
    .get()
    .then(snapshot => {
      allListings = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      applyFilters();
    })
    .catch(err => {
      console.error("Error loading listings:", err);
      document.getElementById("listingGrid").innerHTML = "";
      const empty = document.getElementById("emptyState");
      empty.classList.add("show");
      empty.querySelector("h3").textContent = "Couldn't load listings";
      empty.querySelector("p").textContent = "Check that your Firebase config in js/firebase-config.js is set up correctly.";
    });
}

document.addEventListener("DOMContentLoaded", () => {
  populateSelect(document.getElementById("filterCategory"), CATEGORIES, "All categories");
  populateSelect(document.getElementById("filterState"), NIGERIAN_STATES, "All states");

  document.getElementById("filterCategory").addEventListener("change", applyFilters);
  document.getElementById("filterState").addEventListener("change", applyFilters);
  document.getElementById("filterSearch").addEventListener("input", applyFilters);

  loadListings();
});
