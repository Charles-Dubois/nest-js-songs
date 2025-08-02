import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { SongsService } from './songs.service';
import { CreateSongDTO } from './dto/create-song-dto';

@Controller('songs')
export class SongsController {
  constructor(private songService: SongsService) {}
  @Get()
  findAll() {
    return this.songService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return `fetch song by id ${id}`;
  }

  @Put(':id')
  update(@Param('id') id: string) {
    return `update song by id ${id}`;
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return `remove song by id ${id}`;
  }

  @Post()
  create(@Body() createSongDTO: CreateSongDTO) {
    return this.songService.create(createSongDTO);
  }
}
