// With Playwright installed: node scripts/event-dates.test.cjs
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const path = require('node:path');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ timezoneId: 'America/Los_Angeles', viewport: {width: 360, height: 740} });
    const at = async when => {
      await page.clock.setFixedTime(new Date(when + ':00+10:00'));
      await page.setContent('<p data-event-lede>Weekly</p><nav data-event-buttons></nav>' +
        '<div data-events>Calendar</div><ul data-week-events>Weekly</ul><div data-event-notices></div>');
      for (const file of ['events.js', 'event-dates.js']) {
        await page.addScriptTag({path: path.resolve(__dirname, '../docs/assets/js', file)});
      }
      const cardIds = await page.locator('.place-card').evaluateAll(cards => cards.map(card => card.id));
      const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
      assert.deepEqual(cardIds, schema['@graph'].map(event => event.url.split('#')[1]));
      for (const href of await page.locator('a[href*="#"]').evaluateAll(links => links.map(link => link.getAttribute('href').split('#')[1]))) {
        assert.ok(href === 'parkrun' || cardIds.includes(href), href);
      }
      return page.locator('body').innerText();
    };
    assert.match(await at('2026-12-29T21:00'), /New Year/);
    assert.match(await at('2026-12-31T16:30'), /WetSide and the slides run 10 am–4 pm/);
    assert.doesNotMatch(await at('2027-01-01T00:00'), /New Year’s Eve/);
    assert.match(await at('2027-01-01T06:59'), /New Year’s Day parkrun/);
    assert.doesNotMatch(await at('2027-01-01T07:00'), /New Year’s Day parkrun/);
    assert.doesNotMatch(await at('2027-01-04T12:00'), /Kids Rave/);
    assert.doesNotMatch(await at('2027-01-05T12:00'), /Paws and Claws/);
    assert.match(await at('2027-01-11T20:59'), /Family Summer Carnival/);
    assert.doesNotMatch(await at('2027-01-11T21:00'), /carnival/i);
    await at('2027-01-19T10:30');
    assert.match(await page.locator('#science').innerText(), /19 Jan.*11 am/);
    assert.doesNotMatch(await at('2027-01-21T12:00'), /Science Unboxed/);
    assert.doesNotMatch(await at('2027-01-27T00:00'), /return on Wednesday/);
    assert.doesNotMatch(await at('2027-02-21T14:00'), /Impressed V|Community Expo/);
    assert.match(await at('2027-04-19T16:00'), /Calendar/);
    assert.equal(await page.locator('[data-week-events]').textContent(), 'Weekly');
    console.log('Event expiry, recurring sessions, homepage links, structured data and empty state passed.');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
