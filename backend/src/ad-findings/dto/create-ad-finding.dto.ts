import {
  IsArray,
  IsOptional,
  IsString,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

class AdFindingItemDto {
  @IsOptional()
  @IsString()
  sourceRef?: string;

  @IsString()
  @MinLength(2)
  pageName!: string;

  @IsOptional()
  @IsString()
  adCopy?: string;

  @IsOptional()
  @IsString()
  ctaText?: string;

  @IsOptional()
  @IsString()
  landingUrl?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  platforms?: string[];

  @IsOptional()
  @IsString()
  adStatus?: string;

  @IsOptional()
  @IsString()
  country?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  creativeThemes?: string[];

  @IsString()
  collectedMethod!: string;
}

export class CreateAdFindingsBulkDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AdFindingItemDto)
  items!: AdFindingItemDto[];
}

