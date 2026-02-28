import React, { useState, useEffect } from 'react';
import { Head } from '@inertiajs/react';
import {
    Search, ChevronLeft, Info, Plus, Minus,
    ChevronUp, Pencil, Trash2, X, UserPlus,
    CreditCard, Receipt, Percent, Truck,
    Save, Printer, CheckCircle2, User, ArrowRight
} from 'lucide-react';

// --- Types & Interfaces ---
interface Product {
    id: number;
    name: string;
    qty: number;
    price: number;
    purchasePrice: number;
    description: string;
    image: string;
}

interface CartItem extends Product {
    cartQty: number;
}

export default function QuickPos() {
    // --- State Management ---
    const [cart, setCart] = useState<CartItem[]>([]);
    const [step, setStep] = useState<'pos' | 'party' | 'checkout'>('pos');
    const [searchQuery, setSearchQuery] = useState('');
    const [cashReceived, setCashReceived] = useState<number>(0);

    // Modals & Sliders
    const [showCartSlider, setShowCartSlider] = useState(false);
    const [activeInfo, setActiveInfo] = useState<Product | null>(null);
    const [editingItem, setEditingItem] = useState<CartItem | null>(null);
    const [showUserModal, setShowUserModal] = useState(false);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [showAdjustmentModal, setShowAdjustmentModal] = useState<{type: string, visible: boolean}>({type: '', visible: false});

    // Adjustments
    const [adjustments, setAdjustments] = useState({ discount: 0, tax: 0, shipping: 0 });
    const [selectedCustomer, setSelectedCustomer] = useState<{name: string} | null>(null);

    // Mock Data
    const products: Product[] = [
        { id: 1, name: 'box', qty: 103, price: 300, purchasePrice: 200, description: 'Medicine box container', image: 'https://cdn-icons-png.flaticon.com/512/1043/1043431.png' },
        { id: 2, name: 'Roxol', qty: 117, price: 75, purchasePrice: 50, description: 'Roxol Syrup 100ml', image: 'https://cdn-icons-png.flaticon.com/512/822/822143.png' },
    ];

    // --- Core Logic ---
    const addToCart = (product: Product) => {
        setCart(prev => {
            const exists = prev.find(i => i.id === product.id);
            if (exists) return prev.map(i => i.id === product.id ? { ...i, cartQty: i.cartQty + 1 } : i);
            return [...prev, { ...product, cartQty: 1 }];
        });
    };

    const updateQty = (id: number, delta: number) => {
        setCart(prev => prev.map(item => {
            if (item.id === id) {
                const newQty = item.cartQty + delta;
                return newQty > 0 ? { ...item, cartQty: newQty } : item;
            }
            return item;
        }).filter(item => item.cartQty > 0));
    };

    const removeItem = (id: number) => {
        setCart(prev => prev.filter(item => item.id !== id));
    };

    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.cartQty), 0);
    const totalPayable = subtotal - adjustments.discount + adjustments.tax + adjustments.shipping;

    const handleCompleteOrder = (type: 'Save' | 'Print') => {
        alert(`Order ${type} Successful!`);
        setCart([]);
        setAdjustments({ discount: 0, tax: 0, shipping: 0 });
        setShowPaymentModal(false);
        setStep('pos');
    };

    return (
        <div className="min-h-screen bg-[#FBFBFC] flex flex-col md:flex-row">
            <Head title="Quick POS Terminal" />

            {/* --- LEFT: PRODUCT SECTION --- */}
            <div className="flex-1 flex flex-col h-screen">
                <header className="bg-white p-4 border-b flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <button onClick={() => window.history.back()}><ChevronLeft /></button>
                        <h1 className="text-lg font-bold">Quick POS</h1>
                    </div>
                    <button className="md:hidden p-2 bg-gray-100 rounded-full"><Search size={20}/></button>
                </header>

                {/* Categories - Draggable */}
                <div className="p-4 bg-white space-y-4">
                    <div className="hidden md:block relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-lg" placeholder="Search products, SKU (F2)..." />
                    </div>
                    <div className="flex gap-2 overflow-x-auto no-scrollbar touch-pan-x">
                        {['All Items', 'Medicine', 'Health Care', 'Natural Medicine'].map(cat => (
                            <button key={cat} className="px-5 py-2 whitespace-nowrap rounded-lg border bg-white text-sm font-medium">{cat}</button>
                        ))}
                    </div>
                </div>

                {/* Product Grid */}
                <div className="flex-1 overflow-y-auto p-4 grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-32">
                    {products.map(product => {
                        const inCart = cart.find(i => i.id === product.id);
                        return (
                            <div key={product.id} className="bg-white border border-gray-100 rounded-2xl p-3 relative flex flex-col shadow-sm">
                                <button onClick={() => setActiveInfo(product)} className="absolute top-2 right-2 text-gray-400"><Info size={18}/></button>
                                <img src={product.image} className="h-20 mx-auto mb-2 object-contain" />
                                <h3 className="font-bold text-sm text-gray-800">{product.name}</h3>
                                <p className="text-[10px] text-gray-400">Qty: {product.qty}</p>

                                <div className="flex items-center justify-between mt-auto pt-3">
                                    <span className="text-[#04AA6D] font-bold text-sm">Tk. {product.price}</span>

                                    {/* Desktop view shows Plus button only */}
                                    <div className="hidden md:block">
                                        <button onClick={() => addToCart(product)} className="p-1.5 bg-gray-50 rounded-lg text-[#04AA6D] hover:bg-[#EBF9F5]"><Plus size={18}/></button>
                                    </div>

                                    {/* Mobile view logic */}
                                    <div className="md:hidden w-full">
                                        {inCart ? (
                                            <div className="flex items-center border rounded-lg bg-gray-50">
                                                <button onClick={() => updateQty(product.id, -1)} className="flex-1 py-1"><Minus size={14}/></button>
                                                <span className="flex-1 text-center text-xs font-bold">{inCart.cartQty}</span>
                                                <button onClick={() => updateQty(product.id, 1)} className="flex-1 py-1 text-[#04AA6D]"><Plus size={14}/></button>
                                            </div>
                                        ) : (
                                            <button onClick={() => addToCart(product)} className="w-full py-1.5 border rounded-lg text-xs font-bold text-gray-600">Select Item</button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* --- RIGHT: DESKTOP TERMINAL CART --- */}
            <div className="hidden md:flex w-[400px] bg-white border-l flex-col h-screen">
                <div className="p-4 border-b flex items-center justify-between">
                    <div className="flex gap-2">
                        <button className="px-4 py-1.5 bg-[#E5F7F1] text-[#04AA6D] rounded-lg text-sm font-bold border border-[#04AA6D]/20">Order #1</button>
                        <button className="p-2 bg-gray-50 rounded-lg"><Plus size={16}/></button>
                    </div>
                </div>

                {/* Desktop Customer Search */}
                <div className="p-4 border-b">
                    <div className="flex gap-2">
                        <div className="relative flex-1">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16}/>
                            <input
                                className="w-full pl-10 pr-4 py-2 bg-gray-50 rounded-lg text-sm"
                                placeholder="Walk-In Customer"
                                value={selectedCustomer?.name || ''}
                                readOnly
                            />
                        </div>
                        <button onClick={() => setShowUserModal(true)} className="p-2 bg-[#E5F7F1] text-[#04AA6D] rounded-lg"><UserPlus size={18}/></button>
                    </div>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {cart.map(item => (
                        <div key={item.id} className="flex gap-3 items-center group">
                            <img src={item.image} className="w-10 h-10 border rounded p-1" />
                            <div className="flex-1">
                                <h4 className="text-sm font-bold text-gray-800">{item.name}</h4>
                                <p className="text-[10px] text-gray-400">Tk. {item.price}</p>
                            </div>
                            <div className="flex items-center bg-gray-50 rounded-lg border">
                                <button onClick={() => updateQty(item.id, -1)} className="p-1"><Minus size={14}/></button>
                                <span className="px-2 text-xs font-bold">{item.cartQty}</span>
                                <button onClick={() => updateQty(item.id, 1)} className="p-1"><Plus size={14}/></button>
                            </div>
                            <button onClick={() => removeItem(item.id)} className="p-1 text-red-400 opacity-0 group-hover:opacity-100"><Trash2 size={14}/></button>
                        </div>
                    ))}
                </div>

                {/* Desktop Adjustments & Total */}
                <div className="p-6 bg-gray-50/50 border-t space-y-4">
                    <div className="grid grid-cols-3 gap-2">
                        <button onClick={() => setShowAdjustmentModal({type: 'Discount', visible: true})} className="flex flex-col items-center p-2 bg-white rounded-xl border text-[11px] font-bold text-gray-600"><Percent size={16} className="mb-1 text-blue-400"/> Discount</button>
                        <button onClick={() => setShowAdjustmentModal({type: 'Tax', visible: true})} className="flex flex-col items-center p-2 bg-white rounded-xl border text-[11px] font-bold text-gray-600"><Receipt size={16} className="mb-1 text-orange-400"/> Tax</button>
                        <button onClick={() => setShowAdjustmentModal({type: 'Shipping', visible: true})} className="flex flex-col items-center p-2 bg-white rounded-xl border text-[11px] font-bold text-gray-600"><Truck size={16} className="mb-1 text-purple-400"/> Shipping</button>
                    </div>

                    <div className="space-y-1">
                        <div className="flex justify-between text-sm text-gray-500"><span>Subtotal</span><span className="font-bold">Tk. {subtotal}</span></div>
                        {adjustments.discount > 0 && <div className="flex justify-between text-sm text-red-400"><span>Discount</span><span>-Tk. {adjustments.discount}</span></div>}
                        <div className="flex justify-between text-xl font-black pt-2"><span>TOTAL</span><span>Tk. {totalPayable}</span></div>
                    </div>

                    <button
                        onClick={() => setShowPaymentModal(true)}
                        className="w-full bg-[#1A1C1E] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-black transition-colors"
                    >
                        PAY NOW <ArrowRight size={18}/>
                    </button>
                </div>
            </div>

            {/* --- MOBILE FOOTER & SLIDERS --- */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 z-50">
                <div className="bg-white border-t p-4 flex items-center justify-between shadow-2xl">
                    <button onClick={() => setShowCartSlider(true)} className="flex items-center gap-3">
                        <div className="bg-gray-100 p-2 rounded-full"><ChevronUp size={20} /></div>
                        <div>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{cart.length} Items</p>
                            <p className="text-[#04AA6D] font-bold text-lg leading-none">Tk. {totalPayable}</p>
                        </div>
                    </button>
                    <button onClick={() => setStep('party')} className="bg-[#04AA6D] text-white px-12 py-3.5 rounded-xl font-bold">Next</button>
                </div>

                {/* Mobile Cart Slider */}
                {showCartSlider && (
                    <div className="fixed inset-0 bg-black/50 z-[60]">
                        <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[32px] max-h-[80vh] flex flex-col animate-slide-up">
                            <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto my-4" onClick={() => setShowCartSlider(false)}/>
                            <div className="p-4 border-b flex justify-between items-center">
                                <h2 className="font-bold text-lg">{cart.length} Items</h2>
                                <button onClick={() => setCart([])} className="text-red-500 text-sm font-bold">Clear Items</button>
                            </div>
                            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                                {cart.map(item => (
                                    <div key={item.id} className="bg-gray-50 p-4 rounded-2xl flex items-center justify-between">
                                        <div className="flex-1">
                                            <h4 className="font-bold">{item.name}</h4>
                                            <p className="text-sm text-gray-500">{item.cartQty} x Tk. {item.price}</p>
                                            <div className="flex items-center gap-2 mt-2 bg-white w-fit border rounded-lg p-1">
                                                <button onClick={() => updateQty(item.id, -1)} className="p-1"><Minus size={14}/></button>
                                                <span className="px-3 font-bold text-sm">{item.cartQty}</span>
                                                <button onClick={() => updateQty(item.id, 1)} className="p-1"><Plus size={14}/></button>
                                            </div>
                                        </div>
                                        <div className="text-right flex flex-col items-end gap-3">
                                            <div className="flex gap-2">
                                                <button onClick={() => setEditingItem(item)} className="p-2 bg-white rounded-lg shadow-sm"><Pencil size={16}/></button>
                                                <button onClick={() => removeItem(item.id)} className="p-2 bg-white rounded-lg shadow-sm text-red-400"><Trash2 size={16}/></button>
                                            </div>
                                            <p className="text-[#04AA6D] font-bold">Tk. {item.price * item.cartQty}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="p-6 border-t bg-white">
                                <div className="flex justify-between items-center mb-6">
                                    <span className="text-gray-400 font-bold">Subtotal:</span>
                                    <span className="text-2xl font-bold text-[#04AA6D]">Tk. {subtotal}</span>
                                </div>
                                <button onClick={() => {setShowCartSlider(false); setStep('party');}} className="w-full bg-[#04AA6D] text-white py-4 rounded-2xl font-bold">Continue Billing</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* --- MODALS --- */}

            {/* Adjustment Modal (Discount/Tax/Shipping) */}
            {showAdjustmentModal.visible && (
                <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-sm rounded-3xl p-6">
                        <h3 className="text-xl font-bold mb-6">Add {showAdjustmentModal.type}</h3>
                        <div className="space-y-4">
                            <input
                                type="number"
                                placeholder="Enter amount"
                                className="w-full p-4 bg-gray-50 rounded-2xl border-none font-bold text-xl"
                                onChange={(e) => {
                                    const val = Number(e.target.value);
                                    if (showAdjustmentModal.type === 'Discount') setAdjustments({...adjustments, discount: val});
                                    if (showAdjustmentModal.type === 'Tax') setAdjustments({...adjustments, tax: val});
                                    if (showAdjustmentModal.type === 'Shipping') setAdjustments({...adjustments, shipping: val});
                                }}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4 mt-8">
                            <button onClick={() => setShowAdjustmentModal({type: '', visible: false})} className="py-3 font-bold text-gray-400">Cancel</button>
                            <button onClick={() => setShowAdjustmentModal({type: '', visible: false})} className="py-4 bg-[#04AA6D] text-white rounded-2xl font-bold">Apply</button>
                        </div>
                    </div>
                </div>
            )}

            {/* User Create Modal */}
            {showUserModal && (
                <div className="fixed inset-0 bg-black/50 z-[120] flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-md rounded-3xl p-8">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold">Add New Party</h2>
                            <button onClick={() => setShowUserModal(false)}><X/></button>
                        </div>
                        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setSelectedCustomer({name: 'Amir Hossain'}); setShowUserModal(false); }}>
                            <input className="w-full p-3 border rounded-xl" placeholder="Full Name" required />
                            <input className="w-full p-3 border rounded-xl" placeholder="Mobile Number" required />
                            <button type="submit" className="w-full py-4 bg-[#04AA6D] text-white rounded-2xl font-bold mt-4">Save Party</button>
                        </form>
                    </div>
                </div>
            )}

            {/* Payment Terminal Modal */}
            {showPaymentModal && (
                <div className="fixed inset-0 bg-black/60 z-[130] flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-4xl rounded-[32px] flex overflow-hidden shadow-2xl animate-fade-in">
                        {/* Order Summary Side */}
                        <div className="w-1/3 bg-gray-50 p-8 border-r">
                            <h4 className="text-gray-400 font-bold uppercase text-xs mb-6">Order Summary</h4>
                            <div className="space-y-4 mb-8">
                                <div className="bg-white p-4 rounded-2xl border flex gap-3">
                                    <div className="w-10 h-10 bg-[#04AA6D] rounded-full flex items-center justify-center text-white font-bold">A</div>
                                    <div>
                                        <p className="font-bold text-sm leading-none">Amir Hossain</p>
                                        <p className="text-[10px] text-gray-400 mt-1">01700000000</p>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-2 py-4 border-t border-dashed">
                                <div className="flex justify-between text-sm"><span>Subtotal</span><span>Tk. {subtotal}</span></div>
                                <div className="flex justify-between text-sm"><span>Tax</span><span>Tk. {adjustments.tax}</span></div>
                                <div className="flex justify-between text-lg font-black pt-4 border-t"><span>TOTAL</span><span>Tk. {totalPayable}</span></div>
                            </div>
                        </div>
                        {/* Payment Logic Side */}
                        <div className="flex-1 p-8">
                            <h3 className="text-2xl font-bold mb-8">Payment Details</h3>
                            <div className="mb-8">
                                <label className="text-xs font-bold text-gray-400 uppercase mb-2 block">Cash Received</label>
                                <div className="relative">
                                    <span className="absolute left-6 top-1/2 -translate-y-1/2 text-3xl font-black text-gray-300">Tk.</span>
                                    <input
                                        autoFocus
                                        className="w-full pl-16 pr-8 py-6 bg-gray-50 border-2 border-[#04AA6D] rounded-[24px] text-4xl font-black text-gray-800 focus:ring-0"
                                        type="number"
                                        placeholder="0"
                                        onChange={(e) => setCashReceived(Number(e.target.value))}
                                    />
                                </div>
                                <div className="flex gap-2 mt-4">
                                    {[100, 500, 1000].map(v => (
                                        <button key={v} onClick={() => setCashReceived(v)} className="px-6 py-2 bg-gray-100 rounded-full text-sm font-bold">+{v}</button>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-orange-50 p-6 rounded-[24px] flex justify-between items-center mb-8">
                                <span className="text-orange-600 font-bold">Change Due:</span>
                                <span className="text-2xl font-black text-orange-600">Tk. {Math.max(0, cashReceived - totalPayable)}</span>
                            </div>
                            <button
                                onClick={() => handleCompleteOrder('Print')}
                                className="w-full py-5 bg-[#7C3AED] text-white rounded-[24px] font-bold text-xl flex items-center justify-center gap-3 shadow-lg shadow-purple-200"
                            >
                                <CheckCircle2 /> Complete Order
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Mobile Confirmation Steps (Step 2/3) */}
            {step === 'party' && (
                <div className="fixed inset-0 bg-white z-[140] flex flex-col">
                    <header className="p-4 border-b flex items-center gap-4">
                        <button onClick={() => setStep('pos')}><ChevronLeft/></button>
                        <h1 className="font-bold text-lg">Confirm Sale</h1>
                    </header>
                    <div className="p-6 space-y-6">
                        <h2 className="text-2xl font-bold">Select Party</h2>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
                            <input className="w-full pl-10 pr-4 py-4 bg-gray-50 rounded-2xl border-none" placeholder="Enter party name..."/>
                        </div>
                        <div onClick={() => setStep('checkout')} className="flex items-center gap-4 p-5 bg-[#EBF9F5] border border-[#04AA6D]/20 rounded-3xl cursor-pointer">
                            <div className="w-12 h-12 bg-[#04AA6D] rounded-full flex items-center justify-center text-white"><CreditCard/></div>
                            <span className="font-bold text-lg">Cash Sale</span>
                        </div>
                    </div>
                    <button onClick={() => setShowUserModal(true)} className="mt-auto m-6 py-4 bg-[#04AA6D] text-white rounded-2xl font-bold flex items-center justify-center gap-2"><UserPlus/> Add New Party</button>
                </div>
            )}

            {/* Mobile Checkout (Step 3) */}
            {step === 'checkout' && (
                <div className="fixed inset-0 bg-white z-[150] overflow-y-auto pb-32">
                    <header className="p-4 border-b flex items-center gap-4 sticky top-0 bg-white">
                        <button onClick={() => setStep('party')}><ChevronLeft/></button>
                        <h1 className="font-bold text-lg">Confirm Sale</h1>
                    </header>
                    <div className="p-4 space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                            <div className="p-4 bg-gray-50 rounded-2xl">
                                <span className="text-[10px] text-gray-400 font-black uppercase">Invoice</span>
                                <p className="font-bold">#4 <ChevronDownIcon/></p>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-2xl">
                                <span className="text-[10px] text-gray-400 font-black uppercase">Date</span>
                                <p className="font-bold">07 Feb 2026</p>
                            </div>
                        </div>
                        <div className="p-5 bg-gray-50 rounded-3xl flex justify-between items-center">
                            <div className="flex items-center gap-3"><div className="p-3 bg-[#04AA6D] text-white rounded-full"><CreditCard size={18}/></div><span className="font-bold">Cash Sale</span></div>
                            <button className="text-[#04AA6D] font-bold text-sm bg-white px-4 py-2 rounded-full border">Change</button>
                        </div>
                        <div className="space-y-4 pt-6 border-t">
                            <button onClick={() => setShowAdjustmentModal({type:'Discount', visible:true})} className="w-full text-right text-[#04AA6D] font-bold">+ Add Discount</button>
                            <button onClick={() => setShowAdjustmentModal({type:'Tax', visible:true})} className="w-full text-right text-[#04AA6D] font-bold">+ Add TAX</button>
                            <button onClick={() => setShowAdjustmentModal({type:'Shipping', visible:true})} className="w-full text-right text-[#04AA6D] font-bold">+ Add Additional Charge</button>
                        </div>
                        <div className="p-6 bg-gray-50 rounded-[32px] mt-6">
                            <div className="flex justify-between items-center mb-2"><span className="text-gray-400 font-bold">Total Amount</span><span className="text-2xl font-black">Tk. {totalPayable}</span></div>
                            <div className="flex justify-between items-center"><span className="text-gray-400 font-bold">Payment Mode</span><span className="font-bold">Cash <ChevronRightIcon/></span></div>
                        </div>
                        <textarea className="w-full p-5 bg-gray-50 border-none rounded-3xl h-32 focus:ring-0" placeholder="Notes or Remarks"></textarea>
                    </div>
                    <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t grid grid-cols-2 gap-4">
                        <button onClick={() => handleCompleteOrder('Print')} className="py-4 border border-gray-200 rounded-2xl font-bold flex items-center justify-center gap-2">👑 Save & Print</button>
                        <button onClick={() => handleCompleteOrder('Save')} className="py-4 bg-[#04AA6D] text-white rounded-2xl font-bold flex items-center justify-center gap-2"><Save size={18}/> Save Only</button>
                    </div>
                </div>
            )}
        </div>
    );
}

// Minimal Icons for spacing
const ChevronDownIcon = () => <svg className="inline w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>;
const ChevronRightIcon = () => <svg className="inline w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>;
