import React from 'react';
import { Head, Link } from '@inertiajs/react';
import {
    ChevronLeft,
    Printer,
    Trash2,
    Edit2,
    CreditCard,
    Package,
    ArrowLeft,
    CheckCircle2,
} from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';

export default function SaleDetails({ auth }) {
    // Data matched to your provided images
    const saleData = {
        invoiceNumber: '3',
        date: '07 Feb 2026',
        partyName: 'Cash Sale',
        items: [
            { name: 'Roxol', qty: 1, rate: 75, total: 75 },
            { name: 'box', qty: 1, rate: 300, total: 300 },
        ],
        subtotal: 375,
        totalAmount: 375,
        receivedAmount: 375,
        paymentMode: 'Cash',
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <DashboardLayout user={auth.user} currentRoute="sales">
            <Head title={`Sale #${saleData.invoiceNumber}`} />

            <div className="min-h-screen bg-[#F8F9FA] pb-24 md:p-6 md:pb-6">
                {/* --- DESKTOP VIEW HEADER --- */}
                <div className="mb-6 hidden items-center justify-between md:flex">
                    <div className="flex items-center gap-4">
                        <Link
                            href="/admin-orders"
                            className="rounded-lg border bg-white p-2 transition-colors hover:bg-slate-50"
                        >
                            <ArrowLeft size={18} className="text-slate-600" />
                        </Link>
                        <h1 className="text-2xl font-black tracking-tight text-slate-900">
                            Sale Details
                        </h1>
                    </div>
                    <div className="flex gap-3">
                        <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-600 transition-all hover:bg-slate-50">
                            <Edit2 size={16} /> Edit
                        </button>
                        <button className="flex items-center gap-2 rounded-lg border border-rose-100 bg-rose-50 px-4 py-2 text-sm font-bold text-rose-600 transition-all hover:bg-rose-100">
                            <Trash2 size={16} /> Delete
                        </button>
                        <button
                            onClick={handlePrint}
                            className="flex items-center gap-2 rounded-lg border border-slate-900 bg-slate-900 px-4 py-2 text-sm font-bold text-white shadow-sm transition-all hover:bg-slate-800"
                        >
                            <Printer size={16} /> Print
                        </button>
                    </div>
                </div>

                {/* --- MOBILE HEADER --- */}
                <div className="md:hidden">
                    <header className="sticky top-0 z-20 flex items-center justify-between border-b bg-white px-4 py-3">
                        <div className="flex items-center gap-4">
                            <Link href="/admin-orders">
                                <ChevronLeft
                                    className="text-slate-900"
                                    size={24}
                                />
                            </Link>
                            <h1 className="text-lg font-bold text-slate-900">
                                Sale
                            </h1>
                        </div>
                        <div className="flex items-center gap-5">
                            <Edit2 size={20} className="text-slate-600" />
                            <Trash2 size={20} className="text-rose-500" />
                            <button onClick={handlePrint}>
                                <Printer size={20} className="text-slate-900" />
                            </button>
                        </div>
                    </header>
                </div>

                {/* --- MAIN CONTENT AREA --- */}
                <div className="mx-auto mt-4 grid grid-cols-1 gap-6 md:mt-0 md:grid-cols-3 md:px-0">
                      <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                           <div className="bg-white md:rounded-xl md:border md:shadow-sm">
                                <div className="grid grid-cols-2 divide-x border-b md:border-0">
                                    <div className="p-4">
                                        <p className="mb-1 text-[11px] font-bold text-slate-400 uppercase">
                                            Invoice Number
                                        </p>
                                        <p className="text-sm font-bold text-slate-900">
                                            {saleData.invoiceNumber}
                                        </p>
                                    </div>
                                    <div className="p-4">
                                        <p className="mb-1 text-[11px] font-bold text-slate-400 uppercase">
                                            Date
                                        </p>
                                        <p className="text-sm font-bold text-slate-900">
                                            {saleData.date}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Customer/Party Box */}
                            <div className="flex items-center gap-3 bg-white p-4 md:rounded-xl md:border md:shadow-sm">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                                    <CreditCard size={20} />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-slate-900">
                                        {saleData.partyName}
                                    </p>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase">
                                        Customer
                                    </p>
                                </div>
                            </div>
                        </div>
                    {/* Left Column: Invoice & Items (2/3 width on Desktop) */}
                    <div className="space-y-4 md:col-span-2">
                        {/* Summary Card (Mobile Style Integrated) */}


                        {/* Items List */}
                        <div className="overflow-hidden bg-white md:rounded-xl md:border md:shadow-sm">
                            <div className="flex items-center justify-between border-b bg-slate-50/50 p-4">
                                <h2 className="text-sm font-bold text-slate-900">
                                    Billing Items ({saleData.items.length})
                                </h2>
                                <Package size={16} className="text-slate-400" />
                            </div>
                            <div className="divide-y divide-slate-100">
                                {saleData.items.map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-start justify-between p-4"
                                    >
                                        <div className="space-y-1">
                                            <p className="text-sm font-bold text-slate-900">
                                                {item.name}
                                            </p>
                                            <p className="text-xs font-medium text-slate-500">
                                                {item.qty} x Tk. {item.rate} =
                                                Tk. {item.total}
                                            </p>
                                        </div>
                                        <p className="text-sm font-black text-slate-900">
                                            Tk. {item.total}
                                        </p>
                                    </div>
                                ))}
                            </div>
                            <div className="flex items-center justify-between border-t border-dashed bg-slate-50/30 p-4">
                                <span className="text-sm font-medium text-slate-500">
                                    Subtotal
                                </span>
                                <span className="text-sm font-bold text-slate-900">
                                    Tk. {saleData.subtotal}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Financial Summary & Actions (1/3 width on Desktop) */}
                    <div className="space-y-4">
                        <div className="space-y-4 bg-white p-6 md:rounded-xl md:border md:shadow-sm">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-slate-500">
                                    Total Amount
                                </span>
                                <span className="text-lg font-black text-slate-900">
                                    Tk. {saleData.totalAmount}
                                </span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-slate-500">
                                    Received Amount
                                </span>
                                <span className="text-sm font-black text-emerald-600">
                                    Tk. {saleData.receivedAmount}
                                </span>
                            </div>
                            <div className="flex items-center justify-between border-t pt-2">
                                <span className="text-sm font-medium text-slate-500">
                                    Payment Mode
                                </span>
                                <span className="text-sm font-bold text-slate-900">
                                    {saleData.paymentMode}
                                </span>
                            </div>
                        </div>

                        {/* Status Tracker (Desktop Only for Better Design) */}
                        <div className="hidden rounded-xl border border-emerald-100 bg-emerald-50 p-4 md:block">
                            <div className="mb-1 flex items-center gap-2 text-emerald-700">
                                <CheckCircle2 size={16} />
                                <span className="text-sm font-black tracking-tighter uppercase">
                                    Payment Successful
                                </span>
                            </div>
                            <p className="text-[11px] font-medium text-emerald-600">
                                Transaction completed via {saleData.paymentMode}{' '}
                                on {saleData.date}.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
