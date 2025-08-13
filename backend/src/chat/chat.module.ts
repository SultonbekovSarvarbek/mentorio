import { Module } from '@nestjs/common';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';
import { RedisThrottlerService } from '../common/redis-throttler.service';

@Module({
  controllers: [ChatController],
  providers: [ChatService, RedisThrottlerService],
})
export class ChatModule {}
