import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/* Decorative compass mark used in the generating screen. */
@Component({
  selector: 'atl-compass-mark',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
      [style.animation]="spin() ? 'spinslow 24s linear infinite' : 'none'"
    >
      <circle cx="60" cy="60" r="52" stroke-width="1" opacity="0.45" />
      <circle cx="60" cy="60" r="40" stroke-width="1" opacity="0.25" stroke-dasharray="2 6" />
      <path d="M60 14 L70 60 L60 106 L50 60 Z" stroke-width="1.2" />
      <path d="M14 60 L60 50 L106 60 L60 70 Z" stroke-width="1.2" opacity="0.5" />
      <circle cx="60" cy="60" r="3" fill="currentColor" stroke="none" />
    </svg>
  `,
})
export class CompassMarkComponent {
  readonly size = input<number>(120);
  readonly spin = input<boolean>(false);
}
