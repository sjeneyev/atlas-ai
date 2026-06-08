import {
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

class PrefsDto {
  @IsString()
  whosComing!: string;

  @IsInt()
  @Min(1)
  @Max(12)
  count!: number;

  @IsArray()
  @IsString({ each: true })
  interests!: string[];
}

export class GenerateDto {
  @IsString()
  @MinLength(1)
  destination!: string;

  @IsString()
  arrive!: string;

  @IsString()
  depart!: string;

  @IsOptional()
  @IsString()
  dream?: string;

  @ValidateNested()
  @Type(() => PrefsDto)
  prefs!: PrefsDto;
}
