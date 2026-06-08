import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { TripStore } from '../core/trip.store';
import type { Stay, Stop, TableRef } from '../core/atlas.types';
import { fmtRange, joinNice, travelerPhrase, typeMeta } from '../core/util';
import { IconComponent } from '../shared/icon.component';
import { ImageSlotComponent } from '../shared/image-slot.component';
import { MastheadComponent } from '../shared/masthead.component';

/* ---------- One timeline stop ---------- */
@Component({
  selector: 'atl-timeline-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    <div class="tl-item" [style.animation-delay]="0.05 + idx() * 0.05 + 's'">
      <div class="tl-time">
        <span class="mono tl-clock">{{ item().time }}</span>
        <span class="kicker tl-period">{{ item().period }}</span>
      </div>
      <div class="tl-track" aria-hidden="true">
        <span class="tl-node"><atl-icon [name]="meta().icon" [size]="13" /></span>
      </div>
      <div class="tl-card" [attr.data-type]="item().type">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:14px">
          <div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:7px">
              <span class="tl-tag">{{ meta().label }}</span>
              <span class="tl-area"><atl-icon name="pin" [size]="12" /> {{ item().area }}</span>
            </div>
            <h4 class="serif" style="font-size:21px;line-height:1.12">{{ item().title }}</h4>
          </div>
          <span class="tl-dur mono"
            >{{ item().dur }}{{ item().price ? ' · ' + item().price : '' }}</span
          >
        </div>
        <p style="margin:10px 0 0;color:var(--ink-soft);font-size:14.5px;line-height:1.55">
          {{ item().blurb }}
        </p>
        @if (open()) {
          <p
            class="rise"
            style="margin:12px 0 0;color:var(--ink-mute);font-size:14px;line-height:1.6;border-top:1px solid var(--line-soft);padding-top:12px"
          >
            {{ item().detail }}
          </p>
        }
        <button class="tl-more" (click)="open.set(!open())">
          {{ open() ? 'Less' : 'More' }}
          <atl-icon [name]="open() ? 'minus' : 'plus'" [size]="12" [stroke]="2" />
        </button>
      </div>
    </div>
  `,
})
export class TimelineItemComponent {
  readonly item = input.required<Stop>();
  readonly idx = input<number>(0);
  readonly open = signal(false);
  readonly meta = computed(() => typeMeta(this.item().type));
}

/* ---------- Where you stay ---------- */
@Component({
  selector: 'atl-stay-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, ImageSlotComponent],
  template: `
    <div class="stay-card card">
      <atl-image-slot style="width:100%;height:100%;min-height:260px" placeholder="A hotel photo" />
      <div class="stay-body">
        <div class="kicker" style="color:var(--accent)">{{ stay().tag }}</div>
        <h3 class="serif" style="font-size:clamp(1.7rem,3vw,2.3rem);margin-top:10px">
          {{ stay().name }}
        </h3>
        <div style="display:flex;gap:14px;align-items:center;margin-top:8px;color:var(--ink-mute);font-size:13.5px">
          <span
            ><atl-icon
              name="bed"
              [size]="14"
              style="display:inline-block;vertical-align:-2px;margin-right:5px"
            />{{ stay().kind }}</span
          >
        </div>
        <p style="margin:16px 0 0;color:var(--ink-soft);font-size:15px;line-height:1.6">
          {{ stay().detail }}
        </p>
        <div class="stay-meta">
          <div>
            <span class="kicker">Stay</span>
            <div class="serif" style="font-size:19px;margin-top:4px">{{ stay().nights }}</div>
          </div>
          <div>
            <span class="kicker">Area</span>
            <div class="serif" style="font-size:19px;margin-top:4px">{{ stay().area }}</div>
          </div>
          <div>
            <span class="kicker">Nightly</span>
            <div class="serif" style="font-size:19px;margin-top:4px">{{ stay().price }}</div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class StayCardComponent {
  readonly stay = input.required<Stay>();
}

/* ---------- Tables to book ---------- */
@Component({
  selector: 'atl-tables-strip',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    <div class="tables-strip">
      <div>
        <div class="kicker" style="color:var(--accent)">Worth booking ahead</div>
        <h3 class="serif" style="font-size:clamp(1.5rem,2.8vw,2rem);margin-top:8px">
          {{ tables().length }} table{{ tables().length === 1 ? '' : 's' }} to reserve now
        </h3>
      </div>
      <div class="tables-grid">
        @for (t of tables(); track t.name; let i = $index) {
          <div class="table-card">
            <span class="serif" style="font-size:22px;color:var(--ink-faint)">{{
              pad(i + 1)
            }}</span>
            <h4 class="serif" style="font-size:19px;margin-top:8px">{{ t.name }}</h4>
            <div class="tl-area" style="margin-top:6px">
              <atl-icon name="pin" [size]="12" /> {{ t.area }}
            </div>
            <p style="margin:10px 0 0;color:var(--ink-mute);font-size:13.5px">{{ t.note }}</p>
          </div>
        }
      </div>
    </div>
  `,
})
export class TablesStripComponent {
  readonly tables = input.required<TableRef[]>();
  pad(n: number) {
    return String(n).padStart(2, '0');
  }
}

/* ---------- The finished itinerary ---------- */
@Component({
  selector: 'atl-itinerary',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MastheadComponent,
    IconComponent,
    TimelineItemComponent,
    StayCardComponent,
    TablesStripComponent,
  ],
  template: `
    @if (td(); as plan) {
      <div data-screen="itinerary">
        <atl-masthead (logo)="store.restart()" />
        <div class="rule wrap"></div>

        <!-- Cover -->
        <header class="itin-cover wrap">
          <div class="stagger">
            <div style="display:flex;align-items:center;gap:12px;animation-delay:.05s">
              <span class="kicker" style="color:var(--accent)">Your itinerary</span>
              <span class="rule-soft" style="flex:1;max-width:120px"></span>
              <span class="kicker" style="color:var(--ink-faint)">{{ range() }}</span>
            </div>
            <h1 class="display" style="margin-top:18px;animation-delay:.12s">{{ plan.label || plan.city }}</h1>
            <p
              style="margin-top:20px;font-size:17.5px;color:var(--ink-soft);max-width:600px;line-height:1.6;animation-delay:.2s"
            >
              {{ plan.days.length }} {{ plan.intro || 'days on foot through the city' }} — composed
              for <strong style="font-weight:600">{{ travelers() }}</strong>
              @if (interestLabels().length) {
                , leaning into <em class="serif">{{ leaning() }}</em>
              }.
            </p>
            <div style="display:flex;gap:12px;margin-top:28px;flex-wrap:wrap;animation-delay:.28s">
              <button class="btn btn-ghost btn-sm" (click)="store.restart()">
                <atl-icon name="edit" [size]="14" /> Plan another trip
              </button>
              <button class="btn btn-sm" (click)="print()">
                <atl-icon name="globe" [size]="14" /> Save / print
              </button>
            </div>
          </div>
        </header>

        <!-- Stay -->
        <div class="wrap" style="margin-top:clamp(40px,6vw,76px)">
          <atl-stay-card [stay]="plan.stay" />
        </div>

        <!-- Sticky day nav -->
        <div class="day-nav-wrap">
          <div class="wrap day-nav">
            <span class="kicker" style="color:var(--ink-faint)">The days</span>
            <div class="day-nav-pills">
              @for (d of plan.days; track d.n) {
                <button class="day-pill" [attr.data-on]="activeDay() === d.n" (click)="jump(d.n)">
                  <span class="mono">{{ pad(d.n) }}</span>
                  <span class="day-pill-dow">{{ d.dow }}</span>
                </button>
              }
            </div>
          </div>
        </div>

        <!-- Days -->
        <div class="wrap" style="margin-top:clamp(30px,4vw,50px)">
          @for (d of plan.days; track d.n) {
            <section class="day-sec" [id]="'day-' + d.n">
              <div class="day-head">
                <div class="day-num">
                  <span
                    class="serif"
                    style="font-size:clamp(3rem,7vw,5rem);line-height:.8;color:var(--accent)"
                    >{{ pad(d.n) }}</span
                  >
                  <span class="kicker" style="margin-top:6px">{{ d.dow }}</span>
                </div>
                <div style="flex:1">
                  <h3 class="serif" style="font-size:clamp(1.6rem,3.2vw,2.4rem)">{{ d.title }}</h3>
                  <p
                    style="margin:8px 0 0;color:var(--ink-soft);font-size:16px;max-width:560px;font-style:italic;font-family:var(--serif)"
                  >
                    {{ d.summary }}
                  </p>
                </div>
                <span class="day-count kicker">{{ d.items.length }} stops</span>
              </div>
              <div class="tl">
                @for (it of d.items; track it.id; let i = $index) {
                  <atl-timeline-item [item]="it" [idx]="i" />
                }
              </div>
            </section>
          }
        </div>

        <!-- Tables -->
        <div class="wrap" style="margin-top:clamp(30px,5vw,60px)">
          <atl-tables-strip [tables]="plan.tables" />
        </div>

        <!-- Footer -->
        <footer class="itin-footer wrap">
          <div class="rule" style="margin-bottom:40px"></div>
          <div
            style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:24px"
          >
            <div>
              <div
                class="brand serif"
                style="font-size:22px;letter-spacing:.18em;text-transform:uppercase"
              >
                Atlas
              </div>
              <p style="color:var(--ink-mute);font-size:14px;margin-top:10px;max-width:360px">
                Composed for you. Times are suggestions, not rules — wander when something catches
                your eye.
              </p>
            </div>
            <button class="btn" (click)="store.restart()">
              Compose another <span class="arr"><atl-icon name="arrowR" [size]="15" /></span>
            </button>
          </div>
          <div style="height:30px"></div>
        </footer>
      </div>
    }
  `,
})
export class ItineraryComponent implements AfterViewInit, OnDestroy {
  readonly store = inject(TripStore);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly td = this.store.tripData;
  readonly activeDay = signal(1);

  private observer?: IntersectionObserver;

  readonly range = computed(() => {
    const t = this.store.trip();
    return fmtRange(t.arrive, t.depart);
  });

  readonly travelers = computed(() => travelerPhrase(this.store.prefs()));

  readonly interestLabels = computed(() => {
    const interests = this.store.interests();
    return this.store
      .prefs()
      .interests.map((id) => interests.find((x) => x.id === id)?.label)
      .filter((x): x is string => !!x);
  });

  readonly leaning = computed(() => joinNice(this.interestLabels()));

  ngAfterViewInit() {
    const sections = this.host.nativeElement.querySelectorAll<HTMLElement>('.day-sec');
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const n = Number((e.target as HTMLElement).id.replace('day-', ''));
            this.activeDay.set(n);
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((el) => this.observer!.observe(el));
  }

  jump(n: number) {
    const el = this.host.nativeElement.querySelector<HTMLElement>('#day-' + n);
    if (el) window.scrollTo({ top: el.offsetTop - 96, behavior: 'smooth' });
  }

  print() {
    window.print();
  }

  pad(n: number) {
    return String(n).padStart(2, '0');
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
