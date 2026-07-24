/**
 * BistroPOS Admin Dashboard — Client Logic
 * Vanilla JavaScript (ES6+) · Chart.js
 * ─────────────────────────────────────────
 */

(function () {
  'use strict';

  // ── Utilities ──────────────────────────────────────────────

  /** Debounce helper to limit resize event frequency */
  function debounce(fn, ms = 150) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), ms);
    };
  }

  /** Safe element getter — returns null without throwing */
  const $ = (id) => document.getElementById(id);
  const $$ = (sel, ctx = document) => ctx.querySelectorAll(sel);

  // ── DOM References ─────────────────────────────────────────

  const html = document.documentElement;
  const sidebar = $('sidebar');
  const layoutWrapper = $('layoutWrapper');
  const sidebarOverlay = $('sidebarOverlay');

  const btnToggleMobile = $('sidebarToggleMobile');
  const btnToggleDesktop = $('sidebarToggleDesktop');

  const btnTheme = $('themeToggleBtn');
  const iconDark = $('themeToggleDarkIcon');
  const iconLight = $('themeToggleLightIcon');

  const btnProfile = $('profileDropdownBtn');
  const menuProfile = $('profileDropdownMenu');

  const btnNotification = $('notificationDropdownBtn');
  const menuNotification = $('notificationDropdownMenu');
  const badgeNotification = $('notificationBadge');
  const btnMarkAllRead = $('markAllReadBtn');

  const inputGlobalSearch = $('globalSearchInput');
  const inputOrderSearch = $('searchOrdersInput');
  const selectOrderStatus = $('orderStatusFilter');
  const tableOrders = $('recentOrdersTable');

  // Mobile search elements
  const btnMobileSearch = $('mobileSearchToggle');
  const mobileSearchBar = $('mobileSearchBar');
  const mobileSearchInput = $('mobileSearchInput');
  const btnMobileSearchClose = $('mobileSearchClose');

  const submenuHeaders = $$('.submenu-header');
  const sidebarLinks = sidebar ? $$('a:not(.submenu-header)', sidebar) : [];

  // ── State ──────────────────────────────────────────────────

  let sidebarCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
  let mobileSidebarOpen = false;

  // ── Theme Manager ──────────────────────────────────────────

  function applyTheme(dark) {
    html.classList.toggle('dark', dark);
    iconDark.classList.toggle('hidden', dark);
    iconLight.classList.toggle('hidden', !dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
    window.dispatchEvent(new CustomEvent('themeChanged'));
  }

  function initTheme() {
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(saved === 'dark' || (!saved && prefersDark));
  }

  btnTheme.addEventListener('click', () => {
    applyTheme(!html.classList.contains('dark'));
  });

  initTheme();

  // ── Sidebar Manager ────────────────────────────────────────

  function updateSidebar() {
    const isDesktop = window.innerWidth >= 1024;

    if (isDesktop) {
      // Desktop — collapse / expand
      sidebar.classList.toggle('collapsed', sidebarCollapsed);
      sidebar.classList.toggle('w-20', sidebarCollapsed);
      sidebar.classList.toggle('w-64', !sidebarCollapsed);
      layoutWrapper.classList.toggle('lg:pl-20', sidebarCollapsed);
      layoutWrapper.classList.toggle('lg:pl-64', !sidebarCollapsed);

      // Ensure mobile classes are clean
      sidebar.classList.remove('-translate-x-full');
      sidebarOverlay.classList.add('hidden');
      sidebarOverlay.classList.remove('opacity-50');
      mobileSidebarOpen = false;

      if (sidebarCollapsed) closeAllSubmenus();
    } else {
      // Mobile — drawer in/out
      sidebar.classList.remove('collapsed', 'w-20');
      sidebar.classList.add('w-64');
      layoutWrapper.classList.remove('lg:pl-20', 'lg:pl-64');

      sidebar.classList.toggle('-translate-x-full', !mobileSidebarOpen);

      if (mobileSidebarOpen) {
        sidebarOverlay.classList.remove('hidden');
        requestAnimationFrame(() => sidebarOverlay.classList.add('opacity-50'));
      } else {
        sidebarOverlay.classList.remove('opacity-50');
        sidebarOverlay.classList.add('hidden');
      }
    }
  }

  btnToggleDesktop.addEventListener('click', () => {
    sidebarCollapsed = !sidebarCollapsed;
    localStorage.setItem('sidebarCollapsed', sidebarCollapsed);
    updateSidebar();
  });

  btnToggleMobile.addEventListener('click', () => {
    mobileSidebarOpen = !mobileSidebarOpen;
    updateSidebar();
  });

  sidebarOverlay.addEventListener('click', () => {
    mobileSidebarOpen = false;
    updateSidebar();
  });

  window.addEventListener('resize', debounce(updateSidebar));
  updateSidebar();

  // ── Sidebar Accordion Submenus ─────────────────────────────

  function closeAllSubmenus() {
    submenuHeaders.forEach((h) => {
      const sub = h.nextElementSibling;
      const arrow = h.querySelector('.submenu-arrow');
      sub.classList.remove('open');
      sub.style.maxHeight = null;
      if (arrow) arrow.classList.remove('rotate-90');
      h.setAttribute('aria-expanded', 'false');
    });
  }

  submenuHeaders.forEach((header) => {
    header.addEventListener('click', (e) => {
      e.preventDefault();

      // If collapsed on desktop, expand sidebar first
      if (sidebarCollapsed && window.innerWidth >= 1024) {
        sidebarCollapsed = false;
        localStorage.setItem('sidebarCollapsed', 'false');
        updateSidebar();
      }

      const submenu = header.nextElementSibling;
      const arrow = header.querySelector('.submenu-arrow');
      const isOpen = submenu.classList.contains('open');

      // Accordion — close others
      submenuHeaders.forEach((other) => {
        if (other !== header) {
          const s = other.nextElementSibling;
          const a = other.querySelector('.submenu-arrow');
          s.classList.remove('open');
          s.style.maxHeight = null;
          if (a) a.classList.remove('rotate-90');
          other.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current
      if (isOpen) {
        submenu.classList.remove('open');
        submenu.style.maxHeight = null;
        if (arrow) arrow.classList.remove('rotate-90');
        header.setAttribute('aria-expanded', 'false');
      } else {
        submenu.classList.add('open');
        submenu.style.maxHeight = submenu.scrollHeight + 'px';
        if (arrow) arrow.classList.add('rotate-90');
        header.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ── Active Link Highlighting ───────────────────────────────

  const ACTIVE_CLS = ['bg-slate-100', 'dark:bg-slate-800', 'text-slate-900', 'dark:text-white', 'font-semibold'];
  const IDLE_CLS = ['text-slate-600', 'dark:text-slate-400', 'hover:bg-slate-100/70', 'dark:hover:bg-slate-800/50', 'hover:text-slate-900', 'dark:hover:text-slate-100'];

  sidebarLinks.forEach((link) => {
    link.addEventListener('click', function () {
      sidebarLinks.forEach((l) => {
        l.classList.remove(...ACTIVE_CLS);
        l.classList.add(...IDLE_CLS);
      });
      this.classList.remove(...IDLE_CLS);
      this.classList.add(...ACTIVE_CLS);

      if (window.innerWidth < 1024) {
        mobileSidebarOpen = false;
        updateSidebar();
      }
    });
  });

  // ── Navbar Dropdowns ───────────────────────────────────────

  function closeAllDropdowns() {
    menuProfile.classList.remove('show');
    btnProfile.setAttribute('aria-expanded', 'false');
    menuNotification.classList.remove('show');
    btnNotification.setAttribute('aria-expanded', 'false');
  }

  function toggleDropdown(menu, btn) {
    const wasOpen = menu.classList.contains('show');
    closeAllDropdowns();
    if (!wasOpen) {
      menu.classList.add('show');
      btn.setAttribute('aria-expanded', 'true');
    }
  }

  btnProfile.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleDropdown(menuProfile, btnProfile);
  });

  btnNotification.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleDropdown(menuNotification, btnNotification);
  });

  // Mark all as read
  btnMarkAllRead.addEventListener('click', (e) => {
    e.stopPropagation();
    $$('.notification-unread-dot').forEach((d) => d.remove());
    if (badgeNotification) badgeNotification.remove();
    $$('.notification-item').forEach((item) => {
      item.classList.remove('bg-indigo-50/50', 'dark:bg-indigo-950/20');
    });
  });

  // ── Mobile Search Toggle ────────────────────────────────────

  function openMobileSearch() {
    if (!mobileSearchBar) return;
    mobileSearchBar.style.maxHeight = mobileSearchBar.scrollHeight + 60 + 'px';
    setTimeout(() => { if (mobileSearchInput) mobileSearchInput.focus(); }, 300);
  }

  function closeMobileSearch() {
    if (!mobileSearchBar) return;
    mobileSearchBar.style.maxHeight = '0';
    if (mobileSearchInput) mobileSearchInput.value = '';
  }

  if (btnMobileSearch) {
    btnMobileSearch.addEventListener('click', () => {
      const isOpen = parseInt(mobileSearchBar.style.maxHeight) > 0;
      isOpen ? closeMobileSearch() : openMobileSearch();
    });
  }

  if (btnMobileSearchClose) {
    btnMobileSearchClose.addEventListener('click', closeMobileSearch);
  }

  // Sync mobile search input with sidebar filter (reuse the same logic)
  if (mobileSearchInput && sidebar) {
    mobileSearchInput.addEventListener('input', function () {
      const q = this.value.toLowerCase();
      if (!q) {
        sidebarLinks.forEach((l) => (l.closest('li').style.display = ''));
        submenuHeaders.forEach((h) => (h.closest('li').style.display = ''));
        return;
      }
      sidebarLinks.forEach((link) => {
        const txt = link.querySelector('.sidebar-text')?.textContent.toLowerCase() || '';
        link.closest('li').style.display = txt.includes(q) ? '' : 'none';
      });
      submenuHeaders.forEach((header) => {
        const txt = header.querySelector('.sidebar-text')?.textContent.toLowerCase() || '';
        const submenu = header.nextElementSibling;
        const subLinks = $$('a', submenu);
        let anySubMatch = false;
        subLinks.forEach((sl) => {
          const match = sl.textContent.toLowerCase().includes(q);
          sl.closest('li').style.display = match ? '' : 'none';
          if (match) anySubMatch = true;
        });
        header.closest('li').style.display = (txt.includes(q) || anySubMatch) ? '' : 'none';
      });
    });
  }

  // ── Global Click & Keyboard Handlers ───────────────────────

  document.addEventListener('click', (e) => {
    // Close dropdowns on outside click
    if (!menuProfile.contains(e.target) && !btnProfile.contains(e.target) &&
        !menuNotification.contains(e.target) && !btnNotification.contains(e.target)) {
      closeAllDropdowns();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDropdowns();
      closeMobileSearch();
      if (mobileSidebarOpen) {
        mobileSidebarOpen = false;
        updateSidebar();
      }
    }
    // '/' shortcut to focus search
    if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      if (window.innerWidth < 640) {
        openMobileSearch();
      } else if (inputGlobalSearch) {
        inputGlobalSearch.focus();
        inputGlobalSearch.select();
      }
    }
  });

  // ── Order Table Filtering ──────────────────────────────────

  if (tableOrders && inputOrderSearch && selectOrderStatus) {
    const rows = $$('tbody tr', tableOrders);

    function filterOrders() {
      const q = inputOrderSearch.value.toLowerCase();
      const status = selectOrderStatus.value.toLowerCase();

      rows.forEach((row) => {
        const id = row.querySelector('.order-id')?.textContent.toLowerCase() || '';
        const name = row.querySelector('.customer-name')?.textContent.toLowerCase() || '';
        const st = row.querySelector('.order-status')?.textContent.toLowerCase() || '';

        const matchSearch = id.includes(q) || name.includes(q);
        const matchStatus = status === 'all' || st.includes(status);
        row.style.display = matchSearch && matchStatus ? '' : 'none';
      });
    }

    inputOrderSearch.addEventListener('input', filterOrders);
    selectOrderStatus.addEventListener('change', filterOrders);
  }

  // ── Global Search → Sidebar Filter ─────────────────────────

  if (inputGlobalSearch && sidebar) {
    inputGlobalSearch.addEventListener('input', function () {
      const q = this.value.toLowerCase();

      if (!q) {
        sidebarLinks.forEach((l) => (l.closest('li').style.display = ''));
        submenuHeaders.forEach((h) => (h.closest('li').style.display = ''));
        return;
      }

      sidebarLinks.forEach((link) => {
        const txt = link.querySelector('.sidebar-text')?.textContent.toLowerCase() || '';
        link.closest('li').style.display = txt.includes(q) ? '' : 'none';
      });

      submenuHeaders.forEach((header) => {
        const txt = header.querySelector('.sidebar-text')?.textContent.toLowerCase() || '';
        const submenu = header.nextElementSibling;
        const subLinks = $$('a', submenu);
        let anySubMatch = false;

        subLinks.forEach((sl) => {
          const match = sl.textContent.toLowerCase().includes(q);
          sl.closest('li').style.display = match ? '' : 'none';
          if (match) anySubMatch = true;
        });

        header.closest('li').style.display = (txt.includes(q) || anySubMatch) ? '' : 'none';

        if (anySubMatch && !submenu.classList.contains('open')) {
          submenu.classList.add('open');
          submenu.style.maxHeight = submenu.scrollHeight + 'px';
          const arrow = header.querySelector('.submenu-arrow');
          if (arrow) arrow.classList.add('rotate-90');
        }
      });
    });
  }

  // ═════════════════════════════════════════════════════════════
  // Chart.js — Revenue & Traffic Distribution
  // ═════════════════════════════════════════════════════════════

  const canvasRevenue = $('salesRevenueChart');
  const canvasTraffic = $('ordersTrafficChart');
  if (!canvasRevenue || !canvasTraffic) return;

  const palette = {
    light: { text: '#64748b', grid: '#f1f5f9', primary: '#6366f1', primaryBg: 'rgba(99,102,241,0.1)', success: '#10b981', warning: '#f59e0b', info: '#06b6d4' },
    dark:  { text: '#94a3b8', grid: '#334155', primary: '#818cf8', primaryBg: 'rgba(129,140,248,0.15)', success: '#34d399', warning: '#fbbf24', info: '#22d3ee' }
  };

  const colors = () => html.classList.contains('dark') ? palette.dark : palette.light;
  let c = colors();

  const tooltipBg = () => html.classList.contains('dark') ? '#1e293b' : '#0f172a';
  const fontFamily = 'Plus Jakarta Sans';

  const revenueChart = new Chart(canvasRevenue, {
    type: 'line',
    data: {
      labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
      datasets: [{
        label: 'Revenue ($)',
        data: [18500, 22400, 19800, 25600, 28900, 24500, 31200, 34800, 32100, 38500, 42100, 46800],
        borderColor: c.primary,
        backgroundColor: c.primaryBg,
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: c.primary,
        pointBorderColor: '#fff',
        pointBorderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { padding: 12, backgroundColor: tooltipBg, titleColor: '#fff', bodyColor: '#fff', displayColors: false }
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: c.text, font: { family: fontFamily, size: 11 } } },
        y: { grid: { color: c.grid }, ticks: { color: c.text, font: { family: fontFamily, size: 11 }, callback: (v) => '$' + v.toLocaleString() } }
      }
    }
  });

  const trafficChart = new Chart(canvasTraffic, {
    type: 'doughnut',
    data: {
      labels: ['Dine-In', 'Takeout', 'Delivery', 'Reservations'],
      datasets: [{
        data: [45, 25, 20, 10],
        backgroundColor: [c.primary, c.success, c.warning, c.info],
        borderWidth: 0,
        hoverOffset: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '75%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { boxWidth: 12, boxHeight: 12, padding: 15, color: c.text, font: { family: fontFamily, size: 11, weight: '500' } }
        },
        tooltip: {
          padding: 12,
          backgroundColor: tooltipBg,
          callbacks: { label: (ctx) => ` ${ctx.label}: ${ctx.raw}%` }
        }
      }
    }
  });

  // Re-color charts on theme change
  window.addEventListener('themeChanged', () => {
    const n = colors();
    const ds = revenueChart.data.datasets[0];
    ds.borderColor = n.primary;
    ds.backgroundColor = n.primaryBg;
    ds.pointBackgroundColor = n.primary;
    revenueChart.options.scales.x.ticks.color = n.text;
    revenueChart.options.scales.y.ticks.color = n.text;
    revenueChart.options.scales.y.grid.color = n.grid;
    revenueChart.update();

    trafficChart.data.datasets[0].backgroundColor = [n.primary, n.success, n.warning, n.info];
    trafficChart.options.plugins.legend.labels.color = n.text;
    trafficChart.update();
  });

})();
