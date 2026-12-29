// Use Queensland civil time, including for readers overseas.
(() => {
  const {pointVernonEvents: events, pointVernonNotices: notices} = window;
  if (!events) return;

  const zone = 'Australia/Brisbane';
  const dateFormat = new Intl.DateTimeFormat('en-AU', {
    timeZone: zone, weekday: 'short', day: 'numeric', month: 'short'
  });
  const local = (day, time) => day + 'T' + time + ':00+10:00';
  const dayLabel = day => dateFormat.format(new Date(local(day, '12:00')));
  const clock = time => {
    const [hour, minute] = time.split(':');
    return (hour % 12 || 12) + (minute === '00' ? '' : '.' + minute) + (hour < 12 ? ' am' : ' pm');
  };
  const make = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  const link = (url, label, className) => {
    const node = make('a', label, className);
    node.href = url;
    return node;
  };

  // Keep just the next occurrence per listing. Repeat sessions advance as
  // their end times pass. The organiser's page carries the full schedule.
  function upcoming(event, now) {
    for (const day of event.dates) {
      for (const [from, to] of event.times || [[]]) {
        const start = from ? local(day, from) : day;
        const end = to ? local(day, to) : event.until;
        const expires = Date.parse(local(event.until || day, event.closes || to || from || '24:00'));
        if (now >= expires) continue;
        const date = event.until ? 'Until ' + dayLabel(event.until) : dayLabel(day);
        const when = (event.until ? dayLabel(day) + ' – ' + dayLabel(event.until) : date) + (from ? ' · ' + clock(from) + (to ? '–' + clock(to) : '') : '');
        return {...event, start, end, expires, date, when,
          order: Date.parse(local(day, from || '00:00'))};
      }
    }
  }

  function card(item) {
    const node = make('article', null, 'place-card');
    node.id = item.id;
    const more = make('p');
    more.append(link(item.source, item.link));
    if (item.extra) more.append(' · ', link(item.extra, item.extraLink));
    node.append(make('p', item.when, 'eyebrow'),
      make('h3', item.name + (item.soldOut ? ' (sold out)' : '')),
      make('p', item.venue), make('p', item.details), more);
    return node;
  }
  function schema(item) {
    const [venue, ...location] = item.venue.split(', ');
    return {
      '@type': 'Event', name: item.name, description: item.details,
      startDate: item.start, endDate: item.end,
      location: {'@type': 'Place', name: venue, address: location.join(', ')},
      url: 'https://pointvernon.com/whats-on/#' + item.id
    };
  }

  const week = document.querySelector('[data-week-events]');
  const listings = document.querySelector('[data-events]');
  if (!week && !listings) return;
  const weeklyFallback = week && [...week.childNodes];
  const fallback = listings && [...listings.childNodes];
  const lede = document.querySelector('[data-event-lede]');
  const regular = lede?.textContent;
  const buttons = document.querySelector('[data-event-buttons]');
  const eventData = make('script');
  eventData.type = 'application/ld+json';
  if (listings) document.head.append(eventData);

  let timer;
  function render() {
    const now = Date.now();
    const today = new Date(now + 10 * 3600000).toISOString().slice(0, 10);
    const midnight = Date.parse(local(today, '24:00'));
    const active = events.map(event => upcoming(event, now)).filter(Boolean)
      .sort((a, b) => Number(!!a.until) - Number(!!b.until) || a.order - b.order);
    const alerts = notices.filter(item => Date.parse(item.end + ':00+10:00') > now);
    if (week) {
      const near = active.filter(item => !item.soldOut && item.order < midnight + 6 * 86400000);
      week.replaceChildren(...near.slice(0, 3).map(item => {
        const row = make('li');
        row.append(link('/whats-on/#' + item.id, item.date + ' · ' + item.name));
        return row;
      }), ...(near.length ? [] : weeklyFallback));
    }
    if (listings) {
      listings.replaceChildren(...(active.length ? active.map(card) : fallback));
      eventData.textContent = JSON.stringify({'@context': 'https://schema.org', '@graph': active.map(schema)});
      const featured = active.filter(item => !item.soldOut).slice(0, 2);
      lede.textContent = featured.length ? featured.map(item =>
        item.lead || item.name + ' at ' + item.venue.split(',')[0] + ' · ' + (item.until ? item.date : item.when) + '.'
      ).join(' ') : regular;
      buttons.replaceChildren(...featured.map((item, i) =>
        link('#' + item.id, item.button || item.name, i ? 'button' : 'button button-primary')
      ), link('#parkrun', 'Weekly walks', 'button'));
      document.querySelector('[data-event-notices]').replaceChildren(...alerts.map(item => {
        const p = make('p', item.text + ' ');
        p.append(link(item.source, item.link));
        return p;
      }));
    }
    const next = Math.min(midnight, ...active.map(item => item.expires),
      ...alerts.map(item => Date.parse(item.end + ':00+10:00')));
    clearTimeout(timer);
    timer = setTimeout(render, Math.max(100, next - Date.now()));
  }
  render();
  window.addEventListener('pageshow', event => { if (event.persisted) render(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) render(); });
})();
