import React, { useState, useMemo } from 'react';
import {
  ArrowLeft, MoreVertical, Phone, MessageSquare, Clock,
  Gift, FileText, ChevronRight, Search, SlidersHorizontal, Plus
} from 'lucide-react';

interface Transaction {
  id: string;
  type: 'Sale' | 'Payment In' | 'Payment Out' | 'Opening Balance';
  refNo?: string;
  date: string;
  time: string;
  amount: number;
  balance: number;
  status?: 'Unpaid' | 'Paid';
}

const CustomerTransactionsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  // Data matching the uploaded screenshots
  const [transactions] = useState<Transaction[]>([
    { id: '4', type: 'Sale', refNo: '#2', date: '07 Feb 2026', time: '10:33 AM', amount: 375, balance: 4560, status: 'Unpaid' },
    { id: '3', type: 'Payment In', refNo: '#1', date: '06 Feb 2026', time: '11:10 AM', amount: 500, balance: 4185 },
    { id: '2', type: 'Payment Out', refNo: '#1', date: '06 Feb 2026', time: '11:07 AM', amount: 400, balance: 4685 },
    { id: '1', type: 'Opening Balance', date: '06 Feb 2026', time: '10:59 AM', amount: 4285, balance: 4285 }
  ]);

  // Functional Search & Filter
  const filteredTransactions = useMemo(() => {
    return transactions.filter(trx =>
      trx.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (trx.refNo && trx.refNo.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [searchQuery, transactions]);

  return (
    <div className="flex flex-col h-screen bg-[#F8FAFC] font-sans text-slate-900 overflow-hidden">

      {/* --- HEADER SECTION --- */}
      <div className="bg-white px-4 pt-3 pb-2 shrink-0 border-b border-slate-100 shadow-sm z-30">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <button className="p-1 -ml-1 hover:bg-slate-100 rounded-full transition-colors">
              <ArrowLeft size={24} strokeWidth={2.5} className="text-slate-700" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600 border border-white shadow-sm">
                S
              </div>
              <div>
                <h1 className="text-[17px] font-extrabold text-slate-900 leading-tight">Shibu</h1>
                <p className="text-[11px] text-slate-400 font-semibold tracking-wide uppercase">Tap to view profile</p>
              </div>
            </div>
          </div>
          <button className="p-1 text-slate-400">
            <MoreVertical size={22} />
          </button>
        </div>

        {/* Balance Area */}
        <div className="flex items-end justify-between px-1 mb-5">
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">To Receive</p>
            <h2 className="text-3xl font-black text-emerald-500 tracking-tight">Tk. 4,560</h2>
          </div>
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-50 border border-slate-100 hover:bg-slate-100 transition-all group">
            <FileText size={18} className="text-slate-600 group-hover:text-emerald-500" />
            <span className="font-bold text-[13px] text-slate-700">View Report</span>
            <ChevronRight size={14} className="text-slate-300" />
          </button>
        </div>

        {/* Quick Action Icons */}
        <div className="grid grid-cols-4 gap-1 border-t border-slate-50 pt-2">
          {[
            { icon: <Phone size={20} />, label: 'Phone' },
            { icon: <MessageSquare size={20} />, label: 'Message' },
            { icon: <Clock size={20} />, label: 'Reminder' },
            { icon: <Gift size={20} />, label: 'Invite', color: 'text-amber-500' }
          ].map((action, i) => (
            <button key={i} className="flex flex-col items-center gap-1 py-2 hover:bg-slate-50 rounded-xl transition-all active:scale-90">
              <div className={`${action.color || 'text-slate-500'}`}>{action.icon}</div>
              <span className="text-[10px] font-bold text-slate-400 uppercase">{action.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* --- SCROLLABLE TRANSACTIONS --- */}
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-32 custom-scrollbar">

        {/* Search Bar */}
        <div className="flex gap-2 mb-4 sticky top-0 z-20">
          <div className="relative flex-1 group">
            <Search size={18} className="absolute left-3.5 top-3 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
            <input
              type="text"
              placeholder="Search for note, type..."
              className="w-full bg-white border border-slate-200 rounded-2xl py-2.5 pl-11 pr-4 text-[14px] font-medium outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/5 shadow-sm transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="p-3 bg-white border border-slate-200 rounded-2xl shadow-sm text-slate-500 hover:bg-slate-50 transition-colors">
            <SlidersHorizontal size={20} />
          </button>
        </div>

        {/* List of Cards */}
        <div className="space-y-3">
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((trx) => (
              <div key={trx.id} className="bg-white rounded-[24px] p-4 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] border border-slate-50 hover:border-emerald-100 transition-all active:scale-[0.98]">
                <div className="flex justify-between items-start">
                  <div className="space-y-0.5">
                    <h3 className="font-extrabold text-slate-800 text-[15px]">
                      {trx.type} {trx.refNo}
                    </h3>
                    <p className="text-[11px] font-bold text-slate-400">
                      {trx.date} • {trx.time}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={`font-black text-[16px] ${
                      trx.type === 'Payment Out' ? 'text-rose-500' :
                      trx.type === 'Payment In' ? 'text-emerald-500' : 'text-slate-900'
                    }`}>
                      Tk. {trx.amount.toLocaleString()}
                    </p>
                    {trx.status && (
                      <span className="inline-block mt-1 text-[9px] font-black px-2 py-0.5 rounded bg-rose-50 text-rose-500 uppercase tracking-tighter">
                        {trx.status}
                      </span>
                    )}
                  </div>
                </div>

                {/* Balance Badge exactly like the image */}
                <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between">
                  <div className="bg-emerald-50/70 border border-emerald-100/50 px-2.5 py-0.5 rounded-lg">
                    <span className="text-[11px] font-bold text-emerald-600">
                      Bal: Tk. {trx.balance.toLocaleString()}
                    </span>
                  </div>
                  <ChevronRight size={14} className="text-slate-200" />
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-20 opacity-30">
              <Search size={48} className="mb-2" />
              <p className="font-bold">No entries found</p>
            </div>
          )}
        </div>
      </div>

      {/* --- FLOATING BOTTOM ACTION BAR --- */}
      <div className="fixed bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-white via-white/90 to-transparent pointer-events-none">
        <div className="max-w-md mx-auto flex items-center gap-3 pointer-events-auto">
          <button className="flex-1 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-black py-4 rounded-full shadow-lg shadow-emerald-200 transition-all flex items-center justify-center uppercase tracking-widest text-xs">
            Payment In
          </button>

          <button className="w-14 h-14 bg-white border-2 border-slate-50 rounded-full shadow-2xl flex items-center justify-center text-emerald-500 hover:bg-slate-50 transition-all active:rotate-90">
            <Plus size={32} strokeWidth={3} />
          </button>

          <button className="flex-1 bg-sky-500 hover:bg-sky-600 active:scale-95 text-white font-black py-4 rounded-full shadow-lg shadow-sky-200 transition-all flex items-center justify-center uppercase tracking-widest text-xs">
            New Sale
          </button>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 0px; /* Hide scrollbar for mobile feel */
        }
        @media (min-width: 1024px) {
          .custom-scrollbar::-webkit-scrollbar { width: 5px; }
          .custom-scrollbar::-webkit-scrollbar-thumb { background: #E2E8F0; border-radius: 10px; }
        }
      `}} />
    </div>
  );
};

export default CustomerTransactionsPage;
