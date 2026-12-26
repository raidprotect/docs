/* Sur téléphone, affiche la carte du récap de l'Avent en même temps que la page, sans attendre React.
 * Mêmes règles que AdventProvider (src/components/AdventCalendar). À retirer avec le calendrier. */

function early() {
  try {
    var root = document.documentElement;
    var now = Date.now();
    if (now < Date.UTC(2026, 11, 24, 23) || now >= Date.UTC(2027, 0, 6, 23)) return;
    if (!matchMedia('(max-width: 800px)').matches || location.hash === '#recap') return;
    if (/\/(thank-you|legal|premium|business)(\/|$)/.test(location.pathname)) return;
    if (localStorage.getItem('rp-recap-2026') !== null || sessionStorage.getItem('rp-recap-2026-open') !== null) return;
    root.setAttribute('data-advent-teaser', '');
    document.addEventListener('click', function (e) {
      if (window.adventEarly || !root.hasAttribute('data-advent-teaser')) return;
      var el = e.target.closest('[data-teaser]');
      var action = el && el.getAttribute('data-teaser');
      if (action === 'open') window.adventEarly = 'play';
      if (action === 'close') {
        localStorage.setItem('rp-recap-2026', 'seen');
        root.removeAttribute('data-advent-teaser');
      }
    });
  } catch (e) {}
}

module.exports = function adventTeaserPlugin() {
  return {
    name: 'advent-teaser',
    injectHtmlTags: () => ({headTags: [{tagName: 'script', innerHTML: `(${early})()`}]}),
  };
};
