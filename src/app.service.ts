import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth() {
    return {
      status: 'ok',
      service: 'online_course',
      timestamp: new Date().toISOString(),
    };
  }
}
