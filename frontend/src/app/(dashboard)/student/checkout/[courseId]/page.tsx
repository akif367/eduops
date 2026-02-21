'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useProcessPayment } from '@/lib/hooks/useFinance';
import { useAuthStore } from '@/lib/store/useAuthStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, CreditCard, Lock, Loader2, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

export default function CheckoutPage({ params }: { params: { courseId: string } }) {
    const router = useRouter();
    const { user } = useAuthStore();
    const { mutate: processPayment, isPending } = useProcessPayment();
    const [success, setSuccess] = useState(false);

    const [paymentMethod, setPaymentMethod] = useState('credit_card');

    // Hardcoded for demo - normally fetched via ContentService
    const courseDetails = {
        id: params.courseId,
        title: 'İleri Seviye Sistem Tasarımı',
        instructor: 'Ahmet Yılmaz',
        price: 349.99,
    };

    const handlePayment = (e: React.FormEvent) => {
        e.preventDefault();

        if (!user) {
            alert('Lütfen önce giriş yapın');
            return;
        }

        processPayment(
            {
                user_id: user.id,
                course_id: courseDetails.id,
                amount: courseDetails.price,
                payment_method: paymentMethod,
            },
            {
                onSuccess: () => {
                    setSuccess(true);
                    setTimeout(() => {
                        router.push('/student/courses');
                    }, 2000);
                },
                onError: (err) => {
                    console.error('Ödeme hatası:', err);
                    alert('Ödeme gerçekleştirilemedi. Lütfen tekrar deneyin.');
                },
            }
        );
    };

    if (success) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-10 h-10" />
                </div>
                <h1 className="text-3xl font-bold tracking-tight">Ödeme Başarılı!</h1>
                <p className="text-muted-foreground text-lg max-w-md">
                    {courseDetails.title} eğitimine kaydınız başarıyla tamamlandı. Öğrenim portalına yönlendiriliyorsunuz...
                </p>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex items-center gap-4">
                <Button variant="outline" size="icon" asChild>
                    <Link href="/student/courses">
                        <ArrowLeft className="w-4 h-4" />
                    </Link>
                </Button>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Güvenli Ödeme</h1>
                    <p className="text-muted-foreground mt-1">
                        Eğitime başlamak için ödeme işlemini tamamlayın.
                    </p>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Ödeme Bilgileri</CardTitle>
                            <CardDescription>Kart bilgileriniz SSL sertifikası ile şifrelenerek korunmaktadır.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handlePayment} id="checkout-form" className="space-y-6">

                                <div className="space-y-4">
                                    <RadioGroup defaultValue={paymentMethod} onValueChange={setPaymentMethod} className="flex flex-col space-y-1">
                                        <div className="flex items-center space-x-3 space-y-0 rounded-md border p-4 hover:bg-slate-50 cursor-pointer">
                                            <RadioGroupItem value="credit_card" id="cc" />
                                            <Label htmlFor="cc" className="flex-1 cursor-pointer flex items-center gap-2">
                                                <CreditCard className="w-4 h-4 text-primary" />
                                                Kredi / Banka Kartı
                                            </Label>
                                        </div>
                                        <div className="flex items-center space-x-3 space-y-0 rounded-md border p-4 hover:bg-slate-50 cursor-pointer opacity-70">
                                            <RadioGroupItem value="iyzico" id="iyzico" disabled />
                                            <Label htmlFor="iyzico" className="flex-1 cursor-pointer flex items-center gap-2">
                                                Iyzico ile Öde (Yakında)
                                            </Label>
                                        </div>
                                    </RadioGroup>
                                </div>

                                <div className="space-y-4 pt-4 border-t">
                                    <div className="space-y-2">
                                        <Label htmlFor="cardName">Kart Üzerindeki İsim</Label>
                                        <Input id="cardName" placeholder="Örn: Ali Yılmaz" required />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="cardNumber">Kart Numarası</Label>
                                        <Input id="cardNumber" placeholder="0000 0000 0000 0000" maxLength={19} required />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="expiry">Son Kullanma Tarihi</Label>
                                            <Input id="expiry" placeholder="AA/YY" maxLength={5} required />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="cvv">CVV</Label>
                                            <Input id="cvv" placeholder="123" maxLength={4} type="password" required />
                                        </div>
                                    </div>
                                </div>

                            </form>
                        </CardContent>
                    </Card>
                </div>

                {/* Order Summary Sidebar */}
                <div className="md:col-span-1">
                    <Card className="bg-slate-50 border-primary/20">
                        <CardHeader>
                            <CardTitle className="text-lg">Sipariş Özeti</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <p className="font-medium text-sm leading-tight">{courseDetails.title}</p>
                                <p className="text-muted-foreground text-xs mt-1">Eğitmen: {courseDetails.instructor}</p>
                            </div>
                            <div className="flex justify-between border-t pt-4">
                                <span className="text-muted-foreground">Ara Toplam</span>
                                <span>₺{courseDetails.price}</span>
                            </div>
                            <div className="flex justify-between border-t border-b py-4">
                                <span className="font-bold">Toplam</span>
                                <span className="font-bold text-xl text-primary">₺{courseDetails.price}</span>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button type="submit" form="checkout-form" className="w-full text-lg h-12" disabled={isPending}>
                                {isPending ? (
                                    <>
                                        <Loader2 className="w-5 h-5 mr-2 animate-spin" /> İşleniyor...
                                    </>
                                ) : (
                                    <>
                                        <Lock className="w-4 h-4 mr-2" /> ₺{courseDetails.price} Öde
                                    </>
                                )}
                            </Button>
                        </CardFooter>
                    </Card>
                    <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                        <Lock className="w-3 h-3" />
                        <span>256-bit SSL Güvenli Ödeme</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
