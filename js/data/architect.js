/* DEMO CONTENT — fictional practice. Replace every field with the client's real details. */
export default {
  id: 'architect',
  label: 'Architect',
  brand: { name: 'Idris Calloway', mark: 'IC', studio: 'Calloway Atelier', title: 'Architect & Interior Designer', location: 'Lisbon, Portugal', since: 2009, domain: 'calloway-atelier.example' },
  seo: { title: 'Idris Calloway — Architect & Interior Designer, Lisbon', description: 'Calloway Atelier designs quiet, light-led houses, interiors and civic buildings across Portugal and Spain.' },
  sections: ['hero', 'work', 'films', 'about', 'services', 'trust', 'contact'],
  workLayout: 'editorial',
  hero: {
    variant: 'editorial',
    kicker: 'Architecture · Interiors · Since 2009',
    headline: ['Buildings that', 'keep the light', 'honest.'],
    statement: 'Quiet, material-led architecture for people who live with their buildings for decades.',
    intro: 'I am Idris Calloway — an architect working between Lisbon and the Alentejo. For fifteen years my studio has designed houses, interiors and small civic buildings where daylight, stone and timber do most of the talking.',
    image: '1600585154340-be6161a56a0c', alt: 'Stillwater House at dusk, black timber volumes with warmly lit glazing',
    caption: 'Stillwater House, Sintra — 2024',
    cta: { primary: 'Explore the work', secondary: 'Start a conversation' },
    facts: [['Based', 'Lisbon, PT'], ['Taking commissions', 'From March 2027'], ['Practice', '34 buildings completed']]
  },
  stats: [{ v: 15, l: 'Years in practice' }, { v: 34, l: 'Buildings completed' }, { v: 9, l: 'Design awards' }, { v: 2, s: '', l: 'Studios · Lisbon & Évora' }],
  projects: [
    {
      slug: 'stillwater-house', n: '01', title: 'Stillwater House', type: 'Private residence', client: 'Private family', location: 'Sintra, Portugal', year: '2024', role: 'Lead architect & interior designer',
      scope: ['Concept to completion', 'Landscape coordination', 'Bespoke joinery'], layout: 'wide', caseType: 'editorial',
      cover: '1600585154340-be6161a56a0c', alt: 'Black timber house with glowing glazing under a large cork oak',
      summary: 'A family home in three charred-timber volumes arranged around a 200-year-old cork oak that nobody was allowed to touch.',
      overview: 'The brief was almost entirely about a tree. The clients had bought the plot for its cork oak and asked for a house that would feel like it had always been in its shade. We split the programme into three low volumes that step around the root protection zone, joined by a glazed gallery that doubles as the family’s main room.',
      timeline: '2021 — 2024 · 31 months', area: '412 m² GIA', status: 'Completed',
      challenge: 'A steep, protected plot with a root zone covering a third of the buildable area, and a fire-risk rating that ruled out most conventional timber cladding.',
      approach: [
        { t: 'Read the tree first', d: 'A root survey and shade study fixed the footprint before a single wall was drawn. The plan is the negative of the canopy.' },
        { t: 'Burn the cladding', d: 'Local pine was charred using the Japanese shou-sugi-ban method and treated to Class B fire performance, giving a deep, matte black skin that disappears into the shade.' },
        { t: 'Float the floors', d: 'Helical-pile foundations lifted the volumes 600 mm above grade, leaving the roots undisturbed and the ground unsealed.' }
      ],
      specs: [['Structure', 'CLT frame on helical piles'], ['Cladding', 'Charred maritime pine'], ['Glazing', 'Triple, thermally broken aluminium'], ['Energy', 'A+ · 11 kWh/m²/yr'], ['Landscape', 'Native cork oak retained']],
      gallery: [{ id: '1600607687939-ce8a6c25118c', cap: 'The glazed gallery looking toward the kitchen', span: 'full' }, { id: '1600566753190-17f0baa2a6c3', cap: 'Garden elevation', span: 'half' }, { id: '1494526585095-c41746248156', cap: 'Entrance court at dusk', span: 'tall' }],
      progress: [
        { stage: 'Root survey', date: 'Mar 2021', id: '1503387837-b154d5074bd2', note: 'Footprint fixed around the cork oak.' },
        { stage: 'Foundations', date: 'Feb 2022', id: '1541888946425-d81bb19240f5', note: 'Helical piles, no concrete near roots.' },
        { stage: 'Frame', date: 'Sep 2022', id: '1504307651254-35680f356dfd', note: 'CLT panels craned in over six days.' }
      ],
      results: [{ v: '11', u: 'kWh/m²', l: 'Annual heating demand' }, { v: '0', u: '', l: 'Roots severed' }, { v: '31', u: 'mo', l: 'Design to handover' }],
      outcome: 'The house is now used by the planning authority as a reference case for building within protected tree canopy.'
    },
    {
      slug: 'meridian-exchange', n: '02', title: 'Meridian Exchange', type: 'Commercial tower', client: 'Meridian Capital Partners', location: 'Lisbon, Portugal', year: '2023', role: 'Facade architect & workplace designer',
      scope: ['Facade design', 'Workplace interiors', 'Sustainability strategy'], layout: 'split', caseType: 'editorial',
      cover: '1486406146926-c627a92ad1ab', alt: 'Looking up between two glass towers',
      summary: 'A 22-storey office tower whose double-skin facade cuts cooling load by 38% and gives every desk a view of the river.',
      overview: 'Meridian wanted a headquarters that would age better than the glass boxes around it. Our role was the facade and the upper-floor workplace. We designed a ventilated double skin with operable fins, so the tower breathes with the Tagus wind instead of fighting it.',
      timeline: '2020 — 2023 · 36 months', area: '28,400 m²', status: 'Completed',
      challenge: 'Delivering a distinctive, daylight-rich facade within a speculative office budget and a strict height cap set by the airport flight path.',
      approach: [
        { t: 'Model the wind', d: 'CFD studies of the Tagus breeze located the operable fins where they do most good — 60% fewer mechanical hours on mid-season days.' },
        { t: 'Standardise one unit', d: 'A single 1.5 m unitised panel, repeated 3,100 times, cut cost by 14% and made the geometry feel deliberate rather than decorative.' },
        { t: 'Finish the top floors by hand', d: 'The executive floors use oak, travertine and bespoke lighting — the only place in the building where the budget loosened.' }
      ],
      specs: [['Height', '86 m · 22 storeys'], ['Facade', 'Unitised double-skin'], ['Certification', 'LEED Gold'], ['Structure', 'Concrete core + steel frame'], ['Cooling load', '−38% vs. baseline']],
      gallery: [{ id: '1511818966892-d7d671e672a2', cap: 'Tower from the east', span: 'tall' }, { id: '1431576901776-e539bd916ba2', cap: 'Looking up the facade', span: 'half' }, { id: '1497366216548-37526070297c', cap: 'Typical floor, west wing', span: 'full' }],
      results: [{ v: '38', u: '%', l: 'Lower cooling load' }, { v: '3,100', u: '', l: 'Identical facade units' }, { v: 'Gold', u: '', l: 'LEED certification' }],
      outcome: 'Fully let eight months before practical completion.'
    },
    {
      slug: 'atelier-linden', n: '03', title: 'Atelier Linden', type: 'Apartment interior', client: 'Marta & Joaquim Linden', location: 'Chiado, Lisbon', year: '2023', role: 'Interior architect',
      scope: ['Full interior redesign', 'Furniture & joinery', 'Lighting design'], layout: 'tall', caseType: 'editorial',
      cover: '1493809842364-78817add7ffb', alt: 'Light-filled apartment room with herringbone floor',
      summary: 'A 19th-century Chiado apartment stripped back to its bones, then dressed with just enough oak and linen.',
      overview: 'Two ceramicists asked for a home that would feel like a studio at ten in the morning. We removed a later partition wall, restored the herringbone floors, and let the tall sash windows carry the whole composition.',
      timeline: '2022 — 2023 · 11 months', area: '168 m²', status: 'Completed',
      challenge: 'A listed facade, a failing chestnut floor, and a plan chopped into six dark rooms by a 1970s renovation.',
      approach: [
        { t: 'Subtract first', d: 'Removing the partition revealed the original enfilade — five tall windows lighting one continuous room.' },
        { t: 'Restore, don’t replace', d: 'Every floorboard was lifted, numbered, repaired and relaid. 82% of the original floor survived.' },
        { t: 'One material, three finishes', d: 'Oak is used for floors, joinery and furniture, but oiled, limed and bleached to give three distinct tones.' }
      ],
      specs: [['Original build', 'c. 1890'], ['Floor retained', '82% of original'], ['Joinery', 'Limed European oak'], ['Lighting', '2700 K, indirect']],
      gallery: [{ id: '1522708323590-d24dbb6b0267', cap: 'The long room, morning', span: 'full' }, { id: '1600210492486-724fe5c67fb0', cap: 'Living area', span: 'half' }, { id: '1516455590571-18256e5bb9ff', cap: 'Dining table', span: 'tall' }],
      beforeAfter: { before: '1513694203232-719a280e022f', after: '1502672260266-1c1ef2d93688', cap: 'The main room — before demolition and after restoration', beforeLabel: 'Before', afterLabel: 'After' },
      results: [{ v: '82', u: '%', l: 'Original floor retained' }, { v: '6→1', u: '', l: 'Rooms into one' }, { v: '11', u: 'mo', l: 'Programme' }],
      outcome: 'Featured in a national design annual as “the quietest apartment in Lisbon”.'
    },
    {
      slug: 'the-foundry', n: '04', title: 'The Foundry', type: 'Cultural building', client: 'Câmara Municipal (Municipality)', location: 'Almada, Portugal', year: '2022', role: 'Lead architect',
      scope: ['Competition winning scheme', 'Full architectural services', 'Public engagement'], layout: 'stack', caseType: 'editorial',
      cover: '1487958449943-2429e8be8625', alt: 'Angular white arts centre against pale sky',
      summary: 'A disused iron foundry becomes a 600-seat arts centre; the saw-tooth roof was kept and made to work again.',
      overview: 'We won the 2019 competition by proposing to keep more of the foundry than the brief required. The original saw-tooth roof now brings north light into a flexible rehearsal hall, while a new white-rendered block houses the auditorium.',
      timeline: '2019 — 2022 · 38 months', area: '5,900 m²', status: 'Completed',
      challenge: 'Contaminated ground, a structure with no drawings, and a community that remembered the foundry as the town’s largest employer.',
      approach: [
        { t: 'Survey like archaeologists', d: 'Laser scanning and oral histories from 40 former workers produced the missing record of the building.' },
        { t: 'Keep the roof', d: 'Re-glazed the saw-tooth lights and added acoustic liners so the hall is daylit and quiet.' },
        { t: 'Make the new part quiet', d: 'The auditorium is a deliberately plain white volume, so the old iron can be the star.' }
      ],
      specs: [['Capacity', '600 seats + 180 flexible'], ['Retained', '1923 saw-tooth roof'], ['Acoustic', 'NR 20 in auditorium'], ['Budget', '€11.8M']],
      gallery: [{ id: '1518005020951-eccb494ad742', cap: 'Curved stair hall', span: 'tall' }, { id: '1448630360428-65456885c650', cap: 'Detail of the rendered facade', span: 'half' }],
      results: [{ v: '41,000', u: '', l: 'Visitors in year one' }, { v: '1923', u: '', l: 'Roof retained' }, { v: '€11.8', u: 'M', l: 'Delivered on budget' }],
      outcome: 'Won a national regeneration award and anchors the waterfront masterplan.'
    },
    {
      slug: 'harbour-court', n: '05', title: 'Harbour Court', type: 'Social housing', client: 'Habitar Cooperative', location: 'Setúbal, Portugal', year: '2021', role: 'Architect',
      scope: ['Masterplan', 'Architecture', 'Resident co-design'], layout: 'wide', caseType: 'editorial',
      cover: '1545324418-cc1a3fa10c00', alt: 'Apartment block facade',
      summary: '64 homes around a shared courtyard, designed with residents so the building is full of the things they asked for.',
      overview: 'Habitar asked for housing that people would want to stay in. Over eight workshops, future residents decided on deep balconies, a shared laundry kitchen, and a courtyard that no car may enter.',
      timeline: '2019 — 2021 · 24 months', area: '6,300 m²', status: 'Completed',
      challenge: 'A strict per-square-metre cost ceiling for cooperative housing, and a seafront site exposed to salt and wind.',
      approach: [
        { t: 'Design with residents', d: 'Eight workshops with 90 prospective residents shaped the unit mix and the shared spaces.' },
        { t: 'Pare back the palette', d: 'Rendered masonry, galvanised steel balconies and a single window type held costs to €1,450/m².' },
        { t: 'Make the courtyard the heart', d: 'A car-free courtyard with fruit trees, benches and a long communal table is the building’s front room.' }
      ],
      specs: [['Homes', '64 (1–4 bedroom)'], ['Cost', '€1,450 / m²'], ['Energy', 'NZEB compliant'], ['Courtyard', '1,100 m² car-free']],
      gallery: [{ id: '1480074568708-e7b720bb3f09', cap: 'Courtyard house', span: 'half' }, { id: '1449844908441-8829872d2607', cap: 'Garden entrance', span: 'half' }],
      results: [{ v: '64', u: '', l: 'Homes delivered' }, { v: '€1,450', u: '', l: 'Per m², all-in' }, { v: '100', u: '%', l: 'Homes let in 3 weeks' }],
      outcome: 'Adopted by the cooperative as the template for its next three schemes.'
    },
    {
      slug: 'casa-bianca', n: '06', title: 'Casa Bianca', type: 'Villa & landscape', client: 'Private owner', location: 'Comporta, Portugal', year: '2020', role: 'Architect & landscape lead',
      scope: ['Full architectural services', 'Pool & landscape', 'Site supervision'], layout: 'split', caseType: 'editorial',
      cover: '1523217582562-09d0def993a6', alt: 'White villa with pool in bright sun',
      summary: 'A white lime-washed villa set low in the pines, with a long pool that points at the Atlantic.',
      overview: 'A retreat for a couple who spend winters on the coast. The house is a string of white lime-washed rooms, each opening on to a different view — pines, pool, dune, and sky.',
      timeline: '2018 — 2020 · 22 months', area: '290 m²', status: 'Completed',
      challenge: 'Sandy, shifting ground, salt-laden winds, and a planning limit of a single storey.',
      approach: [
        { t: 'Build low', d: 'A single-storey plan lets the house disappear beneath the pine canopy.' },
        { t: 'Whitewash everything', d: 'Lime render reflects heat, ages gracefully in salt air and can be re-washed by hand every spring.' },
        { t: 'Aim the pool', d: 'The 25 m pool is aligned with the sunset axis so the water carries the sky into the house.' }
      ],
      specs: [['Plot', '1.2 ha pine woodland'], ['Walls', 'Lime-rendered masonry'], ['Pool', '25 m × 3.5 m, saltwater'], ['Energy', 'Net-zero, PV + battery']],
      gallery: [{ id: '1512917774080-9991f1c4c750', cap: 'South terrace', span: 'full' }, { id: '1600596542815-ffad4c1539a9', cap: 'The long pool', span: 'half' }, { id: '1564013799919-ab600027ffc6', cap: 'Pool house', span: 'tall' }],
      results: [{ v: '25', u: 'm', l: 'Pool aligned to sunset' }, { v: '0', u: '', l: 'Pines removed' }, { v: '100', u: '%', l: 'Energy self-sufficient' }],
      outcome: 'Published in four international design magazines.'
    }
  ],
  films: {
    title: 'In motion', intro: 'Short films from site and studio. Videos stream from YouTube only when you press play, which keeps this page fast.',
    items: [
      { id: '3a7wJKdVCIg', title: 'Watching a tower rise', kind: 'Construction timelapse', duration: '2:14', poster: '1541888946425-d81bb19240f5', note: 'Eleven years of construction compressed into minutes — the way we document progress for clients.' },
      { id: '8GledP4N6n8', title: 'Fifteen days, thirty storeys', kind: 'Site speed study', duration: '1:42', poster: '1504307651254-35680f356dfd', note: 'A study in prefabrication and site logistics that informs our own programmes.' },
      { id: 'aqz-KE-bpKQ', title: 'Studio showreel', kind: 'Showreel', duration: '9:56', poster: '1503387762-592deb58ef4e', note: 'Replace with the practice’s own showreel — one paste of a YouTube ID.' }
    ]
  },
  about: {
    portrait: '1472099645785-5658abf4ff4e', portraitAlt: 'Idris Calloway',
    headline: 'Fifteen years of making rooms that get better with age.',
    intro: 'I trained in Porto, apprenticed in Copenhagen and opened Calloway Atelier in 2009 with one desk and a borrowed plotter. Today we are nine people across two studios, but every project still begins the same way: a long walk around the site, and a conversation about how you want to feel in the morning.',
    philosophy: [['Light before form', 'We begin with the sun path, not the sketch. A building that handles daylight well rarely needs decoration.'], ['Material honesty', 'Stone, timber, lime and steel are left to be what they are, and chosen because they age well.'], ['Fewer, better decisions', 'Restraint is hard work. We would rather get ten things right than do thirty things loudly.']],
    expertise: ['Residential architecture', 'Interior architecture', 'Heritage adaptation', 'Facade design', 'Landscape & garden design', 'Sustainable building'],
    timeline: [['2009', 'Founds Calloway Atelier in Lisbon'], ['2013', 'First national award — Casa do Pomar'], ['2016', 'Opens second studio in Évora'], ['2020', 'Casa Bianca published internationally'], ['2022', 'The Foundry opens to the public'], ['2024', 'Stillwater House completed']],
    quals: ['M.Arch, University of Porto', 'Registered Architect, Ordem dos Arquitectos (demo no.)', 'Passivhaus Designer', 'LEED Accredited Professional']
  },
  services: {
    title: 'What the studio does', intro: 'Four ways of working together, from a first sketch to the final snag.',
    items: [
      { n: 'A', t: 'Architecture', d: 'Houses, villas and small civic buildings from concept to completion.', pts: ['Feasibility & briefing', 'Planning & technical design', 'Site supervision'], image: '1600566753190-17f0baa2a6c3' },
      { n: 'B', t: 'Interiors', d: 'Interior architecture, joinery and lighting that make a space feel finished.', pts: ['Layout & detailing', 'Bespoke furniture', 'Lighting plans'], image: '1600607687939-ce8a6c25118c' },
      { n: 'C', t: 'Heritage & renovation', d: 'Careful reworking of older buildings — subtracting first, adding last.', pts: ['Condition surveys', 'Listed-building consent', 'Adaptive reuse'], image: '1487958449943-2429e8be8625' },
      { n: 'D', t: 'Consultation', d: 'Design review, site appraisals and second opinions before you commit.', pts: ['Half-day site visits', 'Feasibility reports', 'Design reviews'], image: '1503387762-592deb58ef4e' }
    ]
  },
  trust: {
    note: 'Demo content — all clients, awards and quotes are fictional placeholders to be replaced.',
    clients: ['Meridian Capital', 'Habitar Cooperative', 'Câmara de Almada', 'Linden Ceramics', 'Pinhal Hotels', 'Fundação Ribeiro'],
    certs: ['Registered Architect', 'Passivhaus Designer', 'LEED AP BD+C', 'ISO 19650 BIM'],
    awards: [['2024', 'Regional Architecture Prize', 'Stillwater House'], ['2022', 'National Regeneration Award', 'The Foundry'], ['2021', 'Housing Innovation Prize', 'Harbour Court'], ['2020', 'Interiors Annual — Residential', 'Casa Bianca']],
    affiliations: ['Ordem dos Arquitectos', 'Docomomo Portugal', 'Green Building Council'],
    testimonials: [
      { q: 'He understood the house before we did. Every morning feels like the day we first stood on the plot.', a: 'Client, Stillwater House', r: 'Sample testimonial' },
      { q: 'Calm, precise, and brave about the one thing that mattered. The building is better than the brief.', a: 'Director, Habitar Cooperative', r: 'Sample testimonial' }
    ]
  },
  contact: {
    heading: 'Let’s talk about the place you have in mind.', sub: 'Tell me about the plot, the building, or the problem. I reply to every enquiry personally within two working days.',
    email: 'studio@calloway-atelier.example', phone: '+351 210 000 000', whatsapp: '351910000000', area: 'Lisbon · Alentejo · Algarve · Madrid',
    social: [['Instagram', 'https://www.instagram.com/'], ['LinkedIn', 'https://www.linkedin.com/'], ['Pinterest', 'https://www.pinterest.com/']],
    types: ['New house', 'Renovation', 'Interior', 'Commercial', 'Consultation'], formEndpoint: ''
  }
};
