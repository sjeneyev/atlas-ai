import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import type {
  Destination,
  GenerateRequest,
  Meta,
  TripPlan,
} from './atlas.types';

/* In dev, `apiBase` is '' so requests hit `/api/*` and the dev-server proxy
   forwards them to the backend. In prod, `apiBase` is the Render URL so the
   client calls the deployed API directly. */
@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiBase;

  meta(): Observable<Meta> {
    return this.http.get<Meta>(`${this.base}/api/meta`);
  }

  destinations(): Observable<Destination[]> {
    return this.http.get<Destination[]>(`${this.base}/api/destinations`);
  }

  generate(req: GenerateRequest): Observable<TripPlan> {
    return this.http.post<TripPlan>(`${this.base}/api/itinerary/generate`, req);
  }
}
