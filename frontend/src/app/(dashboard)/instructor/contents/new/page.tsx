'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCreateCourse } from '@/lib/hooks/useContent';
import { useAuthStore } from '@/lib/store/useAuthStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Loader2, Save } from 'lucide-react';
import Link from 'next/link';

export default function CreateCoursePage() {
    const router = useRouter();
    const { user } = useAuthStore();
    const { mutate: createCourse, isPending } = useCreateCourse();

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        thumbnail_url: '',
        price: 0,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.title) return;

        createCourse({
            ...formData,
            instructor_id: user?.id,
            // For MVP, we can mock an org id if needed, or leave it empty so backend sets default
        }, {
            onSuccess: () => {
                router.push('/instructor/contents');
            },
            onError: (err) => {
                console.error('Kurs oluşturulurken hata:', err);
            }
        });
    };

    return (
        <div className="space-y-6 max-w-3xl mx-auto">
            <div className="flex items-center gap-4">
                <Button variant="outline" size="icon" asChild>
                    <Link href="/instructor/contents">
                        <ArrowLeft className="w-4 h-4" />
                    </Link>
                </Button>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Yeni Kurs Oluştur</h1>
                    <p className="text-muted-foreground mt-1">
                        Öğrencilerinize sunacağınız eğitim içeriğinin temel bilgilerini girin.
                    </p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Genel Bilgiler</CardTitle>
                    <CardDescription>
                        Kursunuzun adı, açıklaması ve kapak görseli öğrencilerin satın alma kararını doğrudan etkiler.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="title">Kurs Başlığı <span className="text-red-500">*</span></Label>
                            <Input
                                id="title"
                                placeholder="Örn: Sıfırdan İleri Seviye Python Programlama"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Kurs Açıklaması</Label>
                            <Textarea
                                id="description"
                                placeholder="Öğrenciler bu kursta neler öğrenecek? Hedef kitle kimdir?"
                                rows={5}
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="price">Fiyat (TRY)</Label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2.5 text-slate-500">₺</span>
                                    <Input
                                        id="price"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        className="pl-8"
                                        placeholder="250.00"
                                        value={formData.price}
                                        onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="thumbnail_url">Kapak Görseli (URL)</Label>
                                <Input
                                    id="thumbnail_url"
                                    placeholder="https://gorsel.com/ornek.jpg"
                                    value={formData.thumbnail_url}
                                    onChange={(e) => setFormData({ ...formData, thumbnail_url: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="pt-4 flex justify-end gap-4 border-t">
                            <Button type="button" variant="outline" asChild>
                                <Link href="/instructor/contents">İptal</Link>
                            </Button>
                            <Button type="submit" disabled={isPending || !formData.title}>
                                {isPending ? (
                                    <>
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                        Kaydediliyor...
                                    </>
                                ) : (
                                    <>
                                        <Save className="w-4 h-4 mr-2" />
                                        Kaydet ve Devam Et
                                    </>
                                )}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
