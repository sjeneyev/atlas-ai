/* ATLAS — shared itinerary domain types.
   These mirror the structure the Atlas design expects on the client. */

export type StopType = 'eat' | 'see' | 'stay' | 'move' | 'rest' | 'do';

export interface Stop {
  id: string;
  time: string; // "14:00"
  period: string; // "Afternoon"
  type: StopType;
  title: string;
  area: string;
  dur: string; // "2 hr · on foot"
  price?: string; // "€€"
  blurb: string;
  detail: string;
}

export interface Day {
  n: number;
  dow: string; // "Thu"
  title: string;
  summary: string;
  items: Stop[];
}

export interface Stay {
  name: string;
  kind: string;
  blurb: string;
  detail: string;
  nights: string;
  price: string;
  area: string;
  tag: string;
}

export interface Table {
  name: string;
  area: string;
  note: string;
}

export interface TripPlan {
  key: string;
  label: string;
  city: string;
  coords: string;
  caption: string;
  intro: string;
  places: number;
  stay: Stay;
  days: Day[];
  tables: Table[];
  /** marks plans freshly composed by the model vs. served from the curated set */
  source: 'ai' | 'curated';
}

export interface Interest {
  id: string;
  label: string;
  icon: string;
}

export interface Traveler {
  id: string;
  label: string;
  note: string;
}

export interface Accent {
  value: string;
  name: string;
}

export interface Meta {
  interests: Interest[];
  travelers: Traveler[];
  accents: Accent[];
}

export interface Destination {
  city: string;
  note?: string;
}

export interface Prefs {
  whosComing: string;
  count: number;
  interests: string[];
}

export interface GenerateRequest {
  destination: string;
  arrive: string;
  depart: string;
  dream?: string;
  prefs: Prefs;
}
