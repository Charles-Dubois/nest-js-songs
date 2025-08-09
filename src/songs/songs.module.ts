import { Module } from '@nestjs/common';
import { SongsController } from './songs.controller';
import { SongsService } from './songs.service';
import { connection } from 'src/common/constants/connection';

const mockSongsService = {
  findAll() {
    return [
      {
        id: 1,
        title: 'Lasting lover',
        artists: ['sigla'],
      },
    ];
  },
};
@Module({
  controllers: [SongsController],
  providers: [
    //* Standard provider
    // SongsService,

    //* Class providers
    // {
    //   provide: SongsService,
    //   useClass: SongsService,
    // },

    //* Value providers
    {
      provide: SongsService,
      useValue: mockSongsService,
    },
    //* Non Class providers
    {
      provide: 'CONNECTION',
      useValue: connection,
    },
  ],
})
export class SongsModule {}
