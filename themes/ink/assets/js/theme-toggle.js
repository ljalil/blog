(function () {
  var root = document.documentElement;
  var btn = document.querySelector('.theme-toggle');
  if (!btn) return;

  var media = window.matchMedia('(prefers-color-scheme: dark)');

  function current() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function apply(theme, persist) {
    root.setAttribute('data-theme', theme);
    btn.setAttribute('aria-pressed', String(theme === 'dark'));
    btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    if (persist) {
      try { localStorage.setItem('theme', theme); } catch (e) {}
    }
  }

  apply(current(), false);

  var animTimer;
  btn.addEventListener('click', function () {
    // Let every surface ease between palettes, then clean up so the
    // transition doesn't linger on unrelated state changes.
    root.classList.add('theme-anim');
    clearTimeout(animTimer);
    animTimer = setTimeout(function () { root.classList.remove('theme-anim'); }, 400);
    apply(current() === 'dark' ? 'light' : 'dark', true);
  });

  // Follow the OS as long as the visitor hasn't made an explicit choice.
  media.addEventListener('change', function (e) {
    var stored;
    try { stored = localStorage.getItem('theme'); } catch (e2) {}
    if (!stored) apply(e.matches ? 'dark' : 'light', false);
  });
})();
