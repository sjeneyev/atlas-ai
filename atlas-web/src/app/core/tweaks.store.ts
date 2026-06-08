import { Injectable, effect, signal } from '@angular/core';
import type { Accent, FollowupStyle } from './atlas.types';

/* The design-tool "Tweaks" panel state: which follow-up layout to show, the
   accent swatch, and the paper-grain toggle. Effects push accent + grain to
   the document so the whole app reacts live. */
@Injectable({ providedIn: 'root' })
export class TweaksStore {
  readonly followupStyle = signal<FollowupStyle>('cards');
  readonly accent = signal<string>('#9A6A45');
  readonly grain = signal<boolean>(true);

  readonly accents = signal<Accent[]>([
    { value: '#9A6A45', name: 'Clay' },
    { value: '#3C5A53', name: 'Pine' },
    { value: '#7A4B4B', name: 'Rust' },
    { value: '#4A4F63', name: 'Slate' },
    { value: '#1B1813', name: 'Ink' },
  ]);

  constructor() {
    effect(() => {
      document.documentElement.style.setProperty('--accent', this.accent());
    });
    effect(() => {
      document.body.classList.toggle('no-grain', !this.grain());
    });
  }

  setFollowupStyle(v: FollowupStyle) {
    this.followupStyle.set(v);
  }
  setAccent(v: string) {
    this.accent.set(v);
  }
  setGrain(v: boolean) {
    this.grain.set(v);
  }
}
