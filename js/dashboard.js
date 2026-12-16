/* dashboard.js — KPIs computed from the real data in localStorage. */
function renderDashboard(root) {
  const { el } = UI;
  root.textContent = '';

  // Prominent DYNAMIC banner
  const banner = el('div', { class: 'banner' },
    el('p', { text: 'Do you want to make this DYNAMIC?' }),
    el('a', { class: 'btn', href: '#/app/upgrade', text: 'See the next step' }));
  root.append(banner, el('h1', { text: 'Dashboard' }));

  const students = DB.list('students');
  const challans = DB.list('fee-challans');
  const payments = DB.list('fee-payments');
  const attendance = DB.list('student-attendance');
  const marks = DB.list('marks');

  // Fee totals: only payments that are actually paid count.
  const feeCollected = payments
    .filter(p => p.status === 'paid')
    .reduce((s, p) => s + Number(p.amount || 0), 0);
  const feePending = challans
    .filter(c => c.status === 'unpaid')
    .reduce((s, c) => s + Number(c.amount || 0), 0);

  // Attendance %: present + late count as attended.
  const attended = attendance.filter(a => a.status === 'present' || a.status === 'late').length;
  const attPct = attendance.length ? Math.round(attended / attendance.length * 100) : 0;

  // Average exam mark.
  const avgMark = marks.length
    ? Math.round(marks.reduce((s, m) => s + Number(m.marks || 0) / Number(m.total || 100) * 100, 0) / marks.length)
    : 0;

  const kpis = el('div', { class: 'kpis' },
    kpi(students.length, 'Students'),
    kpi('PKR ' + feeCollected.toLocaleString(), 'Fees collected'),
    kpi('PKR ' + feePending.toLocaleString(), 'Fees pending'),
    kpi(attPct + '%', 'Attendance (latest day)'),
    kpi(avgMark + '%', 'Average exam score'));
  root.append(kpis);

  // Recent activity from the audit log
  const log = DB.list('audit-log').slice(0, 8);
  root.append(el('h2', { text: 'Recent activity' }));
  const ul = el('ul', { class: 'feature-list' });
  for (const entry of log) {
    ul.append(el('li', { text: entry.when + ' — ' + entry.action + ' in ' + entry.module + ': ' + entry.detail + ' (by ' + entry.user + ')' }));
  }
  root.append(ul);

  // Data tools
  root.append(el('h2', { text: 'Data tools' }));
  const tools = el('div', { class: 'toolbar' });
  tools.append(
    el('button', { class: 'btn btn-ghost', text: 'Print report', onclick: () => window.print() }),
    el('button', { class: 'btn btn-ghost', text: 'Export JSON', onclick: () => Reports.exportJSON() }),
    el('button', { class: 'btn btn-ghost', text: 'Import JSON', onclick: () => Reports.importJSON(renderDashboard) }));
  root.append(tools);

  function kpi(num, lbl) {
    return el('div', { class: 'card kpi' }, el('div', { class: 'num', text: String(num) }), el('div', { class: 'lbl', text: lbl }));
  }
}