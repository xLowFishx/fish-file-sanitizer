import { Injectable } from '@nestjs/common';
import { AnalyzeFileResponseDto } from './dto/analyze-file-response.dto';
import { SanitizeFileResponseDto } from './dto/sanitize-file-response.dto';

@Injectable()
export class FilesService {
  analyze(file?: Express.Multer.File): AnalyzeFileResponseDto {
    return {
      filename: file?.originalname ?? 'example.pdf',
      backend: 'nest',
      metadata: [
        {
          key: 'Author',
          value: 'Mock Author',
          removable: true
        },
        {
          key: 'File Inode Change Date/Time',
          value: 'Filesystem managed',
          removable: false
        }
      ]
    };
  }

  sanitize(file?: Express.Multer.File): SanitizeFileResponseDto {
    return {
      filename: file?.originalname ?? 'example.pdf',
      backend: 'nest',
      sanitized: true,
      removed: ['Author', 'Producer', 'CreationDate'],
      notRemoved: ['File Inode Change Date/Time']
    };
  }
}
