// Point Vernon Guide. Reviewed 29 December 2026, Queensland time.
// Add confirmed dates only. Times are local (24-hour); a single time expires
// at the start. A listing without times expires after its final date.
// Bump the events.js version in both pages when editing this file.
window.pointVernonEvents = (() => {
  const library = 'Hervey Bay Library, 23 Main Street, Pialba';
  const workshop = 'https://www.ourfrasercoast.com.au/Libraries/Whats-On/CYPF/';
  const council = 'https://www.frasercoast.qld.gov.au/Community/Events-Calendar/';
  return [
    {
      id: 'new-year', name: 'New Year’s Eve market and fireworks',
      dates: ['2026-12-31'], venue: 'Bill Fraser Park, Torquay',
      details: 'The market is at Bill Fraser Park. Queensland’s public display list gives Torquay Pier as the fireworks site.',
      source: 'https://www.facebook.com/events/1848041162882264/', link: 'Torquay Beachside Markets',
      extra: 'https://www.data.qld.gov.au/dataset/fireworks', extraLink: 'Queensland fireworks schedule',
      lead: 'Head to Torquay for the New Year’s Eve market at Bill Fraser Park and fireworks at the pier.',
      button: 'New Year’s Eve'
    },
    {
      id: 'kids-rave', name: 'Kids Rave', venue: 'Hervey Bay Neighbourhood Centre, 22 Charles Street, Pialba',
      dates: ['2027-01-04'], times: [['09:00','12:00']], soldOut: true,
      details: 'Family dance morning for ages 0–8. A parent or carer stays with each child.',
      source: 'https://www.hbnc.com.au/Event/kids-rave-techno-dance-party', link: 'Ticket notice'
    },
    {
      id: 'paws-and-claws', name: 'Paws and Claws Pet Day',
      dates: ['2027-01-05'], times: [['09:00','12:00']],
      venue: 'Hervey Bay Neighbourhood Centre, 22 Charles Street, Pialba',
      details: 'Children aged 5–8 can meet and groom therapy dogs. Free. Book online first. A parent or carer stays for the session.',
      source: 'https://www.hbnc.com.au/Event/paws-and-claws-pet-day', link: 'Pet Day bookings'
    },
    {
      id: 'macrame', name: 'Kids Macramé', venue: library,
      dates: ['2027-01-11','2027-01-13','2027-01-20'], times: [['09:30','10:30'],['11:00','12:00']],
      details: 'Learn to knot string into a design. Free for ages 6 and up. Book ahead. Under-12s need a parent or guardian.',
      source: workshop + 'Kids-Macrame-Hervey-Bay', link: 'Macramé bookings'
    },
    {
      id: 'bay-beats', name: 'Bay Beats', venue: 'Skateside Skate Park, 284 Esplanade, Pialba',
      dates: ['2027-01-13'], times: [['11:00','13:00']],
      details: 'Bring a bike, skateboard or scooter and a helmet. There’s music, a free sausage sizzle and bike registration.',
      source: council + 'Bay-Beats', link: 'Bay Beats programme'
    },
    {
      id: 'picture-books', name: 'Writing picture books', venue: library,
      dates: ['2027-01-15'], times: [['14:00','15:30']],
      details: 'A free writing workshop with a picture book author for ages 12–17.',
      source: workshop + 'The-Magic-of-Writing-Picture-Books-for-Young-People-Hervey-Bay', link: 'Workshop registration'
    },
    {
      id: 'science', name: 'Kids Science Unboxed', venue: library,
      dates: ['2027-01-19','2027-01-21'], times: [['09:30','10:30'],['11:00','12:00']],
      details: 'Hands-on science for ages 6 and up. Free. Book ahead. Under-12s need a parent or guardian.',
      source: workshop + 'Kids-Science-Unboxed-Hervey-Bay', link: 'Science bookings'
    },
    {
      id: 'community-expo', name: 'Fraser Coast Community Expo', venue: 'PCYC Hervey Bay, Pialba',
      dates: ['2027-02-21'], times: [['09:00','14:00']],
      details: 'Meet local sports clubs, creative groups and volunteer organisations. Entry is free.',
      source: council + 'Fraser-Coast-Community-Expo', link: 'Council’s expo guide'
    },
    {
      id: 'writing', name: 'Writing Monday', venue: library,
      dates: ['2027-01-04','2027-01-11','2027-01-18','2027-01-25','2027-02-01','2027-02-08',
        '2027-02-15','2027-02-22','2027-03-01','2027-03-08','2027-03-15','2027-03-22',
        '2027-04-05','2027-04-12','2027-04-19'], times: [['12:00','16:00']],
      details: 'Write alongside other local writers. Open to all levels from age 15. Free, with bookings required.',
      source: 'https://www.ourfrasercoast.com.au/Libraries/Whats-On/PE/Writing-Monday-Hervey-Bay', link: 'More dates and registration'
    },
    {
      id: 'impressed', name: 'Impressed V', venue: 'Hervey Bay Regional Gallery, 166 Old Maryborough Road, Pialba',
      dates: ['2026-11-28'], until: '2027-02-21', closes: '14:00',
      details: 'See prints by artists from across Queensland. Free entry. Tuesday to Friday 10 am–4 pm and weekends 10 am–2 pm. Closed Mondays.',
      source: 'https://www.ourfrasercoast.com.au/Hervey-Bay-Regional-Gallery/Whats-On/Exhibitions/Impressed-V', link: 'Exhibition details'
    }
  ];
})();

window.pointVernonNotices = [
  {
    end: '2026-12-31T16:00', text: 'On New Year’s Eve, WetSide and the slides run 10 am–4 pm. Aqua Ninja runs noon–4 pm.',
    link: 'WetSide hours', source: 'https://www.frasercoast.qld.gov.au/Community/Sports-and-Recreation/WetSide-Water-Park'
  },
  {
    end: '2027-01-04T09:00', text: 'Hervey Bay Library reopens on Monday 4 January.',
    link: 'Holiday closures', source: 'https://www.frasercoast.qld.gov.au/About-Council/Stay-Informed/News/Festive-Season-Opening-Hours'
  },
  {
    end: '2027-01-27T00:00', text: 'Queensland state school students return on Wednesday 27 January. Until then, WetSide’s usual hours are 10 am–5 pm daily, with Aqua Ninja from noon.',
    link: 'Queensland term dates', source: 'https://education.qld.gov.au/about-us/calendar/term-dates'
  }
];
