import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import { ChatMessageDto, ChatResponseDto } from '../common/dto/chat.dto';
import { RedisThrottlerService } from '../common/redis-throttler.service';
import { MENTOR_SYSTEM_PROMPT } from '../common/prompts';



@Injectable()
export class ChatService {
  private openai: OpenAI | null = null;
  private hasValidKey: boolean = false;



  constructor(
    private configService: ConfigService,
    private throttler: RedisThrottlerService
  ) {
    const apiKey = this.configService.get<string>('OPENAI_API_KEY');
    this.hasValidKey = !!(apiKey && apiKey !== 'your_openai_api_key_here');
    
    if (!this.hasValidKey) {
      // no-op
    } else {
      this.openai = new OpenAI({ apiKey });
    }
  }

  private async checkGuestLimit(guestId: string): Promise<{ allowed: boolean; remaining: number }> {
    const limit = 5; // 5 requests per day for guests
    const ttl = 24 * 60 * 60; // 24 hours in seconds

    const key = `guest_limit:${guestId}`;
    const result = await this.throttler.checkLimit(key, limit, ttl);
    
    return {
      allowed: result.allowed,
      remaining: result.remaining
    };
  }



  private async callOpenAIWithRetries(message: string, locale?: string): Promise<string> {
    // Require real API key; if missing, return a clear error
    if (!this.hasValidKey || !this.openai) {
      throw new HttpException(
        {
          message: 'AI not configured',
          detail: 'OPENAI_API_KEY is not set on the server. Please configure it and restart.',
        },
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
    const maxRetries = 5;
    let lastError: any;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        // no-op

        // Use chat completions API (most reliable)
        const completion = await this.openai.chat.completions.create({
          model: "gpt-4o-mini",
          temperature: 0.2,
          frequency_penalty: 0.3,
          messages: [
            {
              role: "system",
              content: MENTOR_SYSTEM_PROMPT
            },
            {
              role: "user",
              content: message
            }
          ],
          max_tokens: 500,
        });

        const response = completion.choices[0]?.message?.content;
        if (response) {
          // no-op
          return response;
        }

        throw new Error('No response from OpenAI');

      } catch (error: any) {
        lastError = error;
        const status = error?.status ?? error?.cause?.status;
        
        // Retry only on temporary errors
        const retriableStatuses = [408, 409, 425, 429, 500, 502, 503, 504];
        const isRetriable = retriableStatuses.includes(status);
        
        if (!isRetriable || attempt === maxRetries) {
          break;
        }

        // Exponential backoff with jitter
        const baseDelay = 300; // ms
        const delay = Math.min(5000, baseDelay * Math.pow(2, attempt - 1)) + Math.random() * 200;
        
        // no-op
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }

    // All retries exhausted
    throw new HttpException(
      {
        message: 'Upstream error',
        detail: lastError?.message ?? 'Unknown OpenAI error',
        hint: 'Try again later'
      },
      HttpStatus.BAD_GATEWAY
    );
  }

  async chat(chatData: ChatMessageDto, guestId: string): Promise<ChatResponseDto> {
    const { message, locale } = chatData;

    if (!message?.trim()) {
      throw new HttpException('Empty message', HttpStatus.BAD_REQUEST);
    }

    // Check guest rate limit
    const limitCheck = await this.checkGuestLimit(guestId);
    if (!limitCheck.allowed) {
      throw new HttpException(
        {
          message: 'Free limit reached',
          detail: 'У вас 5 бесплатных сообщений в день. Лимит исчерпан — зарегистрируйтесь, чтобы продолжить.',
          remaining: 0
        },
        HttpStatus.TOO_MANY_REQUESTS
      );
    }

    try {
      const response = await this.callOpenAIWithRetries(message, locale);

      return {
        response,
        remaining_requests: limitCheck.remaining
      };

    } catch (error) {
      // no-op
      
      if (error instanceof HttpException) {
        throw error;
      }
      
      throw new HttpException(
        'Failed to process chat request',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }
}
