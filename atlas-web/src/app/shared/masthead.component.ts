import { ChangeDetectionStrategy, Component, output } from '@angular/core';

@Component({
  selector: 'atl-masthead',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="masthead wrap" style="position:relative;z-index:3">
      <div class="brand" style="cursor:pointer" (click)="logo.emit()">
        <span class="dot"></span> Atlas
      </div>
      <div class="meta">
        <span class="kicker">AI Itinerary Studio</span>
        <span class="kicker" style="color:var(--ink-faint)">Iss. 04 — On Foot</span>
      </div>
    </div>
  `,
})
export class MastheadComponent {
  readonly logo = output<void>();
}
