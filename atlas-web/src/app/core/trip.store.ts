import { Injectable, computed, inject, signal } from '@angular/core';
import { ApiService } from './api.service';
import type {
  Destination,
  Interest,
  Meta,
  Prefs,
  Screen,
  Traveler,
  Trip,
  TripPlan,
} from './atlas.types';

/* The flow state machine + itinerary generation. One store, injected by every
   screen — no prop drilling. */
@Injectable({ providedIn: 'root' })
export class TripStore {
  private readonly api = inject(ApiService);

  readonly screen = signal<Screen>('home');

  readonly trip = signal<Trip>({
    destination: 'Lisbon, Portugal',
    arrive: '',
    depart: '',
    dream: '',
  });

  readonly prefs = signal<Prefs>({ whosComing: '', count: 2, interests: [] });

  readonly tripData = signal<TripPlan | null>(null);
  readonly generating = signal(false);
  readonly genError = signal<string | null>(null);

  readonly interests = signal<Interest[]>([]);
  readonly travelers = signal<Traveler[]>([]);
  readonly destinations = signal<Destination[]>([]);

  readonly ready = computed(() => {
    const t = this.trip();
    return !!t.destination.trim() && !!t.arrive && !!t.depart && t.depart >= t.arrive;
  });

  constructor() {
    this.api.meta().subscribe({
      next: (m: Meta) => {
        this.interests.set(m.interests);
        this.travelers.set(m.travelers);
      },
      error: () => {},
    });
    this.api.destinations().subscribe({
      next: (d) => this.destinations.set(d),
      error: () => {},
    });
  }

  go(s: Screen) {
    this.screen.set(s);
    window.scrollTo({ top: 0 });
  }

  patchTrip(p: Partial<Trip>) {
    this.trip.update((t) => ({ ...t, ...p }));
  }

  setArrive(v: string) {
    this.trip.update((t) => ({
      ...t,
      arrive: v,
      depart: t.depart && t.depart < v ? v : t.depart,
    }));
  }

  patchPrefs(p: Partial<Prefs>) {
    this.prefs.update((pr) => ({ ...pr, ...p }));
  }

  toggleInterest(id: string) {
    this.prefs.update((p) => {
      const on = p.interests.includes(id);
      return {
        ...p,
        interests: on ? p.interests.filter((x) => x !== id) : [...p.interests, id],
      };
    });
  }

  /** Kick off generation and move to the generating screen. The Generating
      component watches `generating()` and advances to the itinerary once both
      the reveal animation and this request have finished. */
  generate() {
    const t = this.trip();
    this.generating.set(true);
    this.genError.set(null);
    this.tripData.set(null);
    this.go('generating');

    this.api
      .generate({
        destination: t.destination,
        arrive: t.arrive,
        depart: t.depart,
        dream: t.dream,
        prefs: this.prefs(),
      })
      .subscribe({
        next: (plan) => {
          this.tripData.set(plan);
          this.generating.set(false);
        },
        error: (err) => {
          this.genError.set('We could not compose your trip just now.');
          this.generating.set(false);
          // eslint-disable-next-line no-console
          console.error('generate failed', err);
        },
      });
  }

  restart() {
    this.tripData.set(null);
    this.genError.set(null);
    this.go('home');
  }
}
