import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
  ParseIntPipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import * as path from 'path';
import * as fs from 'fs';
import { VisitorsService } from './visitors.service';
import { CreateVisitorDto } from './dto/create-visitor.dto';
import { UpdateVisitorDto } from './dto/update-visitor.dto';

function filenameWithTimestamp(file: Express.Multer.File) {
  const unique = Date.now() + '-' + Math.round(Math.random() * 1e6);
  const ext = path.extname(file.originalname || '') || '.jpg';
  return `${unique}${ext}`;
}

function ensureDir(p: string) {
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
}

const UPLOAD_DIR = path.join(process.cwd(), process.env.UPLOAD_DIR || 'uploads');

@Controller('visitors')
export class VisitorsController {
  constructor(private readonly service: VisitorsService) {}

  @Get()
  all() {
    return this.service.list();
  }

  @Post()
  @UseInterceptors(
    FileInterceptor('photo', {
      storage: diskStorage({
        destination: (_req, _file, cb) => {
          ensureDir(UPLOAD_DIR);
          cb(null, UPLOAD_DIR);
        },
        filename: (_req, file, cb) => cb(null, filenameWithTimestamp(file)),
      }),
      limits: { fileSize: 5 * 1024 * 1024 },
      fileFilter: (_req, file, cb) => {
        // accept images only
        if (/^image\/(jpe?g|png|webp|gif)$/i.test(file.mimetype)) return cb(null, true);
        cb(new BadRequestException('Only image files are allowed'), false);
      },
    }),
  )
  async create(@Body() body: CreateVisitorDto, @UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('Photo is required');
    const imageUrl = `/uploads/${file.filename}`; // served statically (see main.ts note)
    return this.service.create({ ...body, imageUrl });
  }

@Patch(':id')
update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateVisitorDto) {
  return this.service.updateStatus(id, dto);
}
}
