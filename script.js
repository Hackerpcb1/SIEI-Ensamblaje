/* ============================================================
   SIEI ENSAMBLAJE — script.js
   Main page logic: i18n, theme, chatbot, form, map, animations
   ============================================================ */

'use strict';

/* ── TRANSLATIONS ─────────────────────────────────────────── */
const T = {
  es: {
    popupTitle:'¿Necesitas un servicio para tu hogar o negocio?',
    popupSub:'Solicita una cotización y nuestro equipo te responderá dentro de 24 horas laborables.',
    popupQuote:'Solicitar cotización',
    popupSkip:'Continuar navegando',
    popupMode:'Modo de pantalla:',
    darkMode:'Oscuro',
    lightMode:'Claro',
    heroBadge:'Barranquitas, Puerto Rico · Toda la isla',
    heroTitle:'<span class="text-brand">Construimos</span>, instalamos y <span class="text-brand">transformamos</span> espacios en <span class="text-soft">todo Puerto Rico</span>',
    heroSub:'En SIEI Ensamblaje ofrecemos soluciones profesionales en ensamblaje, instalaciones y mejoras del hogar, con atención personalizada y servicio en toda la isla.',
    heroCtaQuote:'Solicitar cotización',
    heroCtaWa:'Contactar por WhatsApp',
    followUs:'Síguenos:',
    stat1:'Pueblos con servicio',
    stat2:'Tipos de servicio',
    stat3:'Horas de respuesta',
    stat4:'Atención personalizada',
    servicesTag:'Nuestros servicios',
    servicesTitle:'Lo que hacemos para ti',
    servicesSub:'Ofrecemos una amplia variedad de soluciones para tu hogar o negocio, adaptadas a tus necesidades y presupuesto.',
    processTag:'Cómo trabajamos',
    processTitle:'Nuestro proceso',
    whyTag:'¿Por qué elegirnos?',
    whyTitle:'Razones para confiar en nosotros',
    quoteTag:'Cotización personalizada',
    quoteTitle:'Solicita tu cotización',
    quoteSub:'Completa el formulario y nos pondremos en contacto dentro de 24 horas laborables.',
    quoteCardTitle:'¿Por qué cotizar con nosotros?',
    quoteCardSub:'Cada cotización es gratuita, personalizada y no tiene compromiso. El costo depende de las medidas, materiales, ubicación, tipo de servicio y complejidad del proyecto.',
    qf1:'Costo sujeto a la distancia y ubicación del servicio',
    qf2:'Servicio en toda Puerto Rico',
    qf3:'Respuesta en ~24 horas laborables',
    qf4:'Evaluación según medidas y fotos',
    qf5:'Atención personalizada',
    fName:'Nombre completo', fNameErr:'Por favor ingresa tu nombre',
    fPhone:'Teléfono', fPhoneErr:'Por favor ingresa tu teléfono',
    fEmail:'Correo electrónico',
    fTown:'Pueblo', fTownErr:'Por favor selecciona tu pueblo',
    fTownPlaceholder:'Selecciona tu pueblo',
    fAddress:'Dirección o área aproximada',
    fService:'Servicio que necesita', fServiceErr:'Por favor selecciona un servicio',
    fServicePlaceholder:'Selecciona un servicio',
    fMeasures:'Medidas aproximadas',
    fDate:'Fecha deseada',
    fContactMethod:'Método preferido de contacto',
    fContactCall:'Llamada', fContactEmail:'Correo electrónico',
    fDesc:'Descripción del trabajo', fDescErr:'Por favor describe el trabajo',
    fImages:'Imágenes del área o proyecto',
    fImagesDrop:'Arrastra imágenes aquí o haz clic para seleccionar',
    fImagesNote:'JPG, PNG, HEIC · Máximo 5 imágenes',
    formSubmit:'Enviar solicitud',
    formSuccessTitle:'¡Solicitud enviada!',
    formSuccessSub:'Te contactaremos dentro de 24 horas laborables.',
    svc1:'Ensamblaje de muebles', svc2:'Mejoras del hogar',
    svc3:'Instalación de lámparas', svc4:'Instalación de wall panel',
    svc5:'Instalaciones generales', svc6:'Gypsum board',
    svc7:'Fascias', svc8:'Instalación de pisos en vinil',
    aboutTag:'Sobre nosotros',
    aboutTitle:'Empresa profesional a tu servicio',
    aboutP1:'SIEI Ensamblaje nace con el propósito de ofrecer soluciones confiables, organizadas y profesionales para hogares y negocios en Puerto Rico. Nos especializamos en ensamblaje, instalaciones y mejoras del hogar, adaptándonos a las necesidades de cada cliente y cada espacio.',
    aboutP2:'Desde Barranquitas, brindamos servicio a toda la isla, trabajando con compromiso, puntualidad y atención al detalle.',
    videoPlaceholder:'Video de la empresa próximamente',
    videoNote:'Coloca tu video en assets/video-placeholder.mp4',
    videoNotSupported:'Tu navegador no soporta video.',
    availBadge:'Disponible lunes a viernes',
    availTitle:'Nuestra disponibilidad',
    availP1:'Atendemos solicitudes de lunes a viernes y respondemos dentro de un periodo aproximado de 24 horas laborables.',
    availP2:'Cada solicitud se revisa cuidadosamente para preparar una cotización personalizada según medidas, materiales, ubicación y complejidad del trabajo.',
    dayMon:'Lunes', dayTue:'Martes', dayWed:'Miércoles', dayThu:'Jueves',
    dayFri:'Viernes', daySat:'Sábado', daySun:'Domingo',
    availNote:'* Domingo permanecemos cerrados. Solicitudes recibidas fuera de horario se atienden al siguiente día laborable.',
    mapTag:'Área de servicio',
    mapTitle:'Servicio en toda la isla',
    mapSub:'Estamos basados en Barranquitas, pero brindamos servicio a los 78 pueblos de Puerto Rico.',
    mapNote:'📍 Barranquitas, Puerto Rico · Servicio disponible en los 78 pueblos de Puerto Rico',
    testimonialsTag:'Testimonios',
    testimonialsTitle:'Lo que dicen nuestros clientes',
    galleryTag:'Galería',
    galleryTitle:'Nuestros proyectos',
    gallerySub:'Ejemplos editables — reemplaza con fotos de tus proyectos reales.',
    faqTag:'FAQ',
    faqTitle:'Preguntas frecuentes',
    faqSub:'¿Tienes dudas? Aquí respondemos las más comunes.',
    faqWa:'Pregúntanos por WhatsApp',
    contactTag:'Contacto',
    contactTitle:'¿Listo para comenzar?',
    contactSub:'Contáctanos por el método que prefieras. Estamos listos para ayudarte.',
    contactLocation:'Ubicación', contactHours:'Disponibilidad',
    contactHoursVal:'Lunes – Viernes<br/>Respuesta ~24 hrs',
    contactService:'Área de servicio', contactServiceVal:'Toda la isla de Puerto Rico',
    footerDesc:'Soluciones profesionales en ensamblaje, instalaciones y mejoras del hogar en todo Puerto Rico. Basados en Barranquitas.',
    footerServices:'Servicios', footerLinks:'Navegación', footerContact:'Contacto',
    footerHours:'⏱ Lun–Vie · 24 hrs resp.',
    footerRights:'Todos los derechos reservados.',
    footerMadeWith:'Hecho con', footerIn:'en',
    menuHome:'Inicio', menuServices:'Servicios', menuQuote:'Solicitar cotización',
    menuAbout:'Sobre nosotros', menuMap:'Mapa', menuTestimonials:'Testimonios',
    menuFaq:'Preguntas frecuentes', menuContact:'Contacto', menuAdmin:'Panel administrador',
    menuLang:'Cambiar a English', menuTheme:'Cambiar a modo claro',
    tooltipChat:'Asistente virtual',
    chatName:'Asistente SIEI', chatStatus:'En línea · Respuesta inmediata',
    chatPlaceholder:'Escribe tu mensaje...',
    chatWelcome:'¡Hola! 👋 Soy el asistente virtual de SIEI Ensamblaje. ¿En qué puedo ayudarte hoy?',
    chatBtnServices:'Ver servicios', chatBtnQuote:'Solicitar cotización',
    chatBtnWa:'Hablar por WhatsApp', chatBtnMap:'Ver área de servicio',
  },
  en: {
    popupTitle:'Do you need a service for your home or business?',
    popupSub:'Request a quote and our team will respond within 24 business hours.',
    popupQuote:'Request a quote',
    popupSkip:'Continue browsing',
    popupMode:'Display mode:',
    darkMode:'Dark',
    lightMode:'Light',
    heroBadge:'Barranquitas, Puerto Rico · Island-wide service',
    heroTitle:'We <span class="text-brand">build</span>, install, and <span class="text-brand">transform</span> spaces across <span class="text-soft">Puerto Rico</span>',
    heroSub:'At SIEI Ensamblaje we offer professional solutions in assembly, installations and home improvement, with personalized service across the island.',
    heroCtaQuote:'Request a quote',
    heroCtaWa:'Contact via WhatsApp',
    followUs:'Follow us:',
    stat1:'Municipalities served',
    stat2:'Service types',
    stat3:'Hours response time',
    stat4:'Personalized service',
    servicesTag:'Our services',
    servicesTitle:'What we do for you',
    servicesSub:'We offer a wide variety of solutions for your home or business, tailored to your needs and budget.',
    processTag:'How we work',
    processTitle:'Our process',
    whyTag:'Why choose us?',
    whyTitle:'Reasons to trust us',
    quoteTag:'Personalized quote',
    quoteTitle:'Request your quote',
    quoteSub:'Fill out the form and we\'ll get in touch within 24 business hours.',
    quoteCardTitle:'Why quote with us?',
    quoteCardSub:'Each quote is free, personalized and no-commitment. Cost depends on measurements, materials, location, service type and project complexity.',
    qf1:'Pricing varies based on service distance and location',
    qf2:'Service throughout Puerto Rico',
    qf3:'Response in ~24 business hours',
    qf4:'Evaluation based on measurements and photos',
    qf5:'Personalized attention',
    fName:'Full name', fNameErr:'Please enter your name',
    fPhone:'Phone', fPhoneErr:'Please enter your phone',
    fEmail:'Email address',
    fTown:'Municipality', fTownErr:'Please select your municipality',
    fTownPlaceholder:'Select your municipality',
    fAddress:'Address or approximate area',
    fService:'Service needed', fServiceErr:'Please select a service',
    fServicePlaceholder:'Select a service',
    fMeasures:'Approximate measurements',
    fDate:'Desired date',
    fContactMethod:'Preferred contact method',
    fContactCall:'Phone call', fContactEmail:'Email',
    fDesc:'Work description', fDescErr:'Please describe the work',
    fImages:'Area or project images',
    fImagesDrop:'Drag images here or click to select',
    fImagesNote:'JPG, PNG, HEIC · Max 5 images',
    formSubmit:'Submit request',
    formSuccessTitle:'Request submitted!',
    formSuccessSub:'We\'ll contact you within 24 business hours.',
    svc1:'Furniture assembly', svc2:'Home improvement',
    svc3:'Lamp installation', svc4:'Wall panel installation',
    svc5:'General installations', svc6:'Gypsum board',
    svc7:'Fascias', svc8:'Vinyl floor installation',
    aboutTag:'About us',
    aboutTitle:'Professional company at your service',
    aboutP1:'SIEI Ensamblaje was born with the purpose of offering reliable, organized and professional solutions for homes and businesses in Puerto Rico. We specialize in assembly, installations and home improvement, adapting to the needs of each client and each space.',
    aboutP2:'From Barranquitas, we provide service throughout the island, working with commitment, punctuality and attention to detail.',
    videoPlaceholder:'Company video coming soon',
    videoNote:'Place your video in assets/video-placeholder.mp4',
    videoNotSupported:'Your browser does not support video.',
    availBadge:'Available Monday through Friday',
    availTitle:'Our availability',
    availP1:'We accept requests Monday through Friday and respond within approximately 24 business hours.',
    availP2:'Each request is carefully reviewed to prepare a personalized quote based on measurements, materials, location and project complexity.',
    dayMon:'Monday', dayTue:'Tuesday', dayWed:'Wednesday', dayThu:'Thursday',
    dayFri:'Friday', daySat:'Saturday', daySun:'Sunday',
    availNote:'* We are closed Sundays. Requests received outside of business hours are handled the next business day.',
    mapTag:'Service area',
    mapTitle:'Service throughout the island',
    mapSub:'We are based in Barranquitas but serve all 78 municipalities of Puerto Rico.',
    mapNote:'📍 Barranquitas, Puerto Rico · Service available in all 78 municipalities of Puerto Rico',
    testimonialsTag:'Testimonials',
    testimonialsTitle:'What our clients say',
    galleryTag:'Gallery',
    galleryTitle:'Our projects',
    gallerySub:'Editable examples — replace with photos of your real projects.',
    faqTag:'FAQ',
    faqTitle:'Frequently asked questions',
    faqSub:'Have questions? We answer the most common ones here.',
    faqWa:'Ask us via WhatsApp',
    contactTag:'Contact',
    contactTitle:'Ready to get started?',
    contactSub:'Contact us by your preferred method. We\'re ready to help.',
    contactLocation:'Location', contactHours:'Availability',
    contactHoursVal:'Mon – Fri<br/>Response ~24 hrs',
    contactService:'Service area', contactServiceVal:'All of Puerto Rico',
    footerDesc:'Professional solutions in assembly, installations and home improvement throughout Puerto Rico. Based in Barranquitas.',
    footerServices:'Services', footerLinks:'Navigation', footerContact:'Contact',
    footerHours:'⏱ Mon–Fri · 24 hrs response',
    footerRights:'All rights reserved.',
    footerMadeWith:'Made with', footerIn:'in',
    menuHome:'Home', menuServices:'Services', menuQuote:'Request quote',
    menuAbout:'About us', menuMap:'Map', menuTestimonials:'Testimonials',
    menuFaq:'FAQ', menuContact:'Contact', menuAdmin:'Admin panel',
    menuLang:'Cambiar a Español', menuTheme:'Switch to light mode',
    tooltipChat:'Virtual assistant',
    chatName:'SIEI Assistant', chatStatus:'Online · Immediate response',
    chatPlaceholder:'Type your message...',
    chatWelcome:'Hello! 👋 I\'m the SIEI Ensamblaje virtual assistant. How can I help you today?',
    chatBtnServices:'View services', chatBtnQuote:'Request quote',
    chatBtnWa:'Chat on WhatsApp', chatBtnMap:'View service area',
  }
};

