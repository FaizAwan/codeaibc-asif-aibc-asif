/* data.js — the ONLY file that touches localStorage.
   Screens call DB.list/get/create/update/remove so this layer
   can later be swapped for a real API without touching the UI. */
const DB = (() => {
  const KEY = 'cloudischool_v1';

  function readAll() {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      console.error('Could not read saved data', e);
      return null;
    }
  }
  function writeAll(data) {
    try { localStorage.setItem(KEY, JSON.stringify(data)); }
    catch (e) { console.error('Could not save data', e); }
  }
  function seed() {
    const data = SampleData.build();
    writeAll(data);
    return data;
  }
  function load() {
    let d = readAll();
    if (!d) d = seed();
    return d;
  }

  function nextId(rows) {
    return rows.length ? Math.max(...rows.map(r => Number(r.id) || 0)) + 1 : 1;
  }
  function audit(action, module, ref, detail) {
    const d = load();
    d['audit-log'].unshift({
      id: nextId(d['audit-log']),
      when: new Date().toISOString().slice(0, 16).replace('T', ' '),
      action, module, ref: String(ref), detail: detail || '',
      user: (window.currentUserName || 'admin')
    });
    writeAll(d);
  }

  return {
    load, writeAll,
    list(module) {
      const d = load();
      if (!d[module]) throw new Error('Unknown module: ' + module);
      return d[module];
    },
    get(module, id) {
      return this.list(module).find(r => String(r.id) === String(id)) || null;
    },
    create(module, values) {
      const d = load();
      const row = { id: nextId(d[module]), ...values };
      d[module].unshift(row);
      writeAll(d);
      audit('create', module, row.id, moduleLabel(module) + ' #' + row.id + ' created');
      return row;
    },
    update(module, id, values) {
      const d = load();
      const row = d[module].find(r => String(r.id) === String(id));
      if (!row) return null;
      Object.assign(row, values);
      writeAll(d);
      audit('update', module, id, moduleLabel(module) + ' #' + id + ' updated');
      return row;
    },
    remove(module, id) {
      const d = load();
      const i = d[module].findIndex(r => String(r.id) === String(id));
      if (i === -1) return false;
      d[module].splice(i, 1);
      writeAll(d);
      audit('delete', module, id, moduleLabel(module) + ' #' + id + ' deleted');
      return true;
    },
    /* Financial records are never erased: cancel/reverse keeps the row. */
    cancel(module, id, reason) {
      const d = load();
      const row = d[module].find(r => String(r.id) === String(id));
      if (!row) return null;
      row.status = 'cancelled';
      row.cancelReason = reason;
      row.cancelledAt = new Date().toISOString().slice(0, 16).replace('T', ' ');
      writeAll(d);
      audit('cancel', module, id, moduleLabel(module) + ' #' + id + ' cancelled: ' + reason);
      return row;
    },
    audit, // exposed for the audit-log module docs
    replaceAll(data) { writeAll(data); },
    exportJSON() { return JSON.stringify(load(), null, 2); },
    importJSON(text) {
      const parsed = JSON.parse(text); // throws on bad JSON, caller shows error
      if (typeof parsed !== 'object') throw new Error('Not a data object');
      writeAll(parsed);
      return true;
    }
  };

  function moduleLabel(m) { return (window.MODULES && MODULES[m] && MODULES[m].label) || m; }
})();