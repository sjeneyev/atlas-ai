import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  computed,
  inject,
  signal,
} from '@angular/core';
import { TripStore } from '../core/trip.store';
import { buildGenSteps, nightsLabel } from '../core/util';
import { CompassMarkComponent } from '../shared/compass-mark.component';
import { IconComponent } from '../shared/icon.component';

@Component({
  selector: 'atl-generating',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CompassMarkComponent, IconComponent],
  template: `
    <div
      data-screen="generating"
      style="min-height:100vh;display:grid;place-items:center;padding:40px 20px"
    >
      <div style="text-align:center;max-width:640px;width:100%">
        <div class="fade" style="color:var(--accent);display:flex;justify-content:center">
          <atl-compass-mark [size]="132" [spin]="true" />
        </div>

        <div class="kicker fade" style="margin-top:30px;animation-delay:.1s">
          Composing your itinerary
        </div>
        <h2 class="serif fade" style="font-size:clamp(2rem,5vw,3.4rem);margin-top:14px;animation-delay:.18s">
          {{ trip().destination || 'Lisbon' }},
          <span class="ital" style="color:var(--accent)">{{ nights() }}</span>
        </h2>

        <!-- Steps -->
        <div
          style="margin-top:44px;display:flex;flex-direction:column;gap:2px;text-align:left;max-width:420px;margin-inline:auto"
        >
          @for (s of steps; track $index; let idx = $index) {
            <div
              style="display:flex;align-items:center;gap:14px;padding:11px 0;border-bottom:1px solid var(--line-soft);transition:opacity .5s"
              [style.opacity]="idx <= active() ? 1 : 0.25"
            >
              <span
                style="width:22px;height:22px;flex-shrink:0;display:grid;place-items:center;border-radius:50%;border:1px solid;transition:all .35s"
                [style.border-color]="isDone(idx) ? 'var(--ink)' : 'var(--line-strong)'"
                [style.background]="isDone(idx) ? 'var(--ink)' : 'transparent'"
                [style.color]="isDone(idx) ? 'var(--paper)' : 'var(--ink-mute)'"
              >
                @if (isDone(idx)) {
                  <atl-icon name="check" [size]="12" [stroke]="2.4" />
                } @else if (active() === idx) {
                  <span class="pulse-dot"></span>
                } @else {
                  <span
                    style="width:4px;height:4px;border-radius:50%;background:var(--ink-faint)"
                  ></span>
                }
              </span>
              <span
                style="font-size:15.5px;transition:all .3s"
                [style.color]="isDone(idx) || active() === idx ? 'var(--ink)' : 'var(--ink-mute)'"
                [style.font-weight]="active() === idx ? 600 : 400"
                >{{ s }}@if (active() === idx) {<span class="dots-anim"></span>}</span
              >
            </div>
          }
        </div>

        <!-- Progress line -->
        <div style="margin-top:34px;max-width:420px;margin-inline:auto">
          <div style="height:2px;background:var(--line);position:relative;overflow:hidden">
            <div
              style="position:absolute;inset:0;background:var(--ink);transition:width .6s var(--ease)"
              [style.width.%]="pct()"
            ></div>
          </div>
          <div class="mono" style="margin-top:10px;font-size:12px;color:var(--ink-mute);text-align:right">
            {{ pct() }}%
          </div>
        </div>
      </div>
    </div>
  `,
})
export class GeneratingComponent implements OnDestroy {
  readonly store = inject(TripStore);
  readonly trip = this.store.trip;

  readonly steps: string[];
  readonly active = signal(0);
  readonly done = signal<number[]>([]);
  readonly nights = signal('');

  readonly pct = computed(() => Math.round((this.done().length / this.steps.length) * 100));

  private i = 0;
  private timers: ReturnType<typeof setTimeout>[] = [];

  constructor() {
    const t = this.store.trip();
    const city = (t.destination || 'Lisbon').split(',')[0].trim();
    this.steps = buildGenSteps(city, this.store.tripData()?.places ?? 200);
    this.nights.set(nightsLabel(t.arrive, t.depart));
    this.timers.push(setTimeout(() => this.tick(), 560));
  }

  isDone(idx: number) {
    return this.done().includes(idx);
  }

  private tick = () => {
    this.done.update((d) => [...d, this.i]);
    this.i += 1;
    if (this.i < this.steps.length) {
      this.active.set(this.i);
      this.timers.push(setTimeout(this.tick, 620 + Math.random() * 260));
    } else {
      // animation done — advance once the itinerary has actually arrived
      this.timers.push(setTimeout(() => this.finish(), 760));
    }
  };

  private finish = () => {
    if (!this.store.generating()) {
      this.store.go('itinerary');
    } else {
      this.timers.push(setTimeout(this.finish, 200));
    }
  };

  ngOnDestroy() {
    this.timers.forEach(clearTimeout);
  }
}
