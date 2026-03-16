import React, { useState } from 'react';
import {
    Search,
    Filter,
    Plus,
    Calendar,
    MoreVertical,
    Download,
    ArrowUpDown,
} from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import AddIncomeModal from '@/components/transition/AddIncomeModal';
import AddExpenseModal from '@/components/transition/AddExpensModal';

// Assuming DashboardLayout is imported from your components folder
// import DashboardLayout from './layouts/DashboardLayout';

const TransactionsPage = ({ auth }: { auth: any }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('All');
    const [isIncomeModalOpen, setIsIncomeModalOpen] = useState(false);
    const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);



    // Transaction data based on provided screenshots
    const transactions = [
        {
            id: '1',
            title: 'Purchase #1',
            party: 'ACI',
            date: '07 Feb 2026',
            time: '12:13 PM',
            amount: 12620,
            status: 'Unpaid',
            type: 'Purchase',
        },
        {
            id: '2',
            title: 'Sale #3',
            party: 'Cash Sale',
            date: '07 Feb 2026',
            time: '10:38 AM',
            amount: 375,
            status: 'Paid',
            type: 'Sale',
        },
        {
            id: '3',
            title: 'Sale #2',
            party: 'Shibu',
            date: '07 Feb 2026',
            time: '10:33 AM',
            amount: 375,
            status: 'Unpaid',
            type: 'Sale',
        },
        {
            id: '4',
            title: 'Payment In #1',
            party: 'Shibu',
            date: '06 Feb 2026',
            time: '11:10 AM',
            amount: 500,
            status: 'Paid',
            type: 'Payment',
        },
    ];

    return (
        <DashboardLayout user={auth.user}>
            <div className="min-h-screen bg-gray-50 p-4 md:p-6">
                {/* PAGE HEADER */}
                <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            Transactions
                        </h1>
                        <p className="text-sm text-gray-500">
                            Manage your sales, purchases, and payments
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <button onClick={() => setIsIncomeModalOpen(true)} className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 font-semibold text-white shadow-sm transition-all hover:bg-emerald-600 md:flex-none">
                            <Plus className="h-4 w-4" /> Add Income
                        </button>
                        <button onClick={() => setIsExpenseModalOpen(true)} className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-rose-500 px-4 py-2.5 font-semibold text-white shadow-sm transition-all hover:bg-rose-600 md:flex-none">
                            <Plus className="h-4 w-4" /> Add Expense
                        </button>
                    </div>
                </div>

                {/* TOP FILTER SECTION (Desktop & Mobile optimized) */}
                <div className="mb-6 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                    <div className="flex flex-col items-center gap-4 md:flex-row">
                        <div className="relative w-full flex-1">
                            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search transactions..."
                                className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pr-4 pl-10 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                            />
                        </div>
                        <div className="flex w-full gap-2 md:w-auto">
                            <select className="flex-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500 md:w-40">
                                <option>All Types</option>
                                <option>Sale</option>
                                <option>Purchase</option>
                                <option>Payment In</option>
                            </select>
                            <button className="rounded-lg border border-gray-200 p-2 hover:bg-gray-50">
                                <Calendar className="h-5 w-5 text-gray-600" />
                            </button>
                            <button className="rounded-lg border border-gray-200 p-2 hover:bg-gray-50">
                                <Download className="h-5 w-5 text-gray-600" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* DESKTOP TABLE VIEW */}
                <div className="hidden overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm md:block">
                    <table className="w-full border-collapse text-left">
                        <thead className="border-b border-gray-200 bg-gray-50">
                            <tr>
                                <th className="px-6 py-4 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                                    Date & Time
                                </th>
                                <th className="px-6 py-4 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                                    Transaction
                                </th>
                                <th className="px-6 py-4 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                                    Party
                                </th>
                                <th className="px-6 py-4 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                                    Amount
                                </th>
                                <th className="px-6 py-4 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                                    Status
                                </th>
                                <th className="px-6 py-4 text-right text-xs font-semibold tracking-wider text-gray-500 uppercase">
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {transactions.map((tx) => (
                                <tr
                                    key={tx.id}
                                    className="transition-colors hover:bg-gray-50"
                                >
                                    <td className="px-6 py-4">
                                        <div className="text-sm font-medium text-gray-900">
                                            {tx.date}
                                        </div>
                                        <div className="text-xs text-gray-400">
                                            {tx.time}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={`rounded px-2 py-1 text-xs font-bold ${
                                                tx.type === 'Purchase'
                                                    ? 'bg-rose-50 text-rose-600'
                                                    : tx.type === 'Sale'
                                                      ? 'bg-sky-50 text-sky-600'
                                                      : 'bg-emerald-50 text-emerald-600'
                                            }`}
                                        >
                                            {tx.title}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-medium text-gray-700">
                                        {tx.party}
                                    </td>
                                    <td className="px-6 py-4 text-sm font-bold text-gray-900">
                                        Tk. {tx.amount.toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-bold ${
                                                tx.status === 'Paid'
                                                    ? 'bg-emerald-100 text-emerald-700'
                                                    : 'bg-rose-100 text-rose-700'
                                            }`}
                                        >
                                            {tx.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-gray-400 hover:text-gray-600">
                                            <MoreVertical className="h-5 w-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* MOBILE CARD VIEW (Matches your screenshot) */}
                <div className="space-y-3 md:hidden">
                    {transactions.map((tx) => (
                        <div
                            key={tx.id}
                            className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm"
                        >
                            <div className="mb-2 flex items-start justify-between">
                                <div>
                                    <p
                                        className={`text-[10px] font-bold tracking-tighter uppercase ${
                                            tx.type === 'Purchase'
                                                ? 'text-rose-500'
                                                : tx.type === 'Sale'
                                                  ? 'text-sky-500'
                                                  : 'text-emerald-500'
                                        }`}
                                    >
                                        {tx.title}
                                    </p>
                                    <h3 className="text-base font-bold text-gray-900">
                                        {tx.party}
                                    </h3>
                                    <p className="mt-0.5 text-[11px] text-gray-400">
                                        {tx.date} • {tx.time}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-base font-bold text-gray-900">
                                        Tk. {tx.amount.toLocaleString()}
                                    </p>
                                    <span
                                        className={`mt-1 inline-block rounded px-2 py-0.5 text-[10px] font-bold ${
                                            tx.status === 'Paid'
                                                ? 'bg-emerald-100 text-emerald-700'
                                                : 'bg-rose-100 text-rose-700'
                                        }`}
                                    >
                                        {tx.status}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <AddIncomeModal
                isOpen={isIncomeModalOpen}
                onClose={() => setIsIncomeModalOpen(false)}
            />
            <AddExpenseModal
                isOpen={isExpenseModalOpen}
                onClose={() => setIsExpenseModalOpen(false)}
            />
        </DashboardLayout>
    );
};

export default TransactionsPage;
