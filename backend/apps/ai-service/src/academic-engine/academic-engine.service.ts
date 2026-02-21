import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';

export interface AcademicContentOutput {
    ocr_text: string;
    video_script: string;
    social_media_post: string;
    academic_reference: string;
    quiz: any;
}

@Injectable()
export class AcademicEngineService {
    private readonly openai: OpenAI;
    private readonly logger = new Logger(AcademicEngineService.name);

    constructor(private readonly configService: ConfigService) {
        this.openai = new OpenAI({
            apiKey: this.configService.get<string>('OPENAI_API_KEY'),
        });
    }

    /**
     * Processes an uploaded book page image and generates the complete suite of academic content.
     * This is the flagship feature for EduOps.
     * 
     * @param base64Image The image containing book/document text encoded in base64
     * @returns Complete AcademicContentOutput object
     */
    async processBookImage(base64Image: string): Promise<AcademicContentOutput> {
        try {
            this.logger.log('Starting Academic Engine Vision Processing...');

            const response = await this.openai.chat.completions.create({
                model: 'gpt-4o', // GPT-4o has native vision capabilities
                response_format: { type: 'json_object' },
                messages: [
                    {
                        role: 'system',
                        content: `Sen üst düzey bir "Akademik İçerik Üretim Motoru" (Academic Engine) asistanısın. Görevin, sana verilen kitap veya defter fotoğrafını okumak (OCR) ve bundan kapsamlı eğitim içerikleri üretmek. 
            Çıktın kesinlikle aşağıdaki JSON formatında olmalıdır:
            {
              "ocr_text": "Fotoğraftan okunan temiz, düzeltilmiş tam metin (Eğer Arapça/Osmanlıca ise Türkçe transkripsiyonu ile).",
              "video_script": "Bu metni anlatan 1 dakikalık ilgi çekici, akıcı bir video sunum/ders senaryosu (Giriş, Gelişme, Kapanış formatında).",
              "social_media_post": "Bu konuyu ilgi çekici bir şekilde anlatan, emoji ve hashtag içeren Instagram/LinkedIn post metni.",
              "academic_reference": "Okunan sayfanın/metnin (eğer kitap adı görünüyorsa) tahmini APA veya MLA formatındaki akademik referansı. Görünmüyorsa konuyla ilgili jenerik bir kaynakça önermesi.",
              "quiz": {
                 "title": "Metinle ilgili kısa sınav",
                 "questions": [
                    { "questionText": "Soru 1", "options": ["A", "B", "C", "D"], "correctOptionIndex": 0 }
                 ]
              }
            }`,
                    },
                    {
                        role: 'user',
                        content: [
                            { type: 'text', text: 'Bu sayfanın görüntüsünü analiz et ve istenilen JSON formatında çıktı üret.' },
                            {
                                type: 'image_url',
                                image_url: {
                                    url: `data:image/jpeg;base64,${base64Image}`,
                                    detail: 'high',
                                },
                            },
                        ],
                    },
                ],
                temperature: 0.2, // Keep it deterministic for OCR and academic tasks
            });

            const resultText = response.choices[0]?.message?.content;

            if (!resultText) {
                throw new Error('OpenAI returned an empty response.');
            }

            const parsedResult: AcademicContentOutput = JSON.parse(resultText);
            this.logger.log('Academic Engine Vision Processing completed successfully.');

            return parsedResult;

        } catch (error) {
            this.logger.error('Error in Academic Engine processing', error);
            throw error;
        }
    }
}
