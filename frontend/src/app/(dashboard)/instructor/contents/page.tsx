import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle, MoreVertical, Edit, BookOpen, Clock, Users } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

export default function InstructorContentsPage() {
    // Mock data for MVP
    const courses = [
        {
            id: '1',
            title: 'İleri Seviye Sistem Tasarımı',
            status: 'published',
            students: 124,
            modules: 8,
            duration: '12s 45dk',
            thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=640&auto=format&fit=crop'
        },
        {
            id: '2',
            title: 'React ve Next.js ile Modern Web',
            status: 'draft',
            students: 0,
            modules: 4,
            duration: '4s 20dk',
            thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=640&auto=format&fit=crop'
        }
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">İçeriklerim</h1>
                    <p className="text-muted-foreground mt-2">
                        Yayındaki ve taslak halindeki tüm eğitimlerinizi buradan yönetebilirsiniz.
                    </p>
                </div>
                <Button asChild>
                    <Link href="/instructor/contents/new" className="flex items-center gap-2">
                        <PlusCircle className="w-4 h-4" />
                        Yeni Kurs Oluştur
                    </Link>
                </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {courses.map((course) => (
                    <Card key={course.id} className="overflow-hidden flex flex-col hover:border-primary/50 transition-colors">
                        <div className="aspect-video w-full overflow-hidden bg-slate-100 relative">
                            <img
                                src={course.thumbnail}
                                alt={course.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute top-3 right-3">
                                <Badge variant={course.status === 'published' ? 'default' : 'secondary'}>
                                    {course.status === 'published' ? 'Yayında' : 'Taslak'}
                                </Badge>
                            </div>
                        </div>
                        <CardHeader className="pb-3 flex-1">
                            <CardTitle className="line-clamp-2 text-lg leading-tight">{course.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="pb-4 border-b">
                            <div className="grid grid-cols-2 gap-y-2 text-sm text-muted-foreground">
                                <div className="flex items-center gap-2">
                                    <Users className="w-4 h-4" />
                                    <span>{course.students} Öğrenci</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <BookOpen className="w-4 h-4" />
                                    <span>{course.modules} Modül</span>
                                </div>
                                <div className="flex items-center gap-2 col-span-2">
                                    <Clock className="w-4 h-4" />
                                    <span>{course.duration} Toplam İçerik</span>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="pt-4 flex justify-between bg-slate-50/50">
                            <Button variant="outline" size="sm" className="w-[calc(100%-40px)] gap-2">
                                <Edit className="w-4 h-4" />
                                Düzenle
                            </Button>
                            <Button variant="ghost" size="icon" className="w-8 h-8">
                                <MoreVertical className="w-4 h-4" />
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}
