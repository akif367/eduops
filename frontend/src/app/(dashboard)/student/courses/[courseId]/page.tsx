'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ArrowLeft, PlayCircle, CheckCircle2, FileText, CheckCircle, Clock } from 'lucide-react';
import Link from 'next/link';

export default function CourseViewerPage({ params }: { params: { courseId: string } }) {
    // Mock course curriculum
    const courseData = {
        id: params.courseId,
        title: 'İleri Seviye Sistem Tasarımı',
        modules: [
            {
                id: 'm1',
                title: 'Bölüm 1: Temeller ve Dağıtık Sistemler',
                lessons: [
                    { id: 'l1', title: 'Monolitik vs Mikroservis', type: 'video', duration: '12:45', completed: true },
                    { id: 'l2', title: 'CAP Teoremi Açıklaması', type: 'video', duration: '18:20', completed: true },
                    { id: 'l3', title: 'Özet Doküman: Dağıtık Mimari', type: 'text', duration: '5 dk okuma', completed: false },
                ]
            },
            {
                id: 'm2',
                title: 'Bölüm 2: Veritabanı Ölçeklendirme',
                lessons: [
                    { id: 'l4', title: 'Sharding ve Partitioning', type: 'video', duration: '22:15', completed: false },
                    { id: 'l5', title: 'Replication Tipleri', type: 'video', duration: '15:30', completed: false },
                    { id: 'l6', title: 'Bölüm Sonu Sınavı', type: 'quiz', duration: '10 Soru', completed: false },
                ]
            }
        ]
    };

    const [activeLesson, setActiveLesson] = useState(courseData.modules[0].lessons[1]);

    return (
        <div className="flex flex-col h-[calc(100vh-8rem)] -mx-6 -my-6">
            {/* Header */}
            <div className="h-16 border-b bg-white flex items-center px-4 shrink-0 shadow-sm z-10">
                <Button variant="ghost" size="icon" asChild className="mr-4">
                    <Link href="/student/courses">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                </Button>
                <div className="flex-1">
                    <h1 className="font-semibold text-lg line-clamp-1">{courseData.title}</h1>
                </div>
                <div className="text-sm text-muted-foreground mr-4">% 33 Tamamlandı</div>
                <Button size="sm" variant="outline" className="gap-2">
                    <CheckCircle className="w-4 h-4" /> Dersi Bitir
                </Button>
            </div>

            {/* Content Area */}
            <div className="flex flex-1 overflow-hidden">
                {/* Left: Video Player Area */}
                <div className="flex-1 bg-slate-50 overflow-y-auto">
                    <div className="max-w-5xl mx-auto p-6 space-y-6">
                        <div className="aspect-video bg-black rounded-lg overflow-hidden relative shadow-lg">
                            {/* Fake Video Player */}
                            <div className="absolute inset-0 flex items-center justify-center flex-col">
                                <PlayCircle className="w-16 h-16 text-white/50 mb-4" />
                                <p className="text-white font-medium">{activeLesson.title}</p>
                                <div className="absolute bottom-4 left-4 right-4 h-1.5 bg-white/20 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary w-1/3" />
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-lg border shadow-sm">
                            <h2 className="text-2xl font-bold mb-2">{activeLesson.title}</h2>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground border-b pb-4 mb-4">
                                <span className="flex items-center gap-1.5"><PlayCircle className="w-4 h-4" /> {activeLesson.type.toUpperCase()}</span>
                                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {activeLesson.duration}</span>
                            </div>
                            <p className="leading-relaxed text-slate-700">
                                Bu derste, sistemlerinizi nasıl daha ölçeklenebilir ve dayanıklı hale getirebileceğinizi öğreneceksiniz.
                                Gereksinim analizi yaparken nelere dikkat etmemiz gerektiği, sunucu maliyetleri ve veri tutarlılığı arasındaki denge.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right: Curriculum Sidebar */}
                <div className="w-80 border-l bg-white flex flex-col shrink-0">
                    <div className="p-4 border-b">
                        <h3 className="font-semibold">Kurs Müfredatı</h3>
                    </div>
                    <ScrollArea className="flex-1">
                        <Accordion type="multiple" defaultValue={['m1']} className="w-full">
                            {courseData.modules.map((module) => (
                                <AccordionItem key={module.id} value={module.id} className="border-b-0 border-t">
                                    <AccordionTrigger className="px-4 hover:bg-slate-50 py-3 text-sm font-semibold text-left">
                                        {module.title}
                                    </AccordionTrigger>
                                    <AccordionContent className="pb-0">
                                        <div className="flex flex-col">
                                            {module.lessons.map((lesson) => (
                                                <button
                                                    key={lesson.id}
                                                    onClick={() => setActiveLesson(lesson)}
                                                    className={`w-full text-left px-4 py-3 text-sm flex gap-3 items-start transition-colors border-l-2 ${activeLesson.id === lesson.id
                                                        ? 'bg-primary/5 border-primary'
                                                        : 'border-transparent hover:bg-slate-50'
                                                        }`}
                                                >
                                                    {lesson.completed ? (
                                                        <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                                                    ) : (
                                                        lesson.type === 'video' ? (
                                                            <PlayCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                                                        ) : (
                                                            <FileText className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                                                        )
                                                    )}
                                                    <div className="flex-1 pr-2">
                                                        <p className={`line-clamp-2 ${activeLesson.id === lesson.id ? 'font-medium text-primary' : 'text-slate-700'}`}>
                                                            {lesson.title}
                                                        </p>
                                                        <span className="text-xs text-muted-foreground mt-1 inline-block">
                                                            {lesson.duration}
                                                        </span>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </ScrollArea>
                </div>
            </div>
        </div>
    );
}
