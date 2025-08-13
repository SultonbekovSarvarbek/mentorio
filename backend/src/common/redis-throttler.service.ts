import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

@Injectable()
export class RedisThrottlerService implements OnModuleDestroy {
  private redis: Redis | null = null;
  private rateLimitMap = new Map<string, { count: number; resetTime: number }>();

  constructor(private configService: ConfigService) {
    const redisUrl = this.configService.get<string>('REDIS_URL');
    if (redisUrl) {
      this.redis = new Redis(redisUrl, {
        maxRetriesPerRequest: 3,
        lazyConnect: true,
      });
      this.redis.on('error', (err) => {
        // logs removed
      });
    } else {
      // logs removed
    }
  }

  async checkLimit(key: string, limit: number, ttl: number): Promise<{ allowed: boolean; remaining: number; resetTime?: number }> {
    if (this.redis) {
      try {
        const current = await this.redis.incr(key);
        
        if (current === 1) {
          // First request, set expiration
          await this.redis.expire(key, ttl);
        }

        const remaining = Math.max(0, limit - current);
        const allowed = current <= limit;

        // Get TTL for reset time
        const ttlSeconds = await this.redis.ttl(key);
        const resetTime = ttlSeconds > 0 ? Date.now() + (ttlSeconds * 1000) : undefined;

        return { allowed, remaining, resetTime };
      } catch (error) {
        // logs removed
        return this.checkLimitInMemory(key, limit, ttl);
      }
    } else {
      return this.checkLimitInMemory(key, limit, ttl);
    }
  }

  private checkLimitInMemory(key: string, limit: number, ttl: number): { allowed: boolean; remaining: number; resetTime?: number } {
    const now = Date.now();
    const userLimit = this.rateLimitMap.get(key);
    const windowMs = ttl * 1000; // Convert seconds to milliseconds

    // logs removed

    if (!userLimit || now > userLimit.resetTime) {
      this.rateLimitMap.set(key, {
        count: 1,
        resetTime: now + windowMs,
      });
      // logs removed
      return { allowed: true, remaining: limit - 1, resetTime: now + windowMs };
    }

    if (userLimit.count >= limit) {
      // logs removed
      return { allowed: false, remaining: 0, resetTime: userLimit.resetTime };
    }

    userLimit.count++;
    const remaining = limit - userLimit.count;
    // logs removed
    return { allowed: true, remaining, resetTime: userLimit.resetTime };
  }

  async getRemainingRequests(key: string, limit: number): Promise<number> {
    if (this.redis) {
      try {
        const current = await this.redis.get(key);
        const used = current ? parseInt(current, 10) : 0;
        return Math.max(0, limit - used);
      } catch (error) {
        // logs removed
        return this.getRemainingInMemory(key, limit);
      }
    } else {
      return this.getRemainingInMemory(key, limit);
    }
  }

  private getRemainingInMemory(key: string, limit: number): number {
    const userLimit = this.rateLimitMap.get(key);
    if (!userLimit || Date.now() > userLimit.resetTime) {
      return limit;
    }
    return Math.max(0, limit - userLimit.count);
  }

  async onModuleDestroy() {
    if (this.redis && this.redis.status === 'ready') {
      await this.redis.quit();
    }
  }
}
