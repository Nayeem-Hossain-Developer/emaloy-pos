import React, { useState, useMemo } from 'react';
import { Head } from '@inertiajs/react';
import {
    Search, ChevronLeft, Info, Plus, Minus, ChevronUp, X, UserPlus,
    CreditCard, ArrowRight, User
} from 'lucide-react';

// --- Types ---
interface Variant { id: number; name: string; price: number; stock: number; }
interface Product {
    id: number; name: string; qty: number; price: number; purchasePrice: number;
    description: string; image: string; variants?: Variant[];
}
interface CartItem extends Product { cartQty: number; selectedVariant?: Variant; }

export default function QuickPos() {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [step, setStep] = useState<'pos' | 'party' | 'checkout'>('pos');
    const [cashReceived, setCashReceived] = useState<number>(0);
    const [selectedCustomer, setSelectedCustomer] = useState<{ name: string } | null>(null);

    // Modals
    const [variantPicker, setVariantPicker] = useState<Product | null>(null);
    const [showUserModal, setShowUserModal] = useState(false);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [showAdjustmentModal, setShowAdjustmentModal] = useState<{ type: string, visible: boolean }>({ type: '', visible: false });
    const [activeProductInfo, setActiveProductInfo] = useState<Product | null>(null);
    const [showCartSlider, setShowCartSlider] = useState(false);

    // Adjustments
    const [adjustments, setAdjustments] = useState({ discount: 0, coupon: 0, shipping: 0, tax: 0, extra: 0 });

    // Mock Data
    const products: Product[] = [
        { id: 1, name: 'box', qty: 103, price: 300, purchasePrice: 200, description: 'medicine box', image: 'https://cdn-icons-png.flaticon.com/512/1043/1043431.png' },
        {
            id: 2, name: 'Roxol', qty: 117, price: 75, purchasePrice: 50, description: 'Syrup', image: 'https://cdn-icons-png.flaticon.com/512/822/822143.png',
            variants: [{ id: 101, name: '100ml', price: 75, stock: 50 }, { id: 102, name: '200ml', price: 140, stock: 67 }]
        },
    ];

    const handleAddToCart = (product: Product, variant?: Variant) => {
        if (product.variants && !variant) { setVariantPicker(product); return; }
        setCart(prev => {
            const itemKey = variant ? `${product.id}-${variant.id}` : `${product.id}`;
            const exists = prev.find(i => (variant ? `${i.id}-${i.selectedVariant?.id}` : `${i.id}`) === itemKey);
            if (exists) return prev.map(i => (variant ? `${i.id}-${i.selectedVariant?.id}` : `${i.id}`) === itemKey ? { ...i, cartQty: i.cartQty + 1 } : i);
            return [...prev, { ...product, cartQty: 1, selectedVariant: variant, price: variant ? variant.price : product.price }];
        });
        setVariantPicker(null);
    };

    const updateQty = (id: number, delta: number, variantId?: number) => {
        setCart(prev => prev.map(item => {
            if (item.id === id && (variantId ? item.selectedVariant?.id === variantId : item.selectedVariant === undefined)) {
                const newQty = item.cartQty + delta;
                return newQty > 0 ? { ...item, cartQty: newQty } : item;
            }
            return item;
        }).filter(item => item.cartQty > 0));
    };

    const getCartItem = (productId: number) => cart.find(item => item.id === productId);
    const subtotal = useMemo(() => cart.reduce((acc, item) => acc + (item.price * item.cartQty), 0), [cart]);
    const totalPayable = subtotal - adjustments.discount - adjustments.coupon + adjustments.shipping + adjustments.tax + adjustments.extra;

    return (
        <div className="min-h-screen bg-[#F4F7F9] flex flex-col md:flex-row text-slate-800 text-sm">
            <Head title="Quick POS" />

            {/* 1. Complete Order Modal (Rendered early for priority) */}
            {showPaymentModal && (
                <div className="fixed inset-0 bg-black/70 z-[2000] flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-md rounded-2xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
                        <div className="p-3 border-b flex justify-between items-center bg-slate-50">
                            <h3 className="font-bold text-sm">Payment Terminal</h3>
                            <button onClick={() => setShowPaymentModal(false)} className="p-1 hover:bg-slate-200 rounded-full transition-colors"><X size={18} /></button>
                        </div>
                        <div className="p-5 space-y-4">
                            <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Cash Received</label>
                                <input autoFocus className="w-full h-10 px-3 bg-slate-50 border rounded-lg text-lg font-black outline-none focus:border-emerald-500" type="number" onChange={(e) => setCashReceived(Number(e.target.value))} />
                            </div>
                            <div className="flex justify-between items-center p-3 bg-emerald-50 rounded-lg text-emerald-800 font-bold text-xs">
                                <span>Change Due</span>
                                <span>Tk. {Math.max(0, cashReceived - totalPayable)}</span>
                            </div>
                            <button onClick={() => { setShowPaymentModal(false); setCart([]); alert('Order Complete!'); }} className="w-full py-2.5 bg-emerald-600 text-white rounded-lg font-bold uppercase text-xs shadow-lg">Complete Order</button>
                        </div>
                    </div>
                </div>
            )}

            {/* --- LEFT: PRODUCT BROWSER --- */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden">
                <header className="bg-white p-3 border-b flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <button className="p-1.5 hover:bg-slate-100 rounded-lg"><ChevronLeft size={18} /></button>
                        <h1 className="font-bold text-base">Quick POS</h1>
                    </div>
                </header>

                <div className="p-3 bg-white space-y-3">
                    <div className="hidden md:block relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs outline-none focus:ring-1 ring-emerald-500" placeholder="Search (F2)..." />
                    </div>
                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                        {['All Items', 'Medicine', 'Health Care', 'Natural'].map(cat => (
                            <button key={cat} className="px-3 py-1 whitespace-nowrap rounded-md border bg-white text-xs font-semibold shadow-sm">{cat}</button>
                        ))}
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-3 grid grid-cols-2 lg:grid-cols-4 gap-3 pb-24">
                    {products.map(product => {
                        const cartItem = getCartItem(product.id);
                        return (
                            <div key={product.id} className="bg-white border rounded-xl p-3 flex flex-col relative group">
                                <button onClick={() => setActiveProductInfo(product)} className="absolute top-2 right-2 text-slate-300 md:hidden"><Info size={18} /></button>
                                <img src={product.image} className="h-20 mx-auto mb-2 object-contain" />
                                <h3 className="font-bold text-xs mb-1 truncate">{product.name}</h3>
                                <p className="text-[10px] text-slate-400 font-bold">Qty: {product.qty}</p>
                                <div className="mt-auto pt-2">
                                    <div className="flex items-center justify-between mb-2">
                                        <p className="text-emerald-600 font-bold text-sm">Tk. {product.price}</p>
                                        <button onClick={() => handleAddToCart(product)} className="hidden md:flex p-1 bg-emerald-600 text-white rounded-md hover:bg-emerald-700"><Plus size={16}/></button>
                                    </div>
                                    <div className="md:hidden">
                                        {!cartItem ? (
                                            <button onClick={() => handleAddToCart(product)} className="w-full py-1.5 bg-white border border-slate-200 rounded-lg text-[11px] font-bold">Select Item</button>
                                        ) : (
                                            <div className="flex items-center justify-between bg-emerald-50 border border-emerald-100 rounded-lg px-1 py-1">
                                                <button onClick={() => updateQty(product.id, -1)} className="p-1 text-emerald-600"><Minus size={14}/></button>
                                                <span className="font-bold text-xs">{cartItem.cartQty}</span>
                                                <button onClick={() => updateQty(product.id, 1)} className="p-1 text-emerald-600"><Plus size={14}/></button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* --- RIGHT: DESKTOP SIDEBAR --- */}
            <div className="hidden md:flex w-80 bg-white border-l flex-col h-screen shadow-xl">
                <div className="p-3 border-b flex gap-2">
                    <div className="relative flex-1">
                        <User className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                        <input className="w-full pl-7 pr-2 py-1.5 bg-slate-50 border border-slate-100 rounded text-xs" placeholder="Walk-In Customer" value={selectedCustomer?.name || ''} readOnly />
                    </div>
                    <button onClick={() => setShowUserModal(true)} className="p-1.5 bg-emerald-50 text-emerald-600 rounded border border-emerald-100"><UserPlus size={16} /></button>
                </div>

                <div className="flex-1 overflow-y-auto p-3 space-y-2">
                    {cart.map((item, idx) => (
                        <div key={idx} className="flex gap-2 items-center text-xs border-b border-slate-50 pb-2">
                            <div className="flex-1 min-w-0">
                                <h4 className="font-bold truncate">{item.name}</h4>
                                {item.selectedVariant && <p className="text-[9px] text-emerald-500">{item.selectedVariant.name}</p>}
                                <p className="font-bold text-slate-400">Tk. {item.price}</p>
                            </div>
                            <div className="flex items-center border rounded bg-slate-50 scale-90">
                                <button onClick={() => updateQty(item.id, -1, item.selectedVariant?.id)} className="p-1"><Minus size={12} /></button>
                                <span className="px-2 font-bold">{item.cartQty}</span>
                                <button onClick={() => updateQty(item.id, 1, item.selectedVariant?.id)} className="p-1 text-emerald-600"><Plus size={12} /></button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* 2. Desktop Adjustment Buttons (Restored functionality) */}
                <div className="p-4 bg-slate-50 border-t space-y-3">
                    <div className="grid grid-cols-3 gap-1.5">
                        <button onClick={() => setShowAdjustmentModal({type: 'Coupon', visible: true})} className={`py-1.5 rounded-lg border text-[10px] font-bold transition-all ${adjustments.coupon > 0 ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-500 border-slate-200'}`}>Coupon</button>
                        <button onClick={() => setShowAdjustmentModal({type: 'Discount', visible: true})} className={`py-1.5 rounded-lg border text-[10px] font-bold transition-all ${adjustments.discount > 0 ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-500 border-slate-200'}`}>Discount</button>
                        <button onClick={() => setShowAdjustmentModal({type: 'Shipping', visible: true})} className={`py-1.5 rounded-lg border text-[10px] font-bold transition-all ${adjustments.shipping > 0 ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-slate-500 border-slate-200'}`}>Shipping</button>
                    </div>

                    <div className="space-y-1 text-xs font-bold border-b border-dashed pb-2">
                        <div className="flex justify-between text-slate-400"><span>Subtotal</span><span>Tk. {subtotal}</span></div>
                        <div className="flex justify-between text-slate-900 border-t pt-1"><span>TOTAL</span><span>Tk. {totalPayable}</span></div>
                    </div>

                    <button onClick={() => setShowPaymentModal(true)} className="w-full bg-slate-900 text-white py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-2 uppercase">
                        Pay Now <ArrowRight size={14} />
                    </button>
                </div>
            </div>

            {/* 3. Mobile Footer (Restored original logic) */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 z-[100] bg-white border-t p-3 flex items-center justify-between shadow-2xl">
                <button onClick={() => setShowCartSlider(true)} className="flex items-center gap-2">
                    <ChevronUp size={18} className="text-slate-400" />
                    <div>
                        <p className="text-[9px] font-bold text-slate-400 uppercase leading-none">{cart.length} Items</p>
                        <p className="text-base font-black text-emerald-600">Tk. {totalPayable}</p>
                    </div>
                </button>
                <button onClick={() => setStep('party')} className="px-10 py-2.5 bg-emerald-600 text-white rounded-xl font-bold text-sm">Next</button>
            </div>

            {/* --- SHARED MODALS --- */}

            {/* Mobile Product Info Slider */}
            {activeProductInfo && (
                <div className="fixed inset-0 bg-black/60 z-[1500] flex items-end md:hidden">
                    <div className="bg-white w-full rounded-t-3xl p-5 animate-in slide-in-from-bottom duration-300">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="font-bold text-lg">Item Details</h2>
                            <button onClick={() => setActiveProductInfo(null)} className="p-1 bg-slate-100 rounded-full"><X size={18}/></button>
                        </div>
                        <div className="space-y-4 pb-8">
                            <div className="flex justify-between border-b pb-2"><span className="text-slate-500">Item Name:</span><span className="font-bold">{activeProductInfo.name}</span></div>
                            <div className="flex justify-between border-b pb-2"><span className="text-slate-500">Sales Price:</span><span className="font-bold">Tk. {activeProductInfo.price}</span></div>
                            <div className="flex justify-between border-b pb-2"><span className="text-slate-500">Purchase Price:</span><span className="font-bold">Tk. {activeProductInfo.purchasePrice}</span></div>
                            <div className="flex justify-between border-b pb-2"><span className="text-slate-500">Description:</span><span className="font-bold">{activeProductInfo.description}</span></div>
                        </div>
                    </div>
                </div>
            )}

            {/* Adjustment Modal */}
            {showAdjustmentModal.visible && (
                <div className="fixed inset-0 bg-black/60 z-[1600] flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-xs rounded-2xl p-4 shadow-2xl">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-xs uppercase tracking-wider">Add {showAdjustmentModal.type}</h3>
                            <button onClick={() => setShowAdjustmentModal({type: '', visible: false})}><X size={18}/></button>
                        </div>
                        <input autoFocus type="number" className="w-full h-10 px-3 bg-slate-50 border rounded-lg font-bold text-sm outline-none mb-4" placeholder="0.00"
                            onChange={(e) => {
                                const val = Number(e.target.value);
                                setAdjustments(p => ({...p, [showAdjustmentModal.type.toLowerCase()]: val}));
                            }}
                        />
                        <button onClick={() => setShowAdjustmentModal({type: '', visible: false})} className="w-full py-2 bg-emerald-600 text-white rounded-lg font-bold text-xs uppercase">Apply</button>
                    </div>
                </div>
            )}

            {/* Variant Modal */}
            {variantPicker && (
                <div className="fixed inset-0 bg-black/60 z-[1600] flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-xs rounded-2xl p-4 shadow-2xl">
                        <div className="flex justify-between items-center mb-3">
                            <h3 className="font-bold text-xs uppercase text-slate-400">Select Variant</h3>
                            <button onClick={() => setVariantPicker(null)} className="p-1 hover:bg-slate-100 rounded-full"><X size={16}/></button>
                        </div>
                        <div className="space-y-2">
                            {variantPicker.variants?.map(v => (
                                <button key={v.id} onClick={() => handleAddToCart(variantPicker, v)} className="w-full flex justify-between p-2.5 bg-slate-50 rounded-lg hover:border-emerald-500 border border-transparent text-xs font-bold transition-all">
                                    <span>{v.name}</span>
                                    <span className="text-emerald-600">Tk. {v.price}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* User Modal */}
            {showUserModal && (
                <div className="fixed inset-0 bg-black/60 z-[1600] flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-xs rounded-2xl p-4 shadow-2xl">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="font-bold text-sm">Add New Party</h2>
                            <button onClick={() => setShowUserModal(false)}><X size={18}/></button>
                        </div>
                        <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); setShowUserModal(false); setSelectedCustomer({name: 'New Customer'}); }}>
                            <input className="w-full h-9 px-3 bg-slate-50 border rounded-lg text-xs" placeholder="Full Name" required />
                            <input className="w-full h-9 px-3 bg-slate-50 border rounded-lg text-xs" placeholder="Phone Number" required />
                            <button type="submit" className="w-full py-2 bg-emerald-600 text-white rounded-lg font-bold text-xs uppercase">Save</button>
                        </form>
                    </div>
                </div>
            )}

            {/* Mobile Cart Slider */}
            {showCartSlider && (
                <div className="fixed inset-0 bg-black/60 z-[500] md:hidden" onClick={() => setShowCartSlider(false)}>
                    <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl max-h-[80vh] flex flex-col animate-in slide-in-from-bottom duration-300" onClick={e => e.stopPropagation()}>
                        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto my-3" onClick={() => setShowCartSlider(false)}/>
                        <div className="p-4 border-b flex justify-between items-center">
                            <h2 className="font-bold">Cart Items ({cart.length})</h2>
                            <button onClick={() => setCart([])} className="text-red-500 font-bold text-xs">Clear All</button>
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {cart.map((item, i) => (
                                <div key={i} className="flex justify-between items-center border-b pb-3 last:border-0">
                                    <div><p className="font-bold text-xs">{item.name}</p><p className="text-[10px] text-slate-400">Tk. {item.price}</p></div>
                                    <div className="flex gap-3 items-center bg-slate-50 p-1 px-2 rounded-lg">
                                        <button onClick={() => updateQty(item.id, -1, item.selectedVariant?.id)}><Minus size={14}/></button>
                                        <span className="font-bold text-xs min-w-[20px] text-center">{item.cartQty}</span>
                                        <button onClick={() => updateQty(item.id, 1, item.selectedVariant?.id)} className="text-emerald-600"><Plus size={14}/></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="p-4">
                            <button onClick={() => setShowCartSlider(false)} className="w-full py-3 bg-emerald-600 text-white rounded-xl font-bold text-xs uppercase">Close</button>
                        </div>
                    </div>
                </div>
            )}

            {/* --- MOBILE STEP VIEWS (Party & Checkout) --- */}
            {step === 'party' && (
                <div className="fixed inset-0 bg-white z-[600] flex flex-col animate-in slide-in-from-right duration-300">
                    <header className="p-3 border-b flex items-center gap-3">
                        <button onClick={() => setStep('pos')}><ChevronLeft/></button>
                        <h1 className="font-bold text-base">Select Party</h1>
                    </header>
                    <div className="p-4 flex-1">
                        <div className="flex gap-2 mb-4">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16}/>
                                <input className="w-full h-10 pl-9 pr-4 bg-slate-50 rounded-lg text-sm border outline-none" placeholder="Search party..."/>
                            </div>
                            <button onClick={() => setShowUserModal(true)} className="p-2.5 bg-emerald-50 text-emerald-600 rounded-lg border border-emerald-100"><UserPlus size={20}/></button>
                        </div>
                        <div onClick={() => setStep('checkout')} className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center gap-4 active:scale-95 transition-transform">
                            <div className="p-2.5 bg-emerald-600 rounded-full text-white"><CreditCard size={18}/></div>
                            <span className="font-bold">Cash Sale</span>
                        </div>
                    </div>
                </div>
            )}

            {step === 'checkout' && (
                <div className="fixed inset-0 bg-[#F8F9FA] z-[700] overflow-y-auto animate-in slide-in-from-right duration-300">
                    <header className="p-3 bg-white border-b flex items-center gap-3 sticky top-0">
                        <button onClick={() => setStep('party')}><ChevronLeft/></button>
                        <h1 className="font-bold text-base">Confirm Sale</h1>
                    </header>
                    <div className="p-4 space-y-3">
                        <div className="grid grid-cols-2 gap-2">
                            <div className="p-3 bg-white rounded-xl border"><p className="text-[9px] text-slate-400 font-bold uppercase">Invoice</p><p className="font-bold">#4</p></div>
                            <div className="p-3 bg-white rounded-xl border"><p className="text-[9px] text-slate-400 font-bold uppercase">Date</p><p className="font-bold">07 Feb 2026</p></div>
                        </div>
                        <div className="flex flex-col items-end gap-2 py-2">
                            <button onClick={() => setShowAdjustmentModal({type:'Discount', visible:true})} className="text-emerald-600 font-bold text-xs">+ Add Discount</button>
                            <button onClick={() => setShowAdjustmentModal({type:'Tax', visible:true})} className="text-emerald-600 font-bold text-xs">+ Add Tax</button>
                        </div>
                        <div className="p-5 bg-slate-900 text-white rounded-2xl shadow-xl">
                            <div className="flex justify-between items-center"><span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Total Payable</span><span className="text-2xl font-black">Tk. {totalPayable}</span></div>
                        </div>
                    </div>
                    <div className="fixed bottom-0 left-0 right-0 p-3 bg-white border-t grid grid-cols-2 gap-2">
                        <button onClick={() => {setCart([]); setStep('pos'); setShowPaymentModal(true);}} className="py-3.5 border rounded-xl font-bold text-xs uppercase">Save & Print</button>
                        <button onClick={() => {setCart([]); setStep('pos'); setShowPaymentModal(true);}} className="py-3.5 bg-emerald-600 text-white rounded-xl font-bold text-xs uppercase">Save Only</button>
                    </div>
                </div>
            )}
        </div>
    );
}
