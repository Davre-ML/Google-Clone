function cambiarTexto() {
    const titulo = document.getElementById('titulo');
    titulo.textContent = "Aprendiendo JavaScript";

}
// ============================================================
//  Google Homepage Clone — script.js
// ============================================================

const searchInput    = document.getElementById('searchInput');
const suggestionsList = document.getElementById('suggestionsList');
const searchBtn      = document.getElementById('searchBtn');
const luckyBtn       = document.getElementById('luckyBtn');
const searchWrapper  = document.querySelector('.search-wrapper');

// ============================================================
//  SUGERENCIAS SIMULADAS
// ============================================================
const mockSuggestions = [
  'youtube',
  'youtube música',
  'youtube en español',
  'google maps',
  'google translate',
  'clima hoy',
  'noticias hoy',
  'facebook',
  'instagram',
  'twitter',
  'wikipedia',
  'amazon',
  'netflix',
  'spotify',
  'calculadora',
  'traductor',
  'recetas fáciles',
  'deportes hoy',
];

// Icono de búsqueda para cada sugerencia
function getSearchSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
  </svg>`;
}

// Filtra y muestra sugerencias
function showSuggestions(query) {
  suggestionsList.innerHTML = '';

  if (!query.trim()) {
    hideSuggestions();
    return;
  }

  const filtered = mockSuggestions.filter(s =>
    s.toLowerCase().startsWith(query.toLowerCase())
  );

  if (filtered.length === 0) {
    hideSuggestions();
    return;
  }

  filtered.slice(0, 8).forEach(suggestion => {
    const li = document.createElement('li');
    li.className = 'suggestion-item';
    li.setAttribute('role', 'option');

    // Resaltar la parte escrita
    const boldPart = `<strong>${escapeHTML(suggestion.slice(0, query.length))}</strong>`;
    const rest = escapeHTML(suggestion.slice(query.length));

    li.innerHTML = `${getSearchSVG()} <span>${boldPart}${rest}</span>`;

    li.addEventListener('mousedown', (e) => {
      e.preventDefault(); // evita que el input pierda foco antes del click
      searchInput.value = suggestion;
      hideSuggestions();
      performSearch(suggestion);
    });

    suggestionsList.appendChild(li);
  });

  // Mostrar dropdown
  suggestionsList.classList.add('visible');

  // Ajustar borde inferior del wrapper para unirse visualmente al dropdown
  searchWrapper.style.borderRadius = '24px 24px 0 0';
}

function hideSuggestions() {
  suggestionsList.classList.remove('visible');
  searchWrapper.style.borderRadius = '24px';
}

function escapeHTML(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// ============================================================
//  EVENTOS DEL INPUT
// ============================================================
searchInput.addEventListener('input', () => {
  showSuggestions(searchInput.value);
});

searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    hideSuggestions();
    performSearch(searchInput.value);
  }

  // Navegación con teclado por las sugerencias
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    const items = suggestionsList.querySelectorAll('.suggestion-item');
    if (items.length === 0) return;

    let activeIndex = [...items].findIndex(el => el.classList.contains('active'));

    items.forEach(el => el.classList.remove('active'));

    if (e.key === 'ArrowDown') {
      activeIndex = activeIndex < items.length - 1 ? activeIndex + 1 : 0;
    } else {
      activeIndex = activeIndex > 0 ? activeIndex - 1 : items.length - 1;
    }

    items[activeIndex].classList.add('active');
    searchInput.value = items[activeIndex].querySelector('span').textContent;
    e.preventDefault();
  }

  if (e.key === 'Escape') {
    hideSuggestions();
  }
});

searchInput.addEventListener('blur', () => {
  // Pequeño delay para permitir el click en sugerencias
  setTimeout(hideSuggestions, 150);
});

searchInput.addEventListener('focus', () => {
  if (searchInput.value) {
    showSuggestions(searchInput.value);
  }
});

// ============================================================
//  BOTONES
// ============================================================
searchBtn.addEventListener('click', () => {
  performSearch(searchInput.value);
});

luckyBtn.addEventListener('click', () => {
  const query = searchInput.value.trim() || 'google';
  window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}&btnI=1`, '_blank');
});

// ============================================================
//  FUNCIÓN DE BÚSQUEDA
// ============================================================
function performSearch(query) {
  const q = query.trim();
  if (!q) {
    // Si no hay texto, animar el input para indicar que falta texto
    searchWrapper.classList.add('shake');
    searchWrapper.addEventListener('animationend', () => {
      searchWrapper.classList.remove('shake');
    }, { once: true });
    searchInput.focus();
    return;
  }

  // Redirige a Google con la búsqueda
  window.open(`https://www.google.com/search?q=${encodeURIComponent(q)}`, '_blank');
}

// ============================================================
//  ESTILO ACTIVO EN SUGERENCIAS (para navegación por teclado)
// ============================================================
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  .suggestion-item.active {
    background: #f1f3f4;
  }

  @keyframes shake {
    0%   { transform: translateX(0); }
    20%  { transform: translateX(-6px); }
    40%  { transform: translateX(6px); }
    60%  { transform: translateX(-4px); }
    80%  { transform: translateX(4px); }
    100% { transform: translateX(0); }
  }

  .search-wrapper.shake {
    animation: shake 0.35s ease;
    border-color: #ea4335;
  }
`;
document.head.appendChild(styleSheet);