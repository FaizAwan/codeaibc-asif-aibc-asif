/* app.js — hash router, sidebar, public pages, role switcher,
   super admin panel and the "make this DYNAMIC" upgrade page. */
(function () {
  const { el, toast } = UI;
  const publicPages = ['home', 'about', 'features', 'services', 'pricing', 'contact', 'login', 'signup'];
  let currentRole = 'admin';

  /* ---------- sidebar ---------- */
  function buildSidebar() {
    const sb = document.getElementById('sidebar');
    sb.textContent = '';
    sb.append(el('a', { href: '#/app/dashboard', text: 'Dashboard' }));
    const groups = {};
    for (const [key, m] of Object.entries(MODULES)) {
      (groups[m.group] = groups[m.group] || []).push([key, m]);
    }
    for (const [group, mods] of Object.entries(groups)) {
      sb.append(el('h3', { text: group }));
      for (const [key, m] of mods) {
        sb.append(el('a', { href: '#/app/m/' + key, 'data-mod': key, text: m.label }));
      }
    }
    sb.append(el('h3', { text: 'System' }));
    sb.append(el('a', { href: '#/app/super', text: 'Super admin' }));
    sb.append(el('a', { href: '#/app/upgrade', text: 'Make it dynamic' }));
  }

  /* ---------- router ---------- */
  function route() {
    const hash = location.hash || '#/';
    const app = document.getElementById('appShell');
    const pub = document.getElementById('publicSite');
    document.getElementById('sidebar').classList.remove('open');

    if (hash.startsWith('#/app/')) {
      pub.hidden = true;
      app.hidden = false;
      const main = document.getElementById('appMain');
      main.textContent = '';
      const rest = hash.slice('#/app/'.length);
      if (rest === 'dashboard') renderDashboard(main);
      else if (rest === 'super') renderSuperAdmin(main);
      else if (rest === 'upgrade') renderUpgrade(main);
      else if (rest.startsWith('m/')) {
        const key = rest.slice(2);
        if (MODULES[key]) renderModuleScreen(main, key);
        else main.append(el('h1', { text: 'Module not found' }));
      } else renderDashboard(main);
      markActive(hash);
      main.focus();
    } else {
      app.hidden = true;
      pub.hidden = false;
      const page = (hash.slice(2) || 'home');
      for (const p of publicPages) {
        const sec = document.getElementById('page-' + p);
        if (sec) sec.hidden = p !== page;
      }
    }
  }

  function markActive(hash) {
    document.querySelectorAll('.sidebar a').forEach(a =>
      a.classList.toggle('active', a.getAttribute('href') === hash));
  }

  /* ---------- super admin ---------- */
  function renderSuperAdmin(root) {
    root.append(el('h1', { text: 'Super admin panel' }));
    root.append(el('p', { text: 'Demo view of the multi-tenant control centre. Data lives only in this browser.' }));
    const tenants = DB.list('tenants');
    const subs = DB.list('subscriptions');
    const revenue = DB.list('subscription-payments')
      .filter(p => p.status === 'paid')
      .reduce((s, p) => s + Number(p.amount || 0), 0);
    const kpis = el('div', { class: 'kpis' },
      el('div', { class: 'card kpi' }, el('div', { class: 'num', text: String(tenants.length) }), el('div', { class: 'lbl', text: 'Tenants' })),
      el('div', { class: 'card kpi' }, el('div', { class: 'num', text: String(subs.filter(s => s.status === 'active').length) }), el('div', { class: 'lbl', text: 'Active subscriptions' })),
      el('div', { class: 'card kpi' }, el('div', { class: 'num', text: 'PKR ' + revenue.toLocaleString() }), el('div', { class: 'lbl', text: 'Subscription revenue (demo data)' })));
    root.append(kpis);
    const host = el('div');
    host.append(UI.renderTable({
      rows: tenants,
      columns: [
        { key: 'name', label: 'School' },
        { key: 'plan', label: 'Plan' },
        { key: 'status', label: 'Status', render: r => UI.statusPill(r.status) },
        { key: 'since', label: 'Since' }
      ]
    }));
    root.append(host);
  }

  /* ---------- upgrade / DYNAMIC page ---------- */
  function renderUpgrade(root) {
    root.append(el('h1', { text: 'Do you want to make this DYNAMIC?' }));
    root.append(el('p', { text: 'Right now every student, fee and exam record lives only in this browser (localStorage). Clear the browser data and it is gone; only one person can use it at a time, and there are no real logins.' }));
    root.append(el('h2', { text: 'The next step: Python + PostgreSQL' }));
    const steps = el('ol', { class: 'feature-list' });
    ['Choose a web framework: Flask or Django.',
     'Move the functions in data.js (list, get, create, update, remove) to real API endpoints.',
     'Create PostgreSQL tables for every module, with foreign keys linking students, classes and fees.',
     'Add real logins with hashed passwords and roles (admin, teacher, student, parent).',
     'Host it on a live server so many users work on the same data at once.',
     'Keep the same screens — only the data layer changes.'
    ].forEach(s => steps.append(el('li', { text: s })));
    root.append(steps);
    root.append(el('p', { text: 'Ask your teacher to start the backend upgrade and this same front end will connect to it.' }));
  }

  /* ---------- public forms ---------- */
  function bindPublicForms() {
    document.getElementById('contactForm').addEventListener('submit', e => {
      e.preventDefault();
      const f = e.target;
      if (!f.name.value.trim() || !f.email.value.trim() || !f.message.value.trim()) {
        document.getElementById('contactMsg').textContent = 'Please fill in name, email and message.';
        return;
      }
      DB.create('messages', {
        name: f.name.value.trim(), email: f.email.value.trim(),
        subject: 'Website contact', message: f.message.value.trim(),
        date: new Date().toISOString().slice(0, 10)
      });
      f.reset();
      document.getElementById('contactMsg').textContent = 'Message saved to the demo inbox. Thank you!';
    });

    document.getElementById('loginForm').addEventListener('submit', e => {
      e.preventDefault();
      const f = e.target;
      if (!f.email.value.trim()) { toast('Please enter any email for the demo', 'error'); return; }
      currentRole = document.getElementById('roleSelect').value;
      window.currentUserName = f.email.value.trim();
      document.getElementById('roleBadge').textContent = currentRole;
      location.hash = '#/app/dashboard';
    });

    document.getElementById('signupForm').addEventListener('submit', e => {
      e.preventDefault();
      const f = e.target;
      if (!f.school.value.trim() || !f.name.value.trim() || !f.email.value.trim()) {
        toast('Please fill in school, name and email', 'error');
        return;
      }
      DB.create('tenants', {
        name: f.school.value.trim(), plan: 'School plan',
        status: 'active', since: new Date().toISOString().slice(0, 10)
      });
      window.currentUserName = f.email.value.trim();
      toast('Demo school created — entering the app');
      location.hash = '#/app/dashboard';
    });
  }

  /* ---------- header / nav wiring ---------- */
  function bindChrome() {
    document.getElementById('menuBtn').addEventListener('click', () => {
      const sb = document.getElementById('sidebar');
      sb.classList.toggle('open');
    });
    document.getElementById('pubMenuBtn').addEventListener('click', () => {
      const m = document.getElementById('pubMenu');
      const open = m.classList.toggle('open');
      document.getElementById('pubMenuBtn').setAttribute('aria-expanded', String(open));
    });
    document.getElementById('logoutBtn').addEventListener('click', () => { location.hash = '#/'; });
    document.getElementById('dynamicBtn').addEventListener('click', () => { location.hash = '#/app/upgrade'; });
    // role switcher from the login page also works inside the app
    document.getElementById('roleBadge').addEventListener('click', () => {
      const roles = ['admin', 'teacher', 'student', 'parent'];
      currentRole = roles[(roles.indexOf(currentRole) + 1) % roles.length];
      document.getElementById('roleBadge').textContent = currentRole;
      toast('Switched to role: ' + currentRole);
    });
  }

  DB.load(); // make sure data exists before first render
  buildSidebar();
  bindChrome();
  bindPublicForms();
  window.addEventListener('hashchange', route);
  route();
})();