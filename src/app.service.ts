import { Inject, Injectable } from '@nestjs/common';
import { DevConfigService } from './common/providers/DevConfigServices';

@Injectable()
export class AppService {
  constructor(
    private devConfigService: DevConfigService,
    @Inject('CONFIG')
    private config: { port: string },
  ) {}
  getHello(): string {
    return `Learning nest JS port : ${this.devConfigService.getDBHOST()}
    ${this.config.port}`;
  }
}