/* ── STATE ────────────────────────────────────────────────── */
let lang = localStorage.getItem('siei-lang') || 'es';
let theme = localStorage.getItem('siei-theme') || 'dark';
let selectedQuoteFiles = [];
const PUBLIC_CONTENT_KEY = 'siei-public-content';

/* ── WHATSAPP ─────────────────────────────────────────────── */
const WA_NUMBER = '17872164400';
const WA_MSG_ES = 'Hola, me interesa solicitar una cotización con SIEI Ensamblaje. Me gustaría recibir información sobre sus servicios y coordinar una evaluación.';
const WA_MSG_EN = 'Hello, I\'m interested in requesting a quote from SIEI Ensamblaje. I would like to receive information about your services and coordinate an evaluation.';

function openWA() {
  const msg = lang === 'en' ? WA_MSG_EN : WA_MSG_ES;
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
}

/* ── THEME ────────────────────────────────────────────────── */
function applyTheme(t) {
  theme = t;
  document.documentElement.setAttribute('data-theme', t === 'dark' ? 'dark' : 'light');
  localStorage.setItem('siei-theme', t);

  const isDark = t === 'dark';
  const icon = isDark ? 'fa-moon' : 'fa-sun';
  const label = isDark ? T[lang].darkMode : T[lang].lightMode;

  document.querySelectorAll('#nav-theme-icon').forEach(el => {
    el.className = `fa-solid ${icon}`;
  });
  document.querySelectorAll('#menu-theme-label').forEach(el => {
    el.textContent = isDark ? T[lang].menuTheme : (lang === 'es' ? 'Cambiar a modo oscuro' : 'Switch to dark mode');
  });
  const menuIcon = document.getElementById('menu-theme-icon');
  if (menuIcon) menuIcon.textContent = isDark ? '🌙' : '☀️';

  const popupIcon = document.getElementById('popup-theme-icon');
  if (popupIcon) popupIcon.className = `fa-solid ${icon}`;
  const popupLabel = document.getElementById('popup-theme-label');
  if (popupLabel) popupLabel.textContent = label;

  // Fix Leaflet tiles for dark mode
  if (window._leafletMap) {
    window._leafletMap.eachLayer(l => {
      if (l._url) {
        if (isDark) {
          l.getContainer && (l.getContainer().style.filter = 'invert(1) hue-rotate(180deg) brightness(0.85) contrast(1.1) saturate(0.7)');
        } else {
          l.getContainer && (l.getContainer().style.filter = '');
        }
      }
    });
  }
}

function toggleTheme() {
  applyTheme(theme === 'dark' ? 'light' : 'dark');
}

/* ── LANGUAGE ─────────────────────────────────────────────── */
function applyLang(l) {
  lang = l;
  document.documentElement.setAttribute('lang', l);
  localStorage.setItem('siei-lang', l);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (T[l][key] !== undefined) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = T[l][key];
      } else {
        el.innerHTML = T[l][key];
      }
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (T[l][key]) el.placeholder = T[l][key];
  });

  const langBtns = document.querySelectorAll('#nav-lang-btn');
  langBtns.forEach(b => b.textContent = l.toUpperCase());

  regenerateDynamic();
  applyTheme(theme);
}

function toggleLang() {
  applyLang(lang === 'es' ? 'en' : 'es');
}

/* ── DYNAMIC CONTENT ──────────────────────────────────────── */
const SERVICES_DATA = [
  { icon:'🪑', nameKey:'svc1', desc_es:'Armamos todo tipo de muebles de hogar y oficina con precisión y cuidado.', desc_en:'We assemble all types of home and office furniture with precision and care.' },
  { icon:'🏠', nameKey:'svc2', desc_es:'Mejoramos y renovamos espacios en tu hogar según tus necesidades.', desc_en:'We improve and renovate spaces in your home according to your needs.' },
  { icon:'💡', nameKey:'svc3', desc_es:'Instalamos lámparas, apliques y sistemas de iluminación de manera segura.', desc_en:'We install lamps, sconces and lighting systems safely.' },
  { icon:'🧱', nameKey:'svc4', desc_es:'Instalación de wall panels decorativos para transformar cualquier espacio.', desc_en:'Installation of decorative wall panels to transform any space.' },
  { icon:'🔧', nameKey:'svc5', desc_es:'Servicios de instalación generales para el hogar y negocios.', desc_en:'General installation services for homes and businesses.' },
  { icon:'🏗️', nameKey:'svc6', desc_es:'Instalación profesional de gypsum board para paredes y cielos rasos.', desc_en:'Professional gypsum board installation for walls and ceilings.' },
  { icon:'🏡', nameKey:'svc7', desc_es:'Instalación de fascias para darle el acabado exterior perfecto a tu propiedad.', desc_en:'Fascia installation to give your property the perfect exterior finish.' },
  { icon:'🟫', nameKey:'svc8', desc_es:'Instalación de pisos en vinil de alta calidad, duraderos y elegantes.', desc_en:'High-quality, durable and elegant vinyl floor installation.' },
];

