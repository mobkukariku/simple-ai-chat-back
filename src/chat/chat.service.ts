import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ChatRequestDto } from './dto/chat-request.dto';
import { ChatResponseDto } from './dto/chat-response.dto';
import OpenAI from 'openai';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class ChatService {
  private openai: OpenAI;

  constructor(private configService: ConfigService) {
    this.openai = new OpenAI({
      apiKey: this.configService.get<string>('OPENAI_API_KEY'),
    });
  }

  async getChatResponse(
    chatRequestDto: ChatRequestDto,
  ): Promise<ChatResponseDto> {
    try {
      const requestId: string = uuidv4();

      const completion = await this.openai.chat.completions.create({
        messages: [
          {
            role: 'user',
            content: chatRequestDto.message,
          },
        ],
        model: 'gpt-3.5-turbo',
      });

      const response =
        completion.choices[0]?.message?.content ?? 'No response from AI';

      return new ChatResponseDto({
        id: requestId,
        text: response,
      });
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error occurred';
      throw new Error(`Failed to get response from ChatGPT: ${errorMessage}`);
    }
  }
}
