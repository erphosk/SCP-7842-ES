// Shared navigation — included by all pages
(function() {
  const PAGES = [
    {
      section: 'Expediente Principal',
      items: [
        { href: '../index.html',       label: 'Índice de Archivos',       cls: '' },
      ]
    },
    {
      section: 'Documentos Clasificados',
      items: [
        { href: '../docs/scp-7842.html',   label: 'SCP-7842-ES',              sub: 'KETER / ANTRASA',         cls: 'keter' },
        { href: '../docs/continuidad.html', label: 'La Continuidad del Servicio', sub: 'Relato / Nivel 4',    cls: 'doc' },
        { href: '../docs/campana.html',    label: 'Informe de Campaña 00-ESP',  sub: 'Registro / Álvarez',    cls: 'doc' },
        { href: '../docs/goc.html',        label: 'Anexo Ω-GOC',               sub: 'GOC / 30 Intentos',      cls: 'doc' },
        { href: '../docs/manual.html',     label: 'Manual Operativo Ω-7842',    sub: 'MTF / Procedimientos',  cls: 'doc' },
      ]
    },
    {
      section: 'Estado Actual',
      items: [
        { href: '../docs/dco.html',        label: 'DCO-7842/POST',              sub: 'Post-Conflicto',         cls: '' },
      ]
    }
  ];

  const current = window.location.pathname.split('/').pop();

  let html = '';
  for (const sec of PAGES) {
    html += `<div class="sidebar-section">
      <div class="sidebar-title">${sec.section}</div>`;
    for (const item of sec.items) {
      const fname = item.href.split('/').pop();
      const active = fname === current ? ' active' : '';
      html += `<a href="${item.href}" class="${active}">
        ${item.label}
        ${item.sub ? `<span class="doc-class">${item.sub}</span>` : ''}
      </a>`;
    }
    html += '</div>';
  }

  document.getElementById('sidebar').innerHTML = html;
})();
