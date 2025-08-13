import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class ChatMessageDto {
  @IsString()
  @IsNotEmpty()
  message: string;

  @IsString()
  @IsOptional()
  locale?: string;
}

export class ChatResponseDto {
  response: string;
  usage?: any;
  remaining_requests: number;
}
