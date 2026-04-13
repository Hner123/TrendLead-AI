import { IsObject, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateProjectDto {
  @IsString()
  @MinLength(2)
  name!: string;

  @IsOptional()
  @IsString()
  targetNiche?: string;

  @IsOptional()
  @IsObject()
  targetGeo?: Record<string, string>;
}

