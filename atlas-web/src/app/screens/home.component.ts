import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TripStore } from '../core/trip.store';
import { nightsLabel } from '../core/util';
import { IconComponent } from '../shared/icon.component';
import { ImageSlotComponent } from '../shared/image-slot.component';
import { MastheadComponent } from '../shared/masthead.component';

/* Light local caption/coords for the home hero well — keeps the figure caption
   meaningful for the known cities without a backend round-trip per keystroke. */
const HERO: Record<string, { caption: string; coords: string }> = {
  lisbon: { caption: 'Lisbon, from the Graça terraces', coords: 'N 38.72° · W 9.13°' },
  krakow: { caption: 'Kraków, the Main Square at first light', coords: 'N 50.06° · E 19.94°' },
};

@Component({
  selector: 'atl-home',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MastheadComponent, IconComponent, ImageSlotComponent],
  template: `
    <div data-screen="home">
      <atl-masthead />
      <div class="rule wrap" style="max-width:calc(var(--maxw))"></div>

      <div class="wrap" style="padding-top:clamp(34px,7vh,86px)">
        <div class="home-grid">
          <!-- Left — the editorial pitch + form -->
          <div class="stagger" style="max-width:620px">
            <div class="kicker" style="animation-delay:.05s">A trip, composed in a moment</div>
            <h1 class="display" style="margin-top:18px;animation-delay:.12s">
              Tell us where,<br />and
              <span class="ital" style="color:var(--accent)">when</span>.
            </h1>
            <p
              style="margin-top:40px;font-size:17px;color:var(--ink-soft);max-width:440px;line-height:1.6;animation-delay:.2s"
            >
              Two answers and a sentence of intent. Atlas reads it like an editor — then hands back
              a day-by-day itinerary: where to stay, where to eat, and what's worth the walk.
            </p>

            <!-- The form -->
            <div style="margin-top:44px;animation-delay:.28s">
              <div class="field" style="margin-bottom:34px">
                <label class="flabel kicker">Destination</label>
                <input
                  class="input-line"
                  type="text"
                  [value]="trip().destination"
                  (input)="store.patchTrip({ destination: asValue($event) })"
                  placeholder="Where to?"
                  autocomplete="off"
                  spellcheck="false"
                />
              </div>

              <div class="date-row">
                <div class="field">
                  <label class="flabel kicker">Arrive</label>
                  <input
                    class="input-date"
                    type="date"
                    [value]="trip().arrive"
                    [min]="today"
                    (input)="store.setArrive(asValue($event))"
                  />
                </div>
                <div class="field">
                  <label class="flabel kicker">Depart</label>
                  <input
                    class="input-date"
                    type="date"
                    [value]="trip().depart"
                    [min]="trip().arrive || today"
                    (input)="store.patchTrip({ depart: asValue($event) })"
                  />
                </div>
              </div>

              <div class="field" style="margin-top:34px">
                <label class="flabel kicker"
                  >Anything on your mind?
                  <span style="color:var(--ink-faint);letter-spacing:0">— optional</span></label
                >
                <textarea
                  class="textarea-prompt"
                  rows="2"
                  [value]="trip().dream"
                  (input)="store.patchTrip({ dream: asValue($event) })"
                  placeholder="“Slow mornings, great seafood, no museums before coffee…”"
                ></textarea>
              </div>

              <div
                style="margin-top:40px;display:flex;flex-wrap:wrap;gap:22px;align-items:center"
              >
                <button class="btn" [disabled]="!store.ready()" (click)="begin()">
                  Begin planning
                  <span class="arr"><atl-icon name="arrowR" [size]="16" [stroke]="1.8" /></span>
                </button>
                <span class="kicker" style="color:var(--ink-faint)">{{
                  nights()
                }}</span>
              </div>

              <div style="margin-top:30px">
                <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">
                  <span class="kicker" style="margin-right:4px">Try</span>
                  @for (p of store.destinations(); track p.city) {
                    <button class="chip btn-sm" (click)="store.patchTrip({ destination: p.city })">
                      {{ p.city
                      }}@if (p.note) {
                        <em style="opacity:.55;font-family:var(--serif);margin-left:2px"
                          >· {{ p.note }}</em
                        >
                      }
                    </button>
                  }
                </div>
              </div>
            </div>
          </div>

          <!-- Right — editorial image well -->
          <div class="home-aside fade" style="animation-delay:.35s">
            <figure style="margin:0">
              <atl-image-slot
                style="width:100%;height:min(62vh,560px)"
                placeholder="A destination photo"
              />
              <figcaption
                style="display:flex;justify-content:space-between;margin-top:12px;font-size:12px;color:var(--ink-mute);letter-spacing:.04em"
              >
                <span class="ital serif" style="font-size:15px">{{ hero().caption }}</span>
                <span class="mono">{{ hero().coords }}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
      <div style="height:80px"></div>
    </div>
  `,
})
export class HomeComponent {
  readonly store = inject(TripStore);
  readonly trip = this.store.trip;
  readonly today = new Date().toISOString().slice(0, 10);

  readonly nights = computed(() => {
    const t = this.trip();
    return t.arrive && t.depart ? nightsLabel(t.arrive, t.depart) : 'Add your dates';
  });

  readonly hero = computed(() => {
    const s = this.trip().destination.toLowerCase();
    if (/krak|cracow/.test(s)) return HERO['krakow'];
    if (/lisbo|lisboa/.test(s)) return HERO['lisbon'];
    return { caption: this.trip().destination || 'Your next chapter', coords: '— · —' };
  });

  asValue(e: Event): string {
    return (e.target as HTMLInputElement | HTMLTextAreaElement).value;
  }

  begin() {
    this.store.go('followup');
  }
}
