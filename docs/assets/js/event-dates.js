// Keep the organiser's dates visible even when scripting is unavailable.
(() => {
  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Australia/Brisbane', year: 'numeric', month: '2-digit', day: '2-digit'
  }).formatToParts(new Date());
  const parts = Object.fromEntries(today.map(part => [part.type, part.value]));
  const localDate = [parts.year, parts.month, parts.day].join('-');
  for (const group of document.querySelectorAll('.place-list')) {
    const past = [...group.querySelectorAll('[data-event-end]')].filter(card => card.dataset.eventEnd < localDate);
    if (!past.length) continue;
    const archive = document.createElement('details');
    const label = document.createElement('summary');
    label.textContent = 'Past listings (' + past.length + ')';
    const cards = document.createElement('div');
    cards.className = 'place-list';
    cards.append(...past);
    archive.append(label, cards);
    group.after(archive);
    if (!group.children.length) group.hidden = true;
  }
})();
