(() => {
  try {
    const saved = localStorage.getItem('nm-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme =
      saved === 'dark' || saved === 'light'
        ? saved
        : prefersDark
          ? 'dark'
          : 'light';
    document.documentElement.dataset.theme = theme;
    const cs = document.querySelector('meta[name="color-scheme"]');
    if (cs && (saved === 'dark' || saved === 'light')) cs.content = saved;
    const tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.content = theme === 'dark' ? '#100E0C' : '#F5F0E6';
  } catch {}
})();
