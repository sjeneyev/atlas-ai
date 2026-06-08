import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import type { FollowupStyle } from '../core/atlas.types';
import { TripStore } from '../core/trip.store';
import { TweaksStore } from '../core/tweaks.store';
import { IconComponent } from '../shared/icon.component';

@Component({
  selector: 'atl-tweaks-panel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    <div class="tweaks-host">
      @if (open()) {
        <div class="tweaks-panel">
          <h4 class="serif">Tweaks</h4>
          <span class="kicker" style="color:var(--ink-faint)">Live design controls</span>

          <div class="tweak-section">
            <span class="kicker">Follow-up questions</span>
            <div class="tweak-row">
              @for (opt of layouts; track opt) {
                <button
                  class="tweak-opt"
                  [attr.data-on]="tweaks.followupStyle() === opt"
                  (click)="setLayout(opt)"
                >
                  {{ opt }}
                </button>
              }
            </div>
          </div>

          <div class="tweak-section">
            <span class="kicker">Palette</span>
            <div class="tweak-swatches">
              @for (a of tweaks.accents(); track a.value) {
                <button
                  class="tweak-swatch"
                  [style.background]="a.value"
                  [attr.data-on]="tweaks.accent() === a.value"
                  [title]="a.name"
                  (click)="tweaks.setAccent(a.value)"
                ></button>
              }
            </div>
          </div>

          <div class="tweak-toggle-row">
            <span class="kicker" style="color:var(--ink-soft)">Paper grain</span>
            <button
              class="tweak-switch"
              [attr.data-on]="tweaks.grain()"
              (click)="tweaks.setGrain(!tweaks.grain())"
            >
              <span class="knob"></span>
            </button>
          </div>
        </div>
      }

      <button class="tweaks-toggle" (click)="open.set(!open())" title="Tweaks">
        <atl-icon [name]="open() ? 'x' : 'palette'" [size]="20" />
      </button>
    </div>
  `,
})
export class TweaksPanelComponent {
  readonly tweaks = inject(TweaksStore);
  private readonly trip = inject(TripStore);

  readonly open = signal(false);
  readonly layouts: FollowupStyle[] = ['cards', 'conversation', 'spread'];

  setLayout(v: FollowupStyle) {
    this.tweaks.setFollowupStyle(v);
    // mirror the prototype: tweaking the layout jumps you to the follow-up screen
    if (this.trip.screen() !== 'followup') this.trip.go('followup');
  }
}
