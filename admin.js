'use strict';

const STORAGE_KEYS = {
  requests: 'siei-requests',
  publicContent: 'siei-public-content',
  testimonials: 'siei-admin-testimonials',
  gallery: 'siei-admin-gallery',
  services: 'siei-admin-services',
  faq: 'siei-admin-faq',
  settings: 'siei-admin-settings',
  activity: 'siei-admin-activity',
  theme: 'siei-admin-theme',
  lang: 'siei-admin-lang',
  session: 'siei-admin-session',
};

const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'SIEI2026!',
};

const STATUS_OPTIONS = ['Nueva', 'En revisión', 'Cotización enviada', 'Aprobada', 'Completada', 'Cancelada'];
const PRIORITY_OPTIONS = ['baja', 'normal', 'alta', 'urgente'];
const CONTACT_OPTIONS = ['whatsapp', 'llamada', 'email'];
const SECTION_TITLES = {
  es: {
    dashboard: 'Dashboard',
    requests: 'Solicitudes',
    calendar: 'Calendario',
    testimonials: 'Testimonios',
    gallery: 'Galería',
    services: 'Servicios',
    faq: 'Preguntas frecuentes',
    settings: 'Configuración',
    activity: 'Actividad',
  },
  en: {
    dashboard: 'Dashboard',
    requests: 'Requests',
    calendar: 'Calendar',
    testimonials: 'Testimonials',
    gallery: 'Gallery',
    services: 'Services',
    faq: 'FAQ',
    settings: 'Settings',
    activity: 'Activity',
  },
};

const UI_TEXT = {
  es: {
    loginError: 'Las credenciales no son correctas.',
    saved: 'Cambios guardados correctamente.',
    deleted: 'Elemento eliminado.',
    archived: 'Solicitud archivada.',
    restored: 'Solicitud restaurada.',
    seen: 'Solicitudes nuevas marcadas como vistas.',
    noResults: 'No hay resultados con los filtros actuales.',
    noImages: 'Sin imágenes adjuntas',
    noNotes: 'Aún no hay notas internas.',
    noHistory: 'No hay historial registrado.',
    all: 'Todos',
    active: 'Activas',
    archivedOnly: 'Archivadas',
    statsTotal: 'Solicitudes totales',
    statsNew: 'Solicitudes nuevas',
    statsReview: 'En revisión',
    statsQuoted: 'Cotizaciones enviadas',
    statsApproved: 'Aprobadas',
    statsDone: 'Completadas',
    statsCancelled: 'Canceladas',
    summaryByTown: 'Solicitudes por pueblo',
    summaryByService: 'Servicios más solicitados',
    summaryByMonth: 'Solicitudes por mes',
    summaryByState: 'Distribución por estado',
    summaryGrowth: 'Crecimiento mensual',
    quickNew: 'Nuevas',
    quickCompleted: 'Completadas',
    quickCancelled: 'Canceladas',
    quickUrgent: 'Urgentes',
    exportMonth: 'Reporte general del mes',
    unreadAlert: 'Solicitudes pendientes sin revisar',
    urgentAlert: 'Solicitudes marcadas como urgentes',
    responseAlert: 'Solicitudes sin respuesta enviada',
    bookedDates: 'Fechas con más carga',
    detailTitle: 'Detalle de solicitud',
    internalNotes: 'Notas internas',
    history: 'Historial de cambios',
    addNote: 'Añadir nota',
    saveRequest: 'Guardar cambios',
    archive: 'Archivar',
    restore: 'Restaurar',
    delete: 'Eliminar',
    permanentDelete: 'Eliminar permanentemente',
    call: 'Llamar',
    whatsapp: 'WhatsApp',
    email: 'Email',
    status: 'Estado',
    priority: 'Prioridad',
    filters: {
      newest: 'Fecha más reciente',
      oldest: 'Fecha más antigua',
      nameAsc: 'Nombre A-Z',
      nameDesc: 'Nombre Z-A',
      townAsc: 'Pueblo A-Z',
      serviceAsc: 'Servicio A-Z',
      statusAsc: 'Estado',
      priorityDesc: 'Prioridad',
    },
  },
  en: {
    loginError: 'The credentials are incorrect.',
    saved: 'Changes saved successfully.',
    deleted: 'Item deleted.',
    archived: 'Request archived.',
    restored: 'Request restored.',
    seen: 'New requests marked as seen.',
    noResults: 'No results match the current filters.',
    noImages: 'No attached images',
    noNotes: 'No internal notes yet.',
    noHistory: 'No history available.',
    all: 'All',
    active: 'Active',
    archivedOnly: 'Archived',
    statsTotal: 'Total requests',
    statsNew: 'New requests',
    statsReview: 'In review',
    statsQuoted: 'Quotes sent',
    statsApproved: 'Approved',
    statsDone: 'Completed',
    statsCancelled: 'Cancelled',
    summaryByTown: 'Requests by town',
    summaryByService: 'Top services',
    summaryByMonth: 'Requests by month',
    summaryByState: 'Status breakdown',
    summaryGrowth: 'Monthly growth',
    quickNew: 'New',
    quickCompleted: 'Completed',
    quickCancelled: 'Cancelled',
    quickUrgent: 'Urgent',
    exportMonth: 'Monthly report',
    unreadAlert: 'Pending requests not reviewed',
    urgentAlert: 'Requests marked urgent',
    responseAlert: 'Requests without a quote sent',
    bookedDates: 'Busiest dates',
    detailTitle: 'Request details',
    internalNotes: 'Internal notes',
    history: 'Change history',
    addNote: 'Add note',
    saveRequest: 'Save changes',
    archive: 'Archive',
    restore: 'Restore',
    delete: 'Delete',
    permanentDelete: 'Delete permanently',
    call: 'Call',
    whatsapp: 'WhatsApp',
    email: 'Email',
    status: 'Status',
    priority: 'Priority',
    filters: {
      newest: 'Newest first',
      oldest: 'Oldest first',
      nameAsc: 'Name A-Z',
      nameDesc: 'Name Z-A',
      townAsc: 'Town A-Z',
      serviceAsc: 'Service A-Z',
      statusAsc: 'Status',
      priorityDesc: 'Priority',
    },
  },
};

const DEFAULT_TESTIMONIALS = [
  {
    id: uid(),
    name: 'María González',
    town: 'Bayamón',
    serviceEs: 'Ensamblaje de muebles',
    serviceEn: 'Furniture assembly',
    textEs: 'Excelente servicio, muy responsables y organizados. El resultado final quedó impecable.',
    textEn: 'Excellent service, very responsible and organized. The final result was impeccable.',
    stars: 5,
    approved: true,
    featured: true,
    active: true,
  },
  {
    id: uid(),
    name: 'Carlos Rodríguez',
    town: 'Ponce',
    serviceEs: 'Gypsum board',
    serviceEn: 'Gypsum board',
    textEs: 'Trabajo limpio, puntual y con muy buen acabado.',
    textEn: 'Clean, punctual work with a great finish.',
    stars: 5,
    approved: true,
    featured: false,
    active: true,
  },
];

const DEFAULT_GALLERY = [
  {
    id: uid(),
    title: 'Proyecto de gypsum board',
    description: 'Instalación interior con acabado profesional.',
    imageUrl: 'galeria/logosiei.jpeg',
    tag: 'Después',
    visible: true,
  },
  {
    id: uid(),
    title: 'Pisos en vinil',
    description: 'Trabajo residencial con terminación uniforme.',
    imageUrl: 'galeria/logosiei.jpeg',
    tag: 'Antes',
    visible: true,
  },
];

const DEFAULT_SERVICES = [
  {
    id: uid(),
    icon: '🪑',
    nameEs: 'Ensamblaje de muebles',
    nameEn: 'Furniture assembly',
    descEs: 'Armado profesional para hogar y oficina.',
    descEn: 'Professional assembly for home and office.',
    visible: true,
  },
  {
    id: uid(),
    icon: '🏠',
    nameEs: 'Mejoras del hogar',
    nameEn: 'Home improvement',
    descEs: 'Ajustes, mejoras y renovaciones funcionales.',
    descEn: 'Functional adjustments, upgrades and renovations.',
    visible: true,
  },
];

const DEFAULT_FAQ = [
  {
    id: uid(),
    order: 1,
    qEs: '¿Ofrecen servicio en toda la isla?',
    qEn: 'Do you offer service island-wide?',
    aEs: 'Sí. Estamos ubicados en Barranquitas y atendemos los 78 pueblos.',
    aEn: 'Yes. We are based in Barranquitas and serve all 78 municipalities.',
    active: true,
  },
  {
    id: uid(),
    order: 2,
    qEs: '¿Los precios son fijos?',
    qEn: 'Do you have fixed prices?',
    aEs: 'No. Cada cotización depende de distancia, medidas, materiales y complejidad.',
    aEn: 'No. Each quote depends on distance, measurements, materials and complexity.',
    active: true,
  },
];

const DEFAULT_SETTINGS = {
  logoUrl: 'galeria/logosiei-sinfondo.png',
  videoUrl: 'assets/video-placeholder.mp4',
  whatsapp: '17872164400',
  contactEmail: 'info@sieiensamblaje.com',
  instagram: 'https://www.instagram.com/sieiensamblaje',
  facebook: 'https://www.facebook.com/',
  waMessage: 'Hola, somos SIEI Ensamblaje. Recibimos tu solicitud de cotización y estaremos revisando los detalles para responderte lo antes posible.',
  brandPrimary: '#f5a623',
  brandSecondary: '#e8760a',
  heroTitleEs: 'Construimos, instalamos y transformamos espacios en todo Puerto Rico',
  heroTitleEn: 'We build, install, and transform spaces across Puerto Rico',
  showTestimonials: true,
  showGallery: true,
  showFaq: true,
  showMap: true,
};

