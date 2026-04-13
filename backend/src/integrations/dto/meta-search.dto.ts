import { IsOptional, IsString, MinLength } from 'class-validator';

export class MetaAdLibrarySearchDto {
  @IsString()
  @MinLength(2)
  keyword!: string;

  @IsOptional()
  @IsString()
  country?: string;
}

export class MetaPageSearchDto {
  @IsString()
  @MinLength(2)
  query!: string;
}

