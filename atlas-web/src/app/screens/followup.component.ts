import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { TripStore } from '../core/trip.store';
import { nightsLabel } from '../core/util';
import { IconComponent } from '../shared/icon.component';
import { ImageSlotComponent } from '../shared/image-slot.component';

/* ---------- Who's coming ---------- */
@Component({
  selector: 'atl-traveler-choices',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    <div>
      <div style="display:flex;flex-wrap:wrap;gap:10px">
        @for (t of store.travelers(); track t.id) {
          <button
            class="chip"
            [attr.data-on]="store.prefs().whosComing === t.id"
            [style.font-size.px]="big() ? 15 : null"
            [style.padding]="big() ? '13px 22px' : null"
            (click)="pick(t.id)"
          >
            {{ t.label }}
            <em style="opacity:.5;font-family:var(--serif)">· {{ t.note }}</em>
          </button>
        }
      </div>
      @if (showCount()) {
        <div class="rise" style="display:flex;align-items:center;gap:16px;margin-top:20px">
          <span class="kicker">How many?</span>
          <div class="stepper">
            <button (click)="step(-1)"><atl-icon name="minus" [size]="15" /></button>
            <span class="val">{{ store.prefs().count }}</span>
            <button (click)="step(1)"><atl-icon name="plus" [size]="15" /></button>
          </div>
        </div>
      }
    </div>
  `,
})
export class TravelerChoicesComponent {
  readonly store = inject(TripStore);
  readonly big = input(false);
  readonly showCount = computed(() => {
    const w = this.store.prefs().whosComing;
    return !!w && w !== 'solo';
  });

  pick(id: string) {
    this.store.patchPrefs({
      whosComing: id,
      count: id === 'solo' ? 1 : Math.max(2, this.store.prefs().count),
    });
  }
  step(d: number) {
    const c = this.store.prefs().count;
    this.store.patchPrefs({ count: Math.min(12, Math.max(2, c + d)) });
  }
}

/* ---------- What pulls you in ---------- */
@Component({
  selector: 'atl-interest-choices',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    <div style="display:flex;flex-wrap:wrap;gap:10px">
      @for (it of store.interests(); track it.id) {
        <button
          class="chip"
          [attr.data-on]="store.prefs().interests.includes(it.id)"
          [style.font-size.px]="big() ? 15 : null"
          [style.padding]="big() ? '13px 20px' : null"
          (click)="store.toggleInterest(it.id)"
        >
          <atl-icon [name]="it.icon" [size]="16" class="ico" /> {{ it.label }}
        </button>
      }
    </div>
  `,
})
export class InterestChoicesComponent {
  readonly store = inject(TripStore);
  readonly big = input(false);
}