const PROCESS_DATA = [
  { icon:'📝', step_es:'Solicitas la cotización', step_en:'Request the quote', desc_es:'Completa el formulario o escríbenos por WhatsApp con los detalles de tu proyecto.', desc_en:'Complete the form or message us on WhatsApp with your project details.' },
  { icon:'📐', step_es:'Evaluamos medidas y fotos', step_en:'We evaluate measurements', desc_es:'Revisamos la información, fotos y medidas para preparar tu cotización.', desc_en:'We review the information, photos and measurements to prepare your quote.' },
  { icon:'📅', step_es:'Coordinamos el servicio', step_en:'We coordinate the service', desc_es:'Acordamos fecha, hora y todos los detalles necesarios contigo.', desc_en:'We agree on date, time and all necessary details with you.' },
  { icon:'🛠️', step_es:'Realizamos el trabajo', step_en:'We do the work', desc_es:'Nuestro equipo realiza el trabajo con profesionalismo y atención al detalle.', desc_en:'Our team performs the work with professionalism and attention to detail.' },
  { icon:'✅', step_es:'Confirmamos satisfacción', step_en:'We confirm satisfaction', desc_es:'Verificamos que el trabajo cumple tus expectativas antes de concluir.', desc_en:'We verify that the work meets your expectations before concluding.' },
];

const WHY_DATA = [
  { icon:'🗺️', title_es:'Servicio en toda la isla', title_en:'Island-wide service', desc_es:'Atendemos los 78 pueblos de Puerto Rico desde Barranquitas.', desc_en:'We serve all 78 municipalities of Puerto Rico from Barranquitas.' },
  { icon:'🤝', title_es:'Atención personalizada', title_en:'Personalized attention', desc_es:'Cada proyecto recibe atención exclusiva según tus necesidades.', desc_en:'Each project receives exclusive attention according to your needs.' },
  { icon:'📐', title_es:'Cotizaciones según medidas', title_en:'Quotes based on measurements', desc_es:'No ponemos precios fijos. Evaluamos cada proyecto individualmente.', desc_en:'No fixed prices. We evaluate each project individually.' },
  { icon:'📋', title_es:'Trabajo organizado', title_en:'Organized work', desc_es:'Mantenemos orden y limpieza en cada proyecto que realizamos.', desc_en:'We maintain order and cleanliness in every project we undertake.' },
  { icon:'💬', title_es:'Comunicación clara', title_en:'Clear communication', desc_es:'Te mantenemos informado en cada etapa del trabajo.', desc_en:'We keep you informed at every stage of the work.' },
  { icon:'⭐', title_es:'Compromiso con la calidad', title_en:'Quality commitment', desc_es:'Nos enorgullece entregar trabajos de alta calidad consistentemente.', desc_en:'We pride ourselves on consistently delivering high quality work.' },
  { icon:'🕐', title_es:'Responsabilidad y puntualidad', title_en:'Responsibility & punctuality', desc_es:'Cumplimos con los tiempos acordados y respetamos tu tiempo.', desc_en:'We meet agreed timelines and respect your time.' },
  { icon:'🔍', title_es:'Detalles bien cuidados', title_en:'Well-cared details', desc_es:'Cuidamos cada detalle para que el resultado final sea impecable.', desc_en:'We take care of every detail so the final result is impeccable.' },
];

const VALUES_DATA = [
  { icon:'✅', name_es:'Calidad', name_en:'Quality', desc_es:'Trabajo impecable', desc_en:'Impeccable work' },
  { icon:'🤝', name_es:'Confianza', name_en:'Trust', desc_es:'Empresa confiable', desc_en:'Trustworthy company' },
  { icon:'⏱️', name_es:'Puntualidad', name_en:'Punctuality', desc_es:'Respetamos tu tiempo', desc_en:'We respect your time' },
  { icon:'🔍', name_es:'Detalle', name_en:'Attention', desc_es:'Al detalle siempre', desc_en:'Always detailed' },
];

const TESTIMONIALS_DATA = [
  { name:'María González', town:'Bayamón', service_es:'Ensamblaje de muebles', service_en:'Furniture assembly', text_es:'Excelente servicio, muy responsables y organizados. Me armaron toda la sala y el resultado quedó impecable. Los recomiendo al 100%.', text_en:'Excellent service, very responsible and organized. They assembled my entire living room and the result was impeccable. I recommend them 100%.', stars:5 },
  { name:'Carlos Rodríguez', town:'Ponce', service_es:'Gypsum board', service_en:'Gypsum board', text_es:'Instalaron el gypsum board de mi oficina profesionalmente. Llegaron puntual, trabajaron limpio y el acabado quedó perfecto.', text_en:'They installed the gypsum board in my office professionally. They arrived on time, worked clean and the finish was perfect.', stars:5 },
  { name:'Ana Torres', town:'San Juan', service_es:'Pisos en vinil', service_en:'Vinyl flooring', text_es:'Los pisos en vinil que instalaron transformaron completamente mi apartamento. Muy atentos y profesionales en todo momento.', text_en:'The vinyl floors they installed completely transformed my apartment. Very attentive and professional at all times.', stars:5 },
  { name:'Luis Ortiz', town:'Caguas', service_es:'Wall panel', service_en:'Wall panel', text_es:'Instalaron los wall panels de mi sala y quedaron espectaculares. El servicio fue rápido y el equipo muy amable.', text_en:'They installed the wall panels in my living room and they look spectacular. The service was fast and the team very friendly.', stars:5 },
  { name:'Carmen Díaz', town:'Arecibo', service_es:'Mejoras del hogar', service_en:'Home improvement', text_es:'Hicieron varias mejoras en mi hogar y quedé muy satisfecha con el trabajo. Comunicación clara y precios transparentes.', text_en:'They made several improvements to my home and I was very satisfied with the work. Clear communication and transparent prices.', stars:5 },
  { name:'Roberto Vega', town:'Mayagüez', service_es:'Instalación de lámparas', service_en:'Lamp installation', text_es:'Instalaron todas las lámparas de mi negocio de manera profesional y segura. El resultado mejoró mucho la iluminación del local.', text_en:'They installed all the lights in my business professionally and safely. The result greatly improved the lighting of the space.', stars:5 },
];

const FAQ_DATA = [
  { q_es:'¿Ofrecen servicio en todo Puerto Rico?', q_en:'Do you offer service throughout Puerto Rico?', a_es:'Sí. Estamos ubicados en Barranquitas, pero ofrecemos servicio a los 78 pueblos de toda la isla.', a_en:'Yes. We are located in Barranquitas, but we offer service to all 78 municipalities across the island.' },
  { q_es:'¿Tienen precios fijos?', q_en:'Do you have fixed prices?', a_es:'No. Cada cotización depende de las medidas, materiales, ubicación, tipo de servicio y complejidad del trabajo.', a_en:'No. Each quote depends on measurements, materials, location, type of service and complexity of the work.' },
  { q_es:'¿Cómo puedo solicitar una cotización?', q_en:'How can I request a quote?', a_es:'Puedes completar el formulario en esta página o escribirnos directamente por WhatsApp al 787-216-4400.', a_en:'You can complete the form on this page or message us directly on WhatsApp at 787-216-4400.' },
  { q_es:'¿Cuánto tardan en responder?', q_en:'How long does it take to respond?', a_es:'Respondemos dentro de un periodo aproximado de 24 horas laborables, de lunes a viernes.', a_en:'We respond within approximately 24 business hours, Monday through Friday.' },
  { q_es:'¿Trabajan los domingos?', q_en:'Do you work on Sundays?', a_es:'Los domingos permanecemos cerrados. Atendemos de lunes a viernes principalmente.', a_en:'We are closed on Sundays. We primarily operate Monday through Friday.' },
  { q_es:'¿Puedo enviar fotos del área o proyecto?', q_en:'Can I send photos of the area or project?', a_es:'Sí. El formulario permite subir imágenes para ayudar a evaluar mejor el trabajo y preparar una cotización más precisa.', a_en:'Yes. The form allows you to upload images to help better evaluate the work and prepare a more accurate quote.' },
  { q_es:'¿Instalan materiales comprados por el cliente?', q_en:'Do you install materials purchased by the client?', a_es:'Sí, pero debe evaluarse el tipo de material, medidas y condiciones del área antes de confirmar el servicio.', a_en:'Yes, but the type of material, measurements and area conditions must be evaluated before confirming the service.' },
];

const GALLERY_DATA = [
  { label_es:'Gypsum board instalado', label_en:'Installed gypsum board', tag_es:'Antes / Después', tag_en:'Before / After', color:'#F5A623' },
  { label_es:'Pisos de vinil', label_en:'Vinyl flooring', tag_es:'Proyecto', tag_en:'Project', color:'#E8760A' },
  { label_es:'Wall panel decorativo', label_en:'Decorative wall panel', tag_es:'Instalación', tag_en:'Installation', color:'#FFD07A' },
  { label_es:'Ensamblaje de muebles', label_en:'Furniture assembly', tag_es:'Proyecto', tag_en:'Project', color:'#F5A623' },
  { label_es:'Instalación de lámparas', label_en:'Lamp installation', tag_es:'Instalación', tag_en:'Installation', color:'#E8760A' },
  { label_es:'Mejoras del hogar', label_en:'Home improvement', tag_es:'Antes / Después', tag_en:'Before / After', color:'#FFD07A' },
];

function syncPublicSiteData() {
  const payload = {
    lang,
    theme,
    services: SERVICES_DATA.map((service, index) => ({
      id: `public-service-${index + 1}`,
      icon: service.icon,
      nameEs: T.es[service.nameKey],
      nameEn: T.en[service.nameKey],
      descEs: service.desc_es,
      descEn: service.desc_en,
      visible: true,
    })),
    testimonials: TESTIMONIALS_DATA.map((testimonial, index) => ({
      id: `public-testimonial-${index + 1}`,
      name: testimonial.name,
      town: testimonial.town,
      serviceEs: testimonial.service_es,
      serviceEn: testimonial.service_en,
      textEs: testimonial.text_es,
      textEn: testimonial.text_en,
      stars: testimonial.stars,
      approved: true,
      featured: index < 2,
      active: true,
    })),
    faq: FAQ_DATA.map((item, index) => ({
      id: `public-faq-${index + 1}`,
      order: index + 1,
      qEs: item.q_es,
      qEn: item.q_en,
      aEs: item.a_es,
      aEn: item.a_en,
      active: true,
    })),
    gallery: GALLERY_DATA.map((item, index) => ({
      id: `public-gallery-${index + 1}`,
      title: item.label_es,
      titleEn: item.label_en,
      description: item.tag_es,
      descriptionEn: item.tag_en,
      imageUrl: index === 0 ? 'galeria/logosiei.jpeg' : '',
      tag: item.tag_es,
      visible: true,
      accent: item.color,
    })),
    settings: {
      logoUrl: document.querySelector('.nav-logo-img img')?.getAttribute('src') || '',
      heroLogoUrl: document.querySelector('.hero-logo-wrap img')?.getAttribute('src') || '',
      heroTitle: document.querySelector('.hero-title')?.innerHTML || '',
      heroSubtitle: document.querySelector('.hero-sub')?.innerHTML || '',
      whatsapp: WA_NUMBER,
      instagram: document.querySelector('a[aria-label="Instagram"]')?.getAttribute('href') || '',
      facebook: document.querySelector('a[aria-label="Facebook"]')?.getAttribute('href') || '',
      updatedAt: new Date().toISOString(),
    },
  };

  localStorage.setItem(PUBLIC_CONTENT_KEY, JSON.stringify(payload));
}

function regenerateDynamic() {
  renderServices();
  renderProcess();
  renderWhy();
  renderAboutValues();
  renderTestimonials();
  renderGallery();
  renderFAQ();
  syncPublicSiteData();
  if (document.getElementById('town-list')) {
    renderTownExplorer(document.getElementById('town-search')?.value || '');
  }
}

function renderServices() {
  const grid = document.getElementById('services-grid');
  if (!grid) return;
  const costNote = lang === 'es'
    ? 'El costo depende de las medidas, materiales, ubicación, tipo de servicio y complejidad del proyecto.'
    : 'Cost depends on measurements, materials, location, service type and project complexity.';
  const quoteBtn = lang === 'es' ? 'Cotizar' : 'Quote';
  const waBtn = 'WhatsApp';

  grid.innerHTML = SERVICES_DATA.map((s, i) => `
    <div class="service-card reveal" style="transition-delay:${i * 0.07}s">
      <div class="service-icon">${s.icon}</div>
      <div class="service-name">${T[lang][s.nameKey]}</div>
      <div class="service-desc">${lang === 'es' ? s.desc_es : s.desc_en}</div>
      <div class="service-cost-note">${costNote}</div>
      <div class="service-actions">
        <a href="#quote" class="btn btn-primary">${quoteBtn}</a>
        <a href="#" class="btn btn-whatsapp wa-trigger">${waBtn}</a>
      </div>
    </div>
  `).join('');
  attachWaButtons();
}

function renderProcess() {
  const el = document.getElementById('process-steps');
  if (!el) return;
  el.innerHTML = PROCESS_DATA.map((s, i) => `
    <div class="process-step reveal" style="transition-delay:${i * 0.1}s">
      <div class="step-num">${i + 1}</div>
      <div class="step-icon">${s.icon}</div>
      <div class="step-title">${lang === 'es' ? s.step_es : s.step_en}</div>
      <div class="step-desc">${lang === 'es' ? s.desc_es : s.desc_en}</div>
    </div>
  `).join('');
}

function renderWhy() {
  const el = document.getElementById('why-grid');
  if (!el) return;
  el.innerHTML = WHY_DATA.map((w, i) => `
    <div class="why-card reveal" style="transition-delay:${i * 0.07}s">
      <div class="why-icon">${w.icon}</div>
      <div class="why-content">
        <h4>${lang === 'es' ? w.title_es : w.title_en}</h4>
        <p>${lang === 'es' ? w.desc_es : w.desc_en}</p>
      </div>
    </div>
  `).join('');
}

function renderAboutValues() {
  const el = document.getElementById('about-values');
  if (!el) return;
  el.innerHTML = VALUES_DATA.map(v => `
    <div class="value-item">
      <div class="value-icon">${v.icon}</div>
      <div class="value-name">${lang === 'es' ? v.name_es : v.name_en}</div>
      <div class="value-desc">${lang === 'es' ? v.desc_es : v.desc_en}</div>
    </div>
  `).join('');
}

function renderTestimonials() {
  const el = document.getElementById('testimonials-grid');
  if (!el) return;
  el.innerHTML = TESTIMONIALS_DATA.map((t, i) => `
    <div class="testimonial-card reveal" style="transition-delay:${i * 0.1}s">
      <div class="testimonial-quote">"</div>
      <div class="testimonial-stars">${'★'.repeat(t.stars)}</div>
      <div class="testimonial-text">${lang === 'es' ? t.text_es : t.text_en}</div>
      <div class="testimonial-author">
        <div class="author-avatar">${t.name[0]}</div>
        <div>
          <div class="author-name">${t.name}</div>
          <div class="author-meta">${t.town} · ${lang === 'es' ? t.service_es : t.service_en}</div>
        </div>
      </div>
    </div>
  `).join('');
}

function renderGallery() {
  const el = document.getElementById('gallery-grid');
  if (!el) return;
  el.innerHTML = GALLERY_DATA.map((g, i) => `
    <div class="gallery-item reveal" style="transition-delay:${i * 0.07}s" data-index="${i}">
      <div class="gallery-placeholder">
        <div class="gallery-placeholder-icon" style="font-size:3rem;color:${g.color}">🖼️</div>
        <span style="font-size:0.8rem;color:var(--text-muted)">${lang === 'es' ? g.label_es : g.label_en}</span>
        <span style="font-size:0.7rem;color:var(--text-muted)">${lang === 'es' ? 'Coloca imágenes en assets/gallery/' : 'Add images to assets/gallery/'}</span>
      </div>
      <div class="gallery-overlay">
        <span class="gallery-tag">${lang === 'es' ? g.tag_es : g.tag_en}</span>
        <span class="gallery-label">${lang === 'es' ? g.label_es : g.label_en}</span>
      </div>
    </div>
  `).join('');
}

function renderFAQ() {
  const el = document.getElementById('faq-list');
  if (!el) return;
  el.innerHTML = FAQ_DATA.map((f, i) => `
    <div class="faq-item reveal" style="transition-delay:${i * 0.07}s">
      <div class="faq-q">
        <span>${lang === 'es' ? f.q_es : f.q_en}</span>
        <div class="faq-toggle">+</div>
      </div>
      <div class="faq-a">
        <div class="faq-a-inner">${lang === 'es' ? f.a_es : f.a_en}</div>
      </div>
    </div>
  `).join('');
  attachFAQ();
}

function attachFAQ() {
  document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.parentElement;
      item.classList.toggle('open');
    });
  });
}

function attachWaButtons() {
  document.querySelectorAll('.wa-trigger').forEach(btn => {
    btn.addEventListener('click', (e) => { e.preventDefault(); openWA(); });
  });
}

/* ── POPUP ────────────────────────────────────────────────── */
function initPopup() {
  if (sessionStorage.getItem('siei-popup-shown')) return;
  const overlay = document.getElementById('popup-overlay');
  if (!overlay) return;

  setTimeout(() => overlay.classList.add('active'), 500);

  const close = () => {
    overlay.classList.remove('active');
    sessionStorage.setItem('siei-popup-shown', '1');
  };

  document.getElementById('popup-close')?.addEventListener('click', close);
  document.getElementById('popup-skip-btn')?.addEventListener('click', close);
  document.getElementById('popup-quote-btn')?.addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });

  document.getElementById('popup-theme-toggle')?.addEventListener('change', () => {
    toggleTheme();
  });
}

/* ── NAVBAR ───────────────────────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });
}

/* ── HAMBURGER MENU ───────────────────────────────────────── */
function initMenu() {
  const btn = document.getElementById('hamburger-btn');
  const menu = document.getElementById('side-menu');
  const overlay = document.getElementById('menu-overlay');

  const open = () => { btn.classList.add('open'); menu.classList.add('open'); overlay.classList.add('active'); document.body.style.overflow = 'hidden'; };
  const close = () => { btn.classList.remove('open'); menu.classList.remove('open'); overlay.classList.remove('active'); document.body.style.overflow = ''; };

  btn.addEventListener('click', () => menu.classList.contains('open') ? close() : open());
  overlay.addEventListener('click', close);
  document.querySelectorAll('[data-menu-close]').forEach(el => el.addEventListener('click', close));

  document.getElementById('menu-lang-toggle')?.addEventListener('click', (e) => { e.preventDefault(); toggleLang(); close(); });
  document.getElementById('menu-theme-toggle')?.addEventListener('click', (e) => { e.preventDefault(); toggleTheme(); close(); });
}

/* ── THEME BUTTONS ────────────────────────────────────────── */
function initThemeButtons() {
  document.getElementById('nav-theme-btn')?.addEventListener('click', toggleTheme);
  document.getElementById('nav-lang-btn')?.addEventListener('click', () => {
    toggleLang();
    document.getElementById('nav-lang-btn').textContent = lang.toUpperCase();
  });
}

/* ── WHATSAPP BUTTONS ─────────────────────────────────────── */
function initWaButtons() {
  const ids = ['hero-wa-btn','hero-wa-social','float-wa-btn','faq-wa-btn','contact-wa','footer-wa','footer-wa-2'];
  ids.forEach(id => {
    document.getElementById(id)?.addEventListener('click', (e) => { e.preventDefault(); openWA(); });
  });
}

/* ── BACK TO TOP ──────────────────────────────────────────── */
function initBackTop() {
  const btn = document.getElementById('back-top');
  window.addEventListener('scroll', () => btn.classList.toggle('show', window.scrollY > 400));
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── SCROLL REVEAL ────────────────────────────────────────── */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  const observe = () => {
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
  };

  observe();
  // Re-run after dynamic content renders
  setTimeout(observe, 300);
}

/* ── COUNTER ANIMATIONS ───────────────────────────────────── */
function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        const target = parseInt(el.getAttribute('data-target') || el.textContent);
        const suffix = el.getAttribute('data-suffix') || '';
        if (!target) return;
        let start = 0;
        const dur = 1500;
        const step = (ts) => {
          if (!start) start = ts;
          const prog = Math.min((ts - start) / dur, 1);
          el.textContent = Math.floor(prog * target) + suffix;
          if (prog < 1) requestAnimationFrame(step);
          else el.textContent = target + suffix;
        };
        requestAnimationFrame(step);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-target]').forEach(el => observer.observe(el));
}

/* ── FORM ─────────────────────────────────────────────────── */
function initForm() {
  const form = document.getElementById('quote-form');
  const fileDrop = document.getElementById('file-drop');
  const fileInput = document.getElementById('f-images');
  const preview = document.getElementById('file-preview');

  // File drop
  fileInput?.addEventListener('change', () => renderPreview(fileInput.files));
  fileDrop?.addEventListener('dragover', (e) => { e.preventDefault(); fileDrop.style.borderColor = 'var(--brand-primary)'; });
  fileDrop?.addEventListener('dragleave', () => fileDrop.style.borderColor = '');
  fileDrop?.addEventListener('drop', (e) => {
    e.preventDefault();
    fileDrop.style.borderColor = '';
    renderPreview(e.dataTransfer.files);
  });

  const progressFields = ['f-name','f-phone','f-email','f-town','f-address','f-service','f-measures','f-date','f-contact-method','f-desc'];
  const updateFormProgress = () => {
    const completed = progressFields.filter(id => {
      const el = document.getElementById(id);
      return el && String(el.value || '').trim() !== '';
    }).length + (selectedQuoteFiles.length ? 1 : 0);
    const total = progressFields.length + 1;
    const percent = Math.round((completed / total) * 100);
    const fill = document.getElementById('form-progress-fill');
    const text = document.getElementById('form-progress-text');
    if (fill) fill.style.width = `${percent}%`;
    if (text) text.textContent = `${percent}%`;
  };

  function renderPreview(files) {
    if (!preview) return;
    selectedQuoteFiles = Array.from(files || []).slice(0, 5);
    preview.innerHTML = '';
    selectedQuoteFiles.forEach(f => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = document.createElement('img');
        img.src = ev.target.result;
        img.style.cssText = 'width:64px;height:64px;object-fit:cover;border-radius:8px;border:1px solid var(--border)';
        preview.appendChild(img);
      };
      reader.readAsDataURL(f);
    });
    updateFormProgress();
  }

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    await submitForm();
  });

  progressFields.forEach(id => {
    document.getElementById(id)?.addEventListener('input', updateFormProgress);
    document.getElementById(id)?.addEventListener('change', updateFormProgress);
  });
  fileInput?.addEventListener('change', updateFormProgress);
  updateFormProgress();
}

function validateForm() {
  const fields = [
    { id: 'f-name', errorKey: 'fNameErr' },
    { id: 'f-phone', errorKey: 'fPhoneErr' },
    { id: 'f-town', errorKey: 'fTownErr' },
    { id: 'f-service', errorKey: 'fServiceErr' },
    { id: 'f-desc', errorKey: 'fDescErr' },
  ];
  let valid = true;
  fields.forEach(({ id, errorKey }) => {
    const el = document.getElementById(id);
    const group = el?.closest('.form-group');
    if (!el?.value.trim()) {
      group?.classList.add('error');
      const errEl = group?.querySelector('.form-error');
      if (errEl) errEl.textContent = T[lang][errorKey];
      valid = false;
    } else {
      group?.classList.remove('error');
    }
  });
  return valid;
}

function filesToDataUrls(files) {
  return Promise.all((files || []).map(file => new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (ev) => resolve(ev.target.result);
    reader.onerror = () => resolve('');
    reader.readAsDataURL(file);
  }))).then(results => results.filter(Boolean));
}

async function submitForm() {
  const btn = document.getElementById('form-submit-btn');
  const icon = document.getElementById('submit-icon');
  const text = document.getElementById('submit-text');

  // Loading state
  btn.disabled = true;
  icon.className = 'fa-solid fa-spinner fa-spin';
  text.textContent = lang === 'es' ? 'Enviando...' : 'Sending...';

  const createdAt = new Date().toISOString();
  const imagePayload = await filesToDataUrls(selectedQuoteFiles);

  const data = {
    id: Date.now().toString(),
    name: document.getElementById('f-name')?.value,
    phone: document.getElementById('f-phone')?.value,
    email: document.getElementById('f-email')?.value,
    town: document.getElementById('f-town')?.value,
    address: document.getElementById('f-address')?.value,
    service: document.getElementById('f-service')?.value,
    measures: document.getElementById('f-measures')?.value,
    date: document.getElementById('f-date')?.value,
    desiredDate: document.getElementById('f-date')?.value,
    contactMethod: document.getElementById('f-contact-method')?.value,
    description: document.getElementById('f-desc')?.value,
    status: 'Nueva',
    priority: 'normal',
    archived: false,
    seenByAdmin: false,
    images: imagePayload,
    notes: [],
    history: [
      {
        id: `h-${Date.now()}`,
        message: lang === 'es' ? 'Solicitud recibida desde el formulario web.' : 'Request received from the website form.',
        at: createdAt,
        actor: 'cliente',
      }
    ],
    createdAt,
    updatedAt: createdAt,
    lang,
  };

  // Save to localStorage
  const existing = JSON.parse(localStorage.getItem('siei-requests') || '[]');
  existing.push(data);
  localStorage.setItem('siei-requests', JSON.stringify(existing));

  // Simulate async (future: replace with EmailJS/backend call)
  setTimeout(() => {
    btn.disabled = false;
    icon.className = 'fa-solid fa-paper-plane';
    text.textContent = T[lang].formSubmit;

    document.getElementById('form-success')?.classList.add('show');
    document.getElementById('quote-form')?.reset();
    const preview = document.getElementById('file-preview');
    if (preview) preview.innerHTML = '';
    selectedQuoteFiles = [];
    const progressFill = document.getElementById('form-progress-fill');
    const progressText = document.getElementById('form-progress-text');
    if (progressFill) progressFill.style.width = '0%';
    if (progressText) progressText.textContent = '0%';

    setTimeout(() => document.getElementById('form-success')?.classList.remove('show'), 6000);
  }, 1500);

  // TODO: Integrate EmailJS:
  // emailjs.send('service_id','template_id', data).then(...)
  // Or replace with fetch('/api/quotes', { method:'POST', body: JSON.stringify(data) })
}

/* ── MAP ──────────────────────────────────────────────────── */
const TOWN_REGION_CONFIG = {
  central: {
    label_es:'Zona central', label_en:'Central zone',
    availability_es:'Disponible esta semana', availability_en:'Available this week',
    eta_es:'45-90 min desde Barranquitas', eta_en:'45-90 min from Barranquitas',
    tip_es:'Ruta directa y tiempos de coordinación más ágiles para visitas de evaluación.',
    tip_en:'Direct route and faster coordination times for evaluation visits.',
    services_es:['Gypsum board','Mejoras del hogar','Ensamblaje de muebles'],
    services_en:['Gypsum board','Home improvement','Furniture assembly'],
    center:[18.18,-66.34],
    towns:['Aibonito','Aguas Buenas','Barranquitas','Cayey','Ciales','Cidra','Comerío','Corozal','Jayuya','Morovis','Naranjito','Orocovis']
  },
  metro: {
    label_es:'Zona metro', label_en:'Metro area',
    availability_es:'Ruta en 24-48 horas', availability_en:'Route within 24-48 hours',
    eta_es:'60-100 min estimados', eta_en:'Estimated 60-100 min',
    tip_es:'Alta demanda en instalaciones, iluminación y proyectos rápidos de hogar.',
    tip_en:'High demand for installations, lighting and quick home projects.',
    services_es:['Instalación de lámparas','Wall panel','Mejoras del hogar'],
    services_en:['Lamp installation','Wall panel','Home improvement'],
    center:[18.40,-66.10],
    towns:['Bayamón','Caguas','Canóvanas','Carolina','Cataño','Guaynabo','Loíza','San Juan','Toa Alta','Toa Baja','Trujillo Alto']
  },
  norte: {
    label_es:'Zona norte', label_en:'North coast',
    availability_es:'Disponible por ruta programada', availability_en:'Available by scheduled route',
    eta_es:'75-120 min estimados', eta_en:'Estimated 75-120 min',
    tip_es:'Ideal para ensamblajes, pisos en vinil y mejoras de espacios interiores.',
    tip_en:'Ideal for assembly, vinyl flooring and interior upgrades.',
    services_es:['Pisos en vinil','Ensamblaje de muebles','Instalaciones generales'],
    services_en:['Vinyl flooring','Furniture assembly','General installations'],
    center:[18.45,-66.50],
    towns:['Arecibo','Barceloneta','Camuy','Dorado','Florida','Hatillo','Manatí','Quebradillas','Vega Alta','Vega Baja']
  },
  oeste: {
    label_es:'Zona oeste', label_en:'West region',
    availability_es:'Ruta extendida disponible', availability_en:'Extended route available',
    eta_es:'2-3 horas estimadas', eta_en:'Estimated 2-3 hours',
    tip_es:'Se coordinan visitas agrupadas para optimizar tiempos de traslado y montaje.',
    tip_en:'Visits are grouped to optimize travel and installation times.',
    services_es:['Wall panel','Gypsum board','Pisos en vinil'],
    services_en:['Wall panel','Gypsum board','Vinyl flooring'],
    center:[18.25,-67.10],
    towns:['Aguada','Aguadilla','Añasco','Cabo Rojo','Hormigueros','Isabela','Lajas','Las Marías','Maricao','Mayagüez','Moca','Rincón','Sabana Grande','San Germán','San Sebastián']
  },
  sur: {
    label_es:'Zona sur', label_en:'South region',
    availability_es:'Evaluaciones en ruta semanal', availability_en:'Evaluations on weekly route',
    eta_es:'90-150 min estimados', eta_en:'Estimated 90-150 min',
    tip_es:'Muy solicitada para fascias, gypsum y trabajos de exteriores/interiores combinados.',
    tip_en:'High demand for fascia, gypsum and mixed exterior/interior jobs.',
    services_es:['Fascias','Gypsum board','Mejoras del hogar'],
    services_en:['Fascias','Gypsum board','Home improvement'],
    center:[18.05,-66.70],
    towns:['Arroyo','Coamo','Guánica','Guayama','Guayanilla','Juana Díaz','Patillas','Peñuelas','Ponce','Salinas','Santa Isabel','Villalba','Yauco']
  },
  este: {
    label_es:'Zona este', label_en:'East region',
    availability_es:'Disponible por agenda confirmada', availability_en:'Available with confirmed schedule',
    eta_es:'90-150 min estimados', eta_en:'Estimated 90-150 min',
    tip_es:'Frecuente para ensamblajes, lámparas y mejoras puntuales en hogares vacacionales.',
    tip_en:'Common for assembly, lighting and targeted improvements in vacation homes.',
    services_es:['Ensamblaje de muebles','Instalación de lámparas','Mejoras del hogar'],
    services_en:['Furniture assembly','Lamp installation','Home improvement'],
    center:[18.28,-65.75],
    towns:['Ceiba','Fajardo','Gurabo','Humacao','Juncos','Las Piedras','Luquillo','Maunabo','Naguabo','Río Grande','San Lorenzo','Yabucoa']
  },
  interior: {
    label_es:'Interior montañoso', label_en:'Mountain interior',
    availability_es:'Ruta especializada disponible', availability_en:'Specialized route available',
    eta_es:'90-140 min estimados', eta_en:'Estimated 90-140 min',
    tip_es:'Se combinan proyectos por zona para ofrecer mejor respuesta logística.',
    tip_en:'Projects are grouped by area for better logistics response.',
    services_es:['Pisos en vinil','Wall panel','Ensamblaje de muebles'],
    services_en:['Vinyl flooring','Wall panel','Furniture assembly'],
    center:[18.26,-66.75],
    towns:['Adjuntas','Lares','Utuado']
  },
  islas: {
    label_es:'Islas municipio', label_en:'Island municipalities',
    availability_es:'Coordinación especial requerida', availability_en:'Special coordination required',
    eta_es:'Tiempo sujeto a logística marítima', eta_en:'Timing depends on maritime logistics',
    tip_es:'Se evalúan fechas, materiales y traslado antes de confirmar cualquier servicio.',
    tip_en:'Dates, materials and transportation are reviewed before confirming service.',
    services_es:['Evaluación personalizada','Ensamblaje de muebles','Instalaciones generales'],
    services_en:['Personalized evaluation','Furniture assembly','General installations'],
    center:[18.13,-65.44],
    towns:['Culebra','Vieques']
  }
};

const BARRANQUITAS_COORDS = [-66.30656, 18.18662];
const TOWN_COORDS = {
  'Adjuntas': [-66.72212, 18.16358],
  'Aguada': [-67.17525, 18.37939],
  'Aguadilla': [-67.15407, 18.42745],
  'Aguas Buenas': [-66.10239, 18.2569],
  'Aibonito': [-66.26545, 18.14024],
  'Añasco': [-67.13962, 18.28562],
  'Arecibo': [-66.71573, 18.47245],
  'Arroyo': [-66.06128, 17.9658],
  'Barceloneta': [-66.56045, 18.4505],
  'Barranquitas': [-66.30656, 18.18662],
  'Bayamón': [-66.15572, 18.39856],
  'Cabo Rojo': [-67.14573, 18.08663],
  'Caguas': [-66.03489, 18.23412],
  'Camuy': [-66.8449, 18.48356],
  'Canóvanas': [-65.89933, 18.37496],
  'Carolina': [-65.96126, 18.38078],
  'Cataño': [-66.13934, 18.44134],
  'Cayey': [-66.16128, 18.11191],
  'Ceiba': [-65.6485, 18.26412],
  'Ciales': [-66.46878, 18.33606],
  'Cidra': [-66.16017, 18.17662],
  'Coamo': [-66.35795, 18.07996],
  'Comerío': [-66.21878, 18.2194],
  'Corozal': [-66.31601, 18.3419],
  'Culebra': [-65.30307, 18.30301],
  'Dorado': [-66.26767, 18.45883],
  'Fajardo': [-65.65238, 18.32579],
  'Florida': [-66.55822, 18.36328],
  'Guánica': [-66.90712, 17.97163],
  'Guayama': [-66.11378, 17.98413],
  'Guayanilla': [-66.79184, 18.01913],
  'Guaynabo': [-66.11156, 18.36245],
  'Gurabo': [-65.97294, 18.2544],
  'Hatillo': [-66.82545, 18.48634],
  'Hormigueros': [-67.1274, 18.13996],
  'Humacao': [-65.82739, 18.15163],
  'Isabela': [-67.02435, 18.50078],
  'Jayuya': [-66.59156, 18.21801],
  'Juana Díaz': [-66.5074, 18.05329],
  'Juncos': [-65.92128, 18.22718],
  'Lajas': [-67.05935, 18.04996],
  'Lares': [-66.87712, 18.29412],
  'Las Marías': [-66.99156, 18.2519],
  'Las Piedras': [-65.87211, 18.18579],
  'Loíza': [-65.88045, 18.43189],
  'Luquillo': [-65.71628, 18.37218],
  'Manatí': [-66.49212, 18.42911],
  'Maricao': [-66.98017, 18.18024],
  'Maunabo': [-65.89989, 18.00718],
  'Mayagüez': [-67.14545, 18.20107],
  'Moca': [-67.11211, 18.39412],
  'Morovis': [-66.40684, 18.32578],
  'Naguabo': [-65.73462, 18.2119],
  'Naranjito': [-66.24434, 18.30023],
  'Orocovis': [-66.39295, 18.22662],
  'Patillas': [-66.01545, 18.00356],
  'Peñuelas': [-66.72184, 18.06135],
  'Ponce': [-66.61406, 18.01108],
  'Quebradillas': [-66.9385, 18.47356],
  'Rincón': [-67.24935, 18.34078],
  'Río Grande': [-65.82684, 18.38079],
  'Sabana Grande': [-66.96017, 18.07773],
  'Salinas': [-66.29823, 17.97718],
  'San Germán': [-67.04434, 18.0819],
  'San Juan': [-66.10574, 18.46554],
  'San Lorenzo': [-65.96462, 18.18879],
  'San Sebastián': [-66.99073, 18.33634],
  'Santa Isabel': [-66.40462, 17.96607],
  'Toa Alta': [-66.24822, 18.38856],
  'Toa Baja': [-66.25989, 18.44411],
  'Trujillo Alto': [-66.0085, 18.35524],
  'Utuado': [-66.70073, 18.26551],
  'Vega Alta': [-66.33267, 18.41217],
  'Vega Baja': [-66.39184, 18.44495],
  'Vieques': [-65.44045, 18.12634],
  'Villalba': [-66.4935, 18.12856],
  'Yabucoa': [-65.87906, 18.05135],
  'Yauco': [-66.84934, 18.0344]
};

function normalizeTownKey(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/Ã¡/g, 'a')
    .replace(/Ã©/g, 'e')
    .replace(/Ã­/g, 'i')
    .replace(/Ã³/g, 'o')
    .replace(/Ãº/g, 'u')
    .replace(/Ã±/g, 'n')
    .replace(/Ã¼/g, 'u')
    .replace(/[^a-zA-Z0-9\s]/g, '')
    .trim()
    .toLowerCase();
}

const NORMALIZED_TOWN_COORDS = Object.fromEntries(
  Object.entries(TOWN_COORDS).map(([town, coords]) => [normalizeTownKey(town), coords])
);

let selectedTownName = '';
let currentTownRouteRequest = 0;

function getAllTownNames() {
  return Array.from(document.querySelectorAll('#f-town option'))
    .map(option => option.textContent.trim())
    .filter(Boolean)
    .filter(name => !/selecciona/i.test(name));
}

function getTownMeta(town) {
  const normalizedTown = normalizeTownKey(town);
  const region = Object.values(TOWN_REGION_CONFIG).find(entry =>
    entry.towns.some(regionTown => normalizeTownKey(regionTown) === normalizedTown)
  ) || TOWN_REGION_CONFIG.central;
  return {
    town,
    regionLabel: lang === 'es' ? region.label_es : region.label_en,
    availability: lang === 'es' ? region.availability_es : region.availability_en,
    eta: lang === 'es' ? region.eta_es : region.eta_en,
    tip: lang === 'es' ? region.tip_es : region.tip_en,
    services: lang === 'es' ? region.services_es : region.services_en,
    center: NORMALIZED_TOWN_COORDS[normalizedTown] || region.center,
    isIsland: region === TOWN_REGION_CONFIG.islas,
  };
}

function formatRouteTime(seconds) {
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) {
    return lang === 'es' ? `${minutes} min aprox.` : `${minutes} min approx.`;
  }
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;
  if (!remaining) {
    return lang === 'es' ? `${hours} h aprox.` : `${hours} h approx.`;
  }
  return lang === 'es' ? `${hours} h ${remaining} min aprox.` : `${hours} h ${remaining} min approx.`;
}

function formatRouteDistance(meters) {
  const km = (meters / 1000).toFixed(1);
  return `${km} km`;
}

async function fetchTownRouteData(town) {
  const coords = NORMALIZED_TOWN_COORDS[normalizeTownKey(town)];
  if (!coords) return null;

  const url = `https://router.project-osrm.org/route/v1/driving/${BARRANQUITAS_COORDS[0]},${BARRANQUITAS_COORDS[1]};${coords[0]},${coords[1]}?overview=false`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`OSRM ${response.status}`);
  const data = await response.json();
  const route = data?.routes?.[0];
  if (!route) return null;
  return {
    duration: route.duration,
    distance: route.distance,
  };
}

function renderTownExplorer(filter = '') {
  const listEl = document.getElementById('town-list');
  const detailEl = document.getElementById('town-detail-card');
  if (!listEl || !detailEl) return;

  const towns = getAllTownNames().filter(town => town.toLowerCase().includes(filter.toLowerCase()));
  listEl.innerHTML = towns.map(town => `<button class="town-chip ${selectedTownName === town ? 'active' : ''}" data-town="${town}">${town}</button>`).join('');

  document.querySelectorAll('.town-chip').forEach(button => {
    button.addEventListener('click', () => {
      selectedTownName = button.dataset.town;
      updateTownDetail(selectedTownName);
      renderTownExplorer(document.getElementById('town-search')?.value || '');
    });
  });

  if (!towns.length) {
    detailEl.innerHTML = `<div class="town-detail-empty"><div class="town-detail-icon"><i class="fa-solid fa-triangle-exclamation"></i></div><h4>${lang === 'es' ? 'No encontramos ese pueblo' : 'Town not found'}</h4><p>${lang === 'es' ? 'Intenta escribir otro nombre o limpiar la búsqueda.' : 'Try another name or clear the search.'}</p></div>`;
    return;
  }

  if (!selectedTownName || !towns.includes(selectedTownName)) {
    selectedTownName = towns[0];
  }
  updateTownDetail(selectedTownName);
}

function updateTownDetail(town) {
  const detailEl = document.getElementById('town-detail-card');
  if (!detailEl) return;
  const meta = getTownMeta(town);
  const requestId = ++currentTownRouteRequest;
  detailEl.innerHTML = `
    <div class="town-region"><i class="fa-solid fa-location-crosshairs"></i>${meta.regionLabel}</div>
    <h4>${meta.town}</h4>
    <p style="color:var(--text-secondary);line-height:1.7">${lang === 'es' ? 'Este pueblo se atiende desde nuestra base en Barranquitas con coordinación previa según ruta y tipo de proyecto.' : 'This town is served from our Barranquitas base with prior coordination based on route and project type.'}</p>
    <div class="town-stats">
      <div class="town-stat"><span>${lang === 'es' ? 'Disponibilidad' : 'Availability'}</span><strong>${meta.availability}</strong></div>
      <div class="town-stat"><span>${lang === 'es' ? 'Tiempo estimado' : 'Estimated time'}</span><strong id="town-route-time">${lang === 'es' ? 'Calculando ruta...' : 'Calculating route...'}</strong></div>
      <div class="town-stat"><span>${lang === 'es' ? 'Base operativa' : 'Operating base'}</span><strong>Barranquitas, PR</strong></div>
      <div class="town-stat"><span>${lang === 'es' ? 'Distancia estimada' : 'Estimated distance'}</span><strong id="town-route-distance">${lang === 'es' ? 'Consultando mapa...' : 'Checking map...'}</strong></div>
    </div>
    <h5 style="font-family:var(--font-display);font-size:1rem;margin-top:8px">${lang === 'es' ? 'Trabajos más comunes' : 'Most common jobs'}</h5>
    <div class="town-services">${meta.services.map(service => `<span class="town-service-pill">${service}</span>`).join('')}</div>
    <div class="town-tip"><strong style="display:block;color:var(--text-primary);margin-bottom:6px">${lang === 'es' ? 'Recomendación logística' : 'Logistics recommendation'}</strong>${meta.tip}</div>
  `;
  focusTownOnMap(meta);

  fetchTownRouteData(town)
    .then(route => {
      if (requestId !== currentTownRouteRequest) return;
      const timeEl = document.getElementById('town-route-time');
      const distanceEl = document.getElementById('town-route-distance');
      if (!route || !timeEl || !distanceEl) return;
      timeEl.textContent = formatRouteTime(route.duration);
      distanceEl.textContent = formatRouteDistance(route.distance);
    })
    .catch(() => {
      if (requestId !== currentTownRouteRequest) return;
      const timeEl = document.getElementById('town-route-time');
      const distanceEl = document.getElementById('town-route-distance');
      if (timeEl) timeEl.textContent = meta.eta;
      if (distanceEl) distanceEl.textContent = lang === 'es' ? 'No disponible ahora' : 'Unavailable now';
    });
}

function focusTownOnMap(meta) {
  if (!window._leafletMap || !window.L) return;
  if (window._serviceTownMarker) window._leafletMap.removeLayer(window._serviceTownMarker);
  if (window._serviceTownCircle) window._leafletMap.removeLayer(window._serviceTownCircle);

  const icon = L.divIcon({
    html: `<div style="width:20px;height:20px;border-radius:50%;background:linear-gradient(135deg,#F5A623,#E8760A);box-shadow:0 0 0 8px rgba(245,166,35,0.16),0 0 20px rgba(245,166,35,0.35);border:2px solid rgba(0,0,0,0.25);"></div>`,
    className: '',
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  });

  window._leafletMap.setView(meta.center, meta.isIsland ? 10 : 9, { animate: true });
  window._serviceTownMarker = L.marker(meta.center, { icon }).addTo(window._leafletMap);
  window._serviceTownCircle = L.circle(meta.center, {
    radius: meta.isIsland ? 22000 : 16000,
    color: '#F5A623',
    fillColor: '#F5A623',
    fillOpacity: 0.08,
    weight: 2,
  }).addTo(window._leafletMap);

  window._serviceTownMarker.bindPopup(`<strong>${meta.town}</strong><br/>${meta.regionLabel}<br/>${meta.availability}`).openPopup();
}

function initTownExplorer() {
  const search = document.getElementById('town-search');
  if (!search) return;
  renderTownExplorer();
  search.addEventListener('input', () => {
    selectedTownName = '';
    renderTownExplorer(search.value);
  });
}

function initMap() {
  const mapEl = document.getElementById('map');
  if (!mapEl || !window.L) return;

  const map = L.map('map', { zoomControl: true, scrollWheelZoom: false }).setView([18.1864, -66.5057], 9);
  window._leafletMap = map;

  const tileUrl = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
  const lightTileUrl = 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';
  const attribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>';

  const tileLayer = L.tileLayer(tileUrl, { attribution, subdomains: 'abcd', maxZoom: 19 });
  tileLayer.addTo(map);

  // Update tiles on theme change (override applyTheme)
  const _origApply = applyTheme;

  // Custom marker
  const icon = L.divIcon({
    html: `<div style="
      width:48px;height:48px;border-radius:50% 50% 50% 0;
      background:linear-gradient(135deg,#F5A623,#E8760A);
      transform:rotate(-45deg);
      box-shadow:0 4px 20px rgba(245,166,35,0.5);
      display:flex;align-items:center;justify-content:center;
    "><span style="transform:rotate(45deg);font-size:1.3rem">📍</span></div>`,
    className: '',
    iconSize: [48, 48],
    iconAnchor: [24, 48],
  });

  const marker = L.marker([18.1864, -66.5057], { icon }).addTo(map);
  const popupContent = lang === 'es'
    ? '<strong>SIEI Ensamblaje</strong><br/>Barranquitas, Puerto Rico<br/>Servicio en los 78 pueblos'
    : '<strong>SIEI Ensamblaje</strong><br/>Barranquitas, Puerto Rico<br/>Service in all 78 municipalities';
  marker.bindPopup(popupContent).openPopup();

  // Service area circle
  L.circle([18.2208, -66.4490], {
    radius: 100000,
    color: '#F5A623',
    fillColor: '#F5A623',
    fillOpacity: 0.06,
    weight: 2,
    dashArray: '6 6',
  }).addTo(map);
}

/* ── CHATBOT ──────────────────────────────────────────────── */
const CHAT_RESPONSES = {
  es: {
    greetings: ['hola','buenos','buenas','hey','hi','saludos'],
    services: ['servicio','servicios','que hacen','que ofrecen','qué hacen'],
    quote: ['cotización','cotizacion','precio','costo','cuánto','cuanto','presupuesto'],
    location: ['dónde','donde','ubicación','ubicacion','barranquitas'],
    hours: ['horario','disponible','horas','abren','cierran','domingo','lunes'],
    whatsapp: ['whatsapp','wa','número','numero','telefono','teléfono','llamar'],
    photos: ['foto','fotos','imagen','imágenes'],
    area: ['área','area','pueblo','pueblos','isla','municipio'],
  },
  en: {
    greetings: ['hello','hi','hey','good morning','good afternoon'],
    services: ['service','services','what do you do','offer'],
    quote: ['quote','price','cost','how much','budget'],
    location: ['where','location','barranquitas'],
    hours: ['hours','available','schedule','sunday','monday'],
    whatsapp: ['whatsapp','phone','number','call'],
    photos: ['photo','photos','image','images'],
    area: ['area','town','towns','island','municipality'],
  }
};

const CHAT_ANSWERS = {
  es: {
    greetings: 'Hola! 👋 Soy el asistente virtual de SIEI Ensamblaje. Puedo ayudarte con información sobre nuestros servicios o cotizaciones. ¿En qué te puedo ayudar?',
    services: 'Ofrecemos: 🪑 Ensamblaje de muebles · 🏠 Mejoras del hogar · 💡 Instalación de lámparas · 🧱 Wall panels · 🔧 Instalaciones generales · 🏗️ Gypsum board · 🏡 Fascias · 🟫 Pisos en vinil.',
    quote: 'Para una cotización, completa el formulario en esta página o escríbenos por WhatsApp al 787-216-4400. El costo depende de medidas, materiales, ubicación y complejidad del proyecto. ¡No hay precio fijo!',
    location: 'Estamos ubicados en Barranquitas, Puerto Rico 📍 Ofrecemos servicio a todos los 78 pueblos de la isla.',
    hours: 'Atendemos de lunes a viernes y respondemos dentro de ~24 horas laborables. Los domingos permanecemos cerrados.',
    whatsapp: 'Puedes escribirnos al WhatsApp: 787-216-4400 🟢',
    photos: 'Sí, puedes subir fotos en el formulario de cotización. Esto nos ayuda a evaluar mejor el trabajo y preparar una cotización más precisa.',
    area: 'Brindamos servicio a los 78 pueblos de Puerto Rico. No importa dónde estés en la isla, podemos ayudarte.',
    default: 'Interesante pregunta. Para obtener información más detallada, te recomendamos escribirnos por WhatsApp al 787-216-4400 o completar el formulario de cotización.',
  },
  en: {
    greetings: 'Hello! 👋 I\'m the SIEI Ensamblaje virtual assistant. I can help you with information about our services or quotes. How can I help you?',
    services: 'We offer: 🪑 Furniture assembly · 🏠 Home improvement · 💡 Lamp installation · 🧱 Wall panels · 🔧 General installations · 🏗️ Gypsum board · 🏡 Fascias · 🟫 Vinyl flooring.',
    quote: 'For a quote, complete the form on this page or message us on WhatsApp at 787-216-4400. Cost depends on measurements, materials, location and project complexity. No fixed price!',
    location: 'We are located in Barranquitas, Puerto Rico 📍 We offer service to all 78 municipalities across the island.',
    hours: 'We operate Monday through Friday and respond within ~24 business hours. We are closed on Sundays.',
    whatsapp: 'You can message us on WhatsApp: 787-216-4400 🟢',
    photos: 'Yes, you can upload photos in the quote form. This helps us better evaluate the work and prepare a more accurate quote.',
    area: 'We serve all 78 municipalities of Puerto Rico. No matter where you are on the island, we can help.',
    default: 'Interesting question. For more detailed information, we recommend messaging us on WhatsApp at 787-216-4400 or completing the quote form.',
  }
};

function getChatResponse(input) {
  const text = input.toLowerCase();
  const L = lang === 'en' ? 'en' : 'es';
  const cats = CHAT_RESPONSES[L];
  for (const [cat, keywords] of Object.entries(cats)) {
    if (keywords.some(kw => text.includes(kw))) {
      return CHAT_ANSWERS[L][cat];
    }
  }
  return CHAT_ANSWERS[L].default;
}

function addChatMsg(text, type, quickBtns = []) {
  const messages = document.getElementById('chat-messages');
  if (!messages) return;

  const wrap = document.createElement('div');
  wrap.className = `chat-msg ${type}`;

  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble';
  bubble.innerHTML = text;
  wrap.appendChild(bubble);

  if (quickBtns.length) {
    const btnsWrap = document.createElement('div');
    btnsWrap.className = 'chat-quick-btns';
    quickBtns.forEach(({ label, action }) => {
      const btn = document.createElement('button');
      btn.className = 'chat-quick-btn';
      btn.textContent = label;
      btn.addEventListener('click', action);
      btnsWrap.appendChild(btn);
    });
    wrap.appendChild(btnsWrap);
  }

  messages.appendChild(wrap);
  messages.scrollTop = messages.scrollHeight;
}

function initChatbot() {
  const panel = document.getElementById('chatbot-panel');
  const toggleBtn = document.getElementById('chat-toggle-btn');
  const closeBtn = document.getElementById('chat-close-btn');
  const input = document.getElementById('chat-input');
  const sendBtn = document.getElementById('chat-send-btn');
  let opened = false;

  if (toggleBtn) {
    toggleBtn.innerHTML = `<i class="fa-solid fa-robot"></i><span class="tooltip" data-i18n="tooltipChat">${T[lang].tooltipChat}</span>`;
  }

  toggleBtn?.addEventListener('click', () => {
    panel.classList.toggle('open');
    if (!opened) {
      opened = true;
      setTimeout(() => {
        addChatMsg(T[lang].chatWelcome, 'bot', [
          { label: T[lang].chatBtnServices, action: () => { addChatMsg(T[lang].chatBtnServices, 'user'); setTimeout(() => addChatMsg(CHAT_ANSWERS[lang === 'en' ? 'en' : 'es'].services, 'bot'), 500); }},
          { label: T[lang].chatBtnQuote, action: () => { panel.classList.remove('open'); document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' }); }},
          { label: T[lang].chatBtnWa, action: openWA },
          { label: T[lang].chatBtnMap, action: () => { panel.classList.remove('open'); document.getElementById('map-section')?.scrollIntoView({ behavior: 'smooth' }); }},
        ]);
      }, 300);
    }
  });

  closeBtn?.addEventListener('click', () => panel.classList.remove('open'));

  const send = () => {
    const msg = input?.value.trim();
    if (!msg) return;
    addChatMsg(msg, 'user');
    input.value = '';
    setTimeout(() => {
      const resp = getChatResponse(msg);
      addChatMsg(resp, 'bot');
    }, 600);
  };

  sendBtn?.addEventListener('click', send);
  input?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  });
}

/* ── FOOTER YEAR ──────────────────────────────────────────── */
function initFooterYear() {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ── FORM INPUT LISTENERS (clear error) ───────────────────── */
function initFormListeners() {
  ['f-name','f-phone','f-town','f-service','f-desc'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', () => {
      document.getElementById(id)?.closest('.form-group')?.classList.remove('error');
    });
  });
}

/* ── INIT ─────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Apply saved theme and lang
  applyTheme(theme);
  applyLang(lang);
  document.getElementById('nav-lang-btn').textContent = lang.toUpperCase();

  initPopup();
  initNavbar();
  initMenu();
  initThemeButtons();
  initWaButtons();
  initBackTop();
  initScrollReveal();
  initCounters();
  initForm();
  initFormListeners();
  initChatbot();
  initFooterYear();
  initTownExplorer();

  // Map init after DOM ready
  setTimeout(initMap, 300);
});
