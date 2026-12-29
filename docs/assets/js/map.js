// Enhance the native list and SVG links. Keep deep links visible when filtering.
(() => {
  const controls = document.querySelector('.map-controls');
  const filter = document.getElementById('show-places');
  const count = document.getElementById('map-count');
  if (!controls || !filter || !count) return;
  const items = Array.from(document.querySelectorAll('[data-map-tags]'));
  const places = Array.from(document.querySelectorAll('.map-legend li'));
  function refresh() {
    for (const el of items) {
      const show = filter.value === 'all' || el.dataset.mapTags.split(' ').includes(filter.value);
      el.toggleAttribute('hidden', !show);
    }
    const total = places.filter(el => !el.hidden).length;
    count.textContent = total + (total === 1 ? ' place' : ' places');
  }
  function reveal() {
    const place = document.getElementById(location.hash.slice(1));
    if (!places.includes(place)) return;
    if (place.hidden) {
      filter.value = 'all';
      refresh();
    }
    place.focus({preventScroll: true});
    place.scrollIntoView({block: 'nearest'});
  }
  controls.hidden = false;
  filter.addEventListener('change', refresh);
  window.addEventListener('hashchange', reveal);
  window.addEventListener('pageshow', () => {refresh(); reveal();});
  refresh();
})();
