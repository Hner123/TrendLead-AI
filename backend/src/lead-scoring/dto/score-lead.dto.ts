import { IsOptional, IsString } from 'class-validator';

export class ScoreLeadDto {
  @IsOptional()
  @IsString()
  modelVersion?: string;
}

