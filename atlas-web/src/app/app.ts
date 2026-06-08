import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TripStore } from './core/trip.store';
import { TweaksStore } from './core/tweaks.store';
import { FollowupComponent } from './screens/followup.component';
import { GeneratingComponent } from './screens/generating.component';
import { HomeComponent } from './screens/home.component';
import { ItineraryComponent } from './screens/itinerary.component';
import { TweaksPanelComponent } from './tweaks/tweaks-panel.component';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    HomeComponent,
    FollowupComponent,
    GeneratingComponent,
    ItineraryComponent,
    TweaksPanelComponent,
  ],
  template: `
    @switch (store.screen()) {
      @case ('home') {
        <atl-home />
      }
      @case ('followup') {
        <atl-followup [variant]="tweaks.followupStyle()" />
      }
      @case ('generating') {
        <atl-generating />
      }
      @case ('itinerary') {
        <atl-itinerary />
      }
    }

    <atl-tweaks-panel />
  `,
})
export class App {
  readonly store = inject(TripStore);
  readonly tweaks = inject(TweaksStore);
}