const state = {
  lang: localStorage.getItem(STORAGE_KEYS.lang) || 'es',
  theme: localStorage.getItem(STORAGE_KEYS.theme) || 'dark',
  currentSection: 'dashboard',
  showingArchived: false,
  calendarDate: new Date(),
  requests: [],
  publicContent: null,
  testimonials: [],
  gallery: [],
  services: [],
  faq: [],
  settings: {},
  activity: [],
  filters: {
    search: '',
    status: '',
    town: '',
    service: '',
    date: '',
    contactMethod: '',
    priority: '',
    sort: 'newest',
  },
};

function uid() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function $id(id) {
  return document.getElementById(id);
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function text(keyPath) {
  const [root, child] = keyPath.split('.');
  return child ? UI_TEXT[state.lang][root][child] : UI_TEXT[state.lang][root];
}

function formatDate(dateString, withTime = false) {
  if (!dateString) return '—';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat(state.lang === 'es' ? 'es-PR' : 'en-US', {
    dateStyle: 'medium',
    timeStyle: withTime ? 'short' : undefined,
  }).format(date);
}

function monthKey(dateString) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '';
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

function slugifyStatus(status) {
  return status.replace(/\s+/g, '-').replace(/ó/g, 'o');
}

function getPriorityLabel(priority) {
  const map = {
    es: { baja: 'Baja', normal: 'Normal', alta: 'Alta', urgente: 'Urgente' },
    en: { baja: 'Low', normal: 'Normal', alta: 'High', urgente: 'Urgent' },
  };
  return map[state.lang][priority] || priority;
}

function getStatusLabel(status) {
  if (state.lang === 'es') return status;
  const map = {
    'Nueva': 'New',
    'En revisión': 'In review',
    'Cotización enviada': 'Quote sent',
    'Aprobada': 'Approved',
    'Completada': 'Completed',
    'Cancelada': 'Cancelled',
  };
  return map[status] || status;
}

function defaultHistoryEntry(message, at, actor = 'system') {
  return { id: uid(), message, at: at || new Date().toISOString(), actor };
}

function normalizeRequest(item) {
  const createdAt = item.createdAt || new Date().toISOString();
  const history = Array.isArray(item.history) && item.history.length
    ? item.history
    : [defaultHistoryEntry('Solicitud recibida desde el formulario web.', createdAt, 'cliente')];

  return {
    id: item.id || uid(),
    name: item.name || '',
    phone: item.phone || '',
    email: item.email || '',
    town: item.town || '',
    address: item.address || '',
    service: item.service || '',
    measures: item.measures || '',
    description: item.description || '',
    desiredDate: item.desiredDate || item.date || '',
    contactMethod: item.contactMethod || 'whatsapp',
    images: Array.isArray(item.images) ? item.images : [],
    status: STATUS_OPTIONS.includes(item.status) ? item.status : 'Nueva',
    priority: PRIORITY_OPTIONS.includes(item.priority) ? item.priority : 'normal',
    createdAt,
    updatedAt: item.updatedAt || createdAt,
    archived: Boolean(item.archived),
    notes: Array.isArray(item.notes) ? item.notes : [],
    history,
    seenByAdmin: item.seenByAdmin ?? false,
    lang: item.lang || 'es',
    quoteAmount: item.quoteAmount || '',
  };
}

function normalizeData() {
  state.publicContent = loadJSON(STORAGE_KEYS.publicContent, null);
  state.requests = loadJSON(STORAGE_KEYS.requests, []).map(normalizeRequest);
  state.testimonials = loadJSON(STORAGE_KEYS.testimonials, state.publicContent?.testimonials || DEFAULT_TESTIMONIALS);
  state.gallery = loadJSON(STORAGE_KEYS.gallery, state.publicContent?.gallery || DEFAULT_GALLERY);
  state.services = loadJSON(STORAGE_KEYS.services, state.publicContent?.services || DEFAULT_SERVICES);
  state.faq = loadJSON(STORAGE_KEYS.faq, state.publicContent?.faq || DEFAULT_FAQ).sort((a, b) => (a.order || 0) - (b.order || 0));
  state.settings = { ...DEFAULT_SETTINGS, ...(state.publicContent?.settings || {}), ...loadJSON(STORAGE_KEYS.settings, {}) };
  state.activity = loadJSON(STORAGE_KEYS.activity, []);
  saveAll();
}

function saveAll() {
  saveJSON(STORAGE_KEYS.requests, state.requests);
  saveJSON(STORAGE_KEYS.testimonials, state.testimonials);
  saveJSON(STORAGE_KEYS.gallery, state.gallery);
  saveJSON(STORAGE_KEYS.services, state.services);
  saveJSON(STORAGE_KEYS.faq, state.faq);
  saveJSON(STORAGE_KEYS.settings, state.settings);
  saveJSON(STORAGE_KEYS.activity, state.activity.slice(0, 300));
}

function applyBrandSettings() {
  document.documentElement.style.setProperty('--brand-primary', state.settings.brandPrimary || DEFAULT_SETTINGS.brandPrimary);
  document.documentElement.style.setProperty('--brand-secondary', state.settings.brandSecondary || DEFAULT_SETTINGS.brandSecondary);
}

function addActivity(message, meta = '') {
  state.activity.unshift({
    id: uid(),
    message,
    meta,
    at: new Date().toISOString(),
  });
  saveJSON(STORAGE_KEYS.activity, state.activity.slice(0, 300));
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(STORAGE_KEYS.theme, theme);
  const icon = $id('admin-theme-toggle')?.querySelector('i');
  if (icon) icon.className = `fa-solid ${theme === 'dark' ? 'fa-moon' : 'fa-sun'}`;
}

function toggleTheme() {
  applyTheme(state.theme === 'dark' ? 'light' : 'dark');
}

function applyLang(lang) {
  state.lang = lang;
  localStorage.setItem(STORAGE_KEYS.lang, lang);
  $id('admin-lang-toggle').textContent = lang.toUpperCase();
  document.documentElement.lang = lang;
  renderSectionTitle();
  renderAll();
}

function toggleLang() {
  applyLang(state.lang === 'es' ? 'en' : 'es');
}

function getSessionStore(remember) {
  return remember ? localStorage : sessionStorage;
}

function saveSession(remember) {
  const data = {
    loggedIn: true,
    username: ADMIN_CREDENTIALS.username,
    remember,
    at: new Date().toISOString(),
  };
  getSessionStore(remember).setItem(STORAGE_KEYS.session, JSON.stringify(data));
}

function clearSession() {
  localStorage.removeItem(STORAGE_KEYS.session);
  sessionStorage.removeItem(STORAGE_KEYS.session);
}

function getStoredSession() {
  return loadJSON(STORAGE_KEYS.session, null) || (() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEYS.session);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  })();
}

function showApp(loggedIn) {
  $id('login-screen').classList.toggle('hidden', loggedIn);
  $id('admin-app').classList.toggle('hidden', !loggedIn);
}

function login(event) {
  event.preventDefault();
  const username = $id('login-user').value.trim();
  const password = $id('login-pass').value.trim();
  const remember = $id('remember-session').checked;

  // Placeholder for future real authentication integration with a backend.
  if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
    saveSession(remember);
    $id('login-error').textContent = '';
    showApp(true);
    addActivity('Inicio de sesión del administrador.', username);
    renderAll();
    return;
  }

  $id('login-error').textContent = text('loginError');
}

function logout() {
  clearSession();
  showApp(false);
  $id('login-form').reset();
  $id('login-error').textContent = '';
}

function setSection(section) {
  state.currentSection = section;
  document.querySelectorAll('.nav-link').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.section === section);
  });
  document.querySelectorAll('.panel-section').forEach((panel) => {
    panel.classList.toggle('active', panel.id === `section-${section}`);
  });
  renderSectionTitle();
  if (window.innerWidth <= 960) {
    $id('sidebar').classList.remove('open');
  }
}

function renderSectionTitle() {
  $id('section-title').textContent = SECTION_TITLES[state.lang][state.currentSection];
}

function getCounts(requests = state.requests) {
  const active = requests.filter((item) => !item.archived);
  return {
    total: active.length,
    newCount: active.filter((item) => item.status === 'Nueva').length,
    review: active.filter((item) => item.status === 'En revisión').length,
    quoted: active.filter((item) => item.status === 'Cotización enviada').length,
    approved: active.filter((item) => item.status === 'Aprobada').length,
    completed: active.filter((item) => item.status === 'Completada').length,
    cancelled: active.filter((item) => item.status === 'Cancelada').length,
    urgent: active.filter((item) => item.priority === 'urgente').length,
    unseen: active.filter((item) => !item.seenByAdmin).length,
    archived: requests.filter((item) => item.archived).length,
  };
}

