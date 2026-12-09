(() => {
  "use strict";
  const grid = document.getElementById("accessoriesGrid");
  const empty = document.getElementById("accessoriesEmpty");
  const search = document.getElementById("accessorySearch");
  const filters = document.querySelectorAll("[data-acc-filter]");
  let items = [], active = "all", query = "";

  const esc = (v = "") => String(v).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
  const waLink = item => "https://wa.me/?text=" + encodeURIComponent(
    `Hello Everest Car Accessories, I would like to enquire about: ${item.name} (${item.category}).`
  );

  function render() {
    if (!grid) return;
    const shown = items.filter(p =>
      (active === "all" || p.category === active) &&
      (!query || `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(query))
    );
    if (shown.length === 0) {
      grid.innerHTML = "";
      if (empty) empty.classList.remove("d-none");
      return;
    }
    if (empty) empty.classList.add("d-none");
    grid.innerHTML = shown.map(p => `
      <div class="col-sm-6 col-lg-3">
        <article class="accessory-card">
          <div class="accessory-thumb">
            <span class="accessory-cat-badge">${esc(p.category)}</span>
            ${p.image ? `<img loading="lazy" src="${esc(p.image)}" alt="${esc(p.name)}" />` : ""}
          </div>
          <div class="accessory-body">
            <h3 class="accessory-title">${esc(p.name)}</h3>
            <p class="accessory-desc">${esc(p.description || "Genuine quality automotive accessory.")}</p>
            <div class="d-flex align-items-center justify-content-between gap-2 pt-2 border-top border-secondary border-opacity-25">
              <span class="accessory-price">${esc(p.price || "Enquire for Price")}</span>
              <a href="${waLink(p)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-success py-1 px-2" title="Enquire on WhatsApp">
                <i class="bi bi-whatsapp"></i>
              </a>
            </div>
          </div>
        </article>
      </div>`).join("");
  }

  filters.forEach(btn => btn.addEventListener("click", () => {
    active = btn.dataset.accFilter || "all";
    filters.forEach(b => b.classList.toggle("active", b === btn));
    render();
  }));
  if (search) search.addEventListener("input", () => { query = search.value.trim().toLowerCase(); render(); });

  fetch("/api/accessories/").then(r => {
    if (!r.ok) throw new Error("Could not load products");
    return r.json();
  }).then(data => { items = data.items || []; render(); })
    .catch(() => { if (grid) grid.innerHTML = '<p class="text-secondary">Products are temporarily unavailable.</p>'; });
})();