// Queensland time. Keep the usual shop listing when scripts are disabled.
// Sources: 5 Ways (20 December) and Fraser Coast Gourmet Meats (19 December).
(() => {
  const grocery = document.querySelector('[data-grocery-hours]');
  const weekly = document.querySelector('[data-grocery-weekly]');
  const butcher = document.querySelector('[data-shop-hours]');
  const days = [
    ['2027-01-01', '29–31 December 2026, 8 am–5 pm'],
    ['2027-01-02', '1 January, closed'],
    ['2027-01-03', '2 January, 8 am–noon'],
    ['2027-01-04', '3 January, closed']
  ];
  const midnight = day => Date.parse(day + 'T00:00:00+10:00');
  let timer;
  function refresh() {
    clearTimeout(timer);
    const now = Date.now();
    const upcoming = days.filter(([end]) => now < midnight(end));
    if (grocery && weekly) {
      grocery.hidden = now >= midnight('2027-01-02');
      weekly.hidden = !grocery.hidden && now >= midnight('2027-01-01');
    }
    if (butcher) {
      butcher.hidden = !upcoming.length;
      butcher.textContent = upcoming.map(([, hours]) => hours).join(' · ');
    }
    if (upcoming.length) {
      timer = setTimeout(refresh, Math.min(86400000, midnight(upcoming[0][0]) - now));
    }
  }
  refresh();
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
})();
