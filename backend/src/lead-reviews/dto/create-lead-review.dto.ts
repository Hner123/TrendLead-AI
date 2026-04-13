import {
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { ReviewDecision } from '@prisma/client';

export class CreateLeadReviewDto {
  @IsEnum(ReviewDecision)
  decision!: ReviewDecision;

  @IsOptional()
  @IsString()
  @MinLength(2)
  reason?: string;

  @IsOptional()
  @IsString()
  idealChannel?: string;

  @IsOptional()
  @IsString()
  outreachAngle?: string;

  @IsOptional()
  @IsString()
  painPointGuess?: string;

  @IsOptional()
  @IsString()
  offerFit?: string;

  @IsOptional()
  @IsString()
  urgencyLevel?: string;

  @IsOptional()
  @IsString()
  @MaxLength(3000)
  notes?: string;
}

