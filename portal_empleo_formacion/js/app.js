
import { SECCIONES_PRINCIPALES } from "./data.js";

const STORAGE_KEY = "portal_empleo_formacion_favs_v1";

const state = {
  activeSection: "empleo",
  search: "",
  zone: "ALL",
  onlyFavorites: false,
  favorites: new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")),
  collapsedScopes: new Set(),
  collapsedZones: new Set()
};

const elements = {
  grid: document.getElementById("dashboardGrid"),
  searchInput: document.getElementById("searchInput"),
  filterZone: document.getElementById("filterZone"),
  toggleFavoritesBtn: document.getElementById("toggleFavoritesBtn"),
  favCount: document.getElementById("favCount"),
  totalEmpleo: document.getElementById("totalEmpleo"),
  totalCursos: document.getElementById("totalCursos"),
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

  if (state.zone !== "ALL" && item.tag !== state.zone) {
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

function countSectionItems(sectionKey) {
  const seccion = SECCIONES_PRINCIPALES[sectionKey];
  if (!seccion) return 0;

  return seccion.bloques.reduce((acc, bloque) => {
    return acc + bloque.items.filter(matchesFilters).length;
  }, 0);
}

function updateSectionTotals() {
  const countEmpleo = countSectionItems("empleo");
  const countCursos = countSectionItems("cursos");

  elements.totalEmpleo.textContent = `${countEmpleo} ${countEmpleo === 1 ? "enlace" : "enlaces"}`;
  elements.totalCursos.textContent = `${countCursos} ${countCursos === 1 ? "enlace" : "enlaces"}`;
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
      <span class="tag">${item.zona || item.tag} · ${item.entidad}</span>
      <a class="direct-link" href="${item.url}" target="_blank" rel="noopener noreferrer">
        Abrir enlace ↗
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

function renderScopeGroup(sectionId, tituloAmbito, bloques, isNacional = false) {
  const scopeKey = `${sectionId}:${tituloAmbito}`;
  const isScopeCollapsed = state.collapsedScopes.has(scopeKey);

  const groupWrapper = document.createElement("section");
  groupWrapper.className = `scope-group ${isNacional ? "scope-nacional" : "scope-local"} ${
    isScopeCollapsed ? "is-collapsed" : ""
  }`;

  const totalAmbito = bloques.reduce(
    (sum, bloque) => sum + bloque.items.filter(matchesFilters).length,
    0
  );

  const scopeHeader = document.createElement("div");
  scopeHeader.className = "scope-header";
  scopeHeader.innerHTML = `
    <button
      type="button"
      class="collapse-trigger scope-toggle"
      data-scope-key="${scopeKey}"
      aria-expanded="${String(!isScopeCollapsed)}"
    >
      <span class="chevron" aria-hidden="true">▾</span>
      <h2>${tituloAmbito}</h2>
      <span class="counter-pill">${totalAmbito} ${totalAmbito === 1 ? "enlace" : "enlaces"}</span>
    </button>
  `;
  groupWrapper.appendChild(scopeHeader);

  const scopeContent = document.createElement("div");
  scopeContent.className = "scope-content";

  let renderedZones = 0;

  bloques.forEach((bloque) => {
    const filteredItems = bloque.items.filter(matchesFilters);
    if (filteredItems.length === 0) return;

    renderedZones += 1;
    const zoneKey = `${sectionId}:${bloque.id}`;
    const isZoneCollapsed = state.collapsedZones.has(zoneKey);

    const zoneBox = document.createElement("div");
    zoneBox.className = `quadrant ${isZoneCollapsed ? "is-collapsed" : ""}`;
    zoneBox.dataset.zone = bloque.zona;

    const header = document.createElement("div");
    header.className = "quadrant-header";
    header.innerHTML = `
      <button
        type="button"
        class="collapse-trigger zone-toggle"
        data-zone-key="${zoneKey}"
        aria-expanded="${String(!isZoneCollapsed)}"
      >
        <span class="chevron" aria-hidden="true">▾</span>
        <h3>${bloque.zona}</h3>
        <span class="counter-pill">${filteredItems.length} ${
          filteredItems.length === 1 ? "enlace" : "enlaces"
        }</span>
      </button>
    `;

    const body = document.createElement("div");
    body.className = "quadrant-body";

    filteredItems.forEach((item) => {
      body.appendChild(createCardElement(item));
    });

    zoneBox.appendChild(header);
    zoneBox.appendChild(body);
    scopeContent.appendChild(zoneBox);
  });

  if (renderedZones === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No hay resultados en este ámbito con los filtros actuales.";
    scopeContent.appendChild(empty);
  }

  groupWrapper.appendChild(scopeContent);
  return groupWrapper;
}

function render() {
  syncTabs();
  updateSectionTotals();
  elements.grid.innerHTML = "";

  const seccionActual = SECCIONES_PRINCIPALES[state.activeSection];
  if (!seccionActual) return;

  const bloquesLocales = seccionActual.bloques.filter((b) => b.ambito === "Zonas Locales");
  const bloquesNacionales = seccionActual.bloques.filter((b) => b.ambito === "Zonas Nacionales");

  elements.grid.appendChild(
    renderScopeGroup(seccionActual.id, "Zonas Locales", bloquesLocales, false)
  );
  elements.grid.appendChild(
    renderScopeGroup(seccionActual.id, "Zonas Nacionales", bloquesNacionales, true)
  );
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

elements.filterZone.addEventListener("change", (e) => {
  state.zone = e.target.value;
  render();
});

elements.toggleFavoritesBtn.addEventListener("click", () => {
  state.onlyFavorites = !state.onlyFavorites;
  elements.toggleFavoritesBtn.classList.toggle("active", state.onlyFavorites);
  render();
});

elements.grid.addEventListener("click", (e) => {
  const starBtn = e.target.closest(".star-btn");
  if (starBtn) {
    toggleFavorite(starBtn.dataset.id);
    return;
  }

  const scopeToggle = e.target.closest(".scope-toggle");
  if (scopeToggle) {
    const key = scopeToggle.dataset.scopeKey;
    if (state.collapsedScopes.has(key)) {
      state.collapsedScopes.delete(key);
    } else {
      state.collapsedScopes.add(key);
    }
    render();
    return;
  }

  const zoneToggle = e.target.closest(".zone-toggle");
  if (zoneToggle) {
    const key = zoneToggle.dataset.zoneKey;
    if (state.collapsedZones.has(key)) {
      state.collapsedZones.delete(key);
    } else {
      state.collapsedZones.add(key);
    }
    render();
  }
});

saveFavorites();
render();