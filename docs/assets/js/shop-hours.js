// Brisbane holiday trading from the butcher’s 19 December notice.
// The evergreen shop listing remains when the notice expires or JS is off.
(() => {
  const node = document.querySelector('[data-shop-hours]');
  if (!node) return;
  const hours = [
    ['2026-12-29', '29–31 December 2026, 8 am–5 pm'],
    ['2027-01-01', '1 January, closed'],
    ['2027-01-02', '2 January, 8 am–noon'],
    ['2027-01-03', '3 January, closed']
  ];
  let timer;
  function refresh() {
    clearTimeout(timer);
    const now = Date.now();
    const end = Date.parse('2027-01-04T00:00:00+10:00');
    const times = hours.filter((item, i) => now < (hours[i+1] ?
      Date.parse(hours[i+1][0] + 'T00:00:00+10:00') : end));
    node.hidden = !times.length;
    node.textContent = times.map(item => item[1]).join(' · ');
    if (times.length) timer = setTimeout(refresh, Math.min(60000, end - now));
  }
  refresh();
  window.addEventListener('pageshow', refresh);
})();
