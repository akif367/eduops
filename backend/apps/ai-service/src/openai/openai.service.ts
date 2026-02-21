import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';

@Injectable()
export class OpenAIService {
    private readonly openai: OpenAI;
    private readonly logger = new Logger(OpenAIService.name);

    constructor(private readonly configService: ConfigService) {
        this.openai = new OpenAI({
            apiKey: this.configService.get<string>('OPENAI_API_KEY'),
        });
    }

    /**
     * Generates a summary for a given text.
     */
    async generateSummary(text: string): Promise<string> {
        try {
            this.logger.log('Generating summary via OpenAI...');
            const response = await this.openai.chat.completions.create({
                model: 'gpt-4o',
                messages: [
                    {
                        role: 'system',
                        content:
                            'Sen eğitim içeriklerini özetleyen uzman bir asistansın. Verilen metnin en önemli noktalarını çıkararak yapılandırılmış, Markdown formatında bir özet hazırla.',
                    },
                    {
                        role: 'user',
                        content: text,
                    },
                ],
                temperature: 0.3,
            });

            return response.choices[0]?.message?.content || '';
        } catch (error) {
            this.logger.error('Error generating summary', error);
            throw error;
        }
    }

    /**
     * Generates a quiz based on provided content.
     */
    async generateQuiz(content: string, questionCount: number = 5): Promise<any> {
        try {
            this.logger.log(`Generating a ${questionCount}-question quiz...`);
            const response = await this.openai.chat.completions.create({
                model: 'gpt-4o',
                response_format: { type: 'json_object' },
                messages: [
                    {
                        role: 'system',
                        content: `Sen bir ölçme ve değerlendirme uzmanısın. Verilen içerikten ${questionCount} soruluk bir çoktan seçmeli quiz hazırla. Çıktı formatı kesinlikle aşağıdaki JSON yapısında olmalıdır:
            {
              "title": "Quiz Başlığı",
              "questions": [
                {
                  "questionText": "Soru metni",
                  "options": [
                    { "text": "Seçenek A", "isCorrect": true },
                    { "text": "Seçenek B", "isCorrect": false },
                    { "text": "Seçenek C", "isCorrect": false },
                    { "text": "Seçenek D", "isCorrect": false }
                  ],
                  "explanation": "Doğru cevabın açıklaması",
                  "difficulty": "medium"
                }
              ]
            }`,
                    },
                    {
                        role: 'user',
                        content: content,
                    },
                ],
                temperature: 0.2,
            });

            const resultText = response.choices[0]?.message?.content;
            return resultText ? JSON.parse(resultText) : null;
        } catch (error) {
            this.logger.error('Error generating quiz', error);
            throw error;
        }
    }
}
