import React, { useState, useMemo } from 'react';
import { Head } from '@inertiajs/react';
import {
    ChevronLeft, CalendarDays, PlusCircle, Pencil, Trash2, Tag, Percent, Truck, X, User,
    ChevronDown, CheckCircle2, DollarSign, Package, Search, Plus, Minus, Hash
} from 'lucide-react';

// --- Types ---
interface Variant { id: number; name: string; price: number; stock: number; }
interface Product {
    id: number; name: string; qty: number; price: number; purchasePrice: number;
    description: string; image: string; variants?: Variant[];
}
interface BillingItem extends Product { billingQty: number; selectedVariant?: Variant; }

export default function EditSalePage() {
    const [view, setView] = useState<'edit' | 'addItems'>('edit');
    const [billingItems, setBillingItems] = useState<BillingItem[]>([
        { id: 2, name: 'Roxol', qty: 117, price: 75, purchasePrice: 50, description: 'Syrup', image: 'https://cdn-icons-png.flaticon.com/512/822/822143.png', billingQty: 1 },
        { id: 1, name: 'box', qty: 103, price: 300, purchasePrice: 200, description: 'Medicine box', image: 'https://cdn-icons-png.flaticon.com/512/1043/1043431.png', billingQty: 1 },
    ]);

    const availableProducts: Product[] = [
        { id: 1, name: 'box', qty: 103, price: 300, purchasePrice: 200, description: 'medicine box', image: 'https://cdn-icons-png.flaticon.com/512/1043/1043431.png' },
        { id: 2, name: 'Roxol', qty: 117, price: 75, purchasePrice: 50, description: 'Syrup', image: 'https://cdn-icons-png.flaticon.com/512/822/822143.png' },
        { id: 3, name: 'Napa', qty: 500, price: 20, purchasePrice: 15, description: 'Tablet', image: 'https://cdn-icons-png.flaticon.com/512/822/822143.png' },
    ];

    const [adjustments, setAdjustments] = useState({ discount: 0, tax: 0, extra: 0 });
    const [editItemQtyModal, setEditItemQtyModal] = useState<BillingItem | null>(null);
    const [tempQtyInput, setTempQtyInput] = useState('');

    const subtotal = useMemo(() => billingItems.reduce((acc, item) => acc + (item.price * item.billingQty), 0), [billingItems]);
    const totalAmount = subtotal - adjustments.discount + adjustments.tax + adjustments.extra;

    const updateBillingQty = (id: number, delta: number) => {
        setBillingItems(prev => prev.map(item => {
            if (item.id === id) {
                const newQty = item.billingQty + delta;
                return newQty > 0 ? { ...item, billingQty: newQty } : item;
            }
            return item;
        }).filter(item => item.billingQty > 0));
    };

    const handleSaveQtyModal = () => {
        if (!editItemQtyModal) return;
        const val = parseInt(tempQtyInput);
        if (val > 0) {
            setBillingItems(prev => prev.map(i => i.id === editItemQtyModal.id ? { ...i, billingQty: val } : i));
            setEditItemQtyModal(null);
        }
    };

    // --- DESKTOP COMPONENTS ---
    const DesktopLayout = () => (
        <div className="hidden md:flex h-screen bg-[#F4F7F9] overflow-hidden">
            {/* Left Content: Items & Header */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="bg-white px-8 py-5 border-b flex justify-between items-center shadow-sm z-10">
                    <div className="flex items-center gap-4">
                        <div className="p-2 bg-slate-100 rounded-lg cursor-pointer hover:bg-slate-200 transition-colors">
                            <ChevronLeft size={20} className="text-slate-600" />
                        </div>
                        <div>
                            <h1 className="text-md font-black text-slate-800 tracking-tight">Edit Sale Order</h1>
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Invoice #3</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setView('addItems')}
                        className="text-sm flex items-center gap-2 bg-emerald-600 text-white px-3 py-1.5 rounded hover:bg-emerald-700 shadow-lg shadow-emerald-100 transition-all active:scale-95"
                    >
                        <Plus size={20} /> Add New Item
                    </button>
                </header>

                <div className="flex-1 overflow-y-auto p-8">
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-widest">
                                    <th className="px-6 py-4">Product Info</th>
                                    <th className="px-6 py-4">Price</th>
                                    <th className="px-6 py-4">Quantity</th>
                                    <th className="px-6 py-4">Total</th>
                                    <th className="px-6 py-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {billingItems.map(item => (
                                    <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center p-2">
                                                    <img src={item.image} alt="" className="object-contain" />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-slate-800">{item.name}</p>
                                                    <p className="text-xs text-slate-400 font-medium">SKU: PROD-{item.id}00</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 font-bold text-slate-600">Tk. {item.price}</td>
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-3 bg-slate-100 w-fit px-3 py-1.5 rounded-lg border border-slate-200">
                                                <button onClick={() => updateBillingQty(item.id, -1)} className="text-slate-500 hover:text-emerald-600"><Minus size={14}/></button>
                                                <span className="font-bold text-sm min-w-[20px] text-center">{item.billingQty}</span>
                                                <button onClick={() => updateBillingQty(item.id, 1)} className="text-slate-500 hover:text-emerald-600"><Plus size={14}/></button>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 font-black text-slate-800">Tk. {item.billingQty * item.price}</td>
                                        <td className="px-6 py-5 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button onClick={() => { setEditItemQtyModal(item); setTempQtyInput(item.billingQty.toString()); }} className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100"><Pencil size={16}/></button>
                                                <button onClick={() => updateBillingQty(item.id, -item.billingQty)} className="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-100"><Trash2 size={16}/></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Right Sidebar: Summary */}
            <div className="w-[400px] bg-white border-l border-slate-100 flex flex-col shadow-2xl">
                <div className="p-8 space-y-6 flex-1 overflow-y-auto">
                    <h2 className="text-lg font-black text-slate-800 mb-4">Order Summary</h2>

                    {/* Header Boxes */}
                    <div className="space-y-3">
                        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Customer</span>
                                <button className="text-[10px] font-bold text-emerald-600">CHANGE</button>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white rounded-lg shadow-sm"><User size={16} className="text-emerald-600"/></div>
                                <span className="font-bold text-slate-800">Cash Sale</span>
                            </div>
                        </div>

                        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Date & Time</span>
                            <div className="flex items-center gap-3 font-bold text-slate-800">
                                <CalendarDays size={16} className="text-slate-400"/> 07 Feb 2026, 07:32 PM
                            </div>
                        </div>
                    </div>

                    <div className="h-px bg-slate-100 my-6" />

                    {/* Adjustments */}
                    <div className="grid grid-cols-3 gap-2">
                        <button className="flex flex-col items-center p-3 border border-slate-100 rounded-xl hover:border-emerald-200 hover:bg-emerald-50 transition-all">
                            <Tag size={18} className="text-emerald-600 mb-1"/>
                            <span className="text-[10px] font-bold">Discount</span>
                        </button>
                        <button className="flex flex-col items-center p-3 border border-slate-100 rounded-xl hover:border-blue-200 hover:bg-blue-50 transition-all">
                            <Percent size={18} className="text-blue-600 mb-1"/>
                            <span className="text-[10px] font-bold">Tax</span>
                        </button>
                        <button className="flex flex-col items-center p-3 border border-slate-100 rounded-xl hover:border-amber-200 hover:bg-amber-50 transition-all">
                            <Truck size={18} className="text-amber-600 mb-1"/>
                            <span className="text-[10px] font-bold">Shipping</span>
                        </button>
                    </div>

                    {/* Final Calculations */}
                    <div className="space-y-3 pt-6">
                        <div className="flex justify-between text-sm font-bold text-slate-400">
                            <span>Subtotal</span>
                            <span>Tk. {subtotal}</span>
                        </div>
                        <div className="flex justify-between text-sm font-bold text-slate-400">
                            <span>Tax (0%)</span>
                            <span>+ Tk. {adjustments.tax}</span>
                        </div>
                        <div className="flex justify-between text-sm font-bold text-slate-400">
                            <span>Discount</span>
                            <span className="text-red-500">- Tk. {adjustments.discount}</span>
                        </div>
                        <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                            <span className="font-black text-slate-800">Total Amount</span>
                            <span className="font-black text-emerald-600">Tk. {totalAmount}</span>
                        </div>
                    </div>
                </div>

                <div className="p-8 border-t border-slate-50 bg-slate-50/50">
                    <button className="w-full py-3 bg-slate-900 text-white rounded-md font-bold text-base shadow-xl hover:bg-black transition-all active:scale-[0.98] flex items-center justify-center gap-3">
                        <CheckCircle2 size={20} className="text-emerald-400" /> Confirm Update
                    </button>
                </div>
            </div>
        </div>
    );

    // --- MOBILE COMPONENTS (UNCHANGED PER REQUEST) ---
    const MobileEditView = () => (
        <div className="flex flex-col h-full md:hidden">
            <div className="p-4 space-y-4 flex-1 overflow-y-auto pb-32">
                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white p-3 rounded-xl border">
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Invoice Number</p>
                        <p className="font-bold flex items-center justify-between">3 <ChevronDown size={14}/></p>
                    </div>
                    <div className="bg-white p-3 rounded-xl border">
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Date</p>
                        <p className="font-bold flex items-center justify-between">07 Feb 2026 <CalendarDays size={14}/></p>
                    </div>
                </div>
                <div className="bg-white p-4 rounded-xl border flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg"><DollarSign size={20}/></div>
                        <span className="font-bold text-base">Cash Sale</span>
                    </div>
                    <button className="text-xs font-bold text-emerald-600 border border-emerald-200 px-3 py-1 rounded-lg">Change</button>
                </div>
                <button onClick={() => setView('addItems')} className="w-full py-3 bg-white border-2 border-dashed border-emerald-200 rounded-xl flex items-center justify-center gap-2 text-emerald-600 font-bold">
                    <PlusCircle size={20}/> Add Items
                </button>
                <div className="bg-white rounded-xl border overflow-hidden">
                    <div className="p-3 border-b bg-slate-50 flex justify-between items-center"><span className="font-bold text-sm">Billing Items ({billingItems.length})</span><Minus size={16} className="text-slate-400"/></div>
                    <div className="divide-y">
                        {billingItems.map(item => (
                            <div key={item.id} className="p-4 flex justify-between items-center">
                                <div>
                                    <p className="font-bold text-sm">{item.name}</p>
                                    <p className="text-xs text-slate-400 font-medium">{item.billingQty} x Tk. {item.price} = Tk. {item.billingQty * item.price}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="font-bold text-sm">Tk. {item.billingQty * item.price}</span>
                                    <button onClick={() => { setEditItemQtyModal(item); setTempQtyInput(item.billingQty.toString()); }} className="p-1.5 bg-slate-100 rounded text-slate-600"><Pencil size={14}/></button>
                                    <button onClick={() => updateBillingQty(item.id, -item.billingQty)} className="p-1.5 bg-red-50 rounded text-red-500"><Trash2 size={14}/></button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="space-y-3 pt-2">
                    <button className="w-full flex justify-end text-emerald-600 font-bold text-xs">+ Add Discount</button>
                    <button className="w-full flex justify-end text-emerald-600 font-bold text-xs">+ Add TAX</button>
                    <button className="w-full flex justify-end text-emerald-600 font-bold text-xs">+ Add Additional Charges</button>
                </div>
                <div className="flex justify-between items-center pt-4 border-t"><span className="font-black text-lg">Total Amount</span><span className="font-black text-lg">Tk. {totalAmount}</span></div>
            </div>
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t"><button className="w-full py-2 bg-emerald-600 text-white rounded-xl font-bold shadow-lg">Update</button></div>
        </div>
    );

    const AddItemsView = () => (
        <div className="flex flex-col h-full bg-white">
            <header className="p-4 border-b flex items-center gap-4">
                <button onClick={() => setView('edit')} className="p-1"><ChevronLeft size={24}/></button>
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16}/>
                    <input autoFocus className="w-full pl-10 pr-4 py-2 bg-slate-100 rounded-lg outline-none text-sm" placeholder="Search Items..."/>
                </div>
            </header>
            <div className="p-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 overflow-y-auto pb-24">
                {availableProducts.map(product => {
                    const inCart = billingItems.find(i => i.id === product.id);
                    return (
                        <div key={product.id} className="bg-white border rounded-2xl p-3 flex flex-col items-center text-center relative group hover:border-emerald-500 transition-all">
                            <img src={product.image} className="w-16 h-16 mb-2 object-contain" />
                            <h3 className="font-bold text-sm">{product.name}</h3>
                            <p className="text-[10px] text-slate-400 font-bold mb-1">Qty: {product.qty}</p>
                            <p className="text-emerald-600 font-black mb-3">Tk. {product.price}</p>
                            {!inCart ? (
                                <button onClick={() => setBillingItems([...billingItems, {...product, billingQty: 1}])} className="w-full py-2 border border-slate-200 rounded-lg text-xs font-bold hover:bg-emerald-600 hover:text-white transition-colors">Select Item</button>
                            ) : (
                                <div className="flex items-center justify-between w-full bg-emerald-50 rounded-lg px-2 py-1">
                                    <button onClick={() => updateBillingQty(product.id, -1)} className="p-1 text-emerald-600"><Minus size={14}/></button>
                                    <span className="font-bold text-sm">{inCart.billingQty}</span>
                                    <button onClick={() => updateBillingQty(product.id, 1)} className="p-1 text-emerald-600"><Plus size={14}/></button>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t flex justify-between items-center shadow-lg md:px-12">
                <div><p className="text-[10px] font-bold text-slate-400 uppercase">Cart Total</p><p className="text-lg font-black text-emerald-600">Tk. {subtotal}</p></div>
                <button onClick={() => setView('edit')} className="px-10 py-3 bg-emerald-600 text-white rounded-xl font-bold">Return to Sale</button>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen">
            <Head title="Edit Sale" />

            {/* View Switching Logic */}
            {view === 'addItems' ? (
                <AddItemsView />
            ) : (
                <>
                    <DesktopLayout />
                    <MobileEditView />
                </>
            )}

            {/* Qty Modal (Global) */}
            {editItemQtyModal && (
                <div className="fixed inset-0 bg-black/60 z-[2000] flex items-center justify-center p-6">
                    <div className="bg-white w-full max-w-xs rounded-2xl p-5 shadow-2xl animate-in zoom-in-95">
                        <h3 className="font-bold text-lg mb-1">{editItemQtyModal.name}</h3>
                        <p className="text-xs text-slate-400 mb-4">Edit item quantity</p>
                        <input type="number" className="w-full p-3 bg-slate-100 rounded-xl font-bold text-center text-xl outline-none border-2 focus:border-emerald-500 mb-4" value={tempQtyInput} onChange={(e) => setTempQtyInput(e.target.value)} />
                        <div className="flex gap-2">
                            <button onClick={() => setEditItemQtyModal(null)} className="flex-1 py-3 font-bold text-slate-400">Cancel</button>
                            <button onClick={handleSaveQtyModal} className="flex-1 py-3 bg-emerald-600 text-white rounded-xl font-bold">Save</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
