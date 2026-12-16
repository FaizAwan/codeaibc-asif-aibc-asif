/* crud.js — the generic module screen used by all 33 modules.
   Driven by MODULES schemas: list + search + sort + pagination,
   detail view, create/update form with validation,
   delete with confirm (or cancel/reverse for financial modules). */
function renderModuleScreen(root, moduleKey) {
  const schema = MODULES[moduleKey];
  root.textContent = '';
  const { el, toast, openModal, confirmDialog, statusPill, renderTable } = UI;

  const heading = el('h1', { text: schema.label });
  const sub = el('p', {
    class: 'module-sub', text: schema.readOnly
      ? 'Read only — this log is written automatically by the system.'
      : (schema.financial
        ? 'Financial records are never deleted. Use Cancel or Reverse with a reason.'
        : 'Add, view, edit and remove ' + schema.label.toLowerCase() + '.')
  });
  const actions = el('div', { class: 'toolbar' });
  if (!schema.readOnly) {
    actions.append(el('button', { class: 'btn btn-primary', text: 'Add new', onclick: () => openForm(null) }));
  }
  if (!schema.readOnly) {
    actions.append(el('button', { class: 'btn btn-ghost', text: 'Print', onclick: () => window.print() }));
  }
  root.append(heading, sub, actions);

  function refresh() {
    const rows = DB.list(moduleKey);
    const cols = schema.fields.slice(0, 5).map(f => ({
      key: f.key, label: f.label,
      render: r => (f.key === 'status') ? statusPill(r.status) : String(r[f.key] ?? '')
    }));
    const tableHost = el('div');
    tableHost.append(renderTable({
      rows, columns: cols,
      onRowClick: row => openDetail(row)
    }));
    const old = root.querySelector('.table-host');
    if (old) old.replaceWith(tableHost);
    else { tableHost.classList.add('table-host'); root.append(tableHost); }
  }

  /* ---- detail view ---- */
  function openDetail(row) {
    const dl = el('dl', { class: 'detail-list' });
    for (const f of schema.fields) {
      dl.append(el('div', {}, el('dt', { text: f.label }),
        el('dd', { text: String(row[f.key] ?? '—') })));
    }
    if (row.cancelReason) {
      dl.append(el('div', {}, el('dt', { text: 'Cancel reason' }),
        el('dd', { text: row.cancelReason + ' (' + (row.cancelledAt || '') + ')' })));
    }
    const actionBtns = [];
    if (!schema.readOnly) {
      actionBtns.push(el('button', { class: 'btn btn-primary', text: 'Edit',
        onclick: () => { backdrop.remove(); openForm(row); } }));
      if (schema.financial) {
        if (row.status !== 'cancelled') {
          actionBtns.push(el('button', { class: 'btn btn-danger', text: 'Cancel / Reverse',
            onclick: () => { backdrop.remove(); askCancel(row); } }));
        }
      } else {
        actionBtns.push(el('button', { class: 'btn btn-danger', text: 'Delete',
          onclick: () => {
            backdrop.remove();
            confirmDialog('Delete record', 'Delete ' + schema.label + ' #' + row.id + '? This cannot be undone.', 'Delete', () => {
              DB.remove(moduleKey, row.id);
              toast(schema.label + ' #' + row.id + ' deleted');
              refresh();
            });
          } }));
      }
    }
    const backdrop = openModal(schema.label + ' #' + row.id, [dl], actionBtns);
  }

  /* ---- cancel / reverse with reason (financial modules) ---- */
  function askCancel(row) {
    const reason = el('input', { type: 'text', placeholder: 'Reason (required)', 'aria-label': 'Reason' });
    const err = el('p', { class: 'field-error', role: 'alert' });
    const ok = el('button', {
      class: 'btn btn-danger', text: 'Confirm cancel',
      onclick: () => {
        if (!reason.value.trim()) { err.textContent = 'Please give a reason.'; return; }
        DB.cancel(moduleKey, row.id, reason.value.trim());
        backdrop.remove();
        toast(schema.label + ' #' + row.id + ' cancelled (record kept)');
        refresh();
      }
    });
    const backdrop = openModal('Cancel or reverse ' + schema.label + ' #' + row.id,
      [el('p', { text: 'The record is kept with status “cancelled” so history stays intact.' }),
        el('label', { class: 'form' }, 'Reason', reason), err], [ok]);
  }

  /* ---- create / edit form with validation ---- */
  function openForm(row) {
    const isEdit = !!row;
    const form = el('form', { class: 'form', novalidate: '' });
    const inputs = {};
    const errHost = el('div', { role: 'alert' });

    for (const f of schema.fields) {
      const input = f.type === 'select'
        ? el('select', {}, ...f.options.map(o => el('option', { value: o, text: o })))
        : f.type === 'textarea'
          ? el('textarea', { rows: '3' })
          : el('input', { type: f.type === 'number' ? 'number' : (f.type === 'date' ? 'date' : 'text') });
      if (isEdit && row[f.key] !== undefined) input.value = row[f.key];
      inputs[f.key] = input;
      form.append(el('label', {}, f.label + (f.required ? ' *' : ''), input));
    }

    const submit = el('button', { class: 'btn btn-primary', type: 'submit', text: isEdit ? 'Save changes' : 'Create' });
    form.append(errHost, submit);
    form.addEventListener('submit', e => {
      e.preventDefault();
      errHost.textContent = '';
      // validation
      const values = {};
      const errors = [];
      for (const f of schema.fields) {
        const v = inputs[f.key].value.trim();
        if (f.required && !v) errors.push(f.label + ' is required.');
        if (v && f.type === 'number' && isNaN(Number(v))) errors.push(f.label + ' must be a number.');
        if (v && f.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) errors.push(f.label + ' must be a valid email.');
        values[f.key] = f.type === 'number' && v !== '' ? Number(v) : v;
      }
      if (errors.length) {
        errHost.append(el('p', { class: 'field-error', text: errors[0] }));
        return;
      }
      try {
        if (isEdit) {
          DB.update(moduleKey, row.id, values);
          toast(schema.label + ' #' + row.id + ' updated');
        } else {
          const created = DB.create(moduleKey, values);
          toast(schema.label + ' #' + created.id + ' created');
        }
        backdrop.remove();
        refresh();
      } catch (err) {
        errHost.append(el('p', { class: 'field-error', text: 'Could not save: ' + err.message }));
      }
    });

    const backdrop = openModal((isEdit ? 'Edit ' : 'New ') + schema.label, [form]);
  }

  refresh();
}