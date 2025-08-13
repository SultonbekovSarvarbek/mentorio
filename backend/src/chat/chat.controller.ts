import { Controller, Post, Body, Req } from '@nestjs/common';
import type { Request } from 'express';
import { ChatService } from './chat.service';
import { ChatMessageDto, ChatResponseDto } from '../common/dto/chat.dto';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  async chat(
    @Body() chatData: ChatMessageDto,
    @Req() req: Request
  ): Promise<ChatResponseDto> {
    // Get guest_id from cookie (set by middleware)
    const guestId = req.cookies?.guest_id || 'unknown';
    return this.chatService.chat(chatData, guestId);
  }
}
