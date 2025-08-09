import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SongsModule } from './songs/songs.module';
import { LoggerMiddleware } from './common/middleware/logger/logger.middleware';
import { SongsController } from './songs/songs.controller';
import { DevConfigService } from './common/providers/DevConfigServices';

const devConfig = { port: 3000 };
const proConfig = { port: 400 };

@Module({
  imports: [SongsModule],
  controllers: [AppController],
  providers: [
    AppService,
    //* Class provider
    {
      provide: DevConfigService,
      useClass: DevConfigService,
    },
    //* Non service provider
    {
      provide: 'CONFIG',
      useFactory: () => {
        return process.env.NODE_END === 'development' ? devConfig : proConfig;
      },
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes({ path: 'songs', method: RequestMethod.POST });

    consumer.apply(LoggerMiddleware).forRoutes(SongsController);
  }
}
