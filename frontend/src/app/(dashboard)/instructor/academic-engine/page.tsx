'use client';

import { useState } from 'react';
import { useProcessBookImage } from '@/lib/hooks/useAi';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, UploadCloud, FileText, Video, Share2, BookOpen } from 'lucide-react';

// ... orijinal page.tsx'teki tüm kod (interface + AcademicEnginePage fonksiyonu) aynen buraya

interface AcademicContentOutput {
  ocr_text: string;
  video_script: string;
  social_media_post: string;
  academic_reference: string;
  quiz: any;
}

export default function AcademicEnginePage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [result, setResult] = useState<any | null>(null);
  const { mutate: processImage, isPending, error } = useProcessBookImage();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setSelectedImage(reader.result as string);

        // Auto trigger processing
        processImage(base64String, {
          onSuccess: (data) => setResult(data)
        });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-5xl">
      <div className="mb-8 border-b pb-4">
        <h1 className="text-3xl font-bold tracking-tight text-primary flex items-center gap-2">
          <BookOpen className="h-8 w-8" />
          Akademik İçerik Üretim Motoru
        </h1>
        <p className="text-muted-foreground mt-2">
          Kitap veya not fotoğrafınızı yükleyin, yapay zeka sizin için okuyup video senaryosuna, sosyal medya postuna ve quize dönüştürsün.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">

        {/* Upload Column */}
        <div className="md:col-span-1 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Kaynak Yükle</CardTitle>
              <CardDescription>Desteklenen formatlar: JPG, PNG</CardDescription>
            </CardHeader>
            <CardContent>
              <label
                className={`flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-slate-50 hover:bg-slate-100 ${isPending ? 'opacity-50 pointer-events-none' : ''}`}
              >
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  {isPending ? (
                    <Loader2 className="w-10 h-10 text-primary animate-spin mb-3" />
                  ) : (
                    <UploadCloud className="w-10 h-10 text-muted-foreground mb-3" />
                  )}
                  <p className="mb-2 text-sm text-muted-foreground">
                    <span className="font-semibold">{isPending ? 'Yapay Zeka Okuyor...' : 'Tıkla ve Fotoğraf Seç'}</span>
                  </p>
                </div>
                <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} disabled={isPending} />
              </label>

              {selectedImage && (
                <div className="mt-4 rounded-md overflow-hidden border">
                  <img src={selectedImage} alt="Preview" className="w-full h-auto object-cover" />
                </div>
              )}

              {error && (
                <div className="mt-4 text-sm text-destructive font-medium p-3 bg-destructive/10 rounded-md">
                  İşlem sırasında bir hata oluştu. Lütfen tekrar deneyin.
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Results Column */}
        <div className="md:col-span-2 space-y-6">
          {result ? (
            <>
              {/* OCR Text */}
              <Card>
                <CardHeader className="pb-3 border-b">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <FileText className="w-5 h-5 text-blue-500" /> Okunan Metin (OCR)
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4 text-sm whitespace-pre-wrap leading-relaxed">
                  {result.ocr_text}
                </CardContent>
              </Card>

              {/* Video Script */}
              <Card>
                <CardHeader className="pb-3 border-b bg-primary/5">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Video className="w-5 h-5 text-primary" /> 1 Dakikalık Video Senaryosu
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4 text-sm whitespace-pre-wrap leading-relaxed">
                  {result.video_script}
                </CardContent>
              </Card>

              {/* Post & Ref Grid */}
              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-3 border-b">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Share2 className="w-4 h-4 text-pink-500" /> Sosyal Medya
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-4 text-sm whitespace-pre-wrap">
                    {result.social_media_post}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3 border-b">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <BookOpen className="w-4 h-4 text-green-600" /> Akademik Referans
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-4 text-sm italic">
                    {result.academic_reference}
                  </CardContent>
                </Card>
              </div>

              {/* Quiz Generation */}
              <Card className="border-orange-200">
                <CardHeader className="pb-3 border-b bg-orange-50">
                  <CardTitle className="flex items-center gap-2 text-lg text-orange-700">
                    Oluşturulan Quiz
                  </CardTitle>
                  <CardDescription>{result.quiz?.title}</CardDescription>
                </CardHeader>
                <CardContent className="pt-4 space-y-4">
                  {result.quiz?.questions?.map((q: any, idx: number) => (
                    <div key={idx} className="bg-slate-50 p-3 rounded border">
                      <p className="font-medium text-sm mb-2">{idx + 1}. {q.questionText}</p>
                      <ul className="text-sm space-y-1">
                        {q.options.map((opt: string, optIdx: number) => (
                          <li key={optIdx} className={`pl-2 border-l-2 ${optIdx === q.correctOptionIndex ? 'border-green-500 font-medium text-green-700' : 'border-transparent text-muted-foreground'}`}>
                            {['A', 'B', 'C', 'D'][optIdx]}) {opt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </CardContent>
              </Card>

            </>
          ) : (
            <div className="h-full min-h-[400px] border-2 border-dashed rounded-xl flex items-center justify-center bg-slate-50 opacity-70">
              <div className="text-center text-muted-foreground">
                <UploadCloud className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p>Sonuçları görmek için sol taraftan bir döküman yükleyin.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
