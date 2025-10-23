import { Body, Controller, Post } from '@nestjs/common';
import { PushService } from './push.service';

@Controller('push-subscribe')
export class PushController {
  constructor(private readonly push: PushService) {}

  @Post()
  subscribe(@Body() body: any) {
    return this.push.addSubscription(body);
  }
}