/* ---------- Footer (back / compose) ---------- */
@Component({
  selector: 'atl-fu-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    <div
      style="margin-top:40px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px"
    >
      <button class="btn btn-ghost btn-sm" (click)="store.go('home')">
        <atl-icon name="arrowL" [size]="15" /> Back
      </button>
      <div style="display:flex;align-items:center;gap:20px">
        <span class="kicker" style="color:var(--ink-faint)">{{ hint() }}</span>
        <button class="btn" [disabled]="!ready()" (click)="store.generate()">
          Compose my trip <span class="arr"><atl-icon name="sparkle" [size]="15" /></span>
        </button>
      </div>
    </div>
  `,
})
export class FuFooterComponent {
  readonly store = inject(TripStore);
  readonly ready = computed(() => {
    const p = this.store.prefs();
    return !!p.whosComing && p.interests.length > 0;
  });
  readonly hint = computed(() => {
    const p = this.store.prefs();
    if (!p.whosComing) return "Pick who's coming";
    if (p.interests.length === 0) return 'Choose a few interests';
    return `${p.interests.length} interest${p.interests.length > 1 ? 's' : ''} selected`;
  });
}

/* ---------- The screen (three variants) ---------- */
@Component({
  selector: 'atl-followup',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IconComponent,
    ImageSlotComponent,
    TravelerChoicesComponent,
    InterestChoicesComponent,
    FuFooterComponent,
  ],
  template: `
    <div data-screen="followup" style="padding-top:clamp(40px,7vh,90px)">
      @switch (variant()) {
        <!-- ====== CARDS ====== -->
        @case ('cards') {
          <div class="wrap fu-wrap stagger">
            <div style="animation-delay:.05s">
              <div class="kicker">Two quick questions</div>
              <h2
                class="serif"
                style="font-size:clamp(2rem,4.4vw,3.2rem);margin-top:14px;max-width:760px"
              >
                Before we draw up
                <span class="ital">{{ store.trip().destination || 'your trip' }}</span
                >.
              </h2>
            </div>

            <div class="card" style="padding:clamp(24px,3.4vw,42px);margin-top:38px;animation-delay:.14s">
              <div style="display:flex;align-items:baseline;gap:14px;margin-bottom:22px">
                <span class="serif" style="font-size:30px;color:var(--accent);line-height:1">01</span>
                <h3 class="serif" style="font-size:25px">Who's coming along?</h3>
              </div>
              <atl-traveler-choices />
            </div>

            <div class="card" style="padding:clamp(24px,3.4vw,42px);margin-top:18px;animation-delay:.22s">
              <div style="display:flex;align-items:baseline;gap:14px;margin-bottom:8px">
                <span class="serif" style="font-size:30px;color:var(--accent);line-height:1">02</span>
                <h3 class="serif" style="font-size:25px">What pulls you in?</h3>
              </div>
              <p style="color:var(--ink-mute);margin:0 0 22px 44px;font-size:14.5px">
                Choose as many as you like — we'll weight the days toward them.
              </p>
              <atl-interest-choices />
            </div>

            <div style="animation-delay:.3s">
              <atl-fu-footer />
            </div>
          </div>
        }

        <!-- ====== CONVERSATION ====== -->
        @case ('conversation') {
          <div class="wrap fu-wrap" style="max-width:760px">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:30px">
              <span
                style="width:34px;height:34px;display:grid;place-items:center;border:1px solid var(--line-strong);border-radius:50%;color:var(--accent)"
              >
                <atl-icon name="sparkle" [size]="16" />
              </span>
              <div>
                <div class="serif" style="font-size:17px">Atlas</div>
                <div class="kicker" style="color:var(--ink-faint);font-size:10px">
                  composing · {{ store.trip().destination || 'your trip' }}
                </div>
              </div>
            </div>

            <div class="rise" style="display:flex;flex-direction:column;gap:16px">
              <div class="conv-bubble">
                <p class="serif" style="margin:0;font-size:21px">First — who's coming along?</p>
              </div>
              <div style="padding-left:8px">
                <atl-traveler-choices [big]="true" />
              </div>
            </div>

            @if (store.prefs().whosComing) {
              <div class="rise" style="display:flex;flex-direction:column;gap:16px;margin-top:30px">
                <div class="conv-bubble">
                  <p class="serif" style="margin:0;font-size:21px">Lovely. And what pulls you in?</p>
                  <p style="margin:8px 0 0;color:var(--ink-mute);font-size:14px">
                    Tap a few — I'll weight the days toward them.
                  </p>
                </div>
                <div style="padding-left:8px">
                  <atl-interest-choices [big]="true" />
                </div>
              </div>
            }

            <atl-fu-footer />
          </div>
        }

        <!-- ====== SPREAD ====== -->
        @default {
          <div class="wrap fu-wrap">
            <div class="spread-grid">
              <aside class="spread-aside fade">
                <atl-image-slot
                  style="width:100%;height:min(70vh,620px)"
                  placeholder="A mood photo"
                />
                <div class="kicker" style="margin-top:12px;color:var(--ink-mute)">
                  The brief · {{ nights() }}
                </div>
              </aside>

              <div class="spread-body stagger">
                <div style="animation-delay:.05s">
                  <div class="kicker">The brief</div>
                  <h2 class="serif" style="font-size:clamp(1.9rem,3.6vw,2.8rem);margin-top:12px">
                    Two notes for the editor.
                  </h2>
                </div>

                <section style="margin-top:36px;animation-delay:.14s">
                  <div style="display:flex;align-items:baseline;gap:12px;margin-bottom:16px">
                    <span class="kicker" style="color:var(--accent)">Question one</span>
                    <span class="rule-soft" style="flex:1"></span>
                  </div>
                  <h3 class="serif" style="font-size:22px;margin-bottom:18px">Who's coming along?</h3>
                  <atl-traveler-choices />
                </section>

                <section style="margin-top:38px;animation-delay:.22s">
                  <div style="display:flex;align-items:baseline;gap:12px;margin-bottom:16px">
                    <span class="kicker" style="color:var(--accent)">Question two</span>
                    <span class="rule-soft" style="flex:1"></span>
                  </div>
                  <h3 class="serif" style="font-size:22px;margin-bottom:18px">What pulls you in?</h3>
                  <atl-interest-choices />
                </section>

                <div style="animation-delay:.3s">
                  <atl-fu-footer />
                </div>
              </div>
            </div>
          </div>
        }
      }
    </div>
  `,
})
export class FollowupComponent {
  readonly store = inject(TripStore);
  readonly variant = input.required<'cards' | 'conversation' | 'spread'>();
  readonly nights = signal('');

  constructor() {
    const t = this.store.trip();
    this.nights.set(nightsLabel(t.arrive, t.depart));
  }
}
