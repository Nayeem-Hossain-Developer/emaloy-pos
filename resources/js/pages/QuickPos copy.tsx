import React, { useState, useMemo } from 'react';
import { Head } from '@inertiajs/react';
import {
    Search, ChevronLeft, Info, Plus, Minus, ChevronUp, Pencil, Trash2, X, UserPlus,
    CreditCard, Receipt, Percent, Truck, Save, Printer, CheckCircle2, User,
    ArrowRight, Tag, LayoutGrid, Check
} from 'lucide-react';

// --- Types ---
interface Variant {
    id: number;
    name: string;
    price: number;
    stock: number;
}

interface Product {
    id: number;
    name: string;
    qty: number;
    price: number;
    purchasePrice: number;
    description: string;
    image: string;
    variants?: Variant[];
}

interface CartItem extends Product {
    cartQty: number;
    selectedVariant?: Variant;
}

export default function QuickPos() {
    // --- State ---
    const [cart, setCart] = useState<CartItem[]>([]);
    const [step, setStep] = useState<'pos' | 'party' | 'checkout'>('pos');
    const [cashReceived, setCashReceived] = useState<number>(0);
    const [selectedCustomer, setSelectedCustomer] = useState<{name: string} | null>(null);

    // Modals
    const [variantPicker, setVariantPicker] = useState<Product | null>(null);
    const [showUserModal, setShowUserModal] = useState(false);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [showAdjustmentModal, setShowAdjustmentModal] = useState<{type: 'Discount' | 'Coupon' | 'Shipping' | 'Tax' | 'Additional Charge', visible: boolean}>({type: 'Discount', visible: false});
    const [activeProductInfo, setActiveProductInfo] = useState<Product | null>(null);

    // Adjustments
    const [adjustments, setAdjustments] = useState({ discount: 0, coupon: 0, shipping: 0, tax: 0, extra: 0 });

    // Mock Data
    const products: Product[] = [
        { id: 1, name: 'box', qty: 103, price: 300, purchasePrice: 200, description: 'Medicine box', image: 'https://cdn-icons-png.flaticon.com/512/1043/1043431.png' },
        {
            id: 2, name: 'Roxol', qty: 117, price: 75, purchasePrice: 50, description: 'Syrup', image: 'https://cdn-icons-png.flaticon.com/512/822/822143.png',
            variants: [
                { id: 101, name: '100ml', price: 75, stock: 50 },
                { id: 102, name: '200ml', price: 140, stock: 67 }
            ]
        },
    ];

    // --- Logic ---
    const handleAddToCart = (product: Product, variant?: Variant) => {
        if (product.variants && !variant) {
            setVariantPicker(product);
            return;
        }

        setCart(prev => {
            const itemKey = variant ? `${product.id}-${variant.id}` : `${product.id}`;
            const exists = prev.find(i => (variant ? `${i.id}-${i.selectedVariant?.id}` : `${i.id}`) === itemKey);

            if (exists) {
                return prev.map(i => (variant ? `${i.id}-${i.selectedVariant?.id}` : `${i.id}`) === itemKey
                    ? { ...i, cartQty: i.cartQty + 1 } : i);
            }
            return [...prev, { ...product, cartQty: 1, selectedVariant: variant, price: variant ? variant.price : product.price }];
        });
        setVariantPicker(null);
    };

    const updateQty = (id: number, delta: number, variantId?: number) => {
        setCart(prev => prev.map(item => {
            if (item.id === id && item.selectedVariant?.id === variantId) {
                const newQty = item.cartQty + delta;
                return newQty > 0 ? { ...item, cartQty: newQty } : item;
            }
            return item;
        }).filter(item => item.cartQty > 0));
    };

    const subtotal = useMemo(() => cart.reduce((acc, item) => acc + (item.price * item.cartQty), 0), [cart]);
    const totalPayable = subtotal - adjustments.discount - adjustments.coupon + adjustments.shipping + adjustments.tax + adjustments.extra;

    return (
        <div className="min-h-screen bg-[#F8F9FA] flex flex-col md:flex-row font-sans text-slate-900">
            <Head title="Quick POS" />

            {/* --- LEFT: PRODUCT BROWSER --- */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden">
                <header className="bg-white p-4 border-b flex items-center justify-between sticky top-0 z-10">
                    <div className="flex items-center gap-3">
                        <button className="p-2 hover:bg-slate-100 rounded-full transition-colors"><ChevronLeft size={20} /></button>
                        <h1 className="text-xl font-bold tracking-tight">Quick POS</h1>
                    </div>
                </header>

                {/* Categories & Search */}
                <div className="p-4 bg-white shadow-sm space-y-4">
                    <div className="hidden md:block relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="Search products, SKU, barcode (F2)..." />
                    </div>
                    <div className="flex gap-2 overflow-x-auto no-scrollbar touch-pan-x pb-1">
                        {['All Items', 'Medicine', 'Health Care', 'Natural Medicine', 'Electronics'].map(cat => (
                            <button key={cat} className="px-5 py-2 whitespace-nowrap rounded-full border border-slate-200 bg-white text-sm font-semibold hover:border-emerald-500 hover:text-emerald-600 transition-all shadow-sm">{cat}</button>
                        ))}
                    </div>
                </div>

                {/* Grid */}
                <div className="flex-1 overflow-y-auto p-4 grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-32">
                    {products.map(product => (
                        <div key={product.id} className="bg-white border border-slate-100 rounded-3xl p-4 relative flex flex-col group hover:shadow-xl hover:shadow-emerald-900/5 transition-all duration-300">
                            <button onClick={() => setActiveProductInfo(product)} className="absolute top-3 right-3 text-slate-300 hover:text-emerald-500 transition-colors"><Info size={20}/></button>
                            <div className="h-28 flex items-center justify-center mb-4">
                                <img src={product.image} className="max-h-full object-contain group-hover:scale-110 transition-transform duration-300" />
                            </div>
                            <h3 className="font-bold text-slate-800 mb-1">{product.name}</h3>
                            <p className="text-xs font-bold text-slate-400 mb-2">Qty: {product.qty}</p>

                            <div className="mt-auto">
                                <p className="text-emerald-600 font-black text-lg mb-3">Tk. {product.price}</p>

                                {/* Desktop Plus Button */}
                                <div className="hidden md:block text-right">
                                    <button onClick={() => handleAddToCart(product)} className="p-2 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-600 hover:text-white transition-all">
                                        {product.variants ? <LayoutGrid size={20}/> : <Plus size={20}/>}
                                    </button>
                                </div>

                                {/* Mobile Full Width Select Button */}
                                <div className="md:hidden">
                                    <button
                                        onClick={() => handleAddToCart(product)}
                                        className="w-full py-2.5 bg-white border-2 border-slate-100 rounded-2xl text-sm font-bold text-slate-700 active:bg-slate-50 transition-colors"
                                    >
                                        Select Item
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* --- RIGHT: DESKTOP SIDEBAR --- */}
            <div className="hidden md:flex w-[420px] bg-white border-l border-slate-100 flex-col h-screen shadow-2xl z-20">
                <div className="p-5 border-b flex items-center justify-between bg-slate-50/50">
                    <div className="flex gap-2">
                        <span className="px-4 py-1.5 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-black uppercase tracking-widest border border-emerald-200">Order #1</span>
                        <button className="p-1.5 bg-white border rounded-lg text-slate-400 hover:text-emerald-500 shadow-sm"><Plus size={16}/></button>
                    </div>
                </div>

                {/* Customer Search */}
                <div className="p-5 border-b">
                    <div className="flex gap-2">
                        <div className="relative flex-1">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18}/>
                            <input className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="Walk-In Customer" value={selectedCustomer?.name || ''} readOnly />
                        </div>
                        <button onClick={() => setShowUserModal(true)} className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 border border-emerald-100 transition-colors"><UserPlus size={22}/></button>
                    </div>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-white">
                    {cart.map((item, idx) => (
                        <div key={idx} className="flex gap-4 items-center p-3 rounded-2xl border border-transparent hover:border-slate-100 hover:bg-slate-50/50 transition-all group">
                            <div className="w-12 h-12 bg-white border border-slate-100 rounded-xl p-2 shrink-0"><img src={item.image} className="w-full h-full object-contain" /></div>
                            <div className="flex-1 min-w-0">
                                <h4 className="text-sm font-bold text-slate-800 truncate">{item.name}</h4>
                                {item.selectedVariant && <p className="text-[10px] font-bold text-emerald-500 uppercase">{item.selectedVariant.name}</p>}
                                <p className="text-xs font-black text-slate-400">Tk. {item.price}</p>
                            </div>
                            <div className="flex items-center bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm">
                                <button onClick={() => updateQty(item.id, -1, item.selectedVariant?.id)} className="p-2 hover:bg-slate-50 text-slate-400"><Minus size={14}/></button>
                                <span className="px-3 text-xs font-black text-slate-800">{item.cartQty}</span>
                                <button onClick={() => updateQty(item.id, 1, item.selectedVariant?.id)} className="p-2 hover:bg-slate-50 text-emerald-500"><Plus size={14}/></button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Desktop Adjustments */}
                <div className="p-6 bg-slate-50/80 border-t border-slate-100 space-y-5">
                    <div className="grid grid-cols-3 gap-3">
                        <button
                            onClick={() => setShowAdjustmentModal({type: 'Coupon', visible: true})}
                            className={`flex flex-col items-center p-3 rounded-2xl border transition-all text-[11px] font-bold ${adjustments.coupon > 0 ? 'bg-emerald-500 text-white border-emerald-500 shadow-lg shadow-emerald-200' : 'bg-white text-slate-500 border-slate-200 hover:border-emerald-300'}`}
                        >
                            <Tag size={18} className="mb-1.5"/> Coupon
                        </button>
                        <button
                            onClick={() => setShowAdjustmentModal({type: 'Discount', visible: true})}
                            className={`flex flex-col items-center p-3 rounded-2xl border transition-all text-[11px] font-bold ${adjustments.discount > 0 ? 'bg-blue-500 text-white border-blue-500 shadow-lg shadow-blue-200' : 'bg-white text-slate-500 border-slate-200 hover:border-blue-300'}`}
                        >
                            <Percent size={18} className="mb-1.5"/> Discount
                        </button>
                        <button
                            onClick={() => setShowAdjustmentModal({type: 'Shipping', visible: true})}
                            className={`flex flex-col items-center p-3 rounded-2xl border transition-all text-[11px] font-bold ${adjustments.shipping > 0 ? 'bg-amber-500 text-white border-amber-500 shadow-lg shadow-amber-200' : 'bg-white text-slate-500 border-slate-200 hover:border-amber-300'}`}
                        >
                            <Truck size={18} className="mb-1.5"/> Shipping
                        </button>
                    </div>

                    <div className="space-y-2 border-b border-dashed border-slate-200 pb-4">
                        <div className="flex justify-between text-sm font-bold text-slate-400"><span>Subtotal</span><span>Tk. {subtotal}</span></div>
                        {adjustments.coupon > 0 && <div className="flex justify-between text-sm font-bold text-emerald-500"><span>Coupon</span><span>-Tk. {adjustments.coupon}</span></div>}
                        {adjustments.discount > 0 && <div className="flex justify-between text-sm font-bold text-blue-500"><span>Discount</span><span>-Tk. {adjustments.discount}</span></div>}
                    </div>

                    <div className="flex justify-between items-end">
                        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Total Payable</span>
                        <span className="text-3xl font-black text-slate-900 tracking-tighter leading-none">Tk. {totalPayable}</span>
                    </div>

                    <button onClick={() => setShowPaymentModal(true)} className="w-full bg-slate-900 text-white py-4.5 rounded-[20px] font-black text-sm tracking-widest flex items-center justify-center gap-3 hover:bg-black hover:scale-[1.02] transition-all shadow-xl shadow-slate-200 uppercase">
                        Pay Now <ArrowRight size={18}/>
                    </button>
                </div>
            </div>

            {/* --- MODALS --- */}

            {/* Variant Picker Modal */}
            {variantPicker && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-md rounded-[32px] p-8 shadow-2xl animate-in fade-in zoom-in duration-300">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-2xl font-black tracking-tight">Select Variant</h3>
                            <button onClick={() => setVariantPicker(null)} className="p-2 bg-slate-50 rounded-full text-slate-400 hover:text-red-500 transition-colors"><X size={20}/></button>
                        </div>
                        <div className="grid grid-cols-1 gap-3">
                            {variantPicker.variants?.map(v => (
                                <button
                                    key={v.id}
                                    onClick={() => handleAddToCart(variantPicker, v)}
                                    className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border-2 border-transparent hover:border-emerald-500 hover:bg-emerald-50 group transition-all"
                                >
                                    <div className="text-left">
                                        <p className="font-black text-slate-800 group-hover:text-emerald-700">{v.name}</p>
                                        <p className="text-xs font-bold text-slate-400">Stock: {v.stock}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-black text-emerald-600">Tk. {v.price}</p>
                                        <div className="flex justify-end mt-1"><Plus size={16} className="text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity"/></div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Adjustment Input Modal */}
            {showAdjustmentModal.visible && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[110] flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-sm rounded-[32px] p-8 shadow-2xl">
                        <h3 className="text-xl font-black mb-6">Add {showAdjustmentModal.type}</h3>
                        <div className="relative">
                            <span className="absolute left-5 top-1/2 -translate-y-1/2 font-black text-slate-300 text-xl">Tk.</span>
                            <input
                                autoFocus
                                type="number"
                                className="w-full pl-14 pr-6 py-4.5 bg-slate-50 border-2 border-slate-100 rounded-2xl font-black text-2xl focus:border-emerald-500 focus:bg-white outline-none transition-all"
                                placeholder="0.00"
                                onChange={(e) => {
                                    const val = Number(e.target.value);
                                    if (showAdjustmentModal.type === 'Discount') setAdjustments(p => ({...p, discount: val}));
                                    if (showAdjustmentModal.type === 'Coupon') setAdjustments(p => ({...p, coupon: val}));
                                    if (showAdjustmentModal.type === 'Shipping') setAdjustments(p => ({...p, shipping: val}));
                                    if (showAdjustmentModal.type === 'Tax') setAdjustments(p => ({...p, tax: val}));
                                    if (showAdjustmentModal.type === 'Additional Charge') setAdjustments(p => ({...p, extra: val}));
                                }}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4 mt-8">
                            <button onClick={() => setShowAdjustmentModal({type: 'Discount', visible: false})} className="py-4 font-bold text-slate-400 hover:text-slate-600 transition-colors">Cancel</button>
                            <button onClick={() => setShowAdjustmentModal({type: 'Discount', visible: false})} className="py-4 bg-emerald-500 text-white rounded-2xl font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-600 transition-all">Apply Amount</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Payment Terminal (Compact) */}
            {showPaymentModal && (
                <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-[150] flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-3xl rounded-[40px] flex flex-col md:flex-row overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
                        {/* Summary */}
                        <div className="w-full md:w-80 bg-slate-50 p-8 border-r border-slate-100">
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Order Detail</h4>
                            <div className="bg-white p-4 rounded-2xl border border-slate-200 flex gap-3 mb-8">
                                <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white font-black">A</div>
                                <div className="min-w-0">
                                    <p className="font-bold text-sm truncate">{selectedCustomer?.name || 'Walk-In Customer'}</p>
                                    <p className="text-[10px] font-medium text-slate-400">Regular Customer</p>
                                </div>
                            </div>
                            <div className="space-y-3 pt-6 border-t border-slate-200 border-dashed">
                                <div className="flex justify-between text-sm font-bold text-slate-500"><span>Items ({cart.length})</span><span>Tk. {subtotal}</span></div>
                                <div className="flex justify-between text-sm font-bold text-slate-500"><span>Tax/Fees</span><span>Tk. {adjustments.tax + adjustments.extra}</span></div>
                                <div className="flex justify-between text-2xl font-black text-slate-900 pt-4 border-t border-slate-200"><span>Total</span><span>Tk. {totalPayable}</span></div>
                            </div>
                        </div>
                        {/* Input Area */}
                        <div className="flex-1 p-10 bg-white">
                            <h3 className="text-2xl font-black mb-8 tracking-tight">Payment Method</h3>
                            <div className="grid grid-cols-2 gap-3 mb-8">
                                <button className="flex items-center gap-3 p-4 border-2 border-emerald-500 bg-emerald-50 text-emerald-700 rounded-2xl font-black text-sm"><CheckCircle2 size={20}/> Cash</button>
                                <button className="flex items-center gap-3 p-4 border-2 border-slate-100 rounded-2xl font-black text-sm text-slate-400 hover:border-slate-200 transition-colors"><CreditCard size={20}/> Card</button>
                            </div>

                            <div className="mb-10">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block">Enter Received Amount</label>
                                <div className="relative">
                                    <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-black text-slate-300">Tk.</span>
                                    <input
                                        autoFocus
                                        className="w-full pl-16 pr-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-3xl font-black focus:border-emerald-500 focus:bg-white outline-none transition-all"
                                        type="number"
                                        placeholder="0"
                                        onChange={(e) => setCashReceived(Number(e.target.value))}
                                    />
                                </div>
                                <div className="flex gap-2 mt-4">
                                    {[100, 500, 1000].map(v => (
                                        <button key={v} onClick={() => setCashReceived(v)} className="px-5 py-2 bg-slate-100 rounded-full text-xs font-black text-slate-600 hover:bg-slate-900 hover:text-white transition-all">+{v}</button>
                                    ))}
                                </div>
                            </div>

                            <div className="flex justify-between items-center py-5 px-6 bg-amber-50 rounded-2xl border border-amber-100 mb-10">
                                <span className="font-bold text-amber-800">Change Due</span>
                                <span className="text-2xl font-black text-amber-800">Tk. {Math.max(0, cashReceived - totalPayable)}</span>
                            </div>

                            <button onClick={() => {setShowPaymentModal(false); setCart([]); setStep('pos'); alert('Payment Successful!');}} className="w-full py-5 bg-emerald-500 text-white rounded-3xl font-black text-lg tracking-wider flex items-center justify-center gap-3 shadow-xl shadow-emerald-200 hover:bg-emerald-600 hover:scale-[1.02] transition-all uppercase">
                                <Check size={24}/> Complete Order
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* User Create Modal */}
            {showUserModal && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-md rounded-[40px] p-10 shadow-2xl">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-3xl font-black tracking-tighter">Add Party</h2>
                            <button onClick={() => setShowUserModal(false)} className="p-2 bg-slate-50 rounded-full hover:text-red-500"><X size={24}/></button>
                        </div>
                        <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); setSelectedCustomer({name: 'New Customer'}); setShowUserModal(false); }}>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Party Name</label>
                                <input className="w-full p-4.5 bg-slate-50 border-2 border-slate-100 rounded-2xl font-bold focus:border-emerald-500 outline-none" placeholder="Enter full name" required />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Phone Number</label>
                                <input className="w-full p-4.5 bg-slate-50 border-2 border-slate-100 rounded-2xl font-bold focus:border-emerald-500 outline-none" placeholder="017xxxxxxxx" required />
                            </div>
                            <button type="submit" className="w-full py-5 bg-emerald-500 text-white rounded-3xl font-black text-lg mt-6 shadow-xl shadow-emerald-100 transition-all hover:bg-emerald-600 uppercase">Save Party</button>
                        </form>
                    </div>
                </div>
            )}

            {/* --- MOBILE FOOTER --- */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-100 p-4 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex-1">
                        <p className="text-[10px] font-black text-slate-400 uppercase mb-0.5">{cart.length} Items</p>
                        <p className="text-2xl font-black text-emerald-600 leading-none">Tk. {totalPayable}</p>
                    </div>
                    <button onClick={() => setStep('party')} className="px-14 py-4 bg-emerald-500 text-white rounded-[20px] font-black text-lg tracking-tight active:scale-95 transition-transform shadow-lg shadow-emerald-200">Next</button>
                </div>
            </div>

            {/* Mobile Confirmation (Step 2/3) */}
            {step === 'party' && (
                <div className="fixed inset-0 bg-white z-[250] flex flex-col animate-in slide-in-from-right duration-300">
                    <header className="p-5 border-b border-slate-100 flex items-center gap-4">
                        <button onClick={() => setStep('pos')} className="p-2 bg-slate-50 rounded-full"><ChevronLeft/></button>
                        <h1 className="font-black text-xl tracking-tight">Confirm Sale</h1>
                    </header>
                    <div className="p-6 flex-1 flex flex-col">
                        <h2 className="text-3xl font-black tracking-tighter mb-8 text-slate-900">Select Party</h2>
                        <div className="flex gap-2 mb-8">
                            <div className="relative flex-1">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20}/>
                                <input className="w-full pl-12 pr-4 py-4.5 bg-slate-50 rounded-[24px] border-none font-bold text-lg" placeholder="Enter party name..."/>
                            </div>
                            <button onClick={() => setShowUserModal(true)} className="p-4.5 bg-emerald-50 text-emerald-600 rounded-[24px] border border-emerald-100"><UserPlus size={24}/></button>
                        </div>
                        <div onClick={() => setStep('checkout')} className="flex items-center gap-5 p-6 bg-emerald-50 border-2 border-emerald-100 rounded-[32px] active:scale-98 transition-all">
                            <div className="w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-emerald-200"><CreditCard size={28}/></div>
                            <span className="font-black text-xl text-emerald-900">Cash Sale</span>
                        </div>
                        <button onClick={() => setShowUserModal(true)} className="mt-auto py-5 bg-slate-900 text-white rounded-[24px] font-black text-lg flex items-center justify-center gap-3 uppercase shadow-xl shadow-slate-200">
                            <UserPlus size={24}/> Add New Party
                        </button>
                    </div>
                </div>
            )}

            {/* Mobile Checkout (Step 3) */}
            {step === 'checkout' && (
                <div className="fixed inset-0 bg-[#FBFBFC] z-[300] overflow-y-auto pb-40 animate-in slide-in-from-right duration-300">
                    <header className="p-5 border-b border-slate-100 flex items-center gap-4 sticky top-0 bg-white z-10">
                        <button onClick={() => setStep('party')} className="p-2 bg-slate-50 rounded-full"><ChevronLeft/></button>
                        <h1 className="font-black text-xl tracking-tight text-slate-900">Confirm Sale</h1>
                    </header>
                    <div className="p-5 space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                            <div className="p-5 bg-white rounded-3xl border border-slate-100 shadow-sm">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Invoice</span>
                                <p className="font-black text-lg">#4</p>
                            </div>
                            <div className="p-5 bg-white rounded-3xl border border-slate-100 shadow-sm">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Date</span>
                                <p className="font-black text-lg">07 Feb 2026</p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3 py-6">
                            <button onClick={() => setShowAdjustmentModal({type:'Discount', visible:true})} className="w-full text-right text-emerald-600 font-black text-sm uppercase tracking-wider transition-colors">+ Add Discount</button>
                            <button onClick={() => setShowAdjustmentModal({type:'Tax', visible:true})} className="w-full text-right text-emerald-600 font-black text-sm uppercase tracking-wider transition-colors">+ Add TAX</button>
                            <button onClick={() => setShowAdjustmentModal({type:'Additional Charge', visible:true})} className="w-full text-right text-emerald-600 font-black text-sm uppercase tracking-wider transition-colors">+ Add Additional Charge</button>
                        </div>

                        <div className="p-8 bg-slate-900 rounded-[40px] text-white shadow-2xl shadow-slate-200">
                            <div className="flex justify-between items-center mb-1"><span className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Total Amount</span><span className="text-4xl font-black">Tk. {totalPayable}</span></div>
                            <div className="flex justify-between items-center mt-6 pt-6 border-t border-slate-800"><span className="text-slate-400 font-bold text-sm">Payment Mode</span><span className="font-black text-lg flex items-center gap-2">Cash <ArrowRight size={16} className="text-emerald-500"/></span></div>
                        </div>

                        <textarea className="w-full p-6 bg-white border border-slate-100 rounded-[32px] h-32 font-bold text-slate-600 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="Notes or Remarks"></textarea>
                    </div>

                    <div className="fixed bottom-0 left-0 right-0 p-5 bg-white border-t border-slate-100 grid grid-cols-2 gap-4 shadow-[0_-20px_50px_rgba(0,0,0,0.05)]">
                        <button onClick={() => {alert('Order Saved & Printed'); setStep('pos'); setCart([]);}} className="py-5 bg-white border-2 border-slate-100 rounded-[24px] font-black text-slate-700 flex items-center justify-center gap-2 hover:bg-slate-50 active:scale-95 transition-all">👑 Save & Print</button>
                        <button onClick={() => {alert('Order Saved Successfully'); setStep('pos'); setCart([]);}} className="py-5 bg-emerald-500 text-white rounded-[24px] font-black flex items-center justify-center gap-2 shadow-lg shadow-emerald-200 active:scale-95 transition-all"><Save size={20}/> Save Only</button>
                    </div>
                </div>
            )}
        </div>
    );
}
