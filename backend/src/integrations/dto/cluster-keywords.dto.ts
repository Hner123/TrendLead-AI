import { IsArray, IsString } from 'class-validator';

export class ClusterKeywordsDto {
  @IsArray()
  @IsString({ each: true })
  keywords!: string[];
}

