import { Injectable } from '@nestjs/common';

@Injectable()
export class SongsService {
  private readonly songs: any[] = [];

  create(song: any) {
    this.songs.push(song);
    return this.songs;
  }

  findAll() {
    throw new Error('Error in DB')
    return this.songs;
  }
}
