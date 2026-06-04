export class SanitizeFileResponseDto {
  filename!: string;
  backend!: 'nest';
  sanitized!: boolean;
  removed!: string[];
  notRemoved!: string[];
}
