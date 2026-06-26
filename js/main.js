/* =============================================
   Kinesis API Documentation — Main JS
   ============================================= */

// ── Theme ──────────────────────────────────────
const ThemeManager = {
  key: 'kinesis-theme',
  init() {
    const saved = localStorage.getItem(this.key) || 'light';
    this.apply(saved);
    document.getElementById('theme-toggle')?.addEventListener('click', () => this.toggle());
  },
  apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(this.key, theme);
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.innerHTML = theme === 'dark' ? '☀️ Light' : '🌙 Dark';
  },
  toggle() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    this.apply(current === 'dark' ? 'light' : 'dark');
  }
};

// ── Sidebar Navigation ─────────────────────────
const SidebarManager = {
  init() {
    this.highlightCurrent();
    document.getElementById('menu-toggle')?.addEventListener('click', () => {
      document.querySelector('.sidebar')?.classList.toggle('open');
    });
    document.querySelector('.main-content')?.addEventListener('click', () => {
      if (window.innerWidth <= 900) {
        document.querySelector('.sidebar')?.classList.remove('open');
      }
    });
  },
  highlightCurrent() {
    const current = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-item').forEach(link => {
      const href = link.getAttribute('href');
      if (href && href.includes(current)) {
        link.classList.add('active');
      }
    });
  }
};

// ── Search ─────────────────────────────────────
const SearchManager = {
  index: [
    { title: 'Início', section: 'Home', url: '../index.html', keywords: 'home início kinesis api' },
    { title: 'Guia de Integração', section: 'Primeiros Passos', url: 'guide.html', keywords: 'guia integração frontend supabase sdk instalar passo consumir credenciais anon key' },
    { title: 'Entidades', section: 'Referência', url: 'entities.html', keywords: 'user club event clubmember entidade' },
    { title: 'User', section: 'Entidades', url: 'entities.html#user', keywords: 'usuário user supabase uid' },
    { title: 'Club', section: 'Entidades', url: 'entities.html#club', keywords: 'clube club invite code' },
    { title: 'ClubMember', section: 'Entidades', url: 'entities.html#clubmember', keywords: 'membro clube member' },
    { title: 'Event', section: 'Entidades', url: 'entities.html#event', keywords: 'evento event categoria status' },
    { title: 'DTOs', section: 'Referência', url: 'dtos.html', keywords: 'dto request response transfer' },
    { title: 'Controllers', section: 'Referência', url: 'controllers.html', keywords: 'controller endpoint rest api' },
    { title: 'UserController', section: 'Controllers', url: 'controllers.html#user-controller', keywords: 'usuario controller get post put delete' },
    { title: 'ClubController', section: 'Controllers', url: 'controllers.html#club-controller', keywords: 'clube controller' },
    { title: 'EventController', section: 'Controllers', url: 'controllers.html#event-controller', keywords: 'evento controller' },
    { title: 'Services', section: 'Referência', url: 'services.html', keywords: 'service regra negocio' },
    { title: 'Repositories', section: 'Referência', url: 'repositories.html', keywords: 'repository jpa query' },
    { title: 'Segurança', section: 'Segurança', url: 'security.html', keywords: 'security jwt supabase autenticacao' },
    { title: 'JWT / Autenticação', section: 'Segurança', url: 'security.html#jwt', keywords: 'jwt token bearer supabase' },
    { title: 'Endpoints', section: 'Referência', url: 'controllers.html', keywords: 'api endpoint url path' },
    { title: 'Exceções', section: 'Erros', url: 'exceptions.html', keywords: 'exception erro handler global' },
    { title: 'Banco de Dados', section: 'Banco', url: 'database.html', keywords: 'banco postgres supabase er diagrama' },
    { title: 'Diagramas', section: 'Diagramas', url: 'diagrams.html', keywords: 'diagrama mermaid sequência classe' },
    { title: 'Modelos', section: 'Referência', url: 'models.html', keywords: 'modelo exemplo request response json' },
    { title: 'Fluxo da Aplicação', section: 'Fluxo', url: 'flow.html', keywords: 'fluxo aplicacao request response chain' },
    { title: 'Configurações', section: 'Config', url: 'config.html', keywords: 'configuracao properties application hikari jpa' },
    { title: 'FAQ', section: 'FAQ', url: 'faq.html', keywords: 'perguntas frequentes duvidas' },
  ],
  init() {
    const input = document.getElementById('sidebar-search');
    const results = document.getElementById('search-results');
    if (!input || !results) return;

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (!q) { results.classList.remove('show'); return; }
      const matches = this.index.filter(item =>
        item.title.toLowerCase().includes(q) ||
        item.keywords.includes(q) ||
        item.section.toLowerCase().includes(q)
      ).slice(0, 8);
      this.renderResults(matches, results);
    });

    document.addEventListener('click', (e) => {
      if (!input.contains(e.target) && !results.contains(e.target)) {
        results.classList.remove('show');
      }
    });
  },
  renderResults(matches, container) {
    if (!matches.length) {
      container.innerHTML = '<div class="search-result-item">Nenhum resultado encontrado</div>';
      container.classList.add('show');
      return;
    }
    container.innerHTML = matches.map(m =>
      `<div class="search-result-item" onclick="window.location='${m.url}'">
        <div>${m.title}</div>
        <div class="search-result-section">${m.section}</div>
      </div>`
    ).join('');
    container.classList.add('show');
  }
};

