// Apply and remember the visitor's theme. Dark (black) is the default; Light is saved only when chosen.
(function () {
  'use strict';
  // On phones the module pills scroll sideways: bring the current module into view.
  var current = document.querySelector('.module-nav [aria-current]');
  var row = current && current.closest('ul');
  if (row && row.scrollWidth > row.clientWidth) row.scrollLeft = current.offsetLeft - row.offsetLeft;
  // Long pages: a "Back to top" link appears after scrolling down one screen.
  var top = document.createElement('a');
  top.href = '#main';
  top.className = 'to-top';
  top.textContent = '↑ Top';
  top.hidden = true;
  document.body.appendChild(top);
  window.addEventListener('scroll', function () { top.hidden = window.scrollY < window.innerHeight; }, { passive: true });
  var button = document.querySelector('[data-theme-toggle]');
  if (!button) return;
  var modes = ['dark', 'light'];
  var mode = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';

  function render() {
    var label = mode.charAt(0).toUpperCase() + mode.slice(1);
    var next = modes[(modes.indexOf(mode) + 1) % modes.length];
    if (mode === 'dark') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', mode);
    button.textContent = { light: '☀ Theme: Light', dark: '☾ Theme: Dark' }[mode];
    var meta = document.querySelector('meta[name="theme-color"]'); // phone browser bar colour
    if (meta) meta.setAttribute('content', mode === 'light' ? '#f3f2f3' : '#080809');
    button.setAttribute('aria-label', 'Theme: ' + label + '. Activate to switch to ' + next.charAt(0).toUpperCase() + next.slice(1));
  }
  button.addEventListener('click', function () {
    mode = modes[(modes.indexOf(mode) + 1) % modes.length];
    try {
      if (mode === 'dark') localStorage.removeItem('aiPortal.theme');
      else localStorage.setItem('aiPortal.theme', mode);
    } catch (e) { /* Theme still works for this page when storage is blocked. */ }
    render();
  });
  // "Delete everything" on My data resets the theme to Dark without a reload.
  window.addEventListener('aiportal:theme-reset', function () { mode = 'dark'; render(); });
  render();
})();
