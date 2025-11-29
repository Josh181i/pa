const BASE_PATH = (window.OMINHUB_BASE_PATH || ".").replace(/\/+$/,"");

function getStored(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}
function setStored(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {

  }
}

const STORE_KEYS = {
  favorites: "ominhub_favorites_v1",
  history: "ominhub_history_v1",
  uploaded: "ominhub_uploaded_v1"
};

const translations = {
    "es": {
      "Search millions of HD videos...": "Busca millones de videos en HD...",
      "Search": "Buscar",
      "Upload": "Subir",
      "Log in": "Iniciar sesión",
      "Sign up": "Registrarse",
      "Browse": "Explorar",
      "Home": "Inicio",
      "Categories": "Categorías",
      "Tags": "Etiquetas",
      "Library": "Biblioteca",
      "Favorites": "Favoritos",
      "History": "Historial",
      "Playlists": "Playlists",
      "Creator": "Creator",
      "My channel": "Mi canal",
      "Admin panel": "Panel de admin",
      "Profile": "Perfil",
      "Featured videos": "Videos destacados",
      "Curated sessions to keep your viewers engaged. Scroll or change page to explore more.": "Sesiones seleccionadas para mantener a tus espectadores interesados. Desplázate o cambia de página para explorar más.",
      "Browse by category": "Explorar por categoría",
      "Click a category to filter the catalog. Use the pagination to move between pages of results.": "Haz clic en una categoría para filtrar el catálogo. Usa la paginación para moverte entre las páginas de resultados.",
      "Popular tags": "Etiquetas populares",
      "Select a tag to see all the sessions that use it.": "Selecciona una etiqueta para ver todas las sesiones que la usan.",
      "Type a keyword and press Enter to filter videos by title, category or tags.": "Escribe una palabra clave y presiona Enter para filtrar videos por título, categoría o etiquetas.",
      "All the videos you have marked with the heart will appear here.": "Todos los videos que has marcado con el corazón aparecerán aquí.",
      "You have no favorites yet. Click the heart on any video to add it.": "Aún no tienes favoritos. Haz clic en el corazón de cualquier video para agregarlo.",
      "Watch history": "Historial de reproducciones",
      "This is a local demo history stored only in your browser.": "Este es un historial de demostración local almacenado solo en tu navegador.",
      "You have not watched any sessions yet. Pick something from Home!": "Aún no has visto ninguna sesión. ¡Elige algo de la página de inicio!",
      "My playlists": "Mis playlists",
      "Create manual collections of videos. This is a visual demo — backend logic is not implemented.": "Crea colecciones manuales de videos. Esta es una demostración visual, la lógica del backend no está implementada.",
      "Create a new playlist": "Crear una nueva playlist",
      "Give your playlist a name and short description.": "Dale a tu playlist un nombre y una descripción corta.",
      "Name": "Nombre",
      "Description": "Descripción",
      "Save demo playlist": "Guardar playlist de demostración",
      "Creator studio": "Estudio de creación",
      "Upload and manage your content. For this demo we only show the interface.": "Sube y gestiona tu contenido. Para esta demostración, solo mostramos la interfaz.",
      "Upload a new video": "Subir un nuevo video",
      "Title": "Título",
      "Video file": "Archivo de video",
      "Upload video": "Subir video",
      "My videos": "Mis videos",
      "You have not uploaded any videos yet.": "Aún no has subido ningún video.",
      "Admin dashboard": "Panel de administración",
      "A compact control panel to moderate videos and manage the catalog (demo only).": "Un panel de control compacto para moderar videos y gestionar el catálogo (solo demostración).",
      "This page represents the viewer account in this demo.": "Esta página representa la cuenta del espectador en esta demostración.",
      "Use any credentials. This form is only for UI demonstration.": "Usa cualquier credencial. Este formulario es solo para demostración de la interfaz de usuario.",
      "Create account": "Crear cuenta",
      "Fill out the fields below. Data is not sent anywhere in this demo.": "Completa los campos a continuación. Los datos no se envían a ninguna parte en esta demostración.",
      "Select a video from Home, Categories or Search to start watching.": "Selecciona un video de Inicio, Categorías o Búsqueda para comenzar a ver.",
      "More like this": "Más como esto",
      "Featured videos": "Videos destacados",
      "Like": "Me gusta",
      "Dislike": "No me gusta",
      "Share": "Compartir",
      "Welcome": "Bienvenido",
      "Log out": "Cerrar sesión",
      "Subscribed": "Suscrito",
      "Subscribe": "Suscribirse",
      "Comments": "Comentarios",
      "Related videos": "Videos relacionados",
      "Add a comment...": "Añade un comentario...",
      "Comment": "Comentar",
      "No comments yet.": "Aún no hay comentarios.",
      "Please log in to manage your channel.": "Por favor, inicia sesión para gestionar tu canal.",
      "Member login": "Iniciar sesión de miembro",
      "Access your OMINHUB account": "Accede a tu cuenta de OMINHUB",
      "Log in with Google": "Inicia sesión con Google",
      "Log in with X": "Inicia sesión con X",
      "Email": "Email",
      "Password": "Password",
      "Log in with email and password": "Inicia sesión con correo electrónico y contraseña",
      "Don't have an account yet?": "¿Aún no tienes una cuenta?",
      "Register here": "Registrarse aquí",
      "Create account": "Crear cuenta",
      "Join OMINHUB and start uploading your videos.": "Únete a OMINHUB y empieza a subir tus videos.",
      "Username": "Nombre de usuario",
      "Your username": "Tu nombre de usuario",
      "Your email": "tu@ejemplo.com",
      "Already have an account?": "¿Ya tienes una cuenta?",
      "Log in": "Iniciar sesión"
    }
  };

function updateUserActions() {
  const user = getStored("ominhub_user", null);
  const userActions = document.getElementById("user-actions");

  if (userActions) {
    if (user) {
      userActions.innerHTML = `
        <span class="nav-link" data-translate="Welcome">Welcome</span>, ${user.name}
        <button class="nav-button" id="logout-btn" data-translate="Log out">Log out</button>
      `;
      const logoutBtn = document.getElementById("logout-btn");
      if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
          setStored("ominhub_user", null);
          window.location.reload();
        });
      }
    } else {
      userActions.innerHTML = `
        <button class="nav-button" data-nav="login" data-translate="Log in">Log in</button>
        <button class="nav-button nav-button-outline" data-nav="register" data-translate="Sign up">Sign up</button>
      `;
    }
    wireNavigation();
    translateUI(getStored("ominhub_lang", "en"));
    updateCreatorSection();
  }
}

function updateCreatorSection() {
  const user = getStored("ominhub_user", null);
  const creatorTitle = document.querySelector('.sidebar-section-title[data-translate="Creator"]');
  const creatorMenu = creatorTitle ? creatorTitle.nextElementSibling : null;

  if (creatorTitle) {
    creatorTitle.style.display = user ? "" : "none";
  }
  if (creatorMenu && creatorMenu.classList.contains("sidebar-menu")) {
    creatorMenu.style.display = user ? "" : "none";
  }
}

function setupLanguage() {
  const langSelect = document.getElementById("lang-select");
  const currentLang = getStored("ominhub_lang", "en");

  if (langSelect) {
    langSelect.value = currentLang;
    langSelect.addEventListener("change", (e) => {
      setStored("ominhub_lang", e.target.value);
      window.location.reload();
    });
  }

  translateUI(currentLang);
}

function translateUI(lang) {
  const elements = document.querySelectorAll("[data-translate]");
  const translationMap = translations[lang] || {};

  elements.forEach(el => {
    const key = el.getAttribute("data-translate");
    if (translationMap[key]) {
      if (el.placeholder) {
        el.placeholder = translationMap[key];
      } else {
        el.textContent = translationMap[key];
      }
    }
  });
}

function wireNavigation() {
  const navElements = document.querySelectorAll("[data-nav]");
  navElements.forEach(el => {
    const key = el.getAttribute("data-nav");
    const href = resolveHref(key);
    if (href) {
      if (el.tagName === "A") {
        el.setAttribute("href", href);
      } else {
        el.addEventListener("click", () => {
          window.location.href = href;
        });
      }
    }
  });
}

function wireSidebar() {
  const toggle = document.querySelector("[data-sidebar-toggle]");
  const overlay = document.querySelector("[data-sidebar-close]");
  if (toggle) {
    toggle.addEventListener("click", () => {
      document.body.classList.toggle("sidebar-open");
    });
  }
  if (overlay) {
    overlay.addEventListener("click", () => {
      document.body.classList.remove("sidebar-open");
    });
  }
}

function wireSearch() {
  const form = document.getElementById("top-search-form");
  const input = document.getElementById("top-search-input");
  if (!form || !input) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const term = input.value.trim();
    const searchHref = resolveHref("search");
    if (!searchHref) return;
    const url = searchHref + (term ? ("?q=" + encodeURIComponent(term)) : "");
    window.location.href = url;
  });
}

function highlightActiveMenu() {
  const current = getCurrentPageKey();
  document.querySelectorAll("[data-page-target]").forEach(el => {
    const page = el.getAttribute("data-page-target");
    if (page === current) {
      el.classList.add("active");
    }
  });
}

function setupPagination(gridEl, paginationEl, items, perPage) {
  let currentPage = 1;
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));

  function renderPage(page) {
    currentPage = Math.min(Math.max(1, page), totalPages);
    const start = (currentPage - 1) * perPage;
    const currentItems = items.slice(start, start + perPage);

    gridEl.innerHTML = "";
    currentItems.forEach(v => gridEl.appendChild(createVideoCard(v)));

    paginationEl.innerHTML = "";
    if (totalPages <= 1) return;

    const prev = document.createElement("button");
    prev.textContent = "Prev";
    prev.disabled = currentPage === 1;
    prev.addEventListener("click", () => renderPage(currentPage - 1));
    paginationEl.appendChild(prev);

    for (let p = 1; p <= totalPages; p++) {
      const btn = document.createElement("button");
      btn.textContent = String(p);
      if (p === currentPage) btn.classList.add("active");
      btn.addEventListener("click", () => renderPage(p));
      paginationEl.appendChild(btn);
    }

    const next = document.createElement("button");
    next.textContent = "Next";
    next.disabled = currentPage === totalPages;
    next.addEventListener("click", () => renderPage(currentPage + 1));
    paginationEl.appendChild(next);
  }

  renderPage(1);
}

function isFavorite(id) {
  const favs = getStored(STORE_KEYS.favorites, []);
  return favs.includes(String(id));
}
function toggleFavorite(id, el) {
  let favs = getStored(STORE_KEYS.favorites, []);
  const sId = String(id);
  if (favs.includes(sId)) {
    favs = favs.filter(x => x !== sId);
    if (el) el.textContent = "♡";
  } else {
    favs.push(sId);
    if (el) el.textContent = "♥";
  }
  setStored(STORE_KEYS.favorites, favs);
}

function pushHistory(videoId) {
  const history = getStored(STORE_KEYS.history, []);
  const now = new Date().toISOString();
  const filtered = history.filter(h => h.id !== String(videoId));
  filtered.unshift({ id: String(videoId), at: now });
  const trimmed = filtered.slice(0, 40);
  setStored(STORE_KEYS.history, trimmed);
}

function resolveHref(pageKey) {
  switch (pageKey) {
    case "home": return BASE_PATH + "/index.html";
    case "search": return BASE_PATH + "/pages/search/index.html";
    case "categories": return BASE_PATH + "/pages/categories/index.html";
    case "favorites": return BASE_PATH + "/pages/favorites/index.html";
    case "history": return BASE_PATH + "/pages/history/index.html";
    case "playlist": return BASE_PATH + "/pages/playlist/index.html";
    case "channel": return BASE_PATH + "/pages/channel/index.html";
    case "creator-identity": return BASE_PATH + "/pages/creator-identity/index.html";
    case "creator-people": return BASE_PATH + "/pages/creator-people/index.html";
    case "creator-monetization": return BASE_PATH + "/pages/creator-monetization/index.html";
    case "tags": return BASE_PATH + "/pages/tags/index.html";
    case "admin": return BASE_PATH + "/pages/admin/index.html";
    case "login": return BASE_PATH + "/pages/login/index.html";
    case "register": return BASE_PATH + "/pages/register/index.html";
    case "profile": return BASE_PATH + "/pages/profile/index.html";
    case "watch": return BASE_PATH + "/watch.html";
    default: return null;
  }
}

function getCurrentPageKey() {
  const body = document.body;
  return body.dataset.page || "home";
}

function formatViews(v) {
  const num = typeof v === "number" ? v : Number(v);
  if (!isFinite(num)) return "0";
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1).replace(/\\.0$/, "") + "M";
  if (num >= 1_000) return (num / 1_000).toFixed(1).replace(/\\.0$/, "") + "K";
  return String(num);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
