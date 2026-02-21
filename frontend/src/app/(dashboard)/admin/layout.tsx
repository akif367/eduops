'use client';

import { Sidebar } from '@/components/layout/sidebar';
import { Navbar } from '@/components/layout/navbar';
import {
    LayoutDashboard,
    Users,
    Building2,
    WalletCards,
    FileBarChart,
    Settings
} from 'lucide-react';

const adminNavigation = [
    { title: 'Genel Bakış', href: '/admin', icon: LayoutDashboard },
    { title: 'Kullanıcılar', href: '/admin/users', icon: Users },
    { title: 'Kurumlar', href: '/admin/organizations', icon: Building2 },
    { title: 'Finans', href: '/admin/finance', icon: WalletCards },
    { title: 'Sistem Raporları', href: '/admin/reports', icon: FileBarChart },
    { title: 'Ayarlar', href: '/admin/settings', icon: Settings },
];

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen w-full flex-col bg-slate-50">
            <Navbar />
            <div className="flex flex-1 overflow-hidden">
                <Sidebar items={adminNavigation} />
                <main className="flex-1 overflow-y-auto bg-white p-6 rounded-tl-2xl border-l border-t shadow-inner min-h-[calc(100vh-4rem)]">
                    {children}
                </main>
            </div>
        </div>
    );
}