function getFilteredRequests() {
  const query = state.filters.search.trim().toLowerCase();
  let items = state.requests.filter((item) => item.archived === state.showingArchived);

  if (query) {
    items = items.filter((item) => [item.name, item.phone, item.email, item.town, item.service]
      .join(' ')
      .toLowerCase()
      .includes(query));
  }

  if (state.filters.status) items = items.filter((item) => item.status === state.filters.status);
  if (state.filters.town) items = items.filter((item) => item.town === state.filters.town);
  if (state.filters.service) items = items.filter((item) => item.service === state.filters.service);
  if (state.filters.contactMethod) items = items.filter((item) => item.contactMethod === state.filters.contactMethod);
  if (state.filters.priority) items = items.filter((item) => item.priority === state.filters.priority);
  if (state.filters.date) items = items.filter((item) => (item.desiredDate || '').startsWith(state.filters.date));

  const sorters = {
    newest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
    oldest: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
    nameAsc: (a, b) => a.name.localeCompare(b.name),
    nameDesc: (a, b) => b.name.localeCompare(a.name),
    townAsc: (a, b) => a.town.localeCompare(b.town),
    serviceAsc: (a, b) => a.service.localeCompare(b.service),
    statusAsc: (a, b) => a.status.localeCompare(b.status),
    priorityDesc: (a, b) => PRIORITY_OPTIONS.indexOf(b.priority) - PRIORITY_OPTIONS.indexOf(a.priority),
  };

  items.sort(sorters[state.filters.sort] || sorters.newest);
  return items;
}

function renderDashboard() {
  const counts = getCounts();
  const total = counts.total || 1;
  const publicContent = state.publicContent || {};
  const publicStats = {
    services: Array.isArray(publicContent.services) ? publicContent.services.length : state.services.length,
    faq: Array.isArray(publicContent.faq) ? publicContent.faq.length : state.faq.length,
    testimonials: Array.isArray(publicContent.testimonials) ? publicContent.testimonials.length : state.testimonials.length,
    gallery: Array.isArray(publicContent.gallery) ? publicContent.gallery.length : state.gallery.length,
  };
  const cards = [
    { label: text('statsTotal'), value: counts.total, chip: `${counts.archived} ${text('archivedOnly').toLowerCase()}` },
    { label: text('statsNew'), value: counts.newCount, chip: `${counts.unseen} sin revisar` },
    { label: text('statsReview'), value: counts.review, chip: `${counts.urgent} urgentes` },
    { label: text('statsQuoted'), value: counts.quoted, chip: `${counts.approved} aprobadas` },
    { label: text('statsDone'), value: counts.completed, chip: `${Math.round((counts.completed / total) * 100)}% cierre` },
    { label: text('statsCancelled'), value: counts.cancelled, chip: `${Math.round((counts.completed / total) * 100)}% conversión aprox.` },
  ];
  cards.push(
    { label: state.lang === 'es' ? 'Servicios en index' : 'Services on site', value: publicStats.services, chip: `${publicStats.gallery} ${state.lang === 'es' ? 'en galerÃ­a' : 'in gallery'}` },
    { label: state.lang === 'es' ? 'Contenido pÃºblico' : 'Public content', value: publicStats.faq + publicStats.testimonials, chip: `${publicStats.faq} FAQ · ${publicStats.testimonials} testimonials` },
  );

  $id('dashboard-cards').innerHTML = cards.map((card) => `
    <article class="panel-card stat-card">
      <div class="stat-chip"><i class="fa-solid fa-sparkles"></i>${escapeHtml(card.chip)}</div>
      <strong>${card.value}</strong>
      <span>${escapeHtml(card.label)}</span>
    </article>
  `).join('');

  const activeRequests = state.requests.filter((item) => !item.archived);
  const statusData = getStatusSummary();
  const townData = topEntries(getCountMap(activeRequests, 'town'), 5);
  const serviceData = topEntries(getCountMap(activeRequests, 'service'), 5);
  const monthlyData = getMonthlySeries(activeRequests, 6);
  const weeklyData = getWeeklySeries(activeRequests, 6);
  const scatterData = getScatterSeries(activeRequests, 10);

  $id('dashboard-charts').innerHTML = [
    renderHorizontalBarChart(text('summaryByTown'), townData),
    renderColumnChart(text('summaryByService'), serviceData),
    renderLineChart(text('summaryByMonth'), monthlyData),
    renderDonutChart(text('summaryByState'), statusData),
    renderDotChart(state.lang === 'es' ? 'Ritmo semanal' : 'Weekly pace', weeklyData),
    renderCompareChart(state.lang === 'es' ? 'Conversión operativa' : 'Operational conversion', [
      { label: state.lang === 'es' ? 'Nuevas' : 'New', count: counts.newCount },
      { label: state.lang === 'es' ? 'Revisión' : 'Review', count: counts.review },
      { label: state.lang === 'es' ? 'Enviadas' : 'Sent', count: counts.quoted },
      { label: state.lang === 'es' ? 'Completadas' : 'Completed', count: counts.completed },
    ]),
    renderScatterChart(state.lang === 'es' ? 'Prioridad reciente' : 'Recent priority', scatterData),
    renderSummaryMetrics(activeRequests),
  ].join('');

  const notifications = buildNotifications();
  $id('dashboard-notifications').innerHTML = notifications.map((note) => `
    <div class="notification-item">
      <strong>${escapeHtml(note.title)}</strong>
      <p>${escapeHtml(note.body)}</p>
    </div>
  `).join('');

  $id('recent-requests').innerHTML = state.requests
    .filter((item) => !item.archived)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 6)
    .map((item) => `
      <div class="mini-row">
        <strong>${escapeHtml(item.name || 'Cliente sin nombre')}</strong>
        <p>${escapeHtml(item.service || 'Sin servicio')} · ${escapeHtml(item.town || 'Sin pueblo')}</p>
        <small>${formatDate(item.createdAt, true)}</small>
      </div>
    `).join('');

  $id('recent-activity').innerHTML = state.activity.slice(0, 8).map((entry) => `
    <div class="activity-item">
      <strong>${escapeHtml(entry.message)}</strong>
      <p>${escapeHtml(entry.meta || '')}</p>
      <small>${formatDate(entry.at, true)}</small>
    </div>
  `).join('') || `<p>${escapeHtml(text('noHistory'))}</p>`;
}

function getMonthlySeries(items, limit = 6) {
  const now = new Date();
  const labels = [];
  for (let i = limit - 1; i >= 0; i -= 1) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    const label = new Intl.DateTimeFormat(state.lang === 'es' ? 'es-PR' : 'en-US', { month: 'short' }).format(date);
    labels.push({
      key,
      label: label.charAt(0).toUpperCase() + label.slice(1),
      count: items.filter((item) => monthKey(item.createdAt) === key).length,
    });
  }
  return labels;
}

function getWeeklySeries(items, limit = 6) {
  const today = new Date();
  const output = [];
  for (let i = limit - 1; i >= 0; i -= 1) {
    const end = new Date(today);
    end.setDate(today.getDate() - (i * 7));
    const start = new Date(end);
    start.setDate(end.getDate() - 6);
    const count = items.filter((item) => {
      const created = new Date(item.createdAt);
      return created >= start && created <= end;
    }).length;
    output.push({
      label: state.lang === 'es' ? `Sem ${limit - i}` : `Wk ${limit - i}`,
      count,
    });
  }
  return output;
}

function getScatterSeries(items, limit = 10) {
  const priorityScore = { baja: 1, normal: 2, alta: 3, urgente: 4 };
  return items
    .slice()
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
    .slice(-limit)
    .map((item, index) => ({
      label: item.name || `#${index + 1}`,
      x: index + 1,
      y: priorityScore[item.priority] || 2,
      meta: item.service || '',
    }));
}

function renderHorizontalBarChart(title, data) {
  const max = Math.max(...data.map((item) => item.count), 1);
  return `
    <section class="chart-card">
      <div class="chart-title-row">
        <strong>${escapeHtml(title)}</strong>
        <span>${data.reduce((sum, item) => sum + item.count, 0)}</span>
      </div>
      <div class="chart-block">
        ${data.map((item) => `
          <div class="chart-meta">
            <span>${escapeHtml(item.label || '—')}</span>
            <span>${item.count}</span>
          </div>
          <div class="chart-bar"><span style="width:${(item.count / max) * 100}%"></span></div>
        `).join('')}
      </div>
    </section>
  `;
}

