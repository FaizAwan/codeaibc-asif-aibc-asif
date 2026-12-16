/* ui.js — small shared UI helpers: DOM builder, toasts, modals,
   confirm dialogs, status pills, pagination. */
const UI = (() => {
  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v);
    }
    for (const c of children) {
      if (c == null) continue;
      node.append(c.nodeType ? c : document.createTextNode(c));
    }
    return node;
  }

  function toast(message, kind = 'success') {
    const host = document.getElementById('toastHost');
    const t = el('div', { class: 'toast ' + kind, text: message });
    host.append(t);
    setTimeout(() => t.remove(), 3200);
  }

  function openModal(title, bodyNodes, actions) {
    const backdrop = el('div', { class: 'modal-backdrop' });
    const modal = el('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': title });
    const h = el('h2', { text: title });
    const close = el('button', { class: 'btn btn-ghost btn-sm', text: 'Close', onclick: () => backdrop.remove() });
    modal.append(h, ...bodyNodes, el('div', { class: 'modal-actions' }, ...(actions || []), close));
    backdrop.append(modal);
    backdrop.addEventListener('click', e => { if (e.target === backdrop) backdrop.remove(); });
    document.getElementById('modalHost').append(backdrop);
    const first = modal.querySelector('input, select, textarea, button');
    if (first) first.focus();
    return backdrop;
  }

  function confirmDialog(title, message, confirmLabel, onConfirm) {
    const ok = el('button', {
      class: 'btn btn-danger', text: confirmLabel,
      onclick: () => { backdrop.remove(); onConfirm(); }
    });
    const backdrop = openModal(title, [el('p', { text: message })], [ok]);
    return backdrop;
  }

  function statusPill(value) {
    if (!value) return '';
    return el('span', { class: 'status-pill ' + String(value).toLowerCase(), text: value });
  }

  /* Sortable, paginated table with search + filter. */
  function renderTable(opts) {
    // opts: {rows, columns:[{key,label,render?}], onRowClick, pageSize}
    const state = { search: '', sortKey: opts.columns[0].key, sortDir: 1, page: 1 };
    const pageSize = opts.pageSize || 8;
    const wrap = el('div');

    function filtered() {
      const q = state.search.trim().toLowerCase();
      let rows = opts.rows.filter(r =>
        !q || opts.columns.some(c => String(r[c.key] || '').toLowerCase().includes(q)));
      rows = [...rows].sort((a, b) => {
        const x = a[state.sortKey], y = b[state.sortKey];
        return (x > y ? 1 : x < y ? -1 : 0) * state.sortDir;
      });
      return rows;
    }

    function draw() {
      wrap.textContent = '';
      const search = el('input', {
        class: 'grow', type: 'search', placeholder: 'Search…', 'aria-label': 'Search',
        value: state.search,
        oninput: e => { state.search = e.target.value; state.page = 1; draw(); }
      });
      const toolbar = el('div', { class: 'toolbar' }, search);
      wrap.append(toolbar);

      const rows = filtered();
      const pages = Math.max(1, Math.ceil(rows.length / pageSize));
      state.page = Math.min(state.page, pages);
      const slice = rows.slice((state.page - 1) * pageSize, state.page * pageSize);

      if (!rows.length) {
        wrap.append(el('div', { class: 'empty', text: 'No records yet. Use the Add button to create the first one.' }));
        return;
      }

      const thead = el('thead', {}, el('tr', {},
        ...opts.columns.map(c => el('th', {},
          el('button', {
            text: c.label + (state.sortKey === c.key ? (state.sortDir > 0 ? ' ↑' : ' ↓') : ''),
            'aria-label': 'Sort by ' + c.label,
            onclick: () => {
              if (state.sortKey === c.key) state.sortDir *= -1;
              else { state.sortKey = c.key; state.sortDir = 1; }
              draw();
            }
          })))));
      const tbody = el('tbody');
      for (const r of slice) {
        const tr = el('tr', {
          tabindex: '0', role: 'button',
          onclick: () => opts.onRowClick && opts.onRowClick(r),
          onkeydown: e => { if (e.key === 'Enter') opts.onRowClick && opts.onRowClick(r); }
        },
        ...opts.columns.map(c => el('td', {}, c.render ? c.render(r) : String(r[c.key] ?? ''))));
        tbody.append(tr);
      }
      wrap.append(el('div', { class: 'table-wrap' }, el('table', {}, thead, tbody)));

      const pager = el('div', { class: 'pager' },
        el('span', { text: rows.length + ' records · page ' + state.page + ' of ' + pages }),
        el('button', { class: 'btn btn-ghost btn-sm', text: 'Prev', disabled: state.page <= 1 ? '' : null,
          onclick: () => { state.page--; draw(); } }),
        el('button', { class: 'btn btn-ghost btn-sm', text: 'Next', disabled: state.page >= pages ? '' : null,
          onclick: () => { state.page++; draw(); } }));
      wrap.append(pager);
    }
    draw();
    return wrap;
  }

  return { el, toast, openModal, confirmDialog, statusPill, renderTable };
})();