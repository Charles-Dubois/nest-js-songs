import {
  Body,
  Controller,
  Delete,
  Get,
  HttpException,
  HttpStatus,
  Inject,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { SongsService } from './songs.service';
import { CreateSongDTO } from './dto/create-song-dto';
import type { Connection } from 'src/common/constants/connection';

@Controller('songs')
export class SongsController {
  constructor(
    private songService: SongsService,
    @Inject('CONNECTION')
    private connection: Connection,
  ) {
    console.log(`this is connection string : ${this.connection.CONNECTION_STRING}` )
  }
  @Get()
  findAll() {
    try {
      return this.songService.findAll();
    } catch (error) {
      console.log('findAll error', error);
      throw new HttpException(
        'server error',
        HttpStatus.INTERNAL_SERVER_ERROR,
        { cause: error },
      );
    }
  }

  @Get(':id')
  findOne(
    @Param(
      'id',
      new ParseIntPipe({ errorHttpStatusCode: HttpStatus.NOT_ACCEPTABLE }),
    )
    id: number,
  ) {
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
