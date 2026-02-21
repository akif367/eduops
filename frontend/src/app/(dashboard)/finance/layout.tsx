'use client';

import { Sidebar } from '@/components/layout/sidebar';
import { Navbar } from '@/components/layout/navbar';
import {
    LayoutDashboard,
    CreditCard,
    FileText,
    PieChart
} from 'lucide-react';

const financeNavigation = [
    { title: 'Finans Özeti', href: '/finance', icon: LayoutDashboard },
    { title: 'İşlemler', href: '/finance/transactions', icon: CreditCard },
    { title: 'Faturalar', href: '/finance/invoices', icon: FileText },
    { title: 'Raporlar', href: '/finance/reports', icon: PieChart },
];

export default function FinanceLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen w-full flex-col bg-slate-50">
            <Navbar />
            <div className="flex flex-1 overflow-hidden">
                <Sidebar items={financeNavigation} />
                <main className="flex-1 overflow-y-auto bg-white p-6 rounded-tl-2xl border-l border-t shadow-inner min-h-[calc(100vh-4rem)]">
                    {children}
                </main>
            </div>
        </div>
    );
}
