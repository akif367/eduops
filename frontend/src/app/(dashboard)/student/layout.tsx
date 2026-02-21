'use client';

import { Sidebar } from '@/components/layout/sidebar';
import { Navbar } from '@/components/layout/navbar';
import {
    LayoutDashboard,
    GraduationCap,
    ClipboardList,
    Award,
    Calendar
} from 'lucide-react';

const studentNavigation = [
    { title: 'Öğrenim Portalı', href: '/student', icon: LayoutDashboard },
    { title: 'Derslerim', href: '/student/courses', icon: GraduationCap },
    { title: 'Sınavlarım', href: '/student/exams', icon: ClipboardList },
    { title: 'Başarılarım', href: '/student/achievements', icon: Award },
    { title: 'Takvim', href: '/student/calendar', icon: Calendar },
];

export default function StudentLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen w-full flex-col bg-slate-50">
            <Navbar />
            <div className="flex flex-1 overflow-hidden">
                <Sidebar items={studentNavigation} />
                <main className="flex-1 overflow-y-auto bg-white p-6 rounded-tl-2xl border-l border-t shadow-inner min-h-[calc(100vh-4rem)]">
                    {children}
                </main>
            </div>
        </div>
    );
}
