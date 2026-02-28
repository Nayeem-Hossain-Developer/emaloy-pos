import React, { useState, ReactNode } from 'react';
import { Link } from '@inertiajs/react';
import {
    LayoutDashboard, ArrowLeftRight, Box, BarChart3,
    Menu, Bell, Search, ChevronDown, User, LogOut, Users
} from 'lucide-react';

interface Props {
    children: ReactNode;
    user: { name: string };
}

export default function DashboardLayout({ children, user }: Props) {
    const [isShopOpen, setIsShopOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const navItems = [
        { label: 'Dashboard', icon: LayoutDashboard, active: true, href: '/dashboard' },
        { label: 'Transaction', icon: ArrowLeftRight, active: false, href: '#' },
        { label: 'Parties', icon: Users, active: false, href: '#' },
        { label: 'Inventory', icon: Box, active: false, href: '#' },
    ];

    return (
        <div className="min-h-screen bg-[#FBFBFC]">
            {/* Desktop Sidebar */}
            <aside className="fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-gray-100 hidden md:flex flex-col z-50">
                {/* Logo Section */}
                <div className="p-4 flex items-center gap-2 border-b border-gray-50 mb-4">
                    <div className="w-8 h-8 bg-[#04AA6D] rounded-lg flex items-center justify-center text-white font-bold">K</div>
                    <span className="text-xl font-bold tracking-tight text-gray-800">Karbar</span>
                </div>

                {/* Shop Dropdown Section */}
                <div className="px-4 py-2 mb-6">
                    <div className="relative">
                        <button
                            onClick={() => setIsShopOpen(!isShopOpen)}
                            className="w-full flex items-center justify-between p-2.5 border border-gray-100 rounded-xl bg-white shadow-sm hover:bg-gray-50 transition-all"
                        >
                            <div className="flex items-center gap-2">
                                <div className="w-7 h-7 bg-[#04AA6D] rounded-full text-white text-xs flex items-center justify-center font-bold">A</div>
                                <span className="text-sm font-semibold text-gray-700">arbaa</span>
                            </div>
                            <ChevronDown size={16} className={`text-gray-400 transition-transform ${isShopOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {isShopOpen && (
                            <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-100 rounded-xl shadow-lg z-[60] overflow-hidden">
                                <button className="w-full text-left px-4 py-3 text-sm hover:bg-gray-50 border-b border-gray-50">techshop</button>
                                <button className="w-full text-left px-4 py-3 text-sm hover:bg-gray-50">Create New Business</button>
                            </div>
                        )}
                    </div>
                </div>

                {/* DESKTOP MENU ITEMS (Fixed: Now showing below dropdown) */}
                <nav className="flex-1 px-4 space-y-1">
                    <p className="px-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Main Menu</p>
                    {navItems.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                                item.active
                                ? 'bg-[#E5F7F1] text-[#04AA6D]'
                                : 'text-gray-600 hover:bg-gray-50'
                            }`}
                        >
                            <item.icon size={20} strokeWidth={item.active ? 2.5 : 2} />
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Bottom Logout for Desktop */}
                <div className="p-4 border-t border-gray-50">
                    <button className="flex items-center gap-3 px-4 py-3 w-full text-left text-sm font-medium text-red-500 hover:bg-red-50 rounded-xl transition-all">
                        <LogOut size={20} />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Header */}
            <header className="fixed top-0 right-0 left-0 md:left-64 h-16 bg-white border-b border-gray-50 flex items-center justify-between px-4 z-40">
                <div className="md:hidden flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#04AA6D] rounded-lg flex items-center justify-center text-white font-bold">K</div>
                </div>

                <div className="hidden md:flex relative flex-1 max-w-md mx-8">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input type="text" placeholder="Search or create... Ctrl+K" className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-full text-sm focus:ring-1 focus:ring-[#04AA6D]" />
                </div>

                <div className="flex items-center gap-2">
                    <button className="p-2 text-gray-500 hover:bg-gray-50 rounded-full"><Bell size={20} /></button>
                    <div className="relative">
                        <button
                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                            className="flex items-center gap-2 p-1 pl-2 hover:bg-gray-50 rounded-full"
                        >
                            <span className="text-sm font-semibold hidden md:block">{user.name}</span>
                            <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-[#04AA6D] font-bold uppercase">
                                {user.name.charAt(0)}
                            </div>
                        </button>
                        {isProfileOpen && (
                            <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-lg z-[60]">
                                <Link href="/profile" className="flex items-center gap-2 px-4 py-3 text-sm hover:bg-gray-50 border-b border-gray-50 text-gray-700">
                                    <User size={16} /> Profile Settings
                                </Link>
                                <button className="w-full flex items-center gap-2 px-4 py-3 text-sm hover:bg-gray-50 text-red-600">
                                    <LogOut size={16} /> Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* Content Area */}
            <main className="pt-16 md:pl-64 min-h-screen pb-24 md:pb-8">
                <div className="p-4 md:p-8 max-w-7xl mx-auto">
                    {children}
                </div>
            </main>

            {/* Mobile Bottom Tab Bar (Remains same for consistency) */}
            <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-100 flex items-center justify-around md:hidden z-50 px-2 pb-safe">
                {/* Note: In mobile image, it has 'Home' instead of 'Dashboard' */}
                {[
                    { label: 'Home', icon: LayoutDashboard, active: true },
                    { label: 'Transaction', icon: ArrowLeftRight, active: false },
                    { label: 'Parties', icon: Users, active: false },
                    { label: 'Inventory', icon: Box, active: false },
                    { label: 'More', icon: Menu, active: false },
                ].map((item) => (
                    <Link key={item.label} href="#" className={`flex flex-col items-center gap-1 flex-1 ${item.active ? 'text-[#04AA6D]' : 'text-gray-400'}`}>
                        <item.icon size={24} strokeWidth={item.active ? 2.5 : 2} />
                        <span className={`text-[10px] font-medium`}>{item.label}</span>
                    </Link>
                ))}
            </nav>
        </div>
    );
}
