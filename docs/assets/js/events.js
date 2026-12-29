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
      id: 'summer-carnival', name: 'Hervey Bay Family Summer Carnival',
      dates: ['2026-12-30','2026-12-31','2027-01-01','2027-01-02','2027-01-03','2027-01-04',
        '2027-01-05','2027-01-06','2027-01-07','2027-01-08','2027-01-09','2027-01-10','2027-01-11'],
      times: [['17:30','21:00']], venue: 'Seafront Oval, Pialba',
      details: 'Every night through 11 January. Entry is free. Pay separately for rides, games and food. An unlimited ride pass bought on the night costs $48 per person for that evening.',
      source: 'https://www.facebook.com/events/4547830072199270/', link: 'Theme nights and ride offers',
      lead: 'The family carnival at Seafront Oval runs nightly from 5.30 to 9 pm until 11 January.',
      button: 'Family carnival'
    },
    {
      id: 'new-year', name: 'New Year’s Eve market',
      dates: ['2026-12-31'], times: [['14:00','20:00']], venue: 'Bill Fraser Park, Torquay',
      details: 'Food vans, stalls and music. The organiser lists fireworks at 8 pm. Queensland’s schedule lists 8.30 pm at Torquay Pier. Arrive before 8 pm. The Esplanade closes from Tavistock Street to Fraser Street, 9 am–10 pm.',
      source: 'https://www.facebook.com/events/1848041162882264/', link: 'Torquay Beachside Markets',
      extra: 'https://www.data.qld.gov.au/dataset/fireworks', extraLink: 'Queensland fireworks schedule',
      lead: 'On New Year’s Eve, head to Torquay for the market and fireworks.',
      button: 'New Year’s Eve'
    },
    {
      id: 'new-year-parkrun', name: 'New Year’s Day parkrun',
      dates: ['2027-01-01'], times: [['07:00']],
      venue: 'Point Vernon Foreshore Reserve, opposite 138 Esplanade, Point Vernon',
      details: 'Walk, jog or run 5 km on the foreshore. This Friday event is in addition to the usual Saturday parkrun.',
      source: 'https://www.facebook.com/events/4667440263514752/', link: 'Holiday parkrun details',
      lead: 'The New Year’s Day parkrun starts at 7 am opposite 138 Esplanade.',
      button: 'New Year’s Day'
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
    end: '2027-01-02T00:00', text: 'Hervey Bay Regional Gallery is closed on New Year’s Day.',
    link: 'Gallery closures', source: 'https://www.frasercoast.qld.gov.au/About-Council/Stay-Informed/News/Festive-Season-Opening-Hours'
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
