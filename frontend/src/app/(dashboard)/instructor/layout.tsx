'use client';

import { Sidebar } from '@/components/layout/sidebar';
import { Navbar } from '@/components/layout/navbar';
import {
    LayoutDashboard,
    BookOpen,
    Users,
    BrainCircuit,
    MessageSquare,
    Settings
} from 'lucide-react';

const instructorNavigation = [
    { title: 'Dashboard', href: '/instructor', icon: LayoutDashboard },
    { title: 'Akademik Motor', href: '/instructor/academic-engine', icon: BrainCircuit },
    { title: 'İçeriklerim', href: '/instructor/contents', icon: BookOpen },
    { title: 'Öğrenciler', href: '/instructor/students', icon: Users },
    { title: 'Mesajlar', href: '/instructor/messages', icon: MessageSquare },
    { title: 'Ayarlar', href: '/instructor/settings', icon: Settings },
];

export default function InstructorLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen w-full flex-col bg-slate-50">
            <Navbar />
            <div className="flex flex-1 overflow-hidden">
                <Sidebar items={instructorNavigation} />
                <main className="flex-1 overflow-y-auto bg-white p-6 rounded-tl-2xl border-l border-t shadow-inner min-h-[calc(100vh-4rem)]">
                    {children}
                </main>
            </div>
        </div>
    );
}
