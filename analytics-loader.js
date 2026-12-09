/* Cloudflare Web Analytics, loaded only while this browser has not opted out.
   The opt-out button on /privacy.html saves bfg_analytics_optout = "1" in
   local storage; with that value set, this script adds nothing to the page.
   If the browser blocks local storage, a choice can be neither read nor
   saved, so the analytics script stays off. */
(function () {
  try {
    if (localStorage.getItem('bfg_analytics_optout') === '1') return;
  } catch (err) {
    return;
  }
  var s = document.createElement('script');
  s.defer = true;
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', '{"token": "c5c7f15af9564700b8a8c17a70a81016"}');
  document.head.appendChild(s);
})();
