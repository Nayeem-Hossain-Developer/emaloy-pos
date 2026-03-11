import React, { useState, useMemo } from 'react';
import { Head, Link } from '@inertiajs/react';
import {
    Search, ChevronLeft, Filter, Trash2, MoreVertical,
    Download, Printer, Clock, Calendar, Phone, CheckCircle2, AlertCircle, Package, XCircle
} from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';

// --- Types based on Online Orders image ---
interface OnlineOrder {
    id: number;
    phone: string;
    customerName: string;
    amount: number;
    status: 'Canceled' | 'Delivered' | 'Pending' | 'Processing';
    date: string;
    time: string;
}

// --- Sub-Component: Status Badge ---
const StatusBadge = ({ status }: { status: OnlineOrder['status'] }) => {
    const config = {
        Canceled: { bg: 'bg-[#FEEEEE]', text: 'text-[#FF4D4D]', icon: <XCircle size={12}/> },
        Delivered: { bg: 'bg-[#E5F7F1]', text: 'text-[#04AA6D]', icon: <CheckCircle2 size={12}/> },
        Pending: { bg: 'bg-[#FFF9E6]', text: 'text-[#F1C40F]', icon: <Clock size={12}/> },
        Processing: { bg: 'bg-[#EBF5FF]', text: 'text-[#3498DB]', icon: <Package size={12}/> },
    };

    const style = config[status];

    return (
        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[10px] font-black uppercase tracking-tighter ${style.bg} ${style.text}`}>
            {status}
        </span>
    );
};

// --- Sub-Component: Order Row/Card ---
const OnlineOrderListItem = ({ order }: { order: OnlineOrder }) => {
    return (
        <div className="bg-white border-b border-gray-100 last:border-0 md:hover:bg-slate-50 transition-colors">
            {/* Desktop Row View */}
            <div className="hidden md:flex items-center px-6 py-4 gap-6">
                <div className="w-40 flex flex-col">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Phone</span>
                    <span className="text-sm font-bold text-slate-700">{order.phone}</span>
                </div>
                <div className="flex-1 min-w-0 flex flex-col">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Customer</span>
                    <span className="text-sm font-bold text-slate-900 truncate">{order.customerName}</span>
                </div>
                <div className="w-40 flex flex-col">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Date & Time</span>
                    <span className="text-xs font-medium text-slate-500">{order.date} • {order.time}</span>
                </div>
                <div className="w-32 flex flex-col items-start">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Status</span>
                    <StatusBadge status={order.status} />
                </div>
                <div className="w-32 text-right">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Total</span>
                    <span className="text-sm font-black text-slate-900">Tk. {order.amount.toLocaleString()}</span>
                </div>
                <div className="w-8 text-right">
                    <Link href="/online-order/details" className="p-1 hover:bg-slate-200 rounded text-slate-400">
                        <MoreVertical size={16} />
                    </Link>
                </div>
            </div>

            {/* Mobile Card View (Matches Online orders.jpg) */}
            <div className="md:hidden p-4 flex items-center justify-between active:bg-slate-50">
                <div className="space-y-1">
                    <span className="text-[11px] font-medium text-slate-500">{order.phone}</span>
                    <h3 className="text-sm font-bold text-slate-900 leading-none">{order.customerName}</h3>
                    <p className="text-[11px] text-slate-400 font-bold">{order.date} • {order.time}</p>
                </div>
                <div className="text-right flex flex-col items-end gap-2">
                    <p className="text-sm font-black text-slate-900 leading-none">Tk. {order.amount.toLocaleString()}</p>
                    <StatusBadge status={order.status} />
                </div>
            </div>
        </div>
    );
};

export default function OnlineOrders({ auth }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    // Content extracted exactly from image_14.png (Online Orders)
    const orders: OnlineOrder[] = [
        { id: 1, phone: '+8801729773486', customerName: 'Mahamud Khalifa', amount: 12620, status: 'Canceled', date: '07 Feb 2026', time: '12:13 PM' },
        { id: 2, phone: '+8801627540681', customerName: 'Mithun', amount: 375, status: 'Delivered', date: '07 Feb 2026', time: '10:38 AM' },
        { id: 3, phone: '+8801624347381', customerName: 'Foysal Ahmed', amount: 375, status: 'Pending', date: '07 Feb 2026', time: '10:33 AM' },
        { id: 4, phone: '+8801624347381', customerName: 'Foysal Ahmed', amount: 375, status: 'Processing', date: '07 Feb 2026', time: '10:38 AM' },
        { id: 5, phone: '+8801624347381', customerName: 'Foysal Ahmed', amount: 375, status: 'Processing', date: '07 Feb 2026', time: '10:38 AM' },
        { id: 6, phone: '+8801627540681', customerName: 'Mithun', amount: 375, status: 'Delivered', date: '07 Feb 2026', time: '10:38 AM' },
    ];

    const filteredOrders = useMemo(() => {
        return orders.filter(o => {
            const matchesSearch = o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) || o.phone.includes(searchQuery);
            const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [searchQuery, statusFilter]);

    return (
        <DashboardLayout user={auth.user} currentRoute="online-orders">
            <Head title="Online Orders" />

            <div className="min-h-screen bg-[#F8F9FA] md:p-6 pb-20">

                {/* --- DESKTOP HEADER --- */}
                <div className="hidden md:block mb-6">
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Online Orders</h1>
                            <p className="text-xs text-slate-500 font-medium">Manage e-commerce sales and shipping status</p>
                        </div>
                        <div className="flex gap-2">
                            <button className="flex items-center gap-2 px-4 py-2 bg-white border rounded-lg text-xs font-bold text-slate-600 shadow-sm"><Download size={16}/> Export List</button>
                        </div>
                    </div>

                    <div className="bg-white p-3 rounded-xl border shadow-sm flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2 bg-slate-50 border border-slate-100 px-3 py-2 rounded-lg flex-1 max-w-sm">
                            <Search size={16} className="text-slate-400" />
                            <input
                                className="bg-transparent border-0 text-xs w-full focus:ring-0 placeholder:text-slate-400 font-bold"
                                placeholder="Search by phone or name..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="flex bg-slate-100 p-1 rounded-lg">
                                {['All', 'Pending', 'Processing', 'Delivered', 'Canceled'].map((s) => (
                                    <button
                                        key={s}
                                        onClick={() => setStatusFilter(s)}
                                        className={`px-4 py-1.5 rounded-md text-[11px] font-black transition-all ${
                                            statusFilter === s ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                                        }`}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                            <div className="h-6 w-px bg-slate-200" />
                            <button className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg"><Trash2 size={18} /></button>
                        </div>
                    </div>
                </div>

                {/* --- MOBILE HEADER & FILTERS --- */}
                <div className="md:hidden">
                    <header className="bg-white px-4 py-3 border-b flex items-center justify-between sticky top-0 z-20">
                        <div className="flex items-center gap-2">
                            <Link href="/"><ChevronLeft className="text-slate-900" size={24}/></Link>
                            <h1 className="text-lg font-black text-slate-900 tracking-tight">Online Orders</h1>
                        </div>
                        <Filter size={18} className="text-slate-600" />
                    </header>

                    <div className="bg-white border-b px-4 py-3 space-y-3 sticky top-[53px] z-10">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold focus:border-emerald-500 outline-none"
                                placeholder="Search Transactions..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                            {['All', 'Pending', 'Processing', 'Delivered', 'Canceled'].map((s) => (
                                <button
                                    key={s}
                                    onClick={() => setStatusFilter(s)}
                                    className={`px-5 py-1.5 rounded-full text-[11px] font-black transition-all border whitespace-nowrap ${
                                        statusFilter === s
                                        ? 'bg-emerald-600 text-white border-emerald-600'
                                        : 'bg-white text-slate-500 border-slate-200'
                                    }`}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* --- DATA LIST --- */}
                <div className="bg-white md:rounded-xl md:border md:shadow-sm overflow-hidden">
                    <div className="flex flex-col">
                        {filteredOrders.length > 0 ? (
                            filteredOrders.map((order) => (
                                <OnlineOrderListItem key={order.id} order={order} />
                            ))
                        ) : (
                            <div className="py-24 text-center">
                                <AlertCircle size={40} className="mx-auto text-slate-200 mb-3" />
                                <p className="text-xs font-black text-slate-400 uppercase tracking-widest">No Online Orders Found</p>
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </DashboardLayout>
    );
}
