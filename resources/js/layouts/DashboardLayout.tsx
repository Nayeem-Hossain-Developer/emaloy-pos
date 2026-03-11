import React, { useState, ReactNode } from 'react';
import { Link, usePage } from '@inertiajs/react';
import {
    LayoutDashboard,
    ArrowLeftRight,
    Box,
    BarChart3,
    Menu,
    Bell,
    Search,
    ChevronDown,
    User,
    LogOut,
    Users,
    ShoppingCart,
    ClipboardList,
    Globe,
} from 'lucide-react';

interface Props {
    children: ReactNode;
    user: { name: string };
}

export default function DashboardLayout({ children, user }: Props) {
    const [isShopOpen, setIsShopOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const { url } = usePage();

    const navItems = [
        {
            label: 'Dashboard',
            icon: LayoutDashboard,
            active: true,
            href: '/dashboard',
        },
        {
            label: 'Quick POS',
            icon: ShoppingCart,
            href: '/pos',
        },
        {
            label: 'Admin Order',
            icon: ClipboardList,
            href: '/admin-orders',
        },
        {
            label: 'Online Order',
            icon: Globe,
            href: '/online-orders',
        },
        {
            label: 'Transaction',
            icon: ArrowLeftRight,
            active: false,
            href: '/transaction',
        },
        { label: 'Parties', icon: Users, active: false, href: '/party' },
        { label: 'Inventory', icon: Box, active: false, href: '/inventory' },
    ];

    return (
        <div className="min-h-screen bg-[#FBFBFC]">
            {/* Desktop Sidebar */}
            <aside className="fixed top-0 bottom-0 left-0 z-50 hidden w-64 flex-col border-r border-gray-100 bg-white md:flex">
                {/* Logo Section */}
                <div className="mb-4 flex items-center gap-2 border-b border-gray-50 p-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#04AA6D] font-bold text-white">
                        E
                    </div>
                    <span className="text-xl font-bold tracking-tight text-gray-800">
                        Emaloy POS
                    </span>
                </div>

                {/* DESKTOP MENU ITEMS (Fixed: Now showing below dropdown) */}
                <nav className="flex-1 space-y-1 px-4">
                    <p className="mb-2 px-4 text-[10px] font-bold tracking-widest text-gray-400 uppercase">
                        Main Menu
                    </p>
                    {navItems.map((item) => {
                        const isActive = url.startsWith(item.href);

                        return (
                            <Link
                                key={item.label}
                                href={item.href}
                                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                                    isActive
                                        ? 'bg-[#E5F7F1] text-[#04AA6D]'
                                        : 'text-gray-600 hover:bg-gray-50'
                                }`}
                            >
                                <item.icon
                                    size={20}
                                    strokeWidth={isActive ? 2.5 : 2}
                                />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom Logout for Desktop */}
                <div className="border-t border-gray-50 p-4">
                    <Link href="/logout" method='post' className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-red-500 transition-all hover:bg-red-50">
                        <LogOut size={20} />
                        Logout
                    </Link>
                </div>
            </aside>

            {/* Header */}
            <header className="fixed top-0 right-0 left-0 z-40 flex h-16 items-center justify-between border-b bg-white px-4 md:left-64">
                <div className="flex items-center gap-2 md:hidden">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#04AA6D] font-bold text-white">
                        E
                    </div>
                </div>

                <div className="relative mx-8 hidden max-w-md flex-1 md:flex">
                    <Search
                        className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                        size={18}
                    />
                    <input
                        type="text"
                        placeholder="Search or create... Ctrl+K"
                        className="w-full rounded-full border-none bg-gray-50 py-2 pr-4 pl-10 text-sm focus:ring-1 focus:ring-[#04AA6D]"
                    />
                </div>

                <div className="flex items-center gap-2">
                    <button className="rounded-full p-2 text-gray-500 hover:bg-gray-50">
                        <Bell size={20} />
                    </button>
                    <div className="relative">
                        <button
                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                            className="flex items-center gap-2 rounded-full p-1 pl-2 hover:bg-gray-50"
                        >
                            <span className="hidden text-sm font-semibold md:block">
                                {user.name}
                            </span>
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 font-bold text-[#04AA6D] uppercase">
                                {user.name.charAt(0)}
                            </div>
                        </button>
                        {isProfileOpen && (
                            <div className="absolute top-full right-0 z-[60] mt-2 w-48 rounded-xl border border-gray-100 bg-white shadow-lg">
                                <Link
                                    href="/profile"
                                    className="flex items-center gap-2 border-b border-gray-50 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50"
                                >
                                    <User size={16} /> Profile Settings
                                </Link>
                                <button className="flex w-full items-center gap-2 px-4 py-3 text-sm text-red-600 hover:bg-gray-50">
                                    <LogOut size={16} /> Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* Content Area */}
            <main className="min-h-screen pt-16 pb-24 md:pb-8 md:pl-64">
                <div className="mx-auto max-w-7xl">{children}</div>
            </main>

            {/* Mobile Bottom Tab Bar (Remains same for consistency) */}
            <nav className="pb-safe fixed right-0 bottom-0 left-0 z-50 flex h-16 items-center justify-around border-t border-gray-100 bg-white px-2 md:hidden">
                {[
                    {
                        label: 'Home',
                        icon: LayoutDashboard,
                        href: '/dashboard',
                    },
                    {
                        label: 'Transaction',
                        icon: ArrowLeftRight,
                        href: '/transaction',
                    },
                    { label: 'Parties', icon: Users, href: '/party' },
                    { label: 'Inventory', icon: Box, href: '/inventory' },
                    { label: 'More', icon: Menu, href: '#' },
                ].map((item) => {
                    const isActive =
                        item.href !== '#' && url.startsWith(item.href);

                    return (
                        <Link
                            key={item.label}
                            href={item.href}
                            className={`flex flex-1 flex-col items-center gap-1 transition-colors ${
                                isActive ? 'text-[#04AA6D]' : 'text-gray-400'
                            }`}
                        >
                            <item.icon
                                size={24}
                                strokeWidth={isActive ? 2.5 : 2}
                            />
                            <span className="text-[10px] font-medium">
                                {item.label}
                            </span>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}
