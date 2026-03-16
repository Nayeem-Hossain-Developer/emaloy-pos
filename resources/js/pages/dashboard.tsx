import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import {
    Pencil,
    ArrowDown,
    ArrowUp,
    CreditCard,
    BarChart3,
    MoreVertical,
    Box,
    ChevronDown,
    Bell,
    Target,
    Rocket,
    ChevronRight,
} from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';

export default function Dashboard({ auth }: { auth: any }) {
    // Dropdown states
    const [isBalanceOpen, setIsBalanceOpen] = useState(false);
    const [cashflowPeriod, setCashflowPeriod] = useState('Daily');

    return (
        <DashboardLayout user={auth.user}>
            <Head title="Dashboard" />

            <div className="p-4">
                {/* Main Grid: Split into Content (Left) and Sidebar (Right) on Desktop */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    {/* LEFT CONTENT AREA (8 or 9 columns) */}
                    <div className="lg:col-span-8 xl:col-span-9">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-gray-900">
                                Shortcuts
                            </h2>
                            {/* <button className="flex items-center gap-2 text-sm font-semibold text-[#04AA6D]">
                                <Pencil size={18} /> Edit Menu
                            </button> */}
                            <Link
                                href="/quick/purchase"
                                className="group flex items-center gap-2 rounded-md border border-[#04AA6D]/20 bg-[#04AA6D]/5 px-2 py-1.5 text-sm font-bold text-[#04AA6D] transition-all hover:bg-[#04AA6D] hover:text-white active:scale-95 md:px-4 md:py-2"
                            >
                                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#04AA6D] text-white transition-colors group-hover:bg-white group-hover:text-[#04AA6D]">
                                    <Rocket size={14} fill="currentColor" />
                                </div>

                                <span className="whitespace-nowrap">
                                    Quick{' '}
                                    <span className="hidden md:inline">
                                        Purchase
                                    </span>
                                </span>

                                <ChevronRight
                                    size={16}
                                    className="ml-1 hidden opacity-50 transition-opacity group-hover:opacity-100 md:block"
                                />
                            </Link>
                        </div>

                        {/* Stats Grid */}
                        <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
                            <div className="rounded-2xl border border-[#DFF6F0] bg-[#EBF9F5] p-4">
                                <div className="mb-1 flex items-start justify-between">
                                    <span className="text-[15px] font-bold text-[#04AA6D]">
                                        Tk. 4,560
                                    </span>
                                    <ArrowDown
                                        size={18}
                                        className="text-[#04AA6D]"
                                    />
                                </div>
                                <p className="text-[13px] font-medium text-[#04AA6D]/80">
                                    To Receive
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#FDE5E5] bg-[#FEEEEE] p-4">
                                <div className="mb-1 flex items-start justify-between">
                                    <span className="text-[15px] font-bold text-[#FF4D4D]">
                                        Tk. 17,620
                                    </span>
                                    <ArrowUp
                                        size={18}
                                        className="text-[#FF4D4D]"
                                    />
                                </div>
                                <p className="text-[13px] font-medium text-[#FF4D4D]/80">
                                    To Give
                                </p>
                            </div>

                            <div className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                                <span className="text-sm font-bold text-gray-600">
                                    Quick POS
                                </span>
                                <div className="rounded-xl bg-gray-50 p-2">
                                    <CreditCard
                                        size={20}
                                        className="text-gray-400"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                                <span className="text-sm font-bold text-gray-600">
                                    Income & Expense
                                </span>
                                <div className="rounded-xl bg-gray-50 p-2">
                                    <BarChart3
                                        size={20}
                                        className="text-gray-400"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Pending & Out of Stock */}
                        <div className="mb-8 grid grid-cols-2 gap-4">
                            <div className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                                <div>
                                    <span className="text-4xl leading-none font-bold text-gray-900">
                                        7
                                    </span>
                                    <p className="mt-2 text-[13px] font-bold text-[#04AA6D]">
                                        Pending Orders
                                    </p>
                                </div>
                                <div className="hidden rounded-xl bg-[#EBF9F5] p-3 md:block">
                                    <MoreVertical
                                        size={24}
                                        className="text-[#04AA6D]"
                                    />
                                </div>
                            </div>
                            <div className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                                <div>
                                    <span className="text-4xl leading-none font-bold text-gray-900">
                                        34
                                    </span>
                                    <p className="mt-2 text-[13px] font-bold text-[#FF4D4D]">
                                        Out of Stock
                                    </p>
                                </div>
                                <div className="hidden rounded-xl bg-[#FEEEEE] p-3 md:block">
                                    <Box size={24} className="text-[#FF4D4D]" />
                                </div>
                            </div>
                        </div>

                        {/* Cashflow Chart (Same-to-same as Mobile Design) */}
                        <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
                            <div className="mb-10 flex items-center justify-between">
                                <h3 className="text-lg font-bold text-gray-900">
                                    Cashflow{' '}
                                    <span className="font-normal text-gray-400">
                                        (Last 7 Days)
                                    </span>
                                </h3>
                                <button className="flex items-center gap-1 rounded-full border border-gray-100 bg-gray-50 px-4 py-2 text-[13px] font-bold text-gray-600">
                                    {cashflowPeriod} <ChevronDown size={14} />
                                </button>
                            </div>
                            <div className="ml-8 flex h-48 items-end justify-around border-b border-l border-gray-100 pb-2">
                                {/* Chart Bars matching Feb 4 high bar */}
                                {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                                    <div
                                        key={i}
                                        className={`w-3 rounded-t-sm ${i === 3 ? 'h-40 bg-[#FF4D4D]' : 'h-4 bg-gray-100'}`}
                                    ></div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* RIGHT SIDEBAR (3 or 4 columns) - This section matches Image 1 */}
                    <div className="space-y-6 lg:col-span-4 xl:col-span-3">
                        {/* Total Balance Card */}
                        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                            <div className="mb-4 flex items-center justify-between">
                                <h4 className="text-[13px] font-medium text-gray-500 uppercase">
                                    Total Balance
                                </h4>
                                <div className="relative">
                                    <button
                                        onClick={() =>
                                            setIsBalanceOpen(!isBalanceOpen)
                                        }
                                        className="rounded p-1 hover:bg-gray-50"
                                    >
                                        <ChevronDown
                                            size={16}
                                            className={`text-gray-400 transition-transform ${isBalanceOpen ? 'rotate-180' : ''}`}
                                        />
                                    </button>
                                    {isBalanceOpen && (
                                        <div className="absolute top-full right-0 z-10 mt-1 w-32 rounded-lg border border-gray-100 bg-white py-2 text-xs shadow-lg">
                                            <button className="w-full px-3 py-2 text-left hover:bg-gray-50">
                                                Cash Only
                                            </button>
                                            <button className="w-full px-3 py-2 text-left hover:bg-gray-50">
                                                Bank Only
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="flex items-baseline gap-1">
                                <span className="text-3xl font-bold text-gray-900">
                                    Tk. 0
                                </span>
                            </div>
                        </div>

                        {/* Profile Completion Card */}
                        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                            <h4 className="mb-4 text-sm font-bold text-gray-900">
                                Complete your Profile
                            </h4>
                            <div className="flex items-center gap-4">
                                <div className="relative flex h-14 w-14 items-center justify-center">
                                    <svg className="h-full w-full rotate-[-90deg]">
                                        <circle
                                            cx="28"
                                            cy="28"
                                            r="24"
                                            stroke="#E5F7F1"
                                            strokeWidth="4"
                                            fill="transparent"
                                        />
                                        <circle
                                            cx="28"
                                            cy="28"
                                            r="24"
                                            stroke="#04AA6D"
                                            strokeWidth="4"
                                            fill="transparent"
                                            strokeDasharray="150"
                                            strokeDashoffset="105"
                                        />
                                    </svg>
                                    <span className="absolute text-[11px] font-bold text-[#04AA6D]">
                                        30%
                                    </span>
                                </div>
                                <div className="flex-1">
                                    <p className="mb-3 text-[11px] leading-tight text-gray-500">
                                        Complete your business profile to unlock
                                        features.
                                    </p>
                                    <Link className="rounded-full border border-gray-100 bg-gray-50 px-3 py-1.5 text-[11px] font-bold text-gray-700">
                                        Complete Profile
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Reminders Card */}
                        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                            <div className="mb-4 flex items-center justify-between">
                                <h4 className="text-sm font-bold text-gray-900">
                                    Upcoming Reminders{' '}
                                    <span className="font-normal text-gray-400">
                                        (0)
                                    </span>
                                </h4>
                                <MoreVertical
                                    size={16}
                                    className="text-gray-400"
                                />
                            </div>
                            <div className="rounded-xl border-2 border-dashed border-gray-50 bg-[#FBFBFC] py-8 text-center">
                                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm">
                                    <Target
                                        size={24}
                                        className="text-gray-200"
                                    />
                                </div>
                                <p className="mb-1 text-xs font-bold text-gray-700">
                                    No Reminders Created!
                                </p>
                                <p className="mb-4 px-4 text-[10px] text-gray-400">
                                    Create reminders to stay on top of your
                                    business tasks.
                                </p>
                                <button className="rounded-full bg-[#04AA6D] px-4 py-2 text-xs font-bold text-white shadow-sm">
                                    + Add New
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
