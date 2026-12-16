/* reports.js — JSON export/import of all data. */
const Reports = (() => {
  function exportJSON() {
    const blob = new Blob([DB.exportJSON()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cloudischool-data.json';
    a.click();
    URL.revokeObjectURL(url);
    UI.toast('Data exported as JSON');
  }
  function importJSON(after) {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.addEventListener('change', () => {
      const file = input.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          DB.importJSON(reader.result);
          UI.toast('Data imported successfully');
          if (after) after(document.getElementById('appMain'));
        } catch (err) {
          UI.toast('Import failed: ' + err.message, 'error');
        }
      };
      reader.readAsText(file);
    });
    input.click();
  }
  return { exportJSON, importJSON };
})();