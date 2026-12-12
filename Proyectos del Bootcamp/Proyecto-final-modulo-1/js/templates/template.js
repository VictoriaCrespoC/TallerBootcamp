const basePath = window.location.pathname.includes("/pages/")
  ? "../"
  : "./";

export const header = `
<header class="header">
  <div class="logo">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5a360c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layout-dashboard preview-icon">
         <rect width="7" height="9" x="3" y="3" rx="1"/>
         <rect width="7" height="5" x="14" y="3" rx="1"/>
         <rect width="7" height="9" x="14" y="12" rx="1"/>
         <rect width="7" height="5" x="3" y="16" rx="1"/>
      </svg>
  </div>
    <span class="titulo">Mi rincón digital</span>
    <div class="home">
      <a href="${basePath}index.html" aria-label="Volver al inicio">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5a360c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-house preview-icon">
        <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/>
        <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      </svg>
      </a>
    </div>
</header>
`;

export const footer = `<footer>
    <p class="title-footer">Explora la web</p>
    <article>
      <ul>
        <li>
        <a href="${basePath}pages/weather.html" aria-label="Tiempo">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5a360c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cloud-sun preview-icon"><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6"/></svg>
            <p>Tiempo</p>
        </a>
        </li>
        <li>
        <a href="${basePath}pages/reloj.html" aria-label="Reloj">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5a360c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock preview-icon"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
            <p>Reloj</p>
        </a>
        </li>
        <li>
        <a href="${basePath}pages/contraseñas.html" aria-label="contraseñas">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5a360c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-key-round preview-icon"><path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/></svg>
            <p>Contraseñas</p>
        </a>
        </li>
        <li>
        <a href="${basePath}pages/links.html" aria-label="links">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5a360c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layout-list preview-icon"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/><path d="M14 4h7"/><path d="M14 9h7"/><path d="M14 15h7"/><path d="M14 20h7"/></svg>
            <p>Links</p>
        </a>
        </li>
      </ul>
    </article>
    <p class="text-footer">&copy; 2026 · Proyecto Final · Módulo 1 · Victoria Crespo Cruz</p>
</footer>`