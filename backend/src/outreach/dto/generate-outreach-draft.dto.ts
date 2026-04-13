import { IsOptional, IsString } from 'class-validator';

export class GenerateOutreachDraftDto {
  @IsOptional()
  @IsString()
  tone?: string;

  @IsOptional()
  @IsString()
  channel?: string;
}

