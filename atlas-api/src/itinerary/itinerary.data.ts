/* ATLAS — curated content. Two fully fleshed-out destinations (Lisbon, Kraków)
   plus the shared interest/traveler/accent metadata. Used as the graceful
   fallback when no ANTHROPIC_API_KEY is configured, and as few-shot grounding
   for the live model. */

import type {
  Accent,
  Destination,
  Interest,
  Meta,
  Traveler,
  TripPlan,
} from './itinerary.types';

export const INTERESTS: Interest[] = [
  { id: 'food', label: 'Food & Wine', icon: 'fork' },
  { id: 'history', label: 'History', icon: 'landmark' },
  { id: 'nature', label: 'Nature', icon: 'leaf' },
  { id: 'nightlife', label: 'Nightlife', icon: 'moon' },
  { id: 'art', label: 'Art & Design', icon: 'palette' },
  { id: 'markets', label: 'Markets', icon: 'bag' },
  { id: 'coffee', label: 'Coffee', icon: 'cup' },
  { id: 'views', label: 'Views & Walks', icon: 'compass' },
];

export const TRAVELERS: Traveler[] = [
  { id: 'solo', label: 'Solo', note: 'Just me' },
  { id: 'couple', label: 'A pair', note: 'Two of us' },
  { id: 'friends', label: 'Friends', note: 'A small group' },
  { id: 'family', label: 'Family', note: 'With kids' },
];

export const ACCENTS: Accent[] = [
  { value: '#9A6A45', name: 'Clay' },
  { value: '#3C5A53', name: 'Pine' },
  { value: '#7A4B4B', name: 'Rust' },
  { value: '#4A4F63', name: 'Slate' },
  { value: '#1B1813', name: 'Ink' },
];

export const DESTINATIONS: Destination[] = [
  { city: 'Lisbon, Portugal', note: 'iss. 04' },
  { city: 'Kraków, Poland', note: 'new' },
  { city: 'Kyoto, Japan' },
  { city: 'Mexico City' },
];

