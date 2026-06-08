import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ItineraryModule } from './itinerary/itinerary.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), ItineraryModule],
})
export class AppModule {}
