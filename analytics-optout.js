/* Privacy page: the analytics opt-out button.
   Saves or removes bfg_analytics_optout = "1" in local storage, which
   /analytics-loader.js reads on every page. The wording comes from the
   data-* attributes on the two elements, so a translated page needs no
   change here. */
(function () {
  var KEY = 'bfg_analytics_optout';
  var state = document.getElementById('analytics-state');
  var button = document.getElementById('analytics-toggle');
  if (!state || !button) return;
  // Both start hidden in the page, so nothing shows where scripts are off
  // (no script, no analytics). The button's row is hidden, not the button:
  // .btn sets display, which would win over the hidden attribute.
  var row = button.parentNode;

  // true = opted out, false = analytics on, null = local storage is blocked.
  function optedOut() {
    try { return localStorage.getItem(KEY) === '1'; } catch (err) { return null; }
  }

  function render() {
    var off = optedOut();
    if (off === null) {
      // Nothing can be saved, and the loader keeps analytics off.
      state.textContent = state.getAttribute('data-off');
      state.hidden = false;
      row.hidden = true;
      return;
    }
    state.textContent = state.getAttribute(off ? 'data-off' : 'data-on');
    button.textContent = button.getAttribute(off ? 'data-opt-in' : 'data-opt-out');
    state.hidden = false;
    row.hidden = false;
  }

  button.addEventListener('click', function () {
    try {
      if (optedOut()) localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, '1');
    } catch (err) { /* storage blocked: render() shows the real state */ }
    render();
  });

  // Keep the page right when the choice changes in another tab.
  window.addEventListener('storage', function (e) {
    if (e.key === KEY || e.key === null) render();
  });

  render();
})();