const LISBON: TripPlan = {
  key: 'lisbon',
  label: 'Lisbon, Portugal',
  city: 'Lisbon',
  coords: 'N 38.72° · W 9.13°',
  caption: 'Lisbon, from the Graça terraces',
  intro: 'days on foot through the old town and the river quarters',
  places: 214,
  source: 'curated',
  stay: {
    name: 'The Lumiares',
    kind: 'Boutique hotel · Bairro Alto',
    blurb:
      'An 18th-century palace turned 53-suite hotel, with a rooftop that catches the whole of the old town at dusk.',
    detail:
      'Studios and suites with kitchenettes, terrazzo baths and tall shuttered windows. The rooftop bar, do Sítio, is worth the trip alone — order a vinho verde and watch the light go pink over the castle. Walkable to Chiado in ten minutes, the river in fifteen.',
    nights: '4 nights',
    price: '€€€',
    area: 'Bairro Alto',
    tag: 'Your base',
  },
  days: [
    {
      n: 1,
      dow: 'Thu',
      title: 'Arrive & wander the old town',
      summary:
        'Drop bags, climb into Alfama, and let the first evening be slow.',
      items: [
        {
          id: 'd1-1',
          time: '14:00',
          period: 'Afternoon',
          type: 'stay',
          title: 'Check in at The Lumiares',
          area: 'Bairro Alto',
          dur: 'Settle in',
          blurb:
            'Leave the cases, take the rooftop in, then walk downhill into the city.',
          detail:
            "Reception will hold luggage if your suite isn't ready. Ask for a south-facing room and head straight up to do Sítio for a first look at the rooftops.",
        },
        {
          id: 'd1-2',
          time: '16:00',
          period: 'Afternoon',
          type: 'see',
          title: 'Get lost in Alfama',
          area: 'Alfama',
          dur: '2 hr · on foot',
          blurb:
            'The oldest quarter — washing lines, tiled façades, the 28 tram rattling past.',
          detail:
            'No map needed. Follow the sound of fado leaking from doorways. Climb toward the Miradouro de Santa Luzia for the tiled terrace and the river beyond.',
        },
        {
          id: 'd1-3',
          time: '18:30',
          period: 'Evening',
          type: 'see',
          title: 'Sunset at Portas do Sol',
          area: 'Alfama',
          dur: '45 min',
          blurb:
            'The postcard view, a kiosk beer in hand, the river going gold.',
          detail:
            'Grab a drink from the esplanade kiosk and find a spot on the wall. This is the photo everyone takes home — and it earns it.',
        },
        {
          id: 'd1-4',
          time: '20:30',
          period: 'Evening',
          type: 'eat',
          title: 'Dinner at Taberna Sal Grosso',
          area: 'Alfama',
          dur: 'Dinner',
          price: '€€',
          blurb:
            'A tiny petiscos counter doing some of the best small plates in the city.',
          detail:
            "No-frills, big-flavour Portuguese cooking — peixinhos da horta, slow-cooked pork, a carafe of house red. Book ahead; it's tiny and beloved.",
        },
      ],
    },
    {
      n: 2,
      dow: 'Fri',
      title: 'Belém & the age of discovery',
      summary:
        'Monuments by the river in the morning, custard tarts always, design in the afternoon.',
      items: [
        {
          id: 'd2-1',
          time: '08:30',
          period: 'Morning',
          type: 'eat',
          title: 'Coffee at Fábrica Coffee Roasters',
          area: 'Baixa',
          dur: '30 min',
          price: '€',
          blurb:
            'A proper flat white before the day — a rarity worth the small detour.',
          detail:
            'Lisbon runs on bica, but if you want a serious specialty coffee, this is the spot. Pastry case is good too.',
        },
        {
          id: 'd2-2',
          time: '09:30',
          period: 'Morning',
          type: 'see',
          title: 'Jerónimos Monastery',
          area: 'Belém',
          dur: '1.5 hr',
          blurb:
            'Manueline stone lacework — go early, before the queues build.',
          detail:
            'The cloister is the masterpiece: every column carved with ropes, shells and sea monsters. Buy the timed ticket online the night before.',
        },
        {
          id: 'd2-3',
          time: '11:30',
          period: 'Morning',
          type: 'eat',
          title: 'Pastéis de Belém',
          area: 'Belém',
          dur: '30 min',
          price: '€',
          blurb:
            'The original custard tarts, warm, dusted with cinnamon. Non-negotiable.',
          detail:
            "Sit inside the tiled back rooms rather than queueing for takeaway. Order three. You'll want three.",
        },
        {
          id: 'd2-4',
          time: '13:00',
          period: 'Afternoon',
          type: 'see',
          title: 'MAAT & the riverfront walk',
          area: 'Belém',
          dur: '2 hr',
          blurb:
            'A wave of white tile by the Tagus — art, architecture, and a rooftop you can walk up.',
          detail:
            'Even if you skip the galleries, the building itself is the attraction. Walk the river path back toward the Discoveries Monument.',
        },
        {
          id: 'd2-5',
          time: '20:00',
          period: 'Evening',
          type: 'eat',
          title: 'Dinner at A Cevicheria',
          area: 'Príncipe Real',
          dur: 'Dinner',
          price: '€€€',
          blurb:
            'Chef Kiko’s ceviche bar under a giant octopus. No reservations — go early or wait with a pisco sour.',
          detail:
            'The wait is part of it — they hand you a pisco sour and you stand on the street until a stool opens. Order the classic ceviche and the tiradito.',
        },
      ],
    },
    {
      n: 3,
      dow: 'Sat',
      title: 'Markets, viewpoints & a night out',
      summary:
        "A market morning, the city's best miradouros, then Bairro Alto after dark.",
      items: [
        {
          id: 'd3-1',
          time: '10:00',
          period: 'Morning',
          type: 'see',
          title: 'Feira da Ladra flea market',
          area: 'Alfama',
          dur: '1.5 hr',
          blurb:
            "Lisbon's sprawling Saturday flea market — azulejo tiles, old maps, oddities.",
          detail:
            'Held Tuesdays and Saturdays behind the National Pantheon. Haggle gently, bring cash, and dig for hand-painted tiles.',
        },
        {
          id: 'd3-2',
          time: '12:30',
          period: 'Afternoon',
          type: 'eat',
          title: 'Lunch at Time Out Market',
          area: 'Cais do Sodré',
          dur: 'Lunch',
          price: '€€',
          blurb:
            "Thirty of the city's best kitchens under one roof — pick a stall, share everything.",
          detail:
            "It's busy and that's fine. Grab a communal table, split a few stalls — a Marlene Vieira plate, a Manteigaria tart, a glass of Alentejo red.",
        },
        {
          id: 'd3-3',
          time: '15:00',
          period: 'Afternoon',
          type: 'see',
          title: 'Miradouro de São Pedro de Alcântara',
          area: 'Bairro Alto',
          dur: '1 hr',
          blurb: 'A tiered garden terrace looking clear across to the castle.',
          detail:
            'Ride the Glória funicular up, then settle into the garden. Late afternoon light here is the softest in the city.',
        },
        {
          id: 'd3-4',
          time: '19:00',
          period: 'Evening',
          type: 'eat',
          title: 'Dinner at Café de São Bento',
          area: 'São Bento',
          dur: 'Dinner',
          price: '€€€',
          blurb:
            'An old-school steakhouse beloved by locals — the bife is the order.',
          detail:
            'Dark wood, white tablecloths, a famous steak in a secret-recipe sauce. Save room for the chocolate mousse.',
        },
        {
          id: 'd3-5',
          time: '22:00',
          period: 'Evening',
          type: 'see',
          title: 'Bairro Alto after dark',
          area: 'Bairro Alto',
          dur: 'Open-ended',
          blurb:
            'The streets become one rolling bar — wander, drink in hand, follow the crowd.',
          detail:
            'Pick up a drink and roam. Pensão Amor for cocktails, or a fado bar in the alleys if you want it slower.',
        },
      ],
    },
    {
      n: 4,
      dow: 'Sun',
      title: 'Sintra day trip & a last sunset',
      summary:
        'A train into the hills, palaces in the mist, then back for one final view.',
      items: [
        {
          id: 'd4-1',
          time: '08:45',
          period: 'Morning',
          type: 'move',
          title: 'Train to Sintra',
          area: 'Rossio Station',
          dur: '40 min ride',
          blurb:
            'From Rossio, a short hop into a green, fog-wrapped fairytale.',
          detail:
            'Trains leave every 20 minutes from Rossio. Buy a day pass and pre-book the Pena Palace timed entry to skip the long line.',
        },
        {
          id: 'd4-2',
          time: '10:00',
          period: 'Morning',
          type: 'see',
          title: 'Pena Palace & park',
          area: 'Sintra',
          dur: '2.5 hr',
          blurb:
            'A candy-coloured Romanticist palace floating above the treeline.',
          detail:
            "Do the palace first, then wander the park's trails down to the Valley of the Lakes. Wear real shoes — it's all hills.",
        },
        {
          id: 'd4-3',
          time: '13:30',
          period: 'Afternoon',
          type: 'eat',
          title: 'Lunch in Sintra village',
          area: 'Sintra',
          dur: 'Lunch',
          price: '€€',
          blurb:
            "Travesseiros and queijadas — Sintra's famous pastries — plus something savoury.",
          detail:
            'Piriquita for the pastries is the institution. Grab a proper bite nearby first so the sugar lands gently.',
        },
        {
          id: 'd4-4',
          time: '18:30',
          period: 'Evening',
          type: 'see',
          title: 'Farewell from Senhora do Monte',
          area: 'Graça',
          dur: '1 hr',
          blurb:
            'The highest viewpoint in the city — the whole of Lisbon, one last time.',
          detail:
            'Quieter than the famous terraces. Bring a bottle, find the wall, and watch the lights come up across the seven hills.',
        },
      ],
    },
  ],
  tables: [
    {
      name: 'Taberna Sal Grosso',
      area: 'Alfama',
      note: 'Petiscos counter · book 1 wk ahead',
    },
    {
      name: 'A Cevicheria',
      area: 'Príncipe Real',
      note: 'No bookings · arrive by 19:30',
    },
    {
      name: 'Café de São Bento',
      area: 'São Bento',
      note: 'The steak · reserve for dinner',
    },
  ],
};

