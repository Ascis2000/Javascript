
import { SECCIONES_PRINCIPALES } from "./data.js";

const STORAGE_KEY = "portal_empleo_formacion_favs_v1";

const state = {
  activeSection: "empleo",
  search: "",
  badge: "ALL",
  onlyFavorites: false,
  favorites: new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"))
};

const elements = {
  grid: document.getElementById("dashboardGrid"),
  searchInput: document.getElementById("searchInput"),
  filterBadge: document.getElementById("filterBadge"),
  toggleFavoritesBtn: document.getElementById("toggleFavoritesBtn"),
  favCount: document.getElementById("favCount"),
  tabButtons: document.querySelectorAll(".main-tab-btn")
};

function saveFavorites() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.favorites]));
  elements.favCount.textContent = state.favorites.size;
}

function toggleFavorite(itemId) {
  if (state.favorites.has(itemId)) {
    state.favorites.delete(itemId);
  } else {
    state.favorites.add(itemId);
  }
  saveFavorites();
  render();
}

function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function matchesFilters(item) {
  if (state.onlyFavorites && !state.favorites.has(item.id)) {
    return false;
  }

  if (state.badge !== "ALL" && item.tag !== state.badge) {
    return false;
  }

  if (state.search.trim() !== "") {
    const query = normalizeText(state.search);
    const searchable = normalizeText(
      `${item.titulo} ${item.entidad} ${item.tag} ${item.descripcion}`
    );
    if (!searchable.includes(query)) {
      return false;
    }
  }

  return true;
}

function createCardElement(item) {
  const isFav = state.favorites.has(item.id);
  const card = document.createElement("article");
  card.className = "resource-card";

  card.innerHTML = `
    <div class="card-top">
      <a class="card-title" href="${item.url}" target="_blank" rel="noopener noreferrer">
        ${item.titulo}
      </a>
      <button
        type="button"
        class="star-btn ${isFav ? "saved" : ""}"
        data-id="${item.id}"
        title="${isFav ? "Quitar de favoritos" : "Guardar en favoritos"}"
        aria-label="Guardar en favoritos"
      >
        ${isFav ? "★" : "☆"}
      </button>
    </div>
    <p class="card-desc">${item.descripcion}</p>
    <div class="card-meta">
      <span class="tag">${item.tag} · ${item.entidad}</span>
      <a class="direct-link" href="${item.url}" target="_blank" rel="noopener noreferrer">
        Ir al listado directo ↗
      </a>
    </div>
  `;

  return card;
}

function syncTabs() {
  elements.tabButtons.forEach((btn) => {
    const isActive = btn.dataset.section === state.activeSection;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });
}

function render() {
  syncTabs();
  elements.grid.innerHTML = "";

  const seccionActual = SECCIONES_PRINCIPALES[state.activeSection];
  if (!seccionActual) return;

  seccionActual.zonas.forEach((zona) => {
    const filteredItems = zona.items.filter(matchesFilters);

    const sectionEl = document.createElement("section");
    sectionEl.className = "quadrant";
    sectionEl.dataset.category = zona.id;

    const header = document.createElement("div");
    header.className = "quadrant-header";
    header.innerHTML = `
      <h2>${zona.titulo}</h2>
      <span class="counter-pill">${filteredItems.length} enlaces</span>
    `;

    const body = document.createElement("div");
    body.className = "quadrant-body";

    if (filteredItems.length === 0) {
      body.innerHTML = `<p class="empty-state">No hay resultados con los filtros actuales.</p>`;
    } else {
      filteredItems.forEach((item) => {
        body.appendChild(createCardElement(item));
      });
    }

    sectionEl.appendChild(header);
    sectionEl.appendChild(body);
    elements.grid.appendChild(sectionEl);
  });
}

elements.tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.activeSection = btn.dataset.section;
    render();
  });
});

elements.searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  render();
});

elements.filterBadge.addEventListener("change", (e) => {
  state.badge = e.target.value;
  render();
});

elements.toggleFavoritesBtn.addEventListener("click", () => {
  state.onlyFavorites = !state.onlyFavorites;
  elements.toggleFavoritesBtn.classList.toggle("active", state.onlyFavorites);
  render();
});

elements.grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".star-btn");
  if (!btn) return;
  toggleFavorite(btn.dataset.id);
});

saveFavorites();
render();