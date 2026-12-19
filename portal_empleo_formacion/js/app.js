
import { SECCIONES_PRINCIPALES } from "./data.js";

const FAV_KEY = "portal_empleo_favs_v1";

const state = {
  section: "empleo",
  zone: "ALL",
  search: "",
  onlyFavorites: false,
  favorites: new Set(loadFavorites())
};

const els = {
  searchInput: document.getElementById("searchInput"),
  filterZone: document.getElementById("filterZone"),
  toggleFavoritesBtn: document.getElementById("toggleFavoritesBtn"),
  favCount: document.getElementById("favCount"),
  totalEmpleo: document.getElementById("totalEmpleo"),
  totalCursos: document.getElementById("totalCursos"),
  tabButtons: [...document.querySelectorAll(".main-tab-btn")],
  sidebarTitleBtn: document.getElementById("sidebarTitleBtn"),
  sidebarSectionTitle: document.getElementById("sidebarSectionTitle"),
  zoneNavList: document.getElementById("zoneNavList"),
  dashboardGrid: document.getElementById("dashboardGrid")
};

function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAV_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(FAV_KEY, JSON.stringify([...state.favorites]));
  } catch {}
}

function countSection(key) {
  return (SECCIONES_PRINCIPALES[key]?.bloques || []).reduce(
    (sum, b) => sum + b.items.length,
    0
  );
}

function itemMatches(item, zona) {
  if (state.onlyFavorites && !state.favorites.has(item.id)) return false;
  const q = state.search.trim().toLowerCase();
  if (!q) return true;
  return [item.titulo, item.entidad, item.descripcion, item.tag, zona]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
    .includes(q);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderHeaderStats() {
  els.totalEmpleo.textContent = countSection("empleo");
  els.totalCursos.textContent = countSection("cursos");
  els.favCount.textContent = state.favorites.size;

  els.tabButtons.forEach((btn) => {
    const active = btn.dataset.section === state.section;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
}

function renderSidebar() {
  const sec = SECCIONES_PRINCIPALES[state.section];
  els.sidebarSectionTitle.textContent = sec.titulo;

  els.zoneNavList.innerHTML = sec.bloques
    .map((bloque) => {
      const active = state.zone === bloque.zona;
      return `
        <li>
          <button
            type="button"
            class="zone-item-btn ${active ? "active" : ""}"
            data-zone="${escapeHtml(bloque.zona)}"
          >
            <span class="zone-badge">${bloque.items.length}</span>
            <span>${escapeHtml(bloque.zona)}</span>
          </button>
        </li>
      `;
    })
    .join("");
}

function renderCard(item, zona) {
  const isFav = state.favorites.has(item.id);
  return `
    <article class="oferta-card">
      <div class="oferta-top">
        <h3 class="oferta-titulo">
          <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(item.titulo)}
          </a>
        </h3>
        <button
          type="button"
          class="fav-btn ${isFav ? "active" : ""}"
          data-fav="${escapeHtml(item.id)}"
          aria-label="Favorito"
          aria-pressed="${isFav}"
        >★</button>
      </div>
      <div class="oferta-sub">
        <span class="oferta-zona">${escapeHtml(zona)}</span>
        <span class="oferta-entidad">${escapeHtml(item.entidad || "")}</span>
      </div>
      <p class="oferta-desc">${escapeHtml(item.descripcion || "")}</p>
    </article>
  `;
}

function renderMain() {
  const sec = SECCIONES_PRINCIPALES[state.section];
  const bloques = sec.bloques
    .filter((b) => state.zone === "ALL" || b.zona === state.zone)
    .map((b) => ({ ...b, items: b.items.filter((item) => itemMatches(item, b.zona)) }))
    .filter((b) => b.items.length > 0);

  if (!bloques.length) {
    els.dashboardGrid.innerHTML = `<div class="empty-state">No hay resultados con los filtros actuales.</div>`;
    return;
  }

  els.dashboardGrid.innerHTML = bloques
    .map(
      (b) => `
        <section class="zona-section">
          <div class="zona-heading">
            <h2>${escapeHtml(b.zona)}</h2>
            <span>${b.items.length} ${b.items.length === 1 ? "enlace" : "enlaces"}</span>
          </div>
          <div class="cards-stack">
            ${b.items.map((item) => renderCard(item, b.zona)).join("")}
          </div>
        </section>
      `
    )
    .join("");
}

function renderAll() {
  renderHeaderStats();
  renderSidebar();
  renderMain();
}

els.tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.section = btn.dataset.section;
    state.zone = "ALL";
    els.filterZone.value = "ALL";
    renderAll();
  });
});

els.sidebarTitleBtn.addEventListener("click", () => {
  state.zone = "ALL";
  els.filterZone.value = "ALL";
  renderSidebar();
  renderMain();
});

els.zoneNavList.addEventListener("click", (e) => {
  const btn = e.target.closest(".zone-item-btn");
  if (!btn) return;
  const z = btn.dataset.zone;
  state.zone = state.zone === z ? "ALL" : z;
  els.filterZone.value = state.zone;
  renderSidebar();
  renderMain();
});

els.filterZone.addEventListener("change", (e) => {
  state.zone = e.target.value;
  renderSidebar();
  renderMain();
});

els.searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderMain();
});

els.toggleFavoritesBtn.addEventListener("click", () => {
  state.onlyFavorites = !state.onlyFavorites;
  els.toggleFavoritesBtn.classList.toggle("active", state.onlyFavorites);
  renderMain();
});

els.dashboardGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".fav-btn");
  if (!btn) return;
  const id = btn.dataset.fav;
  state.favorites.has(id) ? state.favorites.delete(id) : state.favorites.add(id);
  saveFavorites();
  renderHeaderStats();
  renderMain();
});

renderAll();