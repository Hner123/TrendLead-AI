import { IsArray, IsString } from 'class-validator';

export class RunEnrichmentDto {
  @IsArray()
  @IsString({ each: true })
  jobTypes!: string[];
}

