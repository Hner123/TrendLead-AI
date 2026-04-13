import { IsArray, IsString, MinLength } from 'class-validator';

export class CrmTestExportDto {
  @IsString()
  @MinLength(2)
  integration!: string;

  @IsArray()
  @IsString({ each: true })
  leadIds!: string[];
}

