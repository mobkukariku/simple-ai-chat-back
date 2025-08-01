import {
  Body,
  Controller,
  Post,
  UseFilters,
  UseInterceptors,
} from '@nestjs/common';
import { ChatService } from './chat.service';
import { ChatRequestDto } from './dto/chat-request.dto';
import { ChatResponseDto } from './dto/chat-response.dto';
import { TransformInterceptor } from '../common/interceptors/transform.interceptor';
import { HttpExceptionFilter } from '../common/interceptors/http-exception.filter';

@Controller('chat')
@UseFilters(HttpExceptionFilter)
@UseInterceptors(TransformInterceptor)
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  async getChatResponse(
    @Body() chatRequestDto: ChatRequestDto,
  ): Promise<ChatResponseDto> {
    return this.chatService.getChatResponse(chatRequestDto);
  }
}