function renderColumnChart(title, data) {
  const max = Math.max(...data.map((item) => item.count), 1);
  return `
    <section class="chart-card">
      <div class="chart-title-row">
        <strong>${escapeHtml(title)}</strong>
        <span>${data.length}</span>
      </div>
      <div class="column-chart">
        ${data.map((item, index) => `
          <div class="column-item">
            <span class="column-value">${item.count}</span>
            <div class="column-bar-wrap">
              <div class="column-bar" style="height:${Math.max((item.count / max) * 100, 10)}%; --bar-delay:${index}"></div>
            </div>
            <span class="column-label">${escapeHtml(item.label || '—')}</span>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

function renderLineChart(title, data) {
  const width = 340;
  const height = 160;
  const max = Math.max(...data.map((item) => item.count), 1);
  const points = data.map((item, index) => {
    const x = (index / Math.max(data.length - 1, 1)) * (width - 30) + 15;
    const y = height - ((item.count / max) * (height - 40) + 20);
    return { ...item, x, y };
  });
  const polyline = points.map((point) => `${point.x},${point.y}`).join(' ');
  const area = `15,${height - 20} ${polyline} ${points[points.length - 1]?.x || 15},${height - 20}`;

  return `
    <section class="chart-card">
      <div class="chart-title-row">
        <strong>${escapeHtml(title)}</strong>
        <span>${data.reduce((sum, item) => sum + item.count, 0)}</span>
      </div>
      <svg class="line-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(title)}">
        <defs>
          <linearGradient id="lineAreaGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="rgba(245,166,35,0.45)"></stop>
            <stop offset="100%" stop-color="rgba(245,166,35,0.02)"></stop>
          </linearGradient>
        </defs>
        <line x1="15" y1="${height - 20}" x2="${width - 10}" y2="${height - 20}" class="chart-axis"></line>
        <polygon points="${area}" fill="url(#lineAreaGradient)"></polygon>
        <polyline points="${polyline}" class="line-path"></polyline>
        ${points.map((point) => `<circle cx="${point.x}" cy="${point.y}" r="4.5" class="line-dot"></circle>`).join('')}
      </svg>
      <div class="line-labels">
        ${data.map((item) => `<span>${escapeHtml(item.label)}</span>`).join('')}
      </div>
    </section>
  `;
}

function renderDonutChart(title, data) {
  const total = Math.max(data.reduce((sum, item) => sum + item.count, 0), 1);
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const colors = ['#f5a623', '#60a5fa', '#4ade80', '#f87171', '#facc15', '#e8760a'];
  let offset = 0;
  const segments = data.map((item, index) => {
    const value = item.count / total;
    const dash = value * circumference;
    const segment = `
      <circle
        class="donut-segment"
        cx="70"
        cy="70"
        r="${radius}"
        stroke="${colors[index % colors.length]}"
        stroke-dasharray="${dash} ${circumference - dash}"
        stroke-dashoffset="${-offset}"
      ></circle>
    `;
    offset += dash;
    return segment;
  }).join('');

  return `
    <section class="chart-card donut-card">
      <div class="chart-title-row">
        <strong>${escapeHtml(title)}</strong>
        <span>${total}</span>
      </div>
      <div class="donut-layout">
        <svg class="donut-chart" viewBox="0 0 140 140" role="img" aria-label="${escapeHtml(title)}">
          <circle class="donut-track" cx="70" cy="70" r="${radius}"></circle>
          ${segments}
          <text x="70" y="66" text-anchor="middle" class="donut-center-number">${total}</text>
          <text x="70" y="84" text-anchor="middle" class="donut-center-label">${state.lang === 'es' ? 'Total' : 'Total'}</text>
        </svg>
        <div class="donut-legend">
          ${data.map((item, index) => `
            <div class="legend-item">
              <span class="legend-dot" style="background:${colors[index % colors.length]}"></span>
              <span>${escapeHtml(item.label)}</span>
              <strong>${item.count}</strong>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderDotChart(title, data) {
  const max = Math.max(...data.map((item) => item.count), 1);
  return `
    <section class="chart-card">
      <div class="chart-title-row">
        <strong>${escapeHtml(title)}</strong>
        <span>${data.reduce((sum, item) => sum + item.count, 0)}</span>
      </div>
      <div class="dot-chart">
        ${data.map((item) => `
          <div class="dot-row">
            <span class="dot-label">${escapeHtml(item.label)}</span>
            <div class="dot-pack">
              ${Array.from({ length: Math.max(item.count, 1) }).map((_, dotIndex) => `
                <span class="dot-point ${dotIndex + 1 > item.count ? 'ghost' : ''}" style="opacity:${0.3 + (item.count / max) * 0.7}"></span>
              `).join('')}
            </div>
            <strong>${item.count}</strong>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

function renderCompareChart(title, data) {
  const max = Math.max(...data.map((item) => item.count), 1);
  return `
    <section class="chart-card">
      <div class="chart-title-row">
        <strong>${escapeHtml(title)}</strong>
        <span>${data.reduce((sum, item) => sum + item.count, 0)}</span>
      </div>
      <div class="compare-list">
        ${data.map((item) => `
          <div class="compare-item">
            <div class="compare-head">
              <span>${escapeHtml(item.label)}</span>
              <strong>${item.count}</strong>
            </div>
            <div class="compare-track"><span style="width:${(item.count / max) * 100}%"></span></div>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

function renderScatterChart(title, data) {
  const width = 340;
  const height = 170;
  const maxX = Math.max(...data.map((item) => item.x), 1);
  const maxY = 4;
  return `
    <section class="chart-card">
      <div class="chart-title-row">
        <strong>${escapeHtml(title)}</strong>
        <span>${data.length}</span>
      </div>
      <svg class="scatter-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(title)}">
        <line x1="20" y1="${height - 20}" x2="${width - 10}" y2="${height - 20}" class="chart-axis"></line>
        <line x1="20" y1="12" x2="20" y2="${height - 20}" class="chart-axis"></line>
        ${data.map((item) => {
          const cx = 20 + ((item.x / maxX) * (width - 40));
          const cy = (height - 20) - ((item.y / maxY) * (height - 40));
          return `<circle cx="${cx}" cy="${cy}" r="${6 + item.y}" class="scatter-dot"></circle>`;
        }).join('')}
      </svg>
      <div class="scatter-legend">
        <span>${state.lang === 'es' ? '1 = baja' : '1 = low'}</span>
        <span>${state.lang === 'es' ? '4 = urgente' : '4 = urgent'}</span>
      </div>
    </section>
  `;
}

function renderSummaryMetrics(items) {
  const byTown = topEntries(getCountMap(items, 'town'), 1)[0];
  const byService = topEntries(getCountMap(items, 'service'), 1)[0];
  const completed = items.filter((item) => item.status === 'Completada').length;
  const conversion = items.length ? Math.round((completed / items.length) * 100) : 0;
  return `
    <section class="chart-card metrics-card">
      <div class="chart-title-row">
        <strong>${state.lang === 'es' ? 'Indicadores clave' : 'Key indicators'}</strong>
        <span>${items.length}</span>
      </div>
      <div class="metrics-grid">
        <div class="metric-box">
          <small>${state.lang === 'es' ? 'Pueblo líder' : 'Top town'}</small>
          <strong>${escapeHtml(byTown?.label || '—')}</strong>
          <span>${byTown?.count || 0}</span>
        </div>
        <div class="metric-box">
          <small>${state.lang === 'es' ? 'Servicio líder' : 'Top service'}</small>
          <strong>${escapeHtml(byService?.label || '—')}</strong>
          <span>${byService?.count || 0}</span>
        </div>
        <div class="metric-box">
          <small>${state.lang === 'es' ? 'Conversión' : 'Conversion'}</small>
          <strong>${conversion}%</strong>
          <span>${completed} / ${items.length}</span>
        </div>
      </div>
    </section>
  `;
}

function getCountMap(items, key, transform) {
  return items.reduce((acc, item) => {
    const raw = transform ? transform(item[key]) : item[key];
    const label = raw || 'Sin definir';
    acc[label] = (acc[label] || 0) + 1;
    return acc;
  }, {});
}

function topEntries(map, limit) {
  return Object.entries(map)
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

function getStatusSummary() {
  return STATUS_OPTIONS.map((status) => ({
    label: getStatusLabel(status),
    count: state.requests.filter((item) => !item.archived && item.status === status).length,
  }));
}

function buildNotifications() {
  const counts = getCounts();
  return [
    { title: text('unreadAlert'), body: `${counts.unseen} solicitudes nuevas siguen sin verse en el panel.` },
    { title: text('urgentAlert'), body: `${counts.urgent} solicitudes están marcadas como urgentes.` },
    { title: text('responseAlert'), body: `${counts.newCount + counts.review} solicitudes aún no llegan a “Cotización enviada”.` },
    { title: text('bookedDates'), body: busiestDayMessage() },
  ];
}

function busiestDayMessage() {
  const map = getCountMap(state.requests.filter((item) => item.desiredDate && !item.archived), 'desiredDate');
  const top = topEntries(map, 1)[0];
  if (!top) return state.lang === 'es' ? 'Aún no hay fechas deseadas registradas.' : 'No requested service dates yet.';
  return `${formatDate(top.label)} · ${top.count} solicitud(es)`;
}

function renderRequestFilters() {
  fillSelect($id('filter-status'), ['', ...STATUS_OPTIONS], state.filters.status, true, getStatusLabel);
  fillSelect($id('filter-town'), ['', ...uniqueValues(state.requests, 'town')], state.filters.town, true);
  fillSelect($id('filter-service'), ['', ...uniqueValues(state.requests, 'service')], state.filters.service, true);
  fillSelect($id('filter-contact'), ['', ...CONTACT_OPTIONS], state.filters.contactMethod, true);
  fillSelect($id('filter-priority'), ['', ...PRIORITY_OPTIONS], state.filters.priority, true, getPriorityLabel);
  fillSelect($id('calendar-status-filter'), ['', ...STATUS_OPTIONS], $id('calendar-status-filter').value, true, getStatusLabel);

  $id('request-sort').innerHTML = [
    ['newest', text('filters.newest')],
    ['oldest', text('filters.oldest')],
    ['nameAsc', text('filters.nameAsc')],
    ['nameDesc', text('filters.nameDesc')],
    ['townAsc', text('filters.townAsc')],
    ['serviceAsc', text('filters.serviceAsc')],
    ['statusAsc', text('filters.statusAsc')],
    ['priorityDesc', text('filters.priorityDesc')],
  ].map(([value, label]) => `<option value="${value}" ${state.filters.sort === value ? 'selected' : ''}>${escapeHtml(label)}</option>`).join('');
}

function fillSelect(select, values, selectedValue, includeAll, labelFn) {
  if (!select) return;
  select.innerHTML = values.map((value, index) => {
    const optionValue = index === 0 && includeAll ? '' : value;
    const label = index === 0 && includeAll ? text('all') : (labelFn ? labelFn(value) : value);
    return `<option value="${escapeHtml(optionValue)}" ${selectedValue === optionValue ? 'selected' : ''}>${escapeHtml(label)}</option>`;
  }).join('');
}

function uniqueValues(items, key) {
  return [...new Set(items.map((item) => item[key]).filter(Boolean))].sort((a, b) => a.localeCompare(b));
}

function renderQuickFilters() {
  const quick = [
    { key: 'new', label: text('quickNew'), action: () => { state.filters.status = 'Nueva'; renderAll(); } },
    { key: 'review', label: text('statsReview'), action: () => { state.filters.status = 'En revisión'; renderAll(); } },
    { key: 'completed', label: text('quickCompleted'), action: () => { state.filters.status = 'Completada'; renderAll(); } },
    { key: 'cancelled', label: text('quickCancelled'), action: () => { state.filters.status = 'Cancelada'; renderAll(); } },
    { key: 'urgent', label: text('quickUrgent'), action: () => { state.filters.priority = 'urgente'; renderAll(); } },
    { key: 'reset', label: text('all'), action: resetFilters },
  ];

  $id('quick-filters').innerHTML = quick.map((item) => `
    <button class="quick-pill" data-quick="${item.key}">${escapeHtml(item.label)}</button>
  `).join('');

  document.querySelectorAll('[data-quick]').forEach((button) => {
    const target = quick.find((entry) => entry.key === button.dataset.quick);
    button.addEventListener('click', target.action);
  });
}

function resetFilters() {
  state.filters = {
    search: '',
    status: '',
    town: '',
    service: '',
    date: '',
    contactMethod: '',
    priority: '',
    sort: 'newest',
  };
  $id('request-search').value = '';
  $id('filter-date').value = '';
  renderAll();
}

function renderRequestsTable() {
  const items = getFilteredRequests();
  const tbody = $id('requests-tbody');
  if (!items.length) {
    tbody.innerHTML = `<tr><td colspan="8">${escapeHtml(text('noResults'))}</td></tr>`;
    return;
  }

  tbody.innerHTML = items.map((item) => `
    <tr>
      <td class="table-client">
        <strong>${escapeHtml(item.name || 'Cliente sin nombre')}</strong>
        <span>${escapeHtml(item.email || 'Sin email')}</span>
      </td>
      <td class="table-stack">
        <strong>${escapeHtml(item.phone || 'Sin teléfono')}</strong>
        <span>${escapeHtml(item.contactMethod || '—')}</span>
      </td>
      <td>${escapeHtml(item.town || '—')}</td>
      <td>${escapeHtml(item.service || '—')}</td>
      <td><span class="status-badge status-${slugifyStatus(item.status)}">${escapeHtml(getStatusLabel(item.status))}</span></td>
      <td><span class="priority-badge priority-${item.priority}">${escapeHtml(getPriorityLabel(item.priority))}</span></td>
      <td>${formatDate(item.createdAt, true)}</td>
      <td>
        <div class="table-actions">
          <button class="icon-btn" data-open-request="${item.id}" title="Ver detalle"><i class="fa-solid fa-eye"></i></button>
          <button class="icon-btn" data-quick-wa="${item.id}" title="WhatsApp"><i class="fa-brands fa-whatsapp"></i></button>
          <button class="icon-btn" data-toggle-archive="${item.id}" title="${item.archived ? text('restore') : text('archive')}"><i class="fa-solid fa-box-archive"></i></button>
        </div>
      </td>
    </tr>
  `).join('');

  document.querySelectorAll('[data-open-request]').forEach((button) => {
    button.addEventListener('click', () => openRequestModal(button.dataset.openRequest));
  });
  document.querySelectorAll('[data-quick-wa]').forEach((button) => {
    button.addEventListener('click', () => quickContact(button.dataset.quickWa, 'whatsapp'));
  });
  document.querySelectorAll('[data-toggle-archive]').forEach((button) => {
    button.addEventListener('click', () => toggleArchiveRequest(button.dataset.toggleArchive));
  });
}

function renderCalendar() {
  const current = new Date(state.calendarDate);
  current.setDate(1);
  const start = new Date(current);
  start.setDate(start.getDate() - start.getDay());
  const statusFilter = $id('calendar-status-filter').value;
  const days = [];

  for (let i = 0; i < 35; i += 1) {
    const day = new Date(start);
    day.setDate(start.getDate() + i);
    const iso = day.toISOString().slice(0, 10);
    const entries = state.requests
      .filter((item) => !item.archived && (item.desiredDate || '').startsWith(iso))
      .filter((item) => !statusFilter || item.status === statusFilter);

    days.push({
      iso,
      date: day,
      currentMonth: day.getMonth() === current.getMonth(),
      entries,
    });
  }

  $id('calendar-month-label').textContent = new Intl.DateTimeFormat(state.lang === 'es' ? 'es-PR' : 'en-US', {
    month: 'long',
    year: 'numeric',
  }).format(current);

  $id('calendar-grid').innerHTML = days.map((day) => `
    <div class="calendar-day ${day.currentMonth ? '' : 'outside'}">
      <div class="day-label">
        <span>${day.date.getDate()}</span>
        <small>${day.entries.length ? `${day.entries.length}` : ''}</small>
      </div>
      ${day.entries.map((entry) => `
        <button class="calendar-item" data-open-request="${entry.id}">
          <strong>${escapeHtml(entry.name || 'Cliente')}</strong>
          <span>${escapeHtml(entry.service || 'Servicio')} · ${escapeHtml(getStatusLabel(entry.status))}</span>
        </button>
      `).join('')}
    </div>
  `).join('');

  document.querySelectorAll('.calendar-item[data-open-request]').forEach((button) => {
    button.addEventListener('click', () => openRequestModal(button.dataset.openRequest));
  });
}

function renderTestimonials() {
  $id('testimonials-tbody').innerHTML = state.testimonials.map((item) => `
    <tr>
      <td class="table-client"><strong>${escapeHtml(item.name)}</strong><span>${item.stars} ★</span></td>
      <td>${escapeHtml(item.town)}</td>
      <td>${escapeHtml(state.lang === 'es' ? item.serviceEs : item.serviceEn)}</td>
      <td>${item.approved ? 'Aprobado' : 'Pendiente'}</td>
      <td>${item.featured ? 'Sí' : 'No'}</td>
      <td>
        <div class="table-actions">
          <button class="icon-btn" data-edit-testimonial="${item.id}"><i class="fa-solid fa-pen"></i></button>
          <button class="icon-btn" data-toggle-approve-testimonial="${item.id}"><i class="fa-solid fa-check"></i></button>
          <button class="icon-btn" data-delete-testimonial="${item.id}"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('');

  attachEntityTableHandlers('testimonial');
}

function renderGalleryAdmin() {
  $id('gallery-admin-grid').innerHTML = state.gallery.map((item) => `
    <article class="gallery-admin-card">
      <img src="${escapeHtml(item.imageUrl)}" alt="${escapeHtml(item.title)}"/>
      <h4>${escapeHtml(item.title)}</h4>
      <p>${escapeHtml(item.description)}</p>
      <div class="badge-row">
        <span class="quick-pill">${escapeHtml(item.tag || 'Proyecto')}</span>
        <span class="quick-pill">${item.visible ? 'Visible' : 'Oculta'}</span>
      </div>
      <div class="table-actions" style="margin-top:12px">
        <button class="icon-btn" data-edit-gallery="${item.id}"><i class="fa-solid fa-pen"></i></button>
        <button class="icon-btn" data-toggle-gallery="${item.id}"><i class="fa-solid fa-eye"></i></button>
        <button class="icon-btn" data-delete-gallery="${item.id}"><i class="fa-solid fa-trash"></i></button>
      </div>
    </article>
  `).join('');

  attachEntityTableHandlers('gallery');
}

function renderServicesAdmin() {
  $id('services-tbody').innerHTML = state.services.map((item) => `
    <tr>
      <td>${escapeHtml(item.icon)}</td>
      <td class="table-client"><strong>${escapeHtml(state.lang === 'es' ? item.nameEs : item.nameEn)}</strong><span>${escapeHtml(item.nameEn)}</span></td>
      <td>${escapeHtml(state.lang === 'es' ? item.descEs : item.descEn)}</td>
      <td>${item.visible ? 'Sí' : 'No'}</td>
      <td>
        <div class="table-actions">
          <button class="icon-btn" data-edit-service="${item.id}"><i class="fa-solid fa-pen"></i></button>
          <button class="icon-btn" data-toggle-service="${item.id}"><i class="fa-solid fa-eye"></i></button>
          <button class="icon-btn" data-delete-service="${item.id}"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('');

  attachEntityTableHandlers('service');
}

function renderFaqAdmin() {
  $id('faq-tbody').innerHTML = state.faq.map((item) => `
    <tr>
      <td>${item.order || 0}</td>
      <td class="table-client"><strong>${escapeHtml(state.lang === 'es' ? item.qEs : item.qEn)}</strong><span>${escapeHtml(state.lang === 'es' ? item.aEs : item.aEn)}</span></td>
      <td>${item.active ? 'Activa' : 'Oculta'}</td>
      <td>
        <div class="table-actions">
          <button class="icon-btn" data-edit-faq="${item.id}"><i class="fa-solid fa-pen"></i></button>
          <button class="icon-btn" data-toggle-faq="${item.id}"><i class="fa-solid fa-eye"></i></button>
          <button class="icon-btn" data-delete-faq="${item.id}"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('');

  attachEntityTableHandlers('faq');
}

function renderSettings() {
  const form = $id('settings-form');
  Object.entries(state.settings).forEach(([key, value]) => {
    const field = form.elements.namedItem(key);
    if (!field) return;
    if (field.type === 'checkbox') {
      field.checked = Boolean(value);
    } else {
      field.value = value;
    }
  });
}

function renderActivity() {
  $id('activity-log').innerHTML = state.activity.map((entry) => `
    <div class="activity-item">
      <strong>${escapeHtml(entry.message)}</strong>
      <p>${escapeHtml(entry.meta || '')}</p>
      <small>${formatDate(entry.at, true)}</small>
    </div>
  `).join('') || `<p>${escapeHtml(text('noHistory'))}</p>`;
}

function renderNotificationCounters() {
  const counts = getCounts();
  $id('nav-new-count').textContent = counts.unseen;
  $id('topbar-new-count').textContent = counts.unseen;
}

function openRequestModal(requestId) {
  const request = state.requests.find((item) => item.id === requestId);
  if (!request) return;
  request.seenByAdmin = true;
  request.updatedAt = new Date().toISOString();
  saveJSON(STORAGE_KEYS.requests, state.requests);
  renderNotificationCounters();

  const modal = $id('request-modal');
  const body = $id('request-modal-body');
  body.innerHTML = `
    <div class="card-head">
      <div>
        <p class="eyebrow">${escapeHtml(text('detailTitle'))}</p>
        <h3>${escapeHtml(request.name || 'Cliente sin nombre')}</h3>
      </div>
      <div class="badge-row">
        <span class="status-badge status-${slugifyStatus(request.status)}">${escapeHtml(getStatusLabel(request.status))}</span>
        <span class="priority-badge priority-${request.priority}">${escapeHtml(getPriorityLabel(request.priority))}</span>
      </div>
    </div>
    <div class="detail-layout">
      <div class="detail-panel">
        <h4>Información completa</h4>
        <div class="detail-list">
          <div><span>Teléfono</span><strong>${escapeHtml(request.phone || '—')}</strong></div>
          <div><span>Email</span><strong>${escapeHtml(request.email || '—')}</strong></div>
          <div><span>Pueblo</span><strong>${escapeHtml(request.town || '—')}</strong></div>
          <div><span>Dirección o área</span><p>${escapeHtml(request.address || '—')}</p></div>
          <div><span>Servicio</span><strong>${escapeHtml(request.service || '—')}</strong></div>
          <div><span>Medidas</span><p>${escapeHtml(request.measures || '—')}</p></div>
          <div><span>Descripción</span><p>${escapeHtml(request.description || '—')}</p></div>
          <div><span>Fecha deseada</span><strong>${formatDate(request.desiredDate)}</strong></div>
          <div><span>Método preferido</span><strong>${escapeHtml(request.contactMethod || '—')}</strong></div>
          <div><span>Recibida</span><strong>${formatDate(request.createdAt, true)}</strong></div>
        </div>
        <div style="margin-top:18px">
          <h4>Imágenes adjuntas</h4>
          ${request.images.length ? `<div class="image-grid">${request.images.map((src, index) => `<img src="${escapeHtml(src)}" alt="Adjunto ${index + 1}"/>`).join('')}</div>` : `<p>${escapeHtml(text('noImages'))}</p>`}
        </div>
      </div>
      <div class="detail-panel">
        <h4>Acciones rápidas</h4>
        <div class="modal-action-grid">
          <a class="btn btn-outline" href="tel:${escapeHtml(request.phone || '')}"><i class="fa-solid fa-phone"></i>${escapeHtml(text('call'))}</a>
          <a class="btn btn-outline" href="${escapeHtml(buildWhatsAppUrl(request))}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp"></i>${escapeHtml(text('whatsapp'))}</a>
          <a class="btn btn-outline" href="mailto:${escapeHtml(request.email || state.settings.contactEmail || '')}"><i class="fa-solid fa-envelope"></i>${escapeHtml(text('email'))}</a>
        </div>
        <div class="field" style="margin-top:18px">
          <span>${escapeHtml(text('status'))}</span>
          <select id="detail-status">${STATUS_OPTIONS.map((status) => `<option value="${escapeHtml(status)}" ${request.status === status ? 'selected' : ''}>${escapeHtml(getStatusLabel(status))}</option>`).join('')}</select>
        </div>
        <div class="field" style="margin-top:14px">
          <span>${escapeHtml(text('priority'))}</span>
          <select id="detail-priority">${PRIORITY_OPTIONS.map((priority) => `<option value="${priority}" ${request.priority === priority ? 'selected' : ''}>${escapeHtml(getPriorityLabel(priority))}</option>`).join('')}</select>
        </div>
        <div class="field" style="margin-top:14px">
          <span>${escapeHtml(text('internalNotes'))}</span>
          <textarea id="detail-note-input" rows="4" placeholder="${state.lang === 'es' ? 'Escribe una nota privada...' : 'Write a private note...'}"></textarea>
        </div>
        <div class="request-actions-row" style="margin-top:16px">
          <button class="btn btn-primary" id="save-request-btn"><i class="fa-solid fa-floppy-disk"></i>${escapeHtml(text('saveRequest'))}</button>
          <button class="btn btn-outline" id="add-request-note-btn"><i class="fa-solid fa-note-sticky"></i>${escapeHtml(text('addNote'))}</button>
          <button class="btn btn-outline" id="archive-request-btn"><i class="fa-solid fa-box-archive"></i>${escapeHtml(request.archived ? text('restore') : text('archive'))}</button>
          <button class="btn btn-outline" id="delete-request-btn"><i class="fa-solid fa-trash"></i>${escapeHtml(request.archived ? text('permanentDelete') : text('delete'))}</button>
        </div>
        <div style="margin-top:18px">
          <h4>${escapeHtml(text('internalNotes'))}</h4>
          <div class="note-list">${request.notes.length ? request.notes.map((note) => `
            <div class="note-item">
              <p>${escapeHtml(note.text)}</p>
              <small>${formatDate(note.at, true)}</small>
            </div>
          `).join('') : `<p>${escapeHtml(text('noNotes'))}</p>`}</div>
        </div>
        <div style="margin-top:18px">
          <h4>${escapeHtml(text('history'))}</h4>
          <div class="history-list">${request.history.length ? request.history.map((entry) => `
            <div class="history-item">
              <strong>${escapeHtml(entry.message)}</strong>
              <small>${formatDate(entry.at, true)}</small>
            </div>
          `).join('') : `<p>${escapeHtml(text('noHistory'))}</p>`}</div>
        </div>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  bindRequestModalActions(request.id);
}

function buildWhatsAppUrl(request) {
  const statusMessages = {
    'Nueva': state.settings.waMessage,
    'En revisión': 'Hola, somos SIEI Ensamblaje. Recibimos tu solicitud y estamos revisando los detalles para prepararte una respuesta.',
    'Cotización enviada': 'Hola, somos SIEI Ensamblaje. Ya preparamos tu cotización y queremos confirmar que la hayas recibido.',
    'Aprobada': 'Hola, somos SIEI Ensamblaje. Gracias por aprobar la cotización. Estamos coordinando los próximos pasos.',
    'Completada': 'Hola, somos SIEI Ensamblaje. Gracias por confiar en nosotros. Esperamos que el trabajo realizado haya sido de tu agrado.',
    'Cancelada': 'Hola, somos SIEI Ensamblaje. Quedamos disponibles si deseas retomar tu solicitud más adelante.',
  };
  const message = statusMessages[request.status] || state.settings.waMessage;
  const number = (request.phone || '').replace(/\D/g, '') || state.settings.whatsapp;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function bindRequestModalActions(requestId) {
  const request = state.requests.find((item) => item.id === requestId);
  if (!request) return;

  $id('save-request-btn').addEventListener('click', () => {
    const newStatus = $id('detail-status').value;
    const newPriority = $id('detail-priority').value;
    if (request.status !== newStatus) {
      request.status = newStatus;
      request.history.unshift(defaultHistoryEntry(`Estado cambiado a ${newStatus}.`, new Date().toISOString(), 'admin'));
      addActivity('Estado de solicitud actualizado.', `${request.name} → ${newStatus}`);
    }
    if (request.priority !== newPriority) {
      request.priority = newPriority;
      request.history.unshift(defaultHistoryEntry(`Prioridad cambiada a ${getPriorityLabel(newPriority)}.`, new Date().toISOString(), 'admin'));
      addActivity('Prioridad de solicitud actualizada.', `${request.name} → ${getPriorityLabel(newPriority)}`);
    }
    request.updatedAt = new Date().toISOString();
    saveJSON(STORAGE_KEYS.requests, state.requests);
    toast(text('saved'));
    renderAll();
    openRequestModal(requestId);
  });

  $id('add-request-note-btn').addEventListener('click', () => {
    const noteInput = $id('detail-note-input');
    const textValue = noteInput.value.trim();
    if (!textValue) return;
    request.notes.unshift({ id: uid(), text: textValue, at: new Date().toISOString() });
    request.history.unshift(defaultHistoryEntry('Se añadió una nota interna.', new Date().toISOString(), 'admin'));
    request.updatedAt = new Date().toISOString();
    saveJSON(STORAGE_KEYS.requests, state.requests);
    addActivity('Nota interna añadida.', request.name);
    toast(text('saved'));
    renderAll();
    openRequestModal(requestId);
  });

  $id('archive-request-btn').addEventListener('click', () => toggleArchiveRequest(requestId, true));
  $id('delete-request-btn').addEventListener('click', () => deleteRequest(requestId, request.archived));
}

function toggleArchiveRequest(requestId, keepModalOpen = false) {
  const request = state.requests.find((item) => item.id === requestId);
  if (!request) return;
  request.archived = !request.archived;
  request.updatedAt = new Date().toISOString();
  request.history.unshift(defaultHistoryEntry(request.archived ? 'Solicitud archivada.' : 'Solicitud restaurada.', request.updatedAt, 'admin'));
  saveJSON(STORAGE_KEYS.requests, state.requests);
  addActivity(request.archived ? 'Solicitud archivada.' : 'Solicitud restaurada.', request.name);
  toast(request.archived ? text('archived') : text('restored'));
  renderAll();
  if (keepModalOpen) {
    closeModal('request-modal');
  }
}

function deleteRequest(requestId, permanent = false) {
  const request = state.requests.find((item) => item.id === requestId);
  if (!request) return;
  const confirmed = window.confirm(permanent
    ? '¿Eliminar permanentemente esta solicitud archivada?'
    : '¿Deseas eliminar esta solicitud? Si prefieres, puedes archivarla.');
  if (!confirmed) return;

  state.requests = state.requests.filter((item) => item.id !== requestId);
  saveJSON(STORAGE_KEYS.requests, state.requests);
  addActivity('Solicitud eliminada.', request.name);
  toast(text('deleted'));
  closeModal('request-modal');
  renderAll();
}

function quickContact(requestId, type) {
  const request = state.requests.find((item) => item.id === requestId);
  if (!request) return;
  const map = {
    whatsapp: () => window.open(buildWhatsAppUrl(request), '_blank', 'noopener'),
    email: () => window.location.href = `mailto:${request.email}`,
    call: () => window.location.href = `tel:${request.phone}`,
  };
  map[type]?.();
}

function attachEntityTableHandlers(entity) {
  document.querySelectorAll(`[data-edit-${entity}]`).forEach((button) => {
    button.addEventListener('click', () => openEntityModal(entity, button.dataset[`edit${capitalize(entity)}`]));
  });
  document.querySelectorAll(`[data-toggle-${entity}]`).forEach((button) => {
    button.addEventListener('click', () => toggleEntityVisibility(entity, button.dataset[`toggle${capitalize(entity)}`]));
  });
  document.querySelectorAll(`[data-delete-${entity}]`).forEach((button) => {
    button.addEventListener('click', () => deleteEntity(entity, button.dataset[`delete${capitalize(entity)}`]));
  });
  if (entity === 'testimonial') {
    document.querySelectorAll('[data-toggle-approve-testimonial]').forEach((button) => {
      button.addEventListener('click', () => toggleTestimonialApproval(button.dataset.toggleApproveTestimonial));
    });
  }
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function getEntityCollection(entity) {
  return {
    testimonial: state.testimonials,
    gallery: state.gallery,
    service: state.services,
    faq: state.faq,
  }[entity];
}

function setEntityCollection(entity, items) {
  if (entity === 'testimonial') state.testimonials = items;
  if (entity === 'gallery') state.gallery = items;
  if (entity === 'service') state.services = items;
  if (entity === 'faq') state.faq = items;
}

function toggleEntityVisibility(entity, id) {
  const items = getEntityCollection(entity);
  const item = items.find((entry) => entry.id === id);
  if (!item) return;
  if (entity === 'testimonial') item.active = !item.active;
  if (entity === 'gallery') item.visible = !item.visible;
  if (entity === 'service') item.visible = !item.visible;
  if (entity === 'faq') item.active = !item.active;
  saveAll();
  addActivity('Visibilidad actualizada.', `${entity} · ${id}`);
  renderAll();
}

function deleteEntity(entity, id) {
  if (!window.confirm('¿Seguro que deseas eliminar este elemento?')) return;
  const items = getEntityCollection(entity).filter((entry) => entry.id !== id);
  setEntityCollection(entity, items);
  saveAll();
  addActivity('Elemento eliminado del panel.', entity);
  toast(text('deleted'));
  renderAll();
}

function toggleTestimonialApproval(id) {
  const item = state.testimonials.find((entry) => entry.id === id);
  if (!item) return;
  item.approved = !item.approved;
  saveAll();
  addActivity('Estado de testimonio actualizado.', item.name);
  toast(text('saved'));
  renderAll();
}

function openEntityModal(entity, id = '') {
  const modal = $id('entity-modal');
  const body = $id('entity-modal-body');
  const item = id ? getEntityCollection(entity).find((entry) => entry.id === id) : null;

  const forms = {
    testimonial: renderTestimonialForm(item),
    gallery: renderGalleryForm(item),
    service: renderServiceForm(item),
    faq: renderFaqForm(item),
  };

  body.innerHTML = forms[entity];
  modal.classList.remove('hidden');
  bindEntityForm(entity, item);
}

function renderTestimonialForm(item) {
  return `
    <form class="entity-form" id="entity-form">
      <h3>${item ? 'Editar testimonio' : 'Nuevo testimonio'}</h3>
      <label class="field"><span>Nombre</span><input name="name" value="${escapeHtml(item?.name || '')}" required/></label>
      <label class="field"><span>Pueblo</span><input name="town" value="${escapeHtml(item?.town || '')}" required/></label>
      <label class="field"><span>Servicio (ES)</span><input name="serviceEs" value="${escapeHtml(item?.serviceEs || '')}" required/></label>
      <label class="field"><span>Service (EN)</span><input name="serviceEn" value="${escapeHtml(item?.serviceEn || '')}" required/></label>
      <label class="field"><span>Texto (ES)</span><textarea name="textEs" rows="4" required>${escapeHtml(item?.textEs || '')}</textarea></label>
      <label class="field"><span>Text (EN)</span><textarea name="textEn" rows="4" required>${escapeHtml(item?.textEn || '')}</textarea></label>
      <label class="field"><span>Estrellas</span><input name="stars" type="number" min="1" max="5" value="${escapeHtml(item?.stars || 5)}"/></label>
      <label class="switch-row"><input name="approved" type="checkbox" ${item?.approved ? 'checked' : ''}/> Aprobado</label>
      <label class="switch-row"><input name="featured" type="checkbox" ${item?.featured ? 'checked' : ''}/> Destacado</label>
      <label class="switch-row"><input name="active" type="checkbox" ${item?.active ?? true ? 'checked' : ''}/> Visible</label>
      <div class="entity-form-actions"><button type="button" class="btn btn-outline" data-close-modal="entity-modal">Cancelar</button><button class="btn btn-primary" type="submit">Guardar</button></div>
    </form>
  `;
}

function renderGalleryForm(item) {
  return `
    <form class="entity-form" id="entity-form">
      <h3>${item ? 'Editar imagen' : 'Nueva imagen'}</h3>
      <label class="field"><span>Título</span><input name="title" value="${escapeHtml(item?.title || '')}" required/></label>
      <label class="field"><span>Descripción</span><textarea name="description" rows="4">${escapeHtml(item?.description || '')}</textarea></label>
      <label class="field"><span>URL o ruta de imagen</span><input name="imageUrl" value="${escapeHtml(item?.imageUrl || '')}" required/></label>
      <label class="field"><span>Etiqueta</span><select name="tag"><option value="Antes" ${item?.tag === 'Antes' ? 'selected' : ''}>Antes</option><option value="Después" ${item?.tag === 'Después' ? 'selected' : ''}>Después</option><option value="Proyecto" ${item?.tag === 'Proyecto' ? 'selected' : ''}>Proyecto</option></select></label>
      <label class="switch-row"><input name="visible" type="checkbox" ${item?.visible ?? true ? 'checked' : ''}/> Visible en la web</label>
      <div class="entity-form-actions"><button type="button" class="btn btn-outline" data-close-modal="entity-modal">Cancelar</button><button class="btn btn-primary" type="submit">Guardar</button></div>
    </form>
  `;
}

function renderServiceForm(item) {
  return `
    <form class="entity-form" id="entity-form">
      <h3>${item ? 'Editar servicio' : 'Nuevo servicio'}</h3>
      <label class="field"><span>Icono</span><input name="icon" value="${escapeHtml(item?.icon || '')}" required/></label>
      <label class="field"><span>Nombre (ES)</span><input name="nameEs" value="${escapeHtml(item?.nameEs || '')}" required/></label>
      <label class="field"><span>Name (EN)</span><input name="nameEn" value="${escapeHtml(item?.nameEn || '')}" required/></label>
      <label class="field"><span>Descripción (ES)</span><textarea name="descEs" rows="3" required>${escapeHtml(item?.descEs || '')}</textarea></label>
      <label class="field"><span>Description (EN)</span><textarea name="descEn" rows="3" required>${escapeHtml(item?.descEn || '')}</textarea></label>
      <label class="switch-row"><input name="visible" type="checkbox" ${item?.visible ?? true ? 'checked' : ''}/> Visible</label>
      <div class="entity-form-actions"><button type="button" class="btn btn-outline" data-close-modal="entity-modal">Cancelar</button><button class="btn btn-primary" type="submit">Guardar</button></div>
    </form>
  `;
}

function renderFaqForm(item) {
  return `
    <form class="entity-form" id="entity-form">
      <h3>${item ? 'Editar pregunta' : 'Nueva pregunta'}</h3>
      <label class="field"><span>Orden</span><input name="order" type="number" value="${escapeHtml(item?.order || state.faq.length + 1)}" required/></label>
      <label class="field"><span>Pregunta (ES)</span><input name="qEs" value="${escapeHtml(item?.qEs || '')}" required/></label>
      <label class="field"><span>Question (EN)</span><input name="qEn" value="${escapeHtml(item?.qEn || '')}" required/></label>
      <label class="field"><span>Respuesta (ES)</span><textarea name="aEs" rows="4" required>${escapeHtml(item?.aEs || '')}</textarea></label>
      <label class="field"><span>Answer (EN)</span><textarea name="aEn" rows="4" required>${escapeHtml(item?.aEn || '')}</textarea></label>
      <label class="switch-row"><input name="active" type="checkbox" ${item?.active ?? true ? 'checked' : ''}/> Activa</label>
      <div class="entity-form-actions"><button type="button" class="btn btn-outline" data-close-modal="entity-modal">Cancelar</button><button class="btn btn-primary" type="submit">Guardar</button></div>
    </form>
  `;
}

function formToObject(form) {
  const data = new FormData(form);
  const obj = {};
  data.forEach((value, key) => {
    obj[key] = value;
  });
  form.querySelectorAll('input[type="checkbox"]').forEach((input) => {
    obj[input.name] = input.checked;
  });
  return obj;
}

function bindEntityForm(entity, item) {
  const form = $id('entity-form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = formToObject(form);
    const collection = [...getEntityCollection(entity)];

    const normalized = {
      testimonial: () => ({
        id: item?.id || uid(),
        name: data.name,
        town: data.town,
        serviceEs: data.serviceEs,
        serviceEn: data.serviceEn,
        textEs: data.textEs,
        textEn: data.textEn,
        stars: Number(data.stars) || 5,
        approved: Boolean(data.approved),
        featured: Boolean(data.featured),
        active: Boolean(data.active),
      }),
      gallery: () => ({
        id: item?.id || uid(),
        title: data.title,
        description: data.description,
        imageUrl: data.imageUrl,
        tag: data.tag,
        visible: Boolean(data.visible),
      }),
      service: () => ({
        id: item?.id || uid(),
        icon: data.icon,
        nameEs: data.nameEs,
        nameEn: data.nameEn,
        descEs: data.descEs,
        descEn: data.descEn,
        visible: Boolean(data.visible),
      }),
      faq: () => ({
        id: item?.id || uid(),
        order: Number(data.order) || 1,
        qEs: data.qEs,
        qEn: data.qEn,
        aEs: data.aEs,
        aEn: data.aEn,
        active: Boolean(data.active),
      }),
    }[entity]();

    const index = collection.findIndex((entry) => entry.id === normalized.id);
    if (index >= 0) collection[index] = normalized;
    else collection.unshift(normalized);
    setEntityCollection(entity, collection);
    saveAll();
    addActivity('Contenido del panel actualizado.', entity);
    toast(text('saved'));
    closeModal('entity-modal');
    renderAll();
  });
}

function renderAll() {
  state.publicContent = loadJSON(STORAGE_KEYS.publicContent, state.publicContent);
  renderSectionTitle();
  renderNotificationCounters();
  $id('toggle-archived-btn').innerHTML = `<i class="fa-solid fa-box-archive"></i> ${state.showingArchived ? text('active') : text('archivedOnly')}`;
  renderDashboard();
  renderRequestFilters();
  renderQuickFilters();
  renderRequestsTable();
  renderCalendar();
  renderTestimonials();
  renderGalleryAdmin();
  renderServicesAdmin();
  renderFaqAdmin();
  renderSettings();
  renderActivity();
}

function markAllSeen() {
  state.requests.forEach((item) => {
    item.seenByAdmin = true;
  });
  saveJSON(STORAGE_KEYS.requests, state.requests);
  toast(text('seen'));
  renderNotificationCounters();
  renderDashboard();
}

function saveSettings(event) {
  event?.preventDefault();
  const data = formToObject($id('settings-form'));
  state.settings = {
    ...state.settings,
    ...data,
  };
  saveJSON(STORAGE_KEYS.settings, state.settings);
  applyBrandSettings();
  addActivity('Configuración general guardada.', state.settings.whatsapp);
  toast(text('saved'));
}

function exportRequests(asExcel = false) {
  const items = getFilteredRequests();
  const rows = items.map((item) => ({
    cliente: item.name,
    telefono: item.phone,
    email: item.email,
    pueblo: item.town,
    direccion: item.address,
    servicio: item.service,
    medidas: item.measures,
    descripcion: item.description,
    fecha_deseada: item.desiredDate,
    contacto: item.contactMethod,
    estado: item.status,
    prioridad: item.priority,
    enviada: item.createdAt,
  }));
  const headers = Object.keys(rows[0] || { cliente: '' });
  const csv = [
    headers.join(','),
    ...rows.map((row) => headers.map((header) => `"${String(row[header] || '').replace(/"/g, '""')}"`).join(',')),
  ].join('\n');
  const blob = new Blob([csv], { type: asExcel ? 'application/vnd.ms-excel' : 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = asExcel ? 'siei-solicitudes.xls' : 'siei-solicitudes.csv';
  link.click();
  URL.revokeObjectURL(url);
}

function downloadMonthReport() {
  const currentMonth = monthKey(new Date().toISOString());
  const monthRequests = state.requests.filter((item) => !item.archived && monthKey(item.createdAt) === currentMonth);
  const byTown = topEntries(getCountMap(monthRequests, 'town'), 5);
  const byService = topEntries(getCountMap(monthRequests, 'service'), 5);
  const content = [
    'Reporte mensual - SIEI Ensamblaje',
    `Mes: ${currentMonth}`,
    `Total solicitudes: ${monthRequests.length}`,
    `Completadas: ${monthRequests.filter((item) => item.status === 'Completada').length}`,
    `Canceladas: ${monthRequests.filter((item) => item.status === 'Cancelada').length}`,
    '',
    'Top pueblos:',
    ...byTown.map((entry) => `- ${entry.label}: ${entry.count}`),
    '',
    'Top servicios:',
    ...byService.map((entry) => `- ${entry.label}: ${entry.count}`),
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `reporte-siei-${currentMonth}.txt`;
  link.click();
  URL.revokeObjectURL(url);
}

function closeModal(id) {
  $id(id).classList.add('hidden');
}

function toast(message, body = '') {
  const stack = $id('toast-stack');
  const node = document.createElement('div');
  node.className = 'toast';
  node.innerHTML = `<strong>${escapeHtml(message)}</strong>${body ? `<p>${escapeHtml(body)}</p>` : ''}`;
  stack.appendChild(node);
  setTimeout(() => node.remove(), 3200);
}

function bindStaticEvents() {
  $id('login-form').addEventListener('submit', login);
  $id('topbar-logout').addEventListener('click', logout);
  $id('sidebar-close-session').addEventListener('click', logout);
  $id('admin-theme-toggle').addEventListener('click', toggleTheme);
  $id('admin-lang-toggle').addEventListener('click', toggleLang);
  $id('mark-seen-btn').addEventListener('click', markAllSeen);
  $id('save-settings-btn').addEventListener('click', saveSettings);
  $id('export-csv-btn').addEventListener('click', () => exportRequests(false));
  $id('export-excel-btn').addEventListener('click', () => exportRequests(true));
  $id('download-month-report').addEventListener('click', downloadMonthReport);
  $id('toggle-archived-btn').addEventListener('click', () => {
    state.showingArchived = !state.showingArchived;
    $id('toggle-archived-btn').innerHTML = `<i class="fa-solid fa-box-archive"></i> ${state.showingArchived ? text('active') : text('archivedOnly')}`;
    renderRequestsTable();
  });

  document.querySelectorAll('.nav-link').forEach((button) => {
    button.addEventListener('click', () => setSection(button.dataset.section));
  });
  document.querySelectorAll('[data-close-modal]').forEach((button) => {
    button.addEventListener('click', () => closeModal(button.dataset.closeModal));
  });
  document.querySelectorAll('.modal').forEach((modal) => {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) modal.classList.add('hidden');
    });
  });

  $id('request-search').addEventListener('input', (event) => {
    state.filters.search = event.target.value;
    renderRequestsTable();
  });
  $id('filter-status').addEventListener('change', (event) => {
    state.filters.status = event.target.value;
    renderRequestsTable();
  });
  $id('filter-town').addEventListener('change', (event) => {
    state.filters.town = event.target.value;
    renderRequestsTable();
  });
  $id('filter-service').addEventListener('change', (event) => {
    state.filters.service = event.target.value;
    renderRequestsTable();
  });
  $id('filter-date').addEventListener('change', (event) => {
    state.filters.date = event.target.value;
    renderRequestsTable();
  });
  $id('filter-contact').addEventListener('change', (event) => {
    state.filters.contactMethod = event.target.value;
    renderRequestsTable();
  });
  $id('filter-priority').addEventListener('change', (event) => {
    state.filters.priority = event.target.value;
    renderRequestsTable();
  });
  $id('request-sort').addEventListener('change', (event) => {
    state.filters.sort = event.target.value;
    renderRequestsTable();
  });
  $id('calendar-status-filter').addEventListener('change', renderCalendar);
  $id('calendar-prev').addEventListener('click', () => {
    state.calendarDate.setMonth(state.calendarDate.getMonth() - 1);
    renderCalendar();
  });
  $id('calendar-next').addEventListener('click', () => {
    state.calendarDate.setMonth(state.calendarDate.getMonth() + 1);
    renderCalendar();
  });
  $id('add-testimonial-btn').addEventListener('click', () => openEntityModal('testimonial'));
  $id('add-gallery-btn').addEventListener('click', () => openEntityModal('gallery'));
  $id('add-service-btn').addEventListener('click', () => openEntityModal('service'));
  $id('add-faq-btn').addEventListener('click', () => openEntityModal('faq'));
  $id('clear-activity-btn').addEventListener('click', () => {
    if (!window.confirm('¿Limpiar historial de actividad?')) return;
    state.activity = [];
    saveJSON(STORAGE_KEYS.activity, state.activity);
    renderActivity();
  });

  $id('sidebar-toggle').addEventListener('click', () => $id('sidebar').classList.toggle('open'));
}

function init() {
  normalizeData();
  applyBrandSettings();
  applyTheme(state.theme);
  bindStaticEvents();

  const session = getStoredSession();
  showApp(Boolean(session?.loggedIn));
  applyLang(state.lang);
  setSection('dashboard');

  if (session?.loggedIn) {
    renderAll();
  }
}

document.addEventListener('DOMContentLoaded', init);
