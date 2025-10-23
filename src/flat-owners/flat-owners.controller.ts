// src/flat-owners/flat-owners.controller.ts
import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, Delete } from '@nestjs/common';
import { FlatOwnersService } from './flat-owners.service';
import { CreateFlatOwnerDto, UpdateFlatOwnerDto } from './flat-owners.dto';

@Controller('flat-owners')
export class FlatOwnersController {
  constructor(private readonly service: FlatOwnersService) {}

  @Get()
  list() {
    return this.service.findAll();
  }

  @Get(':id')
  get(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateFlatOwnerDto) {
    return this.service.create(dto);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateFlatOwnerDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
