import { Body, Controller, Get, Post } from '@nestjs/common';
import { GenerateDto } from './dto/generate.dto';
import { ItineraryService } from './itinerary.service';
import type { Destination, Meta, TripPlan } from './itinerary.types';

@Controller('api')
export class ItineraryController {
  constructor(private readonly itinerary: ItineraryService) {}

  /** Interests, travellers and accent swatches that drive the follow-up + tweaks UI. */
  @Get('meta')
  meta(): Meta {
    return this.itinerary.getMeta();
  }

  /** Suggestion chips for the home screen. */
  @Get('destinations')
  destinations(): Destination[] {
    return this.itinerary.getDestinations();
  }

  /** Compose a day-by-day itinerary from the prompt + follow-up answers. */
  @Post('itinerary/generate')
  generate(@Body() body: GenerateDto): Promise<TripPlan> {
    return this.itinerary.generate(body);
  }
}