// ── Endpoints Accordion ────────────────────────
const AccordionManager = {
  init() {
    document.querySelectorAll('.endpoint-header').forEach(header => {
      header.addEventListener('click', () => {
        const body = header.nextElementSibling;
        const isOpen = header.classList.contains('open');
        header.classList.toggle('open', !isOpen);
        body.classList.toggle('open', !isOpen);
      });
    });
  }
};

// ── Tabs ───────────────────────────────────────
const TabManager = {
  init() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        const container = btn.closest('.tab-container');
        container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        container.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        container.querySelector(`[data-panel="${target}"]`)?.classList.add('active');
      });
    });
  }
};

// ── Copy Code Buttons ─────────────────────────
const CodeCopyManager = {
  init() {
    document.querySelectorAll('pre').forEach(pre => {
      const btn = document.createElement('button');
      btn.className = 'copy-btn';
      btn.textContent = '📋 Copy';
      btn.addEventListener('click', () => {
        const code = pre.querySelector('code')?.textContent || pre.textContent;
        navigator.clipboard.writeText(code.replace(btn.textContent, '').trim()).then(() => {
          btn.textContent = '✅ Copied!';
          setTimeout(() => { btn.textContent = '📋 Copy'; }, 2000);
        });
      });
      pre.appendChild(btn);
    });
  }
};

// ── Back to Top ────────────────────────────────
const BackToTopManager = {
  init() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    window.addEventListener('scroll', () => {
      btn.classList.toggle('show', window.scrollY > 400);
    });
  }
};

// ── Mermaid Init ───────────────────────────────
const DiagramManager = {
  init() {
    if (typeof mermaid !== 'undefined') {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      mermaid.initialize({
        startOnLoad: true,
        theme: isDark ? 'dark' : 'default',
        flowchart: { curve: 'basis' },
        sequence: { actorMargin: 50 }
      });
    }
  }
};

// ── Anchor Navigation ─────────────────────────
const AnchorManager = {
  init() {
    if (window.location.hash) {
      setTimeout(() => {
        const el = document.querySelector(window.location.hash);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    }
  }
};

// ── Init All ───────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  ThemeManager.init();
  SidebarManager.init();
  SearchManager.init();
  AccordionManager.init();
  TabManager.init();
  CodeCopyManager.init();
  BackToTopManager.init();
  DiagramManager.init();
  AnchorManager.init();

  if (typeof hljs !== 'undefined') {
    hljs.highlightAll();
  }
});
