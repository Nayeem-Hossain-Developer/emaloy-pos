import React, { useState, useRef } from 'react';
import { X, Calendar, ChevronDown, Trash2, Plus, Camera, Image as ImageIcon } from 'lucide-react';

interface ExpensItem {
    id: string;
    name: string;
    quantity: number;
    rate: number;
}

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

const AddExpenseModal: React.FC<Props> = ({ isOpen, onClose }) => {
    // Form States
    const [ExpenseNo, setExpenseNo] = useState('1');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [category, setCategory] = useState('');
    const [items, setItems] = useState<ExpensItem[]>([]);
    const [paymentMethod, setPaymentMethod] = useState('Cash');
    const [remarks, setRemarks] = useState('');
    const [attachment, setAttachment] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const fileInputRef = useRef<HTMLInputElement>(null);

    // Auto-calculate Total Amount
    const totalAmount = items.reduce((sum, item) => sum + (item.quantity * item.rate), 0);

    // Handlers
    const addRow = () => {
        const newItem: ExpensItem = {
            id: crypto.randomUUID(),
            name: '',
            quantity: 1,
            rate: 0
        };
        setItems([...items, newItem]);
    };

    const updateItem = (id: string, field: keyof ExpensItem, value: any) => {
        setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
    };

    const deleteRow = (id: string) => {
        setItems(items.filter(item => item.id !== id));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setAttachment(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const removeImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setAttachment(null);
        setPreviewUrl(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            {/* Main Container - Fixed height with flex-col */}
            <div className="flex flex-col w-full max-w-2xl max-h-[85vh] overflow-hidden rounded-2xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200 border border-slate-200">

                {/* 1. FIXED HEADER */}
                <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 bg-white shrink-0">
                    <h2 className="text-xl font-black text-slate-900">Add Expense</h2>
                    <button onClick={onClose} className="rounded-full p-1 text-slate-500 hover:bg-slate-100 transition-colors">
                        <X size={22} />
                    </button>
                </div>

                {/* 2. SCROLLABLE BODY with Thin Scrollbar */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-thin-scrollbar bg-white">

                    {/* Top Row: Expense No & Date */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                            <div className="flex justify-between items-center px-0.5">
                                <label className="text-xs font-bold text-slate-700 uppercase tracking-tight">Expense No.</label>
                                <span className="text-[10px] font-black text-emerald-600 uppercase"></span>
                            </div>
                            <input
                                type="text"
                                value={ExpenseNo}
                                onChange={(e) => setExpenseNo(e.target.value)}
                                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-800 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-700 uppercase tracking-tight px-0.5">Date</label>
                            <div className="relative">
                                <input
                                    type="date"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-800 outline-none focus:border-emerald-500 appearance-none"
                                />
                                <Calendar size={18} className="absolute right-4 top-2.5 text-slate-500 pointer-events-none" />
                            </div>
                        </div>
                    </div>

                    {/* Expense Category */}
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-tight px-0.5">Expense Category</label>
                        <div className="relative">
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="w-full appearance-none rounded-xl border border-emerald-600/40 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 outline-none focus:ring-2 focus:ring-emerald-500/20"
                            >
                                <option value="">Search for category</option>
                                <option value="Grants">Grants & Funding</option>
                                <option value="Sponsorships">Sponsorships</option>
                                <option value="Commission">Commission</option>
                            </select>
                            <ChevronDown size={18} className="absolute right-4 top-3 text-slate-500 pointer-events-none" />
                        </div>
                    </div>

                    {/* Items Table Area */}
                    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-100 text-[11px] font-black uppercase text-slate-600 border-b border-slate-200">
                                <tr>
                                    <th className="px-5 py-3.5">Name</th>
                                    <th className="px-5 py-3.5 w-24">Qty</th>
                                    <th className="px-5 py-3.5 w-36">Rate</th>
                                    <th className="px-5 py-3.5 w-12 text-center"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {items.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="py-8 text-center text-slate-400 text-xs italic">No items added yet.</td>
                                    </tr>
                                ) : (
                                    items.map((item) => (
                                        <tr key={item.id} className="hover:bg-slate-50/50">
                                            <td className="p-3 pl-5">
                                                <input
                                                    placeholder="Item name"
                                                    className="w-full bg-transparent font-medium text-slate-800 outline-none placeholder:text-slate-300"
                                                    value={item.name}
                                                    onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                                                />
                                            </td>
                                            <td className="p-3">
                                                <input
                                                    type="number"
                                                    className="w-full bg-transparent font-bold text-slate-800 outline-none"
                                                    value={item.quantity}
                                                    onChange={(e) => updateItem(item.id, 'quantity', Number(e.target.value))}
                                                />
                                            </td>
                                            <td className="p-3">
                                                <div className="flex items-center gap-1 font-bold text-slate-800">
                                                    <span className="text-slate-400 font-medium text-xs">Tk.</span>
                                                    <input
                                                        type="number"
                                                        className="w-full bg-transparent outline-none"
                                                        value={item.rate}
                                                        onChange={(e) => updateItem(item.id, 'rate', Number(e.target.value))}
                                                    />
                                                </div>
                                            </td>
                                            <td className="p-3 text-center">
                                                {/* Trash icon always visible */}
                                                <button onClick={() => deleteRow(item.id)} className="text-red-500 hover:text-red-700 transition-colors">
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                        <button
                            onClick={addRow}
                            className="flex items-center justify-center gap-2 px-4 py-4 text-xs font-black text-emerald-600 hover:bg-emerald-50 transition-colors w-full border-t border-slate-100 uppercase tracking-widest"
                        >
                            <Plus size={16} strokeWidth={3} /> Add Expense Item
                        </button>
                    </div>

                    {/* Total & Payment Method */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-700 uppercase tracking-tight px-0.5">Total Amount</label>
                            <div className="w-full rounded-xl border border-slate-300 bg-slate-100 px-4 py-2.5 text-base font-black text-slate-900">
                                Tk. {totalAmount.toLocaleString()}
                            </div>
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-700 uppercase tracking-tight px-0.5">Payment Method</label>
                            <div className="relative">
                                <select
                                    value={paymentMethod}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    className="w-full appearance-none rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 outline-none focus:border-emerald-500"
                                >
                                    <option value="Cash">Cash</option>
                                    <option value="Bank">Bank Transfer</option>
                                    <option value="Mobile">Mobile Banking</option>
                                </select>
                                <ChevronDown size={18} className="absolute right-4 top-3 text-slate-500 pointer-events-none" />
                            </div>
                        </div>
                    </div>

                    {/* Remarks & Attachment */}
                    <div className="space-y-5">
                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-700 uppercase tracking-tight px-0.5">Remarks</label>
                            <textarea
                                placeholder="Enter remarks here..."
                                rows={3}
                                value={remarks}
                                onChange={(e) => setRemarks(e.target.value)}
                                className="w-full rounded-xl border border-slate-300 p-4 text-sm font-medium text-slate-800 outline-none focus:border-emerald-500"
                            />
                        </div>

                        {/* Image Selection Box with Preview Inside */}
                        <div className="relative group">
                            <button
                                onClick={() => fileInputRef.current?.click()}
                                className={`flex h-24 w-24 items-center justify-center rounded-2xl border-2 border-dashed transition-all overflow-hidden ${
                                    previewUrl ? 'border-emerald-500' : 'border-slate-300 text-slate-400 hover:border-emerald-500 hover:text-emerald-500'
                                }`}
                            >
                                {previewUrl ? (
                                    <img src={previewUrl} className="h-full w-full object-cover" alt="Selected" />
                                ) : (
                                    <Camera size={32} />
                                )}
                            </button>

                            {previewUrl && (
                                <button
                                    onClick={removeImage}
                                    className="absolute -left-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-white shadow-lg hover:bg-red-700"
                                >
                                    <X size={14} strokeWidth={3} />
                                </button>
                            )}
                            <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} accept="image/*" />
                        </div>
                    </div>
                </div>

                {/* 3. FIXED FOOTER */}
                <div className="flex items-center justify-end gap-3 border-t border-slate-200 bg-slate-50 px-6 py-5 shrink-0">
                    <button className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-black text-slate-700 hover:bg-slate-100 transition-all">
                        Save & New
                    </button>
                    <button className="rounded-xl bg-emerald-600 px-8 py-2.5 text-sm font-black text-white hover:bg-emerald-700 shadow-lg shadow-emerald-200 transition-all">
                        Save Expense
                    </button>
                </div>
            </div>

            {/* Custom Thin Scrollbar CSS (Inject in global.css or use inline style) */}
            <style>{`
                .custom-thin-scrollbar::-webkit-scrollbar {
                    width: 5px;
                }
                .custom-thin-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-thin-scrollbar::-webkit-scrollbar-thumb {
                    background: #cbd5e1;
                    border-radius: 10px;
                }
                .custom-thin-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: #94a3b8;
                }
            `}</style>
        </div>
    );
};

export default AddExpenseModal;
