import React, { useState } from 'react';
import {
  Search, Filter, Plus, Calendar,
  MoreVertical, Download, ArrowUpDown
} from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';

// Assuming DashboardLayout is imported from your components folder
// import DashboardLayout from './layouts/DashboardLayout';

const TransactionsPage = ({ auth }: { auth: any }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');

  // Transaction data based on provided screenshots
  const transactions = [
    { id: '1', title: 'Purchase #1', party: 'ACI', date: '07 Feb 2026', time: '12:13 PM', amount: 12620, status: 'Unpaid', type: 'Purchase' },
    { id: '2', title: 'Sale #3', party: 'Cash Sale', date: '07 Feb 2026', time: '10:38 AM', amount: 375, status: 'Paid', type: 'Sale' },
    { id: '3', title: 'Sale #2', party: 'Shibu', date: '07 Feb 2026', time: '10:33 AM', amount: 375, status: 'Unpaid', type: 'Sale' },
    { id: '4', title: 'Payment In #1', party: 'Shibu', date: '06 Feb 2026', time: '11:10 AM', amount: 500, status: 'Paid', type: 'Payment' },
  ];

  return (
    <DashboardLayout user={auth.user}>
    <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
      {/* PAGE HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Transactions</h1>
          <p className="text-sm text-gray-500">Manage your sales, purchases, and payments</p>
        </div>
        <div className="flex gap-2">
          <button className="flex-1 md:flex-none bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 font-semibold transition-all shadow-sm">
            <Plus className="w-4 h-4" /> Add Income
          </button>
          <button className="flex-1 md:flex-none bg-rose-500 hover:bg-rose-600 text-white px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 font-semibold transition-all shadow-sm">
            <Plus className="w-4 h-4" /> Add Expense
          </button>
        </div>
      </div>

      {/* TOP FILTER SECTION (Desktop & Mobile optimized) */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 mb-6 shadow-sm">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search transactions..."
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <select className="flex-1 md:w-40 bg-white border border-gray-200 px-3 py-2 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500">
              <option>All Types</option>
              <option>Sale</option>
              <option>Purchase</option>
              <option>Payment In</option>
            </select>
            <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50">
              <Calendar className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50">
              <Download className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* DESKTOP TABLE VIEW */}
      <div className="hidden md:block bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date & Time</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Transaction</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Party</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {transactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900">{tx.date}</div>
                  <div className="text-xs text-gray-400">{tx.time}</div>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-xs font-bold px-2 py-1 rounded ${
                    tx.type === 'Purchase' ? 'bg-rose-50 text-rose-600' :
                    tx.type === 'Sale' ? 'bg-sky-50 text-sky-600' : 'bg-emerald-50 text-emerald-600'
                  }`}>
                    {tx.title}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700 font-medium">{tx.party}</td>
                <td className="px-6 py-4 text-sm font-bold text-gray-900">Tk. {tx.amount.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    tx.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                  }`}>
                    {tx.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-gray-400 hover:text-gray-600"><MoreVertical className="w-5 h-5"/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MOBILE CARD VIEW (Matches your screenshot) */}
      <div className="md:hidden space-y-3">
        {transactions.map((tx) => (
          <div key={tx.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className={`text-[10px] font-bold uppercase tracking-tighter ${
                  tx.type === 'Purchase' ? 'text-rose-500' :
                  tx.type === 'Sale' ? 'text-sky-500' : 'text-emerald-500'
                }`}>
                  {tx.title}
                </p>
                <h3 className="text-base font-bold text-gray-900">{tx.party}</h3>
                <p className="text-[11px] text-gray-400 mt-0.5">{tx.date} • {tx.time}</p>
              </div>
              <div className="text-right">
                <p className="text-base font-bold text-gray-900">Tk. {tx.amount.toLocaleString()}</p>
                <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold mt-1 ${
                  tx.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                }`}>
                  {tx.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    </DashboardLayout>
  );
};

export default TransactionsPage;