const KRAKOW: TripPlan = {
  key: 'krakow',
  label: 'Kraków, Poland',
  city: 'Kraków',
  coords: 'N 50.06° · E 19.94°',
  caption: 'Kraków, the Main Square at first light',
  intro: 'days on foot through the Old Town, Kazimierz and the river',
  places: 186,
  source: 'curated',
  stay: {
    name: 'Hotel Stary',
    kind: 'Boutique hotel · Old Town',
    blurb:
      "A 15th-century townhouse turned design hotel, a stone's throw from the Main Market Square.",
    detail:
      "Behind a Renaissance façade: linen-and-stone rooms, a spa carved into the medieval cellars, and a rooftop terrace looking straight onto St. Mary's twin towers. You're two minutes from the Rynek and ten from Wawel — the whole Old Town is your front garden.",
    nights: '4 nights',
    price: '€€€',
    area: 'Old Town',
    tag: 'Your base',
  },
  days: [
    {
      n: 1,
      dow: 'Thu',
      title: 'Arrive & the Main Square',
      summary:
        "Settle in, then let Europe's largest medieval square pull you in for the evening.",
      items: [
        {
          id: 'k1-1',
          time: '14:00',
          period: 'Afternoon',
          type: 'stay',
          title: 'Check in at Hotel Stary',
          area: 'Old Town',
          dur: 'Settle in',
          blurb:
            "Drop the cases, peek at the rooftop view of St. Mary's, then stroll out into the Rynek.",
          detail:
            "Ask for a room facing the courtyard for quiet, or the front for the towers. The cellar spa is a lovely jet-lag cure if your room isn't ready.",
        },
        {
          id: 'k1-2',
          time: '16:00',
          period: 'Afternoon',
          type: 'see',
          title: 'Rynek Główny & the Cloth Hall',
          area: 'Old Town',
          dur: '1.5 hr · on foot',
          blurb:
            'The vast medieval square, ringed by townhouses, with the Renaissance Cloth Hall at its heart.',
          detail:
            'Wander the Sukiennice market stalls for amber and folk crafts, then circle the square. Duck underground to the Rynek Underground museum if the past is calling.',
        },
        {
          id: 'k1-3',
          time: '18:00',
          period: 'Evening',
          type: 'see',
          title: "St. Mary's Basilica & the hejnał",
          area: 'Old Town',
          dur: '45 min',
          blurb:
            'Two mismatched towers, a breathtaking blue-and-gold interior, and a trumpet call on the hour.',
          detail:
            'Step inside for the Veit Stoss altarpiece — the largest Gothic altarpiece in the world. On the hour, listen for the hejnał trumpeter, who stops mid-note in tribute to a medieval watchman.',
        },
        {
          id: 'k1-4',
          time: '20:00',
          period: 'Evening',
          type: 'eat',
          title: 'Dinner at Pod Aniołami',
          area: 'Old Town',
          dur: 'Dinner',
          price: '€€€',
          blurb:
            'Old-Polish cooking in a candlelit 13th-century cellar — game, grilled meats, honey beer.',
          detail:
            'Vaulted brick, flickering candles, dishes cooked over beechwood. Order the roast duck or the żurek in a bread bowl, and a glass of mead to start. Book ahead.',
        },
      ],
    },
    {
      n: 2,
      dow: 'Fri',
      title: 'Wawel & the river',
      summary:
        'A royal hill in the morning, the dragon and the Vistula by midday, modern Polish at night.',
      items: [
        {
          id: 'k2-1',
          time: '08:30',
          period: 'Morning',
          type: 'eat',
          title: 'Coffee at Café Camelot',
          area: 'Old Town',
          dur: '30 min',
          price: '€',
          blurb:
            'A hidden, candle-lit café down a cobbled lane — apple cake and good coffee before the climb.',
          detail:
            'Tucked off św. Tomasza street, all folk art and warm light. The szarlotka (apple cake) is the order. Quiet in the morning before the crowds.',
        },
        {
          id: 'k2-2',
          time: '09:30',
          period: 'Morning',
          type: 'see',
          title: 'Wawel Royal Castle & Cathedral',
          area: 'Wawel',
          dur: '2.5 hr',
          blurb:
            'The seat of Polish kings — state rooms, the cathedral, and the crown jewels on a hill above the river.',
          detail:
            'Buy timed tickets the night before; the State Rooms and the Cathedral (with its royal tombs and the Sigismund Bell) are the essentials. The courtyard alone is worth the walk up.',
        },
        {
          id: 'k2-3',
          time: '12:30',
          period: 'Afternoon',
          type: 'see',
          title: 'The Wawel Dragon & Vistula boulevards',
          area: 'Podgórze',
          dur: '1 hr · on foot',
          blurb:
            'The fire-breathing bronze dragon below the castle, then a flat walk along the river.',
          detail:
            'The dragon really does breathe fire (every few minutes). From there, follow the Bulwary Wiślane downstream — barges, benches, and the best low-angle view back up to Wawel.',
        },
        {
          id: 'k2-4',
          time: '13:45',
          period: 'Afternoon',
          type: 'eat',
          title: 'Pierogi at Przystanek Pierogarnia',
          area: 'Old Town',
          dur: 'Lunch',
          price: '€',
          blurb:
            'A tiny counter doing dozens of fillings — the no-fuss, all-flavour Kraków lunch.',
          detail:
            'Order a mixed plate: ruskie (potato and cheese), meat, and a sweet one with seasonal fruit. Cheap, fast, and exactly right after a morning of stairs.',
        },
        {
          id: 'k2-5',
          time: '20:00',
          period: 'Evening',
          type: 'eat',
          title: 'Dinner at Pod Nosem',
          area: 'Wawel',
          dur: 'Dinner',
          price: '€€€',
          blurb:
            'Refined modern Polish in a townhouse below the castle — a quiet, special-occasion table.',
          detail:
            'Seasonal tasting plates that reinvent Polish classics, a serious wine list, and a view of the castle walls. Reserve a window table ahead of time.',
        },
      ],
    },
    {
      n: 3,
      dow: 'Sat',
      title: 'Kazimierz & remembrance',
      summary:
        'The old Jewish quarter by day, the weight of history across the river, music after dark.',
      items: [
        {
          id: 'k3-1',
          time: '10:00',
          period: 'Morning',
          type: 'see',
          title: 'Kazimierz on foot',
          area: 'Kazimierz',
          dur: '2 hr',
          blurb:
            'Synagogues, courtyards and street art in the soulful old Jewish quarter.',
          detail:
            'Start on Szeroka Street, look in at the Old Synagogue and the Remuh cemetery, then let the side streets and galleries lead you. The whole district hums with cafés and vintage shops.',
        },
        {
          id: 'k3-2',
          time: '12:30',
          period: 'Afternoon',
          type: 'eat',
          title: 'Zapiekanka at Plac Nowy',
          area: 'Kazimierz',
          dur: 'Lunch',
          price: '€',
          blurb:
            "Kraków's famous open-faced baguette, melted and loaded, from the round market hall.",
          detail:
            "The Okrąglak (the round 'rotunda') is the institution. Pick your toppings, take it to the square's edge, and eat standing with everyone else.",
        },
        {
          id: 'k3-3',
          time: '14:00',
          period: 'Afternoon',
          type: 'see',
          title: "Schindler's Factory museum",
          area: 'Podgórze',
          dur: '2 hr',
          blurb:
            "Oskar Schindler's enamel works, now a powerful museum of Kraków under occupation.",
          detail:
            "It's an immersive walk through wartime Kraków, not just the film's story. Pre-book a timed slot — it sells out. Heavy, essential, unforgettable.",
        },
        {
          id: 'k3-4',
          time: '16:30',
          period: 'Afternoon',
          type: 'see',
          title: 'Ghetto Heroes Square',
          area: 'Podgórze',
          dur: '30 min',
          blurb:
            'Seventy empty bronze chairs marking the square where the ghetto was cleared.',
          detail:
            'A quiet, moving memorial just outside the factory. Sit a moment before walking back over the river toward Kazimierz.',
        },
        {
          id: 'k3-5',
          time: '21:00',
          period: 'Evening',
          type: 'see',
          title: 'Kazimierz after dark',
          area: 'Kazimierz',
          dur: 'Open-ended',
          blurb:
            "The city's best nightlife — candlelit bars, live jazz, and house-infused vodka.",
          detail:
            'Alchemia for the rambling, candlelit rooms and live music; Starka nearby for flights of house vodka. Wander Plac Nowy and follow the crowd.',
        },
      ],
    },
    {
      n: 4,
      dow: 'Sun',
      title: 'Wieliczka & a last view',
      summary:
        'Down into a salt cathedral in the morning, a milk-bar lunch, then up a mound for the farewell.',
      items: [
        {
          id: 'k4-1',
          time: '08:45',
          period: 'Morning',
          type: 'move',
          title: 'Transfer to Wieliczka',
          area: 'Wieliczka',
          dur: '30 min ride',
          blurb:
            'A short hop south-east to one of the oldest salt mines in the world.',
          detail:
            "Trains and minibuses run regularly from the centre. Pre-book the guided tour slot — you can't go down without one, and morning slots are calmest.",
        },
        {
          id: 'k4-2',
          time: '10:00',
          period: 'Morning',
          type: 'see',
          title: 'Wieliczka Salt Mine',
          area: 'Wieliczka',
          dur: '2.5 hr',
          blurb:
            'A UNESCO wonderland 135m down — whole chapels and chandeliers carved from rock salt.',
          detail:
            'The Chapel of St. Kinga is the showstopper: an underground cathedral, every surface hewn from salt. It’s cool down there — bring a layer, and good shoes for the stairs.',
        },
        {
          id: 'k4-3',
          time: '13:30',
          period: 'Afternoon',
          type: 'eat',
          title: 'Milk-bar lunch & an obwarzanek',
          area: 'Old Town',
          dur: 'Lunch',
          price: '€',
          blurb:
            'Back in town for a bar mleczny — pierogi, soup and nostalgia — plus the street pretzel.',
          detail:
            'A milk bar (bar mleczny) is the old-school canteen: cheap, hearty, no frills. Grab an obwarzanek — the chewy ring pretzel sold from blue carts — on the way.',
        },
        {
          id: 'k4-4',
          time: '18:00',
          period: 'Evening',
          type: 'see',
          title: 'Sunset from Krakus Mound',
          area: 'Podgórze',
          dur: '1.5 hr',
          blurb:
            'A prehistoric grassy mound with a 360° view over the whole city as the light goes.',
          detail:
            'A short climb to the oldest man-made structure in Kraków. Bring something to drink, find a spot on the grass, and watch the spires and the Vistula glow at dusk.',
        },
      ],
    },
  ],
  tables: [
    {
      name: 'Pod Aniołami',
      area: 'Old Town',
      note: 'Cellar Old-Polish · reserve for dinner',
    },
    {
      name: 'Pod Nosem',
      area: 'Wawel',
      note: 'Modern Polish · book a window table',
    },
    {
      name: 'Starka',
      area: 'Kazimierz',
      note: 'House vodka flights · reserve on weekends',
    },
  ],
};

export const TRIPS: Record<string, TripPlan> = {
  lisbon: LISBON,
  krakow: KRAKOW,
};

/** Resolve a typed destination string to a curated plan (falls back to Lisbon). */
export function getCuratedTrip(destination: string): TripPlan {
  const s = (destination || '').toLowerCase();
  if (/krak|krak[oó]w|cracow/.test(s)) return KRAKOW;
  if (/lisbo|lisbon|lisboa/.test(s)) return LISBON;
  return LISBON;
}

export const META: Meta = {
  interests: INTERESTS,
  travelers: TRAVELERS,
  accents: ACCENTS,
};
