'use client';

import { useAuthStore } from '@/lib/store/useAuthStore';
import { Button } from '@/components/ui/button';
import { LogOut, User as UserIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function Navbar() {
    const { user, logout } = useAuthStore();
    const router = useRouter();

    const handleLogout = () => {
        logout();
        localStorage.removeItem('access_token');
        router.push('/login');
    };

    return (
        <header className="h-16 border-b bg-white flex items-center justify-between px-6 sticky top-0 z-20">
            <div className="flex items-center gap-2">
                <div className="font-bold text-xl text-primary tracking-tight">EduOps</div>
            </div>

            <div className="flex items-center gap-4">
                {user && (
                    <div className="flex items-center gap-3">
                        <div className="text-sm font-medium">
                            <span className="text-slate-900">{user.firstName} {user.lastName}</span>
                            <span className="ml-2 px-2 py-0.5 rounded-full bg-slate-100 text-xs text-slate-600 capitalize">
                                {user.role}
                            </span>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                            <UserIcon className="w-4 h-4" />
                        </div>
                    </div>
                )}
                <Button variant="ghost" size="icon" onClick={handleLogout} title="Çıkış Yap">
                    <LogOut className="w-5 h-5 text-slate-500 hover:text-destructive" />
                </Button>
            </div>
        </header>
    );
}
