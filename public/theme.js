// Apply a shared MerQato preference before the first paint.
var theme = document.cookie.match(/(?:^|;\s*)merqato_theme=(light|dark)(?:;|$)/)?.[1];
if (!theme) {
  try { theme = localStorage.getItem('theme'); } catch (error) {}
}
document.documentElement.dataset.theme = theme === 'dark' ? 'dark' : 'light';
