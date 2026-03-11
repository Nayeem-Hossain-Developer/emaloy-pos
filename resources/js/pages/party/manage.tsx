import React, { useMemo, useState } from 'react';
import { Head } from '@inertiajs/react';
import {
    Search,
    Filter,
    FileText,
    Plus,
    UserPlus,
    MoreVertical,
    Phone,
    ArrowUpRight,
    ArrowDownLeft,
    Send,
    Info,
    X,
    Camera,
    Calendar,
    ChevronDown,
    Pencil,
    User,
    ChevronLeft,
} from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import AddPartyModal from '@/components/party/AddPartyModal';

export default function PartiesPage({ auth }: { auth: any }) {
    const [showAddModal, setShowAddModal] = useState(false);
    const [activeTab, setActiveTab] = useState('All');
    const [selectedParty, setSelectedParty] = useState<any>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterType, setFilterType] = useState('All');

    // Mock Data based on images
    const [parties, setParties] = useState([
        {
            id: 1,
            name: 'Cash Transactions',
            phone: '01829094124',
            balance: 0,
            type: 'Customer',
            status: 'Neutral',
        },
        {
            id: 2,
            name: 'Shibu',
            phone: '01546325467',
            balance: 4560,
            type: 'Customer',
            status: 'To Receive',
        },
        {
            id: 3,
            name: 'ACI',
            phone: '01953334485',
            balance: 17620,
            type: 'Supplier',
            status: 'To Give',
        },
    ]);

    const filteredParties = useMemo(() => {
        return parties.filter((party) => {
            const matchesSearch =
                party.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                party.phone.includes(searchQuery);

            let matchesFilter = true;
            if (filterType === 'Customer')
                matchesFilter = party.type === 'Customer';
            if (filterType === 'Supplier')
                matchesFilter = party.type === 'Supplier';
            if (filterType === 'All Payment') matchesFilter = party.balance > 0;

            return matchesSearch && matchesFilter;
        });
    }, [parties, searchQuery, filterType]);

    const handleAddParty = (newParty: any) => {
        setParties([newParty, ...parties]);
        setSelectedParty(newParty);
    };

    return (
        <DashboardLayout user={auth.user}>
            <div className="min-h-screen bg-[#F8F9FA]">
                <Head title="Parties Management" />

                <div className="flex h-[calc(100vh-64px)] flex-col overflow-hidden md:flex-row">
                    {/* --- LEFT SIDE: PARTIES LIST --- */}
                    <div className="flex h-full w-full flex-col border-r bg-white md:w-[400px]">
                        {/* Header */}
                        <div className="space-y-4 border-b p-4">
                            <div className="flex items-center justify-between">
                                <h1 className="text-xl font-bold text-slate-800">
                                    Parties
                                </h1>

                                {/* Desktop Add Button */}
                                <div className="hidden md:block">
                                    <button
                                        onClick={() => setShowAddModal(true)}
                                        className="flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-2.5 text-xs font-bold text-white shadow-lg shadow-emerald-100"
                                    >
                                        <Plus size={16} /> Add New Party
                                    </button>
                                </div>

                                <div className="flex gap-2 md:hidden">
                                    <button className="p-2 text-slate-500">
                                        <Filter size={20} />
                                    </button>
                                    <button className="p-2 text-slate-500">
                                        <FileText size={20} />
                                    </button>
                                </div>
                            </div>

                            {/* Search & Desktop Filters */}
                            <div className="relative">
                                <Search
                                    className="absolute top-1/2 left-3 -translate-y-1/2 text-slate-400"
                                    size={18}
                                />
                                <input
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                    className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-4 pl-10 text-sm ring-emerald-500/20 outline-none focus:ring-2"
                                    placeholder="Search parties..."
                                />
                            </div>

                            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
                                {/* Static Filter Buttons */}
                                {['All', 'Customer', 'Supplier'].map((f) => (
                                    <button
                                        key={f}
                                        onClick={() => setFilterType(f)}
                                        className={`rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                                            filterType === f
                                                ? 'bg-emerald-500 text-white'
                                                : 'bg-slate-100 text-slate-600'
                                        }`}
                                    >
                                        {f}
                                    </button>
                                ))}

                                {/* Dropdown for All Payment */}
                                <div className="relative">
                                    <select
                                        value={
                                            [
                                                'To Receive',
                                                'To Give',
                                                'All Payment',
                                            ].includes(filterType)
                                                ? filterType
                                                : 'All Payment'
                                        }
                                        onChange={(e) =>
                                            setFilterType(e.target.value)
                                        }
                                        className={`cursor-pointer appearance-none rounded-full py-1.5 pr-8 pl-4 text-xs font-semibold whitespace-nowrap transition-colors outline-none ${
                                            [
                                                'To Receive',
                                                'To Give',
                                                'All Payment',
                                            ].includes(filterType)
                                                ? 'bg-emerald-500 text-white'
                                                : 'bg-slate-100 text-slate-600'
                                        }`}
                                    >
                                        <option value="All Payment">
                                            All Payment
                                        </option>
                                        <option value="To Receive">
                                            To Receive
                                        </option>
                                        <option value="To Give">To Give</option>
                                    </select>
                                    {/* Custom Chevron for the Select */}
                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                                        <ChevronDown
                                            size={12}
                                            className={
                                                [
                                                    'To Receive',
                                                    'To Give',
                                                    'All Payment',
                                                ].includes(filterType)
                                                    ? 'text-white'
                                                    : 'text-slate-600'
                                            }
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Parties List Scroll Area */}
                        <div className="flex-1 divide-y divide-slate-100 overflow-y-auto">
                            {filteredParties.length > 0 ? (
                                filteredParties.map((party) => (
                                    <div
                                        key={party.id}
                                        onClick={() => setSelectedParty(party)}
                                        className={`flex cursor-pointer items-center gap-4 p-4 hover:bg-slate-50 ${selectedParty?.id === party.id ? 'border-r-4 border-emerald-500 bg-emerald-50 border-b border-b-slate-100' : ''}`}
                                    >
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 font-bold text-slate-500">
                                            {party.name.charAt(0)}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <h3 className="truncate text-sm font-bold text-slate-800">
                                                {party.name}
                                            </h3>
                                            <p className="text-xs text-slate-400">
                                                {party.phone}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p
                                                className={`text-sm font-bold ${party.status === 'To Receive' ? 'text-emerald-600' : party.status === 'To Give' ? 'text-red-500' : 'text-slate-400'}`}
                                            >
                                                Tk.{' '}
                                                {party.balance.toLocaleString()}
                                            </p>
                                            <p className="text-[9px] font-bold text-slate-400 uppercase">
                                                {party.status}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-8 text-center text-sm text-slate-400">
                                    No parties found
                                </div>
                            )}
                        </div>

                        {/* Mobile Floating Action Button */}
                        <div className="fixed right-4 bottom-20 md:hidden">
                            <button
                                onClick={() => setShowAddModal(true)}
                                className="flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 font-bold text-white shadow-lg shadow-emerald-200"
                            >
                                <UserPlus size={20} /> New Party
                            </button>
                        </div>
                    </div>

                    {/* --- RIGHT SIDE: PARTY DETAILS (Desktop Only) --- */}
                    <div className="hidden flex-1 flex-col bg-slate-50/50 md:flex">
                        {selectedParty ? (
                            <>
                                {/* Profile Header */}
                                <div className="flex items-start justify-between border-b bg-white p-6">
                                    <div className="flex items-center gap-5">
                                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500 text-2xl font-black text-white">
                                            {selectedParty.name.charAt(0)}
                                        </div>
                                        <div>
                                            <h2 className="text-2xl font-black text-slate-800">
                                                {selectedParty.name}
                                            </h2>
                                            <p className="font-medium text-slate-500">
                                                {selectedParty.phone}
                                            </p>
                                            <div className="mt-2 flex gap-2">
                                                <button className="flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-200">
                                                    <Pencil size={14} /> Manage
                                                    Party
                                                </button>
                                                <button className="rounded-lg bg-slate-100 p-1.5 text-slate-600 hover:bg-slate-200">
                                                    <FileText size={14} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="space-y-2 text-right">
                                        <p className="text-xs font-bold tracking-widest text-slate-400 uppercase">
                                            Receivable
                                        </p>
                                        <p className="text-2xl font-black text-emerald-600">
                                            Tk. {selectedParty.balance}
                                        </p>
                                        <button className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 shadow-sm transition-all hover:bg-white">
                                            <Send size={14} /> Send Reminder
                                        </button>
                                    </div>
                                </div>

                                {/* Transactions Table */}
                                <div className="flex-1 overflow-y-auto p-8">
                                    <div className="mb-6 flex items-center justify-between">
                                        <h3 className="text-lg font-black text-slate-800">
                                            Transactions (1)
                                        </h3>
                                        <div className="flex gap-3">
                                            <button className="rounded-lg border border-slate-200 bg-white p-2 text-slate-500 shadow-sm">
                                                <Search size={18} />
                                            </button>
                                            <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600 shadow-sm">
                                                <Filter size={16} /> Sort
                                            </button>
                                            <button className="flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2 text-xs font-bold text-white shadow-lg shadow-emerald-100">
                                                <Plus size={16} /> Add
                                                Transaction
                                            </button>
                                        </div>
                                    </div>

                                    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
                                        <table className="w-full text-left">
                                            <thead>
                                                <tr className="border-b bg-slate-50/50 text-[11px] font-black tracking-widest text-slate-400 uppercase">
                                                    <th className="px-6 py-4">
                                                        Type
                                                    </th>
                                                    <th className="px-6 py-4">
                                                        Date
                                                    </th>
                                                    <th className="px-6 py-4">
                                                        Total
                                                    </th>
                                                    <th className="px-6 py-4">
                                                        Status
                                                    </th>
                                                    <th className="px-6 py-4">
                                                        Balance
                                                    </th>
                                                    <th className="px-6 py-4 text-right">
                                                        Remarks
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-50">
                                                <tr className="text-sm">
                                                    <td className="px-6 py-5 font-medium text-slate-600">
                                                        Opening Balance
                                                    </td>
                                                    <td className="px-6 py-5 text-slate-500">
                                                        02 Mar 2026
                                                    </td>
                                                    <td className="px-6 py-5 font-bold">
                                                        Tk. 500
                                                    </td>
                                                    <td className="px-6 py-5 text-slate-300">
                                                        --
                                                    </td>
                                                    <td className="px-6 py-5 text-base font-bold text-emerald-600">
                                                        Tk. 500
                                                    </td>
                                                    <td className="px-6 py-5 text-right text-slate-300">
                                                        --
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="flex flex-1 flex-col items-center justify-center space-y-4 text-slate-400">
                                <div className="rounded-full bg-white p-6 shadow-xl shadow-slate-200/50">
                                    <User
                                        size={48}
                                        className="text-slate-200"
                                    />
                                </div>
                                <div className="text-center">
                                    <h3 className="font-bold text-slate-600">
                                        Select a party
                                    </h3>
                                    <p className="text-xs">
                                        Select from the list to view transaction
                                        history
                                    </p>
                                </div>
                                <button
                                    onClick={() => setShowAddModal(true)}
                                    className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-2.5 text-xs font-bold text-white shadow-lg shadow-emerald-100"
                                >
                                    <Plus size={16} /> Add New Party
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* --- ADD NEW PARTY MODAL (Desktop & Mobile) --- */}
                <AddPartyModal
                    isOpen={showAddModal}
                    onClose={() => setShowAddModal(false)}
                    onSave={handleAddParty}
                />
            </div>
        </DashboardLayout>
    );
}
