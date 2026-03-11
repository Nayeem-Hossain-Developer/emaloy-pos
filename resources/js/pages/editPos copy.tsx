import React, { useState, useMemo } from 'react';
import { Head } from '@inertiajs/react';
import {
    ChevronLeft, CalendarDays, PlusCircle, Pencil, Trash2, Tag, Percent, Truck, X, User,
    Save, ChevronDown, CheckCircle2, DollarSign, Package
} from 'lucide-react';

// --- Types ---
interface Variant { id: number; name: string; price: number; stock: number; }
interface Product {
    id: number; name: string; qty: number; price: number; purchasePrice: number;
    description: string; image: string; variants?: Variant[];
}
interface BillingItem extends Product { billingQty: number; selectedVariant?: Variant; }

interface EditSaleProps {
    invoiceNumber: string;
    saleDate: string;
    customerName: string;
    existingItems: BillingItem[];
    existingAdjustments: { discount: number; tax: number; extra: number };
}

export default function EditSalePage({
    invoiceNumber = '3',
    saleDate = '07 Feb 2026',
    customerName = 'Cash Sale',
    existingItems = [
        { id: 2, name: 'Roxol', qty: 117, price: 75, purchasePrice: 50, description: 'Syrup', image: '', billingQty: 1 },
        { id: 1, name: 'box', qty: 103, price: 300, purchasePrice: 200, description: 'Medicine box', image: '', billingQty: 1 },
    ],
    existingAdjustments = { discount: 0, tax: 0, extra: 0 }
}: EditSaleProps) {
    const [step, setStep] = useState<'edit' | 'addItems' | 'editItem'>('edit');
    const [billingItems, setBillingItems] = useState<BillingItem[]>(existingItems);
    const [customer, setCustomer] = useState(customerName);

    // Modals
    const [showUserModal, setShowUserModal] = useState(false);
    const [showAdjustmentModal, setShowAdjustmentModal] = useState<{ type: string, visible: boolean }>({ type: '', visible: false });
    const [editItemQtyModal, setEditItemQtyModal] = useState<BillingItem | null>(null);

    // Adjustments
    const [adjustments, setAdjustments] = useState(existingAdjustments);
    const [tempQtyInput, setTempQtyInput] = useState('');

    // Totals Calculation
    const subtotal = useMemo(() => billingItems.reduce((acc, item) => acc + (item.price * item.billingQty), 0), [billingItems]);
    const totalAmount = subtotal - adjustments.discount + adjustments.tax + adjustments.extra;

    const handleUpdateQty = () => {
        if (!editItemQtyModal) return;
        const newQty = parseInt(tempQtyInput, 10);
        if (isNaN(newQty) || newQty <= 0) {
            alert('Please enter a valid quantity greater than 0.');
            return;
        }
        setBillingItems(prev => prev.map(item =>
            item.id === editItemQtyModal.id ? { ...item, billingQty: newQty } : item
        ));
        setEditItemQtyModal(null);
    };

    const handleRemoveItem = (itemId: number) => {
        setBillingItems(prev => prev.filter(item => item.id !== itemId));
    };

    const handleUpdateSale = () => {
        console.log('Updating Sale:', {
            invoiceNumber, saleDate, customer, billingItems, adjustments, totalAmount
        });
        alert(`Sale #${invoiceNumber} updated successfully!\nTotal: Tk. ${totalAmount}`);
    };

    const DesktopBillingItem = ({ item }: { item: BillingItem }) => (
        <div className="flex gap-4 items-center bg-slate-50 p-4 rounded-xl border border-slate-100 hover:border-emerald-200 transition-all hover:shadow-inner group">
            <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600">
                <Package size={20}/>
            </div>
            <div className="flex-1 min-w-0">
                <h4 className="font-bold text-sm truncate">{item.name}</h4>
                <p className="text-[11px] text-slate-400 font-bold group-hover:text-slate-600">
                    Tk. {item.price} × {item.billingQty} = <span className="text-emerald-700">Tk. {item.price * item.billingQty}</span>
                </p>
            </div>
            <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => { setEditItemQtyModal(item); setTempQtyInput(item.billingQty.toString()); }} className="p-2 bg-white text-slate-500 rounded-lg hover:bg-slate-100"><Pencil size={16}/></button>
                <button onClick={() => handleRemoveItem(item.id)} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"><Trash2 size={16}/></button>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#F4F7F9] text-slate-800 text-sm">
            <Head title={`Edit Sale #${invoiceNumber}`} />

            {/* --- COMPACT COMMON HEADER --- */}
            <header className="bg-white p-3 border-b flex items-center justify-between sticky top-0 z-[50]">
                <div className="flex items-center gap-2">
                    <button className="p-1.5 hover:bg-slate-100 rounded-lg"><ChevronLeft size={18} /></button>
                    <h1 className="font-bold text-base md:text-lg">Edit Sale</h1>
                </div>
                <div className="md:flex gap-2 hidden">
                    <button onClick={() => setShowUserModal(true)} className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100 hover:bg-emerald-100"><User size={18} /></button>
                    <button onClick={handleUpdateSale} className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl font-bold text-sm hover:bg-emerald-700 flex items-center gap-2 shadow-lg">
                        <CheckCircle2 size={16}/> Save Changes
                    </button>
                </div>
            </header>

            {/* --- LAYOUT WRAPPER --- */}
            <main className="flex flex-col md:flex-row h-[calc(100vh-57px)]">

                {/* --- LEFT: SALE INFORMATION (Desktop-Enhanced) --- */}
                <div className="w-full md:w-2/5 p-4 md:p-6 overflow-y-auto bg-white border-r">
                    <div className="md:space-y-6 space-y-4">
                        {/* Header Details */}
                        <div className="grid grid-cols-2 gap-3 md:gap-4">
                            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                                <p className="text-[10px] md:text-[11px] text-slate-400 font-black uppercase tracking-widest mb-1.5">Invoice</p>
                                <div className="flex items-center justify-between font-extrabold text-base md:text-lg text-emerald-800">
                                    #{invoiceNumber} <ChevronDown size={16} className="text-slate-300 md:hidden"/>
                                </div>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                                <p className="text-[10px] md:text-[11px] text-slate-400 font-black uppercase tracking-widest mb-1.5">Date</p>
                                <div className="flex items-center justify-between font-bold text-sm md:text-base">
                                    {saleDate} <CalendarDays size={18} className="text-emerald-600"/>
                                </div>
                            </div>
                        </div>

                        {/* Customer Section */}
                        <div className="p-5 border border-slate-100 rounded-2xl flex items-center gap-4 bg-white shadow-sm hover:shadow-inner transition-shadow group">
                            <div className="p-3 bg-emerald-600 text-white rounded-2xl group-hover:bg-emerald-700">
                                <DollarSign size={24} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wide">Customer Type</p>
                                <p className="font-extrabold text-base md:text-lg text-slate-900 group-hover:text-emerald-800">{customer}</p>
                            </div>
                            <button onClick={() => setShowUserModal(true)} className="px-4 py-1.5 bg-white text-emerald-600 rounded-full text-xs font-bold border border-emerald-100 hover:bg-emerald-50 transition-colors hidden md:block">Change Customer</button>
                        </div>

                        {/* Adjustments (Mobile Only Inlined Below, Desktop Later) */}
                        <div className="p-5 border border-slate-100 rounded-2xl bg-white space-y-4 md:hidden">
                            <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1.5">Adjustments</h3>
                            <button onClick={() => setShowAdjustmentModal({type:'Discount', visible:true})} className="w-full flex justify-between items-center text-xs font-bold text-emerald-600"><Tag size={16}/> + Add Discount (Tk. {adjustments.discount})</button>
                            <button onClick={() => setShowAdjustmentModal({type:'Tax', visible:true})} className="w-full flex justify-between items-center text-xs font-bold text-emerald-600"><Percent size={16}/> + Add TAX (Tk. {adjustments.tax})</button>
                            <button onClick={() => setShowAdjustmentModal({type:'Shipping', visible:true})} className="w-full flex justify-between items-center text-xs font-bold text-emerald-600"><Truck size={16}/> + Add Additional Charges (Tk. {adjustments.extra})</button>
                        </div>

                        {/* Totals Section */}
                        <div className="p-6 bg-slate-900 text-white rounded-3xl space-y-3 shadow-2xl">
                            <div className="flex justify-between items-center text-sm"><span className="text-slate-400">Subtotal</span><span className="font-bold">Tk. {subtotal}</span></div>
                            <div className="flex justify-between items-center text-sm"><span className="text-slate-400">Discount</span><span className="font-bold">- Tk. {adjustments.discount}</span></div>
                            <div className="flex justify-between items-center text-sm"><span className="text-slate-400">Tax</span><span className="font-bold">+ Tk. {adjustments.tax}</span></div>
                            <div className="flex justify-between items-center text-sm"><span className="text-slate-400">Charges</span><span className="font-bold">+ Tk. {adjustments.extra}</span></div>
                            <div className="border-t border-slate-700/50 pt-3 flex justify-between items-end">
                                <span className="text-xs text-slate-300 font-bold uppercase tracking-widest">Total Amount</span>
                                <span className="text-2xl md:text-3xl font-black text-emerald-300">Tk. {totalAmount}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* --- RIGHT: BILLING ITEMS (Desktop-Enhanced) --- */}
                <div className="flex-1 p-4 md:p-6 bg-[#F4F7F9] flex flex-col h-full overflow-hidden">
                    <header className="flex items-center justify-between mb-4 md:mb-5">
                        <h2 className="font-extrabold text-base md:text-xl text-slate-900 flex items-center gap-2.5">
                            <span className="p-1.5 bg-white rounded-lg border border-slate-200 text-emerald-700 shadow-sm"><ChevronLeft size={16} /></span>
                            Billing Items ({billingItems.length})
                        </h2>
                        <button onClick={() => setStep('addItems')} className="px-5 py-2.5 text-emerald-600 rounded-xl font-bold text-sm bg-white border border-emerald-100 shadow flex items-center gap-2 hover:bg-emerald-50 transition-colors">
                            <PlusCircle size={18}/> Add Items
                        </button>
                    </header>

                    {/* ITEMS LIST (Desktop & Mobile Unified Data, Separate Display) */}
                    <div className="flex-1 overflow-y-auto space-y-3.5 pr-2 no-scrollbar">
                        {billingItems.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-4 border-2 border-dashed border-slate-200 rounded-3xl bg-white/50">
                                <Package size={48}/>
                                <p className="font-medium">No items added to the billing yet.</p>
                            </div>
                        ) : (
                            billingItems.map(item => (
                                <React.Fragment key={item.id}>
                                    {/* Desktop Display */}
                                    <div className="hidden md:block">
                                        <DesktopBillingItem item={item}/>
                                    </div>
                                    {/* Mobile Display */}
                                    <div className="md:hidden flex justify-between items-start border-b border-dashed border-slate-200 pb-3 mb-3 last:border-0 last:pb-0 last:mb-0">
                                        <div className="flex-1 min-w-0 pr-4">
                                            <p className="font-bold text-sm">{item.name}</p>
                                            <p className="text-[11px] text-slate-400 font-semibold">{item.billingQty} × Tk. {item.price} = <span className="text-emerald-700">Tk. {item.price * item.billingQty}</span></p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-extrabold text-sm text-slate-900">Tk. {item.price * item.billingQty}</span>
                                            <button onClick={() => { setEditItemQtyModal(item); setTempQtyInput(item.billingQty.toString()); }} className="p-1 text-slate-400 hover:text-emerald-600"><Pencil size={16}/></button>
                                            <button onClick={() => handleRemoveItem(item.id)} className="p-1 text-red-400 hover:text-red-600"><Trash2 size={16}/></button>
                                        </div>
                                    </div>
                                </React.Fragment>
                            ))
                        )}
                    </div>
                </div>
            </main>

            {/* --- MOBILE FOOTER UPDATED --- */}
            <div className="fixed bottom-0 left-0 right-0 p-3 bg-white border-t flex justify-center shadow-2xl md:hidden z-[100]">
                <button onClick={handleUpdateSale} className="w-full max-w-sm py-3.5 bg-emerald-600 text-white rounded-xl font-extrabold text-base flex items-center justify-center gap-2 shadow-lg">
                    <CheckCircle2 size={18}/> Update Sale
                </button>
            </div>

            {/* --- MODALS --- */}

            {/* Adjustment Modal (Compact) */}
            {showAdjustmentModal.visible && (
                <div className="fixed inset-0 bg-black/60 z-[1000] flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-xs rounded-2xl p-4 shadow-2xl animate-in zoom-in-95">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-xs uppercase text-slate-400 tracking-wider">Edit {showAdjustmentModal.type}</h3>
                            <button onClick={() => setShowAdjustmentModal({type: '', visible: false})}><X size={18}/></button>
                        </div>
                        <input autoFocus type="number" className="w-full h-10 px-3 bg-slate-50 border rounded-lg font-bold text-sm outline-none mb-4" placeholder="0.00"
                            defaultValue={adjustments[showAdjustmentModal.type.toLowerCase() === 'additional charges' ? 'extra' : showAdjustmentModal.type.toLowerCase()]}
                            onChange={(e) => {
                                const val = Number(e.target.value);
                                setAdjustments(p => ({...p, [showAdjustmentModal.type.toLowerCase() === 'additional charges' ? 'extra' : showAdjustmentModal.type.toLowerCase()]: val}));
                            }}
                        />
                        <button onClick={() => setShowAdjustmentModal({type: '', visible: false})} className="w-full py-2 bg-emerald-600 text-white rounded-lg font-bold text-xs uppercase">Save Adjustment</button>
                    </div>
                </div>
            )}

            {/* Edit Item Qty Modal */}
            {editItemQtyModal && (
                <div className="fixed inset-0 bg-black/60 z-[1000] flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-xs rounded-2xl p-4 shadow-2xl animate-in zoom-in-95">
                        <div className="flex justify-between items-center mb-4">
                            <div className="flex-1 pr-4 min-w-0">
                                <h3 className="font-bold text-sm truncate">{editItemQtyModal.name}</h3>
                                <p className="text-[11px] text-slate-400">Current Qty: {editItemQtyModal.billingQty}</p>
                            </div>
                            <button onClick={() => setEditItemQtyModal(null)}><X size={18}/></button>
                        </div>
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wide mb-1 block">New Quantity</label>
                        <input autoFocus type="number" className="w-full h-10 px-3 bg-slate-50 border rounded-lg font-bold text-base outline-none mb-4" placeholder="Enter qty"
                            value={tempQtyInput} onChange={(e) => setTempQtyInput(e.target.value)}
                        />
                        <button onClick={handleUpdateQty} className="w-full py-2 bg-emerald-600 text-white rounded-lg font-bold text-xs uppercase">Save Quantity</button>
                    </div>
                </div>
            )}

            {/* User/Customer Modal (Shared POS Design) */}
            {showUserModal && (
                <div className="fixed inset-0 bg-black/60 z-[1000] flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-xs rounded-2xl p-4 shadow-2xl animate-in zoom-in-95">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="font-bold text-sm">Select Party</h2>
                            <button onClick={() => setShowUserModal(false)}><X size={18}/></button>
                        </div>
                        <div className="space-y-3">
                            <input className="w-full h-9 px-3 bg-slate-50 border rounded-lg text-xs" placeholder="Search Party..." />
                            <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center gap-3 cursor-pointer" onClick={() => { setCustomer('Cash Sale'); setShowUserModal(false); }}>
                                <div className="p-2.5 bg-emerald-600 text-white rounded-full">< DollarSign size={16}/></div>
                                <span className="font-bold text-sm">Cash Sale</span>
                            </div>
                            <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl text-center text-xs font-bold text-emerald-600 cursor-pointer">+ Create New Party</div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
