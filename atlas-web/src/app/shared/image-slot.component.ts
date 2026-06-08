import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconComponent } from './icon.component';

/* Editorial photo well. The prototype let users drop a real image here; in the
   built app it renders as a styled placeholder with a caption, matching the
   grayscale paper aesthetic. */
@Component({
  selector: 'atl-image-slot',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="slot-fill">
      <span class="ico"><atl-icon name="image" [size]="26" [stroke]="1.3" /></span>
      <span class="cap">{{ placeholder() }}</span>
    </div>
  `,
  host: { class: 'image-slot' },
})
export class ImageSlotComponent {
  readonly placeholder = input<string>('Drop an image');
}
