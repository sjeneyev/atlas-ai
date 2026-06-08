import { Module } from '@nestjs/common';
import { AnthropicService } from './anthropic.service';
import { ItineraryController } from './itinerary.controller';
import { ItineraryService } from './itinerary.service';

@Module({
  controllers: [ItineraryController],
  providers: [ItineraryService, AnthropicService],
})
export class ItineraryModule {}
