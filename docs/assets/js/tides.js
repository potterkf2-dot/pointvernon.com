// Urangan uses fixed Queensland civil time (UTC+10) all year.
(() => {
  const panel = document.querySelector('[data-urangan]');
  if (!panel || !window.uranganTimes) return;
  const table = panel.parentElement.querySelector('a[href$="qld-urangan"]');
  const fallback = table.textContent;
  const dayMs = 86400000;
  let lastDay;
  let timer;
  const label = new Intl.DateTimeFormat('en-AU', {
    weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC'
  });
  function show() {
    clearTimeout(timer);
    const local = Date.now() + 36000000;
    // A suspended tab also refreshes on visibilitychange and pageshow.
    timer = setTimeout(show, Math.min(60000, dayMs - local % dayMs + 25));
    const date = new Date(local);
    const day = date.toISOString().slice(0, 10);
    if (lastDay === day) return;
    lastDay = day;
    panel.hidden = true;
    table.textContent = fallback;
    table.removeAttribute('aria-label');
    const rows = window.uranganTimes[day];
    if (!Array.isArray(rows) || ![3, 4].includes(rows.length)) return;
    const list = document.createDocumentFragment();
    let minutes = -1;
    let type;
    for (const row of rows) {
      if (typeof row !== 'string' || !/^[HL]([01]\d|2[0-3])[0-5]\d$/.test(row)) return;
      const hour = Number(row.slice(1, 3));
      const minute = row.slice(3);
      const next = hour * 60 + Number(minute);
      if (next <= minutes || type === row[0]) return;
      minutes = next;
      type = row[0];
      const item = document.createElement('li');
      const time = document.createElement('time');
      time.dateTime = day + 'T' + row.slice(1, 3) + ':' + minute + ':00+10:00';
      time.textContent = (hour % 12 || 12) + '.' + minute + (hour < 12 ? ' am' : ' pm');
      item.append(type === 'H' ? 'High ' : 'Low ', time);
      list.append(item);
    }
    panel.querySelector('[data-day]').textContent = label.format(date);
    panel.querySelector('ul').replaceChildren(list);
    table.textContent = 'Full tide table';
    table.setAttribute('aria-label', 'Full tide table · ' + fallback);
    panel.hidden = false;
  }
  show();
  window.addEventListener('pageshow', show);
  document.addEventListener('visibilitychange', show);
})();
