import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import {
    Pencil, ArrowDown, ArrowUp, CreditCard,
    BarChart3, MoreVertical, Box, ChevronDown,
    Bell, Target
} from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';

export default function Dashboard({ auth }: { auth: any }) {
    // Dropdown states
    const [isBalanceOpen, setIsBalanceOpen] = useState(false);
    const [cashflowPeriod, setCashflowPeriod] = useState('Daily');

    return (
        <DashboardLayout user={auth.user}>
            <Head title="Dashboard" />

            {/* Mobile Shop Header (Same as Image 2) - Only visible on Mobile */}
            <div className="md:hidden flex items-center justify-between bg-white p-3 rounded-xl border border-gray-100 shadow-sm mb-6">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 font-bold text-xl">A</div>
                    <div className="flex items-center gap-1">
                        <span className="text-xl font-bold text-gray-900">arbaa</span>
                        <ChevronDown size={20} className="text-gray-400 mt-1" />
                    </div>
                </div>
                <button className="p-2 text-gray-400 relative">
                    <Bell size={24} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
            </div>

            {/* Main Grid: Split into Content (Left) and Sidebar (Right) on Desktop */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* LEFT CONTENT AREA (8 or 9 columns) */}
                <div className="lg:col-span-8 xl:col-span-9">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-bold text-gray-900">Shortcuts</h2>
                        <button className="flex items-center gap-2 text-[#04AA6D] text-sm font-semibold">
                            <Pencil size={18} /> Edit Menu
                        </button>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6">
                        <div className="bg-[#EBF9F5] p-4 rounded-2xl border border-[#DFF6F0]">
                            <div className="flex justify-between items-start mb-1">
                                <span className="text-[15px] font-bold text-[#04AA6D]">Tk. 4,560</span>
                                <ArrowDown size={18} className="text-[#04AA6D]" />
                            </div>
                            <p className="text-[13px] font-medium text-[#04AA6D]/80">To Receive</p>
                        </div>

                        <div className="bg-[#FEEEEE] p-4 rounded-2xl border border-[#FDE5E5]">
                            <div className="flex justify-between items-start mb-1">
                                <span className="text-[15px] font-bold text-[#FF4D4D]">Tk. 17,620</span>
                                <ArrowUp size={18} className="text-[#FF4D4D]" />
                            </div>
                            <p className="text-[13px] font-medium text-[#FF4D4D]/80">To Give</p>
                        </div>

                        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                            <span className="text-sm font-bold text-gray-600">Quick POS</span>
                            <div className="p-2 bg-gray-50 rounded-xl"><CreditCard size={20} className="text-gray-400" /></div>
                        </div>

                        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                            <span className="text-sm font-bold text-gray-600">Income & Expense</span>
                            <div className="p-2 bg-gray-50 rounded-xl"><BarChart3 size={20} className="text-gray-400" /></div>
                        </div>
                    </div>

                    {/* Pending & Out of Stock */}
                    <div className="grid grid-cols-2 gap-4 mb-8">
                        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                            <div>
                                <span className="text-4xl font-bold text-gray-900 leading-none">7</span>
                                <p className="text-[13px] font-bold text-[#04AA6D] mt-2">Pending Orders</p>
                            </div>
                            <div className="p-3 bg-[#EBF9F5] rounded-xl"><MoreVertical size={24} className="text-[#04AA6D]" /></div>
                        </div>
                        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                            <div>
                                <span className="text-4xl font-bold text-gray-900 leading-none">34</span>
                                <p className="text-[13px] font-bold text-[#FF4D4D] mt-2">Out of Stock</p>
                            </div>
                            <div className="p-3 bg-[#FEEEEE] rounded-xl"><Box size={24} className="text-[#FF4D4D]" /></div>
                        </div>
                    </div>

                    {/* Cashflow Chart (Same-to-same as Mobile Design) */}
                    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-10">
                            <h3 className="font-bold text-gray-900 text-lg">Cashflow <span className="text-gray-400 font-normal">(Last 7 Days)</span></h3>
                            <button className="flex items-center gap-1 text-[13px] font-bold text-gray-600 bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
                                {cashflowPeriod} <ChevronDown size={14} />
                            </button>
                        </div>
                        <div className="h-48 border-l border-b border-gray-100 ml-8 flex items-end justify-around pb-2">
                             {/* Chart Bars matching Feb 4 high bar */}
                             {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                                <div key={i} className={`w-3 rounded-t-sm ${i === 3 ? 'h-40 bg-[#FF4D4D]' : 'h-4 bg-gray-100'}`}></div>
                             ))}
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDEBAR (3 or 4 columns) - This section matches Image 1 */}
                <div className="lg:col-span-4 xl:col-span-3 space-y-6">

                    {/* Total Balance Card */}
                    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="text-[13px] font-medium text-gray-500 uppercase">Total Balance</h4>
                            <div className="relative">
                                <button onClick={() => setIsBalanceOpen(!isBalanceOpen)} className="p-1 hover:bg-gray-50 rounded">
                                    <ChevronDown size={16} className={`text-gray-400 transition-transform ${isBalanceOpen ? 'rotate-180' : ''}`} />
                                </button>
                                {isBalanceOpen && (
                                    <div className="absolute right-0 top-full mt-1 w-32 bg-white border border-gray-100 rounded-lg shadow-lg z-10 py-2 text-xs">
                                        <button className="w-full text-left px-3 py-2 hover:bg-gray-50">Cash Only</button>
                                        <button className="w-full text-left px-3 py-2 hover:bg-gray-50">Bank Only</button>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="flex items-baseline gap-1">
                            <span className="text-3xl font-bold text-gray-900">Tk. 0</span>
                        </div>
                    </div>

                    {/* Profile Completion Card */}
                    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                        <h4 className="text-sm font-bold text-gray-900 mb-4">Complete your Profile</h4>
                        <div className="flex items-center gap-4">
                            <div className="relative w-14 h-14 flex items-center justify-center">
                                <svg className="w-full h-full rotate-[-90deg]">
                                    <circle cx="28" cy="28" r="24" stroke="#E5F7F1" strokeWidth="4" fill="transparent" />
                                    <circle cx="28" cy="28" r="24" stroke="#04AA6D" strokeWidth="4" fill="transparent" strokeDasharray="150" strokeDashoffset="105" />
                                </svg>
                                <span className="absolute text-[11px] font-bold text-[#04AA6D]">30%</span>
                            </div>
                            <div className="flex-1">
                                <p className="text-[11px] text-gray-500 mb-3 leading-tight">Complete your business profile to unlock features.</p>
                                <Link className="text-[11px] font-bold bg-gray-50 px-3 py-1.5 rounded-full text-gray-700 border border-gray-100">Complete Profile</Link>
                            </div>
                        </div>
                    </div>

                    {/* Reminders Card */}
                    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="text-sm font-bold text-gray-900">Upcoming Reminders <span className="text-gray-400 font-normal">(0)</span></h4>
                            <MoreVertical size={16} className="text-gray-400" />
                        </div>
                        <div className="py-8 text-center border-2 border-dashed border-gray-50 rounded-xl bg-[#FBFBFC]">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm">
                                <Target size={24} className="text-gray-200" />
                            </div>
                            <p className="text-xs font-bold text-gray-700 mb-1">No Reminders Created!</p>
                            <p className="text-[10px] text-gray-400 px-4 mb-4">Create reminders to stay on top of your business tasks.</p>
                            <button className="text-xs font-bold bg-[#04AA6D] text-white px-4 py-2 rounded-full shadow-sm">+ Add New</button>
                        </div>
                    </div>

                </div>
            </div>
        </DashboardLayout>
    );
}
