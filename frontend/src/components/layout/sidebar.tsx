'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface SidebarProps {
    items: {
        title: string;
        href: string;
        icon: LucideIcon;
    }[];
}

export function Sidebar({ items }: SidebarProps) {
    const pathname = usePathname();

    return (
        <div className="w-64 border-r bg-slate-50 min-h-[calc(100vh-4rem)] p-4 flex flex-col gap-2 relative z-10">
            {items.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                const Icon = item.icon;

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                            isActive
                                ? "bg-primary/10 text-primary"
                                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                        )}
                    >
                        <Icon className="w-5 h-5" />
                        {item.title}
                    </Link>
                );
            })}
        </div>
    );
}
