import { Controller, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { FilesService } from './files.service';

const fileUploadInterceptor = FileInterceptor('file', {
  // Keep uploads in memory for the scaffold so no file persistence is introduced.
  storage: memoryStorage()
});

@Controller('files')
export class FilesController {
  constructor(private readonly filesService: FilesService) {}

  @Post('analyze')
  @UseInterceptors(fileUploadInterceptor)
  analyze(@UploadedFile() file: Express.Multer.File) {
    return this.filesService.analyze(file);
  }

  @Post('sanitize')
  @UseInterceptors(fileUploadInterceptor)
  sanitize(@UploadedFile() file: Express.Multer.File) {
    return this.filesService.sanitize(file);
  }
}
