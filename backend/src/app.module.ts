import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ChatModule } from './chat/chat.module';
import { CheckoutModule } from './checkout/checkout.module';
import { GuestIdMiddleware } from './common/guest-id.middleware';
import { RedisThrottlerService } from './common/redis-throttler.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ChatModule,
    CheckoutModule,
  ],
  controllers: [AppController],
  providers: [AppService, RedisThrottlerService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(GuestIdMiddleware).forRoutes('*');
  }
}
