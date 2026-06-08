import { Injectable, Logger } from '@nestjs/common';
import { AnthropicService } from './anthropic.service';
import { DESTINATIONS, META, getCuratedTrip } from './itinerary.data';
import type {
  Destination,
  GenerateRequest,
  Meta,
  TripPlan,
} from './itinerary.types';

@Injectable()
export class ItineraryService {
  private readonly logger = new Logger(ItineraryService.name);

  constructor(private readonly anthropic: AnthropicService) {}

  getMeta(): Meta {
    return META;
  }

  getDestinations(): Destination[] {
    return DESTINATIONS;
  }

  /** Compose an itinerary. Tries the live model; on any failure (no key,
      refusal, truncation, bad JSON) it falls back to the curated plan so the
      end-to-end flow always resolves. */
  async generate(req: GenerateRequest): Promise<TripPlan> {
    if (this.anthropic.enabled) {
      try {
        return await this.anthropic.compose(req);
      } catch (err) {
        this.logger.warn(
          `Live generation failed, serving curated fallback: ${(err as Error).message}`,
        );
      }
    }
    return getCuratedTrip(req.destination);
  }
}
