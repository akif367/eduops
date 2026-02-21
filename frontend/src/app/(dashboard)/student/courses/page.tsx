import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PlayCircle, Clock, BookOpen, Award } from 'lucide-react';
import Link from 'next/link';
import { Progress } from '@/components/ui/progress';

export default function StudentCoursesPage() {
    // Mock data for enrolled courses (from Scheduling Service & Content Service logic)
    const enrollments = [
        {
            id: 'e1',
            courseId: 'c1',
            title: 'İleri Seviye Sistem Tasarımı',
            progress: 45,
            totalModules: 8,
            completedModules: 3,
            duration: '12s 45dk',
            thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=640&auto=format&fit=crop',
            lastAccessed: 'Dün'
        },
        {
            id: 'e2',
            courseId: 'c2',
            title: 'Python ile Makine Öğrenmesi',
            progress: 100,
            totalModules: 12,
            completedModules: 12,
            duration: '18s 20dk',
            thumbnail: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=640&auto=format&fit=crop',
            lastAccessed: '1 Hafta Önce'
        },
        {
            id: 'e3',
            courseId: 'c3',
            title: 'Modern Web Geliştirme Temelleri',
            progress: 0,
            totalModules: 5,
            completedModules: 0,
            duration: '6s 10dk',
            thumbnail: 'https://images.unsplash.com/photo-1627398240411-8bb41d0bea47?q=80&w=640&auto=format&fit=crop',
            lastAccessed: 'Henüz Başlanmadı'
        }
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Eğitimlerim</h1>
                <p className="text-muted-foreground mt-2">
                    Kayıt olduğunuz tüm kurslara buradan ulaşabilir ve eğitiminize kaldığınız yerden devam edebilirsiniz.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {enrollments.map((enrollment) => (
                    <Card key={enrollment.id} className="overflow-hidden flex flex-col hover:border-primary/50 transition-colors">
                        <div className="aspect-video w-full overflow-hidden bg-slate-100 relative group">
                            <img
                                src={enrollment.thumbnail}
                                alt={enrollment.title}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <Button variant="secondary" className="rounded-full" asChild>
                                    <Link href={`/student/courses/${enrollment.courseId}`}>
                                        <PlayCircle className="w-5 h-5 mr-2" />
                                        {enrollment.progress === 0 ? 'Derse Başla' : enrollment.progress === 100 ? 'Tekrar İzle' : 'Devam Et'}
                                    </Link>
                                </Button>
                            </div>
                        </div>

                        <CardHeader className="pb-2 flex-1">
                            <CardTitle className="line-clamp-2 text-lg leading-tight group-hover:text-primary transition-colors">
                                <Link href={`/student/courses/${enrollment.courseId}`}>
                                    {enrollment.title}
                                </Link>
                            </CardTitle>
                        </CardHeader>

                        <CardContent className="pb-4">
                            <div className="space-y-3">
                                <div className="flex justify-between text-xs text-muted-foreground mb-1">
                                    <span>% {enrollment.progress} Tamamlandı</span>
                                    <span>{enrollment.completedModules} / {enrollment.totalModules} Modül</span>
                                </div>
                                <Progress value={enrollment.progress} className="h-2 w-full" />

                                <div className="grid grid-cols-2 gap-y-2 text-xs text-muted-foreground pt-2">
                                    <div className="flex items-center gap-1.5">
                                        <Clock className="w-3.5 h-3.5" />
                                        <span>Son izleme: {enrollment.lastAccessed}</span>
                                    </div>
                                    {enrollment.progress === 100 && (
                                        <div className="flex items-center gap-1.5 text-green-600 justify-end font-medium">
                                            <Award className="w-3.5 h-3.5" />
                                            <span>Sertifika Hazır</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
