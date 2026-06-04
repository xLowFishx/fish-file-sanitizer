import { MetadataItemDto } from './metadata-item.dto';

export class AnalyzeFileResponseDto {
  filename!: string;
  backend!: 'nest';
  metadata!: MetadataItemDto[];
}
