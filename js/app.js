document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('themeToggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const savedTheme = localStorage.getItem('theme');
  const isDark = savedTheme === 'dark' || (!savedTheme && prefersDark);

  const applyTheme = (dark) => {
    if (dark) {
      document.documentElement.classList.add('dark-theme');
    } else {
      document.documentElement.classList.remove('dark-theme');
    }
  };

  applyTheme(isDark);

  toggleBtn.addEventListener('click', () => {
    const dark = !document.documentElement.classList.contains('dark-theme');
    applyTheme(dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  });
});