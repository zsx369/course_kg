/**
 * 全局导航栏组件 — Notion 风格
 * 用法：<div id="navbar"></div> + <script src="/js/navbar.js"></script>
 */
var Navbar = (function() {
  'use strict';

  // 导航链接定义（含 Lucide 内联 SVG）
  var NAV_LINKS = [
    { href: '/',              label: '首页',       icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="nicon"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>' },
    { href: '/visualization', label: '知识星图',    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="nicon"><path d="M12 2v4m0 12v4m-10-10h4m12 0h4"/><circle cx="12" cy="12" r="4"/></svg>' },
    { href: '/analysis',      label: '数据洞察',    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="nicon"><path d="M3 3v18h18"/><path d="m7 16 4-8 4 4 4-6"/></svg>' },
    { href: '/planner',       label: '学分计算',    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="nicon"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="14" y2="10"/><line x1="8" y1="14" x2="16" y2="14"/></svg>' },
    { href: '/quiz',          label: '答题闯关',    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="nicon"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>' },
    { href: '/library',       label: '藏书阁',      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="nicon"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>' },
    { href: '/community',     label: '社区',        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="nicon"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>' },
  ];

  var SVG_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="nicon"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
  var SVG_SUN  = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="nicon"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2m-10-10h2m16 0h2"/><path d="m4.93 4.93 1.41 1.41m11.32 11.32 1.41 1.41"/><path d="M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>';
  var SVG_SEARCH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="nicon"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>';

  function getActivePath() {
    var p = window.location.pathname;
    if (p === '/' || p === '/index.html') return '/';
    return p;
  }

  // ============ 渲染导航栏 ============
  function render() {
    var container = document.getElementById('navbar');
    if (!container) return;

    var activePath = getActivePath();

    // 生成导航链接 HTML（自动高亮当前页）
    var linksHtml = NAV_LINKS.map(function(link) {
      var isActive = '';
      if (link.href === '/') {
        isActive = (activePath === '/' || activePath === '') ? ' active' : '';
      } else {
        isActive = activePath.startsWith(link.href) ? ' active' : '';
      }
      return '<a href="' + link.href + '" class="' + isActive.trim() + '">' + link.icon + link.label + '</a>';
    }).join('');

    // 搜索框仅首页显示
    var searchHtml = (activePath === '/' || activePath === '')
      ? '<div class="nav-search">' + SVG_SEARCH +
        '<input type="text" id="gs" placeholder="搜索课程..." ' +
        'onkeydown="if(event.key===\'Enter\')Navbar.doSearch()" ' +
        'oninput="if(window.filterCourses)window.filterCourses()"></div>'
      : '';

    var themeIcon = (localStorage.getItem('theme') === 'dark') ? SVG_SUN : SVG_MOON;

    var html =
      '<nav id="mainNavbar">' +
        '<div class="nav-left">' +
          '<a href="/" class="logo"><span class="dot"></span>课程星图</a>' +
          searchHtml +
        '</div>' +
        '<div class="nav-group">' +
          '<div class="nav-links">' + linksHtml + '</div>' +
          '<div class="nav-right">' +
            '<button class="theme-btn" id="themeBtn" onclick="Navbar.toggleTheme()">' + themeIcon + '</button>' +
            '<div style="position:relative">' +
              '<div class="user-avatar" id="ua" onclick="Navbar.toggleUserMenu()">?</div>' +
              '<div class="user-dropdown" id="ud">' +
                '<a href="/profile" id="navProfile">个人主页</a>' +
                '<a href="/login" id="navLogin" style="display:none">登录</a>' +
                '<a href="/register" id="navRegister" style="display:none">注册</a>' +
                '<a href="#" id="navLogout" onclick="Navbar.logout();return false">退出登录</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</nav>';

    container.innerHTML = html;
    applyTheme();
    checkAuth();
  }

  // ============ 主题 ============
  function applyTheme() {
    var dark = localStorage.getItem('theme') === 'dark';
    document.body.classList.toggle('dark', dark);
    document.documentElement.style.backgroundColor = dark ? '#191919' : '';
    var btn = document.getElementById('themeBtn');
    if (btn) btn.innerHTML = dark ? SVG_SUN : SVG_MOON;
  }

  function toggleTheme() {
    var dark = !document.body.classList.contains('dark');
    document.body.classList.toggle('dark', dark);
    document.documentElement.style.backgroundColor = dark ? '#191919' : '';
    localStorage.setItem('theme', dark ? 'dark' : 'light');
    var btn = document.getElementById('themeBtn');
    if (btn) btn.innerHTML = dark ? SVG_SUN : SVG_MOON;
    if (typeof window.onThemeChange === 'function') window.onThemeChange(dark);
  }

  // ============ 用户 ============
  function checkAuth() {
    fetch('/api/auth/status')
      .then(function(r) { return r.json(); })
      .then(function(d) {
        var avatar = document.getElementById('ua');
        if (!avatar) return;
        var profileLink = document.getElementById('navProfile');
        var loginLink = document.getElementById('navLogin');
        var registerLink = document.getElementById('navRegister');
        var logoutLink = document.getElementById('navLogout');
        if (d.authenticated && d.user) {
          var name = d.user.display_name || d.user.username || '?';
          avatar.textContent = name[0] || '?';
          avatar.title = name;
          if (profileLink) profileLink.style.display = '';
          if (loginLink) loginLink.style.display = 'none';
          if (registerLink) registerLink.style.display = 'none';
          if (logoutLink) logoutLink.style.display = '';
        } else {
          avatar.textContent = '?';
          if (profileLink) profileLink.style.display = 'none';
          if (loginLink) loginLink.style.display = '';
          if (registerLink) registerLink.style.display = '';
          if (logoutLink) logoutLink.style.display = 'none';
        }
      })
      .catch(function() {});
  }

  function toggleUserMenu() {
    var ud = document.getElementById('ud');
    if (ud) ud.classList.toggle('show');
  }

  function trackVisit() {
    var history = JSON.parse(sessionStorage.getItem('pageHistory') || '[]');
    if (history.length === 0 || history[history.length - 1] !== location.href) {
      history.push(location.href);
      if (history.length > 10) history.shift();
      sessionStorage.setItem('pageHistory', JSON.stringify(history));
    }
  }

  function goBack() {
    var history = JSON.parse(sessionStorage.getItem('pageHistory') || '[]');
    if (history.length >= 2) {
      history.pop();
      var prev = history.pop();
      sessionStorage.setItem('pageHistory', JSON.stringify(history));
      location.href = prev;
    } else if (document.referrer) {
      location.href = document.referrer;
    } else {
      location.href = '/';
    }
  }

  function doSearch() {
    if (typeof window.filterCourses === 'function') window.filterCourses();
    var el = document.getElementById('courses');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function logout() {
    fetch('/api/auth/logout', { method: 'POST' })
      .then(function() { window.location.href = '/'; })
      .catch(function() { window.location.href = '/'; });
  }

  // ============ 注入导航栏 CSS（Notion 风格）============
  var NAV_CSS =
    /* 主导航栏 */
    '#mainNavbar{position:fixed!important;top:0!important;left:0!important;right:0!important;z-index:100!important;' +
    'height:56px!important;padding:0 20px!important;' +
    'display:flex!important;align-items:center!important;justify-content:space-between!important;' +
    'background:var(--canvas,#fff)!important;' +
    'border-bottom:1px solid var(--hairline,#e5e3df)!important;flex-shrink:0!important}' +

    /* 左侧 */
    '#mainNavbar .nav-left{display:flex!important;align-items:center!important;gap:12px!important;flex-shrink:0!important}' +
    '#mainNavbar .logo{font-size:15px!important;font-weight:600!important;color:var(--ink,#1a1a1a)!important;' +
    'text-decoration:none!important;' +
    'display:flex!important;align-items:center!important;gap:8px!important;font-family:var(--font-sans,Inter,sans-serif)!important;' +
    'white-space:nowrap!important}' +
    '#mainNavbar .logo .dot{width:16px!important;height:16px!important;border-radius:4px!important;' +
    'background:var(--primary,#5645d4)!important;display:inline-block!important;flex-shrink:0!important}' +

    /* 搜索 */
    '#mainNavbar .nav-search{display:flex!important;align-items:center!important;gap:6px!important;' +
    'background:var(--surface,#f6f5f4)!important;border:1px solid var(--hairline,#e5e3df)!important;' +
    'border-radius:6px!important;padding:6px 10px!important;height:32px!important}' +
    '#mainNavbar .nav-search svg{color:var(--steel,#787671)!important;width:14px!important;height:14px!important}' +
    '#mainNavbar .nav-search input{width:140px!important;border:none!important;background:transparent!important;' +
    'color:var(--ink,#1a1a1a)!important;font-size:13px!important;outline:none!important;' +
    'font-family:var(--font-sans,Inter,sans-serif)!important;padding:0!important;margin:0!important}' +
    '#mainNavbar .nav-search input::placeholder{color:var(--muted,#bbb8b1)!important}' +
    '#mainNavbar .nav-search:focus-within{border-color:var(--primary,#5645d4)!important;background:var(--canvas,#fff)!important}' +

    /* 导航链接组 */
    '#mainNavbar .nav-group{display:flex!important;align-items:center!important;gap:8px!important;margin-left:auto!important}' +

    /* 导航链接 */
    '#mainNavbar .nav-links{display:flex!important;align-items:center!important;gap:2px!important}' +
    '#mainNavbar .nav-links a{color:var(--steel,#787671)!important;text-decoration:none!important;' +
    'font-size:13px!important;font-weight:500!important;' +
    'padding:6px 12px!important;border-radius:6px!important;transition:all .15s!important;' +
    'display:flex!important;align-items:center!important;gap:5px!important}' +
    '#mainNavbar .nav-links a .nicon{width:14px!important;height:14px!important}' +
    '#mainNavbar .nav-links a:hover{color:var(--ink,#1a1a1a)!important;background:var(--surface,#f6f5f4)!important}' +
    '#mainNavbar .nav-links a.active{color:var(--ink,#1a1a1a)!important;background:var(--surface,#f6f5f4)!important}' +

    /* 右侧 */
    '#mainNavbar .nav-right{display:flex!important;align-items:center!important;gap:6px!important}' +

    /* 主题按钮 */
    '#mainNavbar .theme-btn{width:30px!important;height:30px!important;border-radius:6px!important;' +
    'border:1px solid var(--hairline,#e5e3df)!important;background:transparent!important;cursor:pointer!important;' +
    'display:flex!important;align-items:center!important;justify-content:center!important;padding:0!important;margin:0!important;' +
    'color:var(--steel,#787671)!important;transition:all .15s!important}' +
    '#mainNavbar .theme-btn:hover{border-color:var(--hairline-strong,#c8c4be)!important;color:var(--ink,#1a1a1a)!important;' +
    'background:var(--surface,#f6f5f4)!important}' +
    '#mainNavbar .theme-btn svg{width:16px!important;height:16px!important}' +

    /* 用户头像 */
    '#mainNavbar .user-avatar{width:30px!important;height:30px!important;border-radius:6px!important;' +
    'background:var(--primary,#5645d4)!important;' +
    'display:flex!important;align-items:center!important;justify-content:center!important;' +
    'color:var(--on-primary,#fff)!important;font-size:13px!important;font-weight:600!important;cursor:pointer!important}' +

    /* 下拉菜单 */
    '#mainNavbar .user-dropdown{display:none!important;position:absolute!important;top:40px!important;right:0!important;' +
    'width:160px!important;background:var(--canvas,#fff)!important;' +
    'border:1px solid var(--hairline,#e5e3df)!important;border-radius:8px!important;' +
    'box-shadow:var(--shadow-subtle,0 1px 2px rgba(0,0,0,.04))!important;padding:4px!important;z-index:200!important}' +
    '#mainNavbar .user-dropdown.show{display:block!important}' +
    '#mainNavbar .user-dropdown a{display:block!important;padding:8px 12px!important;' +
    'color:var(--charcoal,#37352f)!important;text-decoration:none!important;font-size:13px!important;' +
    'border-radius:6px!important;transition:background .15s!important}' +
    '#mainNavbar .user-dropdown a:hover{background:var(--surface,#f6f5f4)!important}' +

    /* ===== 暗色模式 ===== */
    'body.dark #mainNavbar{background:var(--canvas,#191919)!important;border-color:var(--hairline,#2e2e2e)!important}' +
    'body.dark #mainNavbar .logo .dot{background:var(--primary,#5645d4)!important}' +
    'body.dark #mainNavbar .nav-links a{color:var(--steel,#888)!important}' +
    'body.dark #mainNavbar .nav-links a:hover{color:var(--ink,#e4e4e4)!important;background:var(--surface,#1f1f1f)!important}' +
    'body.dark #mainNavbar .nav-links a.active{color:var(--ink,#e4e4e4)!important;background:var(--surface,#1f1f1f)!important}' +
    'body.dark #mainNavbar .nav-search{background:var(--surface,#1f1f1f)!important;border-color:var(--hairline,#2e2e2e)!important}' +
    'body.dark #mainNavbar .nav-search input{color:var(--ink,#e4e4e4)!important}' +
    'body.dark #mainNavbar .nav-search:focus-within{border-color:var(--primary,#5645d4)!important;background:var(--canvas,#191919)!important}' +
    'body.dark #mainNavbar .theme-btn{border-color:var(--hairline,#2e2e2e)!important;color:var(--steel,#888)!important}' +
    'body.dark #mainNavbar .theme-btn:hover{border-color:var(--hairline-strong,#444)!important;color:var(--ink,#e4e4e4)!important;background:var(--surface,#1f1f1f)!important}' +
    'body.dark #mainNavbar .user-dropdown{background:var(--canvas,#191919)!important;border-color:var(--hairline,#2e2e2e)!important}' +
    'body.dark #mainNavbar .user-dropdown a{color:var(--charcoal,#d0d0d0)!important}' +
    'body.dark #mainNavbar .user-dropdown a:hover{background:var(--surface,#1f1f1f)!important}' +

    /* ===== 响应式 ===== */
    '@media(max-width:900px){' +
      '#mainNavbar .nav-links a{padding:6px 8px!important;font-size:12px!important}' +
      '#mainNavbar .nav-links a .nicon{display:none!important}' +
      '#mainNavbar .nav-search input{width:100px!important}' +
    '}' +
    '@media(max-width:640px){' +
      '#mainNavbar{padding:0 12px!important}' +
      '#mainNavbar .nav-links a{padding:6px 8px!important;font-size:11px!important;white-space:nowrap!important}' +
      '#mainNavbar .nav-search{display:none!important}' +
    '}';

  function injectCSS() {
    var style = document.createElement('style');
    style.id = 'navbar-global-css';
    style.textContent = NAV_CSS;
    document.head.appendChild(style);
  }

  // ============ 初始化 ============
  function init() {
    trackVisit();
    injectCSS();
    applyTheme();
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', render);
    } else {
      render();
    }
    document.addEventListener('click', function(e) {
      var ud = document.getElementById('ud');
      var ua = document.getElementById('ua');
      if (ud && ua && ud.classList.contains('show') && !ua.contains(e.target)) {
        ud.classList.remove('show');
      }
    });
  }

  return {
    init: init,
    render: render,
    toggleTheme: toggleTheme,
    applyTheme: applyTheme,
    toggleUserMenu: toggleUserMenu,
    logout: logout,
    checkAuth: checkAuth,
    doSearch: doSearch,
    goBack: goBack
  };
})();

Navbar.init();
