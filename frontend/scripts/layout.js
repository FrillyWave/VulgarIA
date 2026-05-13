/**
 * VULGARIA - LAYOUT.JS v2
 * Sidebar, topbar, bottom-nav - fully i18n driven
 */

'use strict';

const NAV_ITEMS = [
  { key: 'dashboard', icon: 'layout-dashboard', i18n: 'nav.dashboard', path: 'dashboard/dashboard.html' },
  { key: 'articles', icon: 'article', i18n: 'nav.articles', path: 'articles/articles.html' },
  { key: 'explain', icon: 'bulb', i18n: 'nav.explain', path: 'explain/explain.html' },
  { key: 'compare', icon: 'arrows-diff', i18n: 'nav.compare', path: 'compare/compare.html' },
  { key: 'community', icon: 'users', i18n: 'nav.community', path: 'community/community.html' },
  { key: 'chatbot', icon: 'robot', i18n: 'nav.chatbot', path: 'chatbot/chatbot.html' },
];

const PERSONAL_ITEMS = [
  { key: 'profile', icon: 'user-circle', i18n: 'nav.profile', path: 'profile/profile.html' },
  { key: 'saved', icon: 'bookmark', i18n: 'nav.saved', path: 'saved/saved.html' },
  { key: 'settings', icon: 'settings', i18n: 'nav.settings', path: 'settings/settings.html' },
];

const BOTTOM_ITEMS = [
  { key: 'dashboard', icon: 'layout-dashboard', i18n: 'nav.dashboard', path: 'dashboard/dashboard.html' },
  { key: 'articles', icon: 'article', i18n: 'nav.articles', path: 'articles/articles.html' },
  { key: 'community', icon: 'users', i18n: 'nav.community', path: 'community/community.html' },
  { key: 'saved', icon: 'bookmark', i18n: 'nav.saved', path: 'saved/saved.html' },
  { key: 'profile', icon: 'user-circle', i18n: 'nav.profile', path: 'profile/profile.html' },
];

function getRelPath(depth) {
  return '../'.repeat(depth);
}

function withHref(items, rel) {
  return items.map((item) => ({ ...item, href: `${rel}pages/${item.path}` }));
}

function injectLayout(opts = {}) {
  const { pageKey = '', pageTitleKey = '', pageTitle = '', depth = 2 } = opts;
  const rel = getRelPath(depth);

  const navItems = withHref(NAV_ITEMS, rel);
  const personalItems = withHref(PERSONAL_ITEMS, rel);
  const bottomItems = withHref(BOTTOM_ITEMS, rel);

  const navItemHtml = (item) => {
    const active = item.key === pageKey ? 'active' : '';
    const aria = active ? 'aria-current="page"' : '';
    return `<a class="nav-item ${active}" href="${item.href}" ${aria}>
      <i class="ti ti-${item.icon}"></i>
      <span data-i18n="${item.i18n}">${item.i18n}</span>
    </a>`;
  };

  const bottomItemHtml = (item) => {
    const active = item.key === pageKey ? 'active' : '';
    return `<a class="bottom-nav-item ${active}" href="${item.href}">
      <i class="ti ti-${item.icon}"></i>
      <span data-i18n="${item.i18n}">${item.i18n}</span>
    </a>`;
  };

  const sidebarHtml = `
<aside class="sidebar" id="appSidebar">
  <a href="${rel}pages/dashboard/dashboard.html" class="logo">
    <div class="logo-mark">
      <svg width="18" height="22" viewBox="0 0 16 20" fill="none">
        <path d="M5.5 9 L3 15.5 C2 18 3.5 19.5 6 19.5 H10 C12.5 19.5 14 18 13 15.5 L10.5 9 Z" fill="white"/>
        <rect x="5.5" y="4" width="5" height="5.5" rx="1" fill="none" stroke="white" stroke-width="1.2"/>
        <rect x="4.8" y="3" width="6.5" height="1.5" rx="0.75" fill="white"/>
      </svg>
    </div>
    <span class="logo-text">Vulgaria</span>
  </a>

  <span class="nav-label" data-i18n="nav.section.navigation">Navigation</span>
  ${navItems.map(navItemHtml).join('')}

  <span class="nav-label" data-i18n="nav.section.personal">Personnel</span>
  ${personalItems.map(navItemHtml).join('')}

  <div class="sidebar-foot">
    <button class="nav-item nav-item-logout" data-action="logout">
      <i class="ti ti-logout"></i>
      <span data-i18n="nav.logout">Déconnexion</span>
    </button>
    <a class="user-row" href="${rel}pages/profile/profile.html">
      <div class="ava" data-user-initials>IN</div>
      <div class="user-info">
        <div class="user-name" data-user-name>-</div>
        <div class="user-plan" data-user-status>-</div>
      </div>
      <i class="ti ti-chevron-right user-row-chevron"></i>
    </a>
  </div>
</aside>

<div class="sidebar-overlay" id="sidebarOverlay"></div>`;

  const topbarHtml = `
<header class="topbar">
  <button class="mobile-menu-btn" id="mobileMenuBtn" data-i18n-title="nav.dashboard" aria-label="Menu">
    <i class="ti ti-menu-2"></i>
  </button>
  <span class="topbar-title" ${pageTitleKey ? `data-i18n="${pageTitleKey}"` : ''}>${pageTitle || pageTitleKey || ''}</span>
  <div class="topbar-right">
    <div class="search">
      <i class="ti ti-search"></i>
      <input type="text" data-i18n-placeholder="topbar.search.placeholder" placeholder="Rechercher…" />
    </div>
    <button class="icon-btn" data-i18n-title="topbar.notifications">
      <i class="ti ti-bell"></i>
      <span class="icon-btn-dot"></span>
    </button>
    <a class="icon-btn" href="${rel}pages/settings/settings.html" data-i18n-title="topbar.settings">
      <i class="ti ti-settings"></i>
    </a>
  </div>
</header>`;

  const bottomNavHtml = `
<nav class="bottom-nav" aria-label="Mobile navigation">
  ${bottomItems.map(bottomItemHtml).join('')}
</nav>`;

  return { sidebarHtml, topbarHtml, bottomNavHtml };
}

window.VulgariaLayout = { injectLayout };
