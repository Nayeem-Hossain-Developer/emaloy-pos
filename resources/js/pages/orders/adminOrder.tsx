import React, { useState, useMemo } from 'react';
import { Head, Link } from '@inertiajs/react';
import {
    Search, ChevronLeft, Filter, Trash2, MoreVertical,
    Download, Printer, CheckCircle, Clock, Calendar
} from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';

// --- Types ---
interface Order {
    id: number;
    invoiceNumber: number;
    customerName: string;
    amount: number;
    status: 'Paid' | 'Unpaid';
    date: string;
    time: string;
}

// --- Sub-Component: Order Item ---
const OrderListItem = ({ order }: { order: Order }) => {
    const isPaid = order.status === 'Paid';

    return (
        <div className="group bg-white border-b border-gray-100 last:border-0 md:hover:bg-slate-50 transition-colors">
            {/* Desktop Row View */}
            <div className="hidden md:flex items-center px-6 py-3.5 gap-6">
                <div className="w-12 text-[11px] font-bold text-rose-500 uppercase">#{order.invoiceNumber}</div>
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-800 truncate">{order.customerName}</p>
                </div>
                <div className="w-36 flex items-center gap-2 text-slate-500">
                    <Calendar size={13} />
                    <span className="text-[11px] font-medium">{order.date}</span>
                </div>
                <div className="w-28 flex items-center gap-2 text-slate-500">
                    <Clock size={13} />
                    <span className="text-[11px] font-medium">{order.time}</span>
                </div>
                <div className="w-24">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        isPaid ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-amber-50 text-amber-600 border border-amber-100'
                    }`}>
                        {order.status}
                    </span>
                </div>
                <div className="w-32 text-right text-sm font-black text-slate-900">
                    Tk. {order.amount.toLocaleString()}
                </div>
                <div className="w-8 text-right">
                    <button className="p-1 hover:bg-slate-200 rounded text-slate-400 transition-colors">
                        <MoreVertical size={14} />
                    </button>
                </div>
            </div>

            {/* Mobile Card View (Exact matching image pattern) */}
            <div className="md:hidden p-4 flex items-center justify-between active:bg-slate-50 transition-colors">
                <div className="space-y-1">
                    <span className="text-[10px] font-bold text-rose-500 uppercase tracking-tighter">Sale #{order.invoiceNumber}</span>
                    <h3 className="text-sm font-bold text-slate-900 leading-none">{order.customerName}</h3>
                    <p className="text-[10px] text-slate-400 font-bold">{order.date} • {order.time}</p>
                </div>
                <div className="text-right flex flex-col items-end gap-1.5">
                    <p className="text-sm font-black text-slate-900 leading-none">Tk. {order.amount.toLocaleString()}</p>
                    <span className={`px-2 py-0.5 rounded-[4px] text-[10px] font-black uppercase tracking-tighter ${
                        isPaid ? 'bg-[#E5F7F1] text-[#04AA6D]' : 'bg-[#FEEEEE] text-[#FF4D4D]'
                    }`}>
                        {order.status}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default function AdminOrders({ auth }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    const orders: Order[] = [
        { id: 1, invoiceNumber: 9, customerName: 'Cash Sale', amount: 375, status: 'Paid', date: '07 Feb 2026', time: '10:38 AM' },
        { id: 2, invoiceNumber: 10, customerName: 'ACI Limited', amount: 12620, status: 'Unpaid', date: '07 Feb 2026', time: '12:13 PM' },
        { id: 3, invoiceNumber: 8, customerName: 'Shibu Kumar', amount: 375, status: 'Unpaid', date: '07 Feb 2026', time: '10:33 AM' },
        { id: 4, invoiceNumber: 7, customerName: 'Rahat Pharmacy', amount: 5400, status: 'Paid', date: '06 Feb 2026', time: '11:10 AM' },
        { id: 5, invoiceNumber: 6, customerName: 'General Hospital', amount: 45200, status: 'Unpaid', date: '06 Feb 2026', time: '09:20 AM' },
        { id: 6, invoiceNumber: 5, customerName: 'Cash Sale', amount: 120, status: 'Paid', date: '05 Feb 2026', time: '04:15 PM' },
    ];

    const filteredOrders = useMemo(() => {
        return orders.filter(o => {
            const matchesSearch = o.customerName.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [searchQuery, statusFilter]);

    return (
        <DashboardLayout user={auth.user} currentRoute="admin-orders">
            <Head title="Admin Orders" />

            <div className="min-h-screen bg-[#F8F9FA] md:p-6 pb-20">

                {/* --- DESKTOP VIEW HEADER --- */}
                <div className="hidden md:block mb-6">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Admin Orders</h1>
                            <p className="text-xs text-slate-500 font-medium">History of all transactions and customer invoices</p>
                        </div>
                        <div className="flex gap-2">
                            <button className="flex items-center gap-2 px-3 py-1.5 bg-white border rounded-lg text-[11px] font-bold text-slate-600 hover:bg-slate-50 shadow-sm transition-all"><Download size={14}/> CSV</button>
                            <button className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 border border-slate-900 rounded-lg text-[11px] font-bold text-white hover:bg-slate-800 shadow-sm transition-all"><Printer size={14}/> Print</button>
                        </div>
                    </div>

                    <div className="bg-white p-2.5 rounded-xl border shadow-sm flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2 bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-lg flex-1 max-w-sm">
                            <Search size={14} className="text-slate-400" />
                            <input
                                className="bg-transparent border-0 text-xs w-full focus:ring-0 placeholder:text-slate-400 font-bold"
                                placeholder="Search orders..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="flex bg-slate-100 p-1 rounded-lg">
                                {['All', 'Paid', 'Unpaid'].map((s) => (
                                    <button
                                        key={s}
                                        onClick={() => setStatusFilter(s)}
                                        className={`px-4 py-1 rounded-md text-[11px] font-black transition-all ${
                                            statusFilter === s ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                                        }`}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                            <div className="h-6 w-px bg-slate-200" />
                            <button className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors" title="Bulk Delete">
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* --- MOBILE VIEW HEADER & FILTERS --- */}
                <div className="md:hidden">
                    <header className="bg-white px-4 py-3 border-b flex items-center justify-between sticky top-0 z-20">
                        <div className="flex items-center gap-2">
                            <Link href="/"><ChevronLeft className="text-slate-900" size={24}/></Link>
                            <h1 className="text-lg font-black text-slate-900 tracking-tight">Admin Orders</h1>
                        </div>
                        <Filter size={18} className="text-slate-600" />
                    </header>

                    <div className="bg-white border-b px-4 py-3 space-y-3 sticky top-[53px] z-10">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold focus:border-emerald-500 outline-none transition-all"
                                placeholder="Search Transactions..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        {/* Scrollable Filter Buttons (Mobile) */}
                        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                            {['All', 'Paid', 'Unpaid'].map((s) => (
                                <button
                                    key={s}
                                    onClick={() => setStatusFilter(s)}
                                    className={`px-6 py-1.5 rounded-full text-[11px] font-black transition-all border whitespace-nowrap ${
                                        statusFilter === s
                                        ? 'bg-emerald-600 text-white border-emerald-600'
                                        : 'bg-white text-slate-500 border-slate-200 shadow-sm'
                                    }`}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* --- MAIN DATA CONTAINER --- */}
                <div className="bg-white md:rounded-xl md:border md:shadow-sm overflow-hidden mt-0 md:mt-0">
                    {/* Desktop Table Header */}
                    <div className="hidden md:flex items-center px-6 py-3 bg-slate-50 border-b border-slate-200">
                        <div className="w-12 text-[10px] font-black text-slate-400 uppercase">ID</div>
                        <div className="flex-1 text-[10px] font-black text-slate-400 uppercase">Customer Name</div>
                        <div className="w-36 text-[10px] font-black text-slate-400 uppercase">Order Date</div>
                        <div className="w-28 text-[10px] font-black text-slate-400 uppercase">Time</div>
                        <div className="w-24 text-[10px] font-black text-slate-400 uppercase">Status</div>
                        <div className="w-32 text-right text-[10px] font-black text-slate-400 uppercase">Total Amount</div>
                        <div className="w-8"></div>
                    </div>

                    <div className="flex flex-col">
                        {filteredOrders.length > 0 ? (
                            filteredOrders.map((order) => (
                                <OrderListItem key={order.id} order={order} />
                            ))
                        ) : (
                            <div className="py-20 text-center flex flex-col items-center justify-center">
                                <div className="p-4 bg-slate-50 rounded-full mb-3">
                                    <Search size={24} className="text-slate-300" />
                                </div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">No Results Found</p>
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </DashboardLayout>
    );
}
