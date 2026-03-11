import React, { useState, useEffect } from 'react';
import { X, Link as LinkIcon } from 'lucide-react';

interface EditItemModalProps {
    item: any;
    onClose: () => void;
    onSave: (updatedItem: any) => void;
}

export default function EditItemModal({ item, onClose, onSave }: EditItemModalProps) {
    const [qty, setQty] = useState(item.cartQty);
    const [price, setPrice] = useState(item.price);
    const [discPercent, setDiscPercent] = useState(item.discountPercent || 0);
    const [discAmount, setDiscAmount] = useState(item.discountAmount || 0);

    const subtotal = qty * price;
    const totalAmount = subtotal - discAmount;

    const handlePercentChange = (val: number) => {
        setDiscPercent(val);
        setDiscAmount((subtotal * val) / 100);
    };

    const handleAmountChange = (val: number) => {
        setDiscAmount(val);
        setDiscPercent(subtotal > 0 ? (val / subtotal) * 100 : 0);
    };

    return (
        <div className="fixed inset-0 z-[3000] flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
                <h2 className="mb-6 text-xl font-bold text-slate-800">Edit Billing Item</h2>

                <div className="space-y-4">
                    {/* Item Name (Read Only) */}
                    <div className="relative">
                        <label className="absolute -top-2 left-3 bg-white px-1 text-xs font-medium text-slate-400">Item Name</label>
                        <input value={item.name} readOnly className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-700 outline-none bg-slate-50" />
                    </div>

                    {/* Quantity */}
                    <div className="relative">
                        <label className="absolute -top-2 left-3 bg-white px-1 text-xs font-medium text-slate-400">Quantity</label>
                        <input
                            type="number"
                            value={qty}
                            onChange={(e) => setQty(Number(e.target.value))}
                            className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-emerald-500"
                        />
                    </div>

                    {/* Rate/Price */}
                    <div className="relative">
                        <label className="absolute -top-2 left-3 bg-white px-1 text-xs font-medium text-slate-400">Rate</label>
                        <div className="flex items-center rounded-xl border border-slate-200 px-3 py-2 focus-within:border-emerald-500">
                            <span className="mr-2 text-slate-500">Tk.</span>
                            <input
                                type="number"
                                value={price}
                                onChange={(e) => setPrice(Number(e.target.value))}
                                className="w-full outline-none"
                            />
                        </div>
                    </div>

                    {/* Discount Section */}
                    <div className="flex items-center gap-3">
                        <div className="relative flex-1">
                            <input
                                placeholder="Discount %"
                                type="number"
                                value={discPercent || ''}
                                onChange={(e) => handlePercentChange(Number(e.target.value))}
                                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-center outline-none focus:border-emerald-500"
                            />
                        </div>
                        <LinkIcon size={18} className="text-emerald-500" />
                        <div className="relative flex-1">
                            <input
                                placeholder="Discount Am..."
                                type="number"
                                value={discAmount || ''}
                                onChange={(e) => handleAmountChange(Number(e.target.value))}
                                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-center outline-none focus:border-emerald-500"
                            />
                        </div>
                    </div>

                    {/* Total Amount Box */}
                    <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
                        <span className="text-slate-500 font-medium">Total Amount</span>
                        <span className="text-lg font-bold text-slate-800">Tk. {totalAmount}</span>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3 pt-2">
                        <button
                            onClick={onClose}
                            className="flex-1 rounded-xl border border-slate-200 py-2 font-bold text-slate-600 hover:bg-slate-50"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={() => onSave({ ...item, cartQty: qty, price, discountPercent: discPercent, discountAmount: discAmount })}
                            className="flex-1 rounded-xl bg-emerald-600 py-2 font-bold text-white hover:bg-emerald-700"
                        >
                            Save Item
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
