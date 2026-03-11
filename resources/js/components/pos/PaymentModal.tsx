import React, { useState } from 'react';
import {
    X,
    Check,
    Banknote,
    ShoppingBag,
    Truck,
    User,
    RotateCcw,
} from 'lucide-react';

interface CartItem {
    id: string | number;
    name: string;
    price: number;
    cartQty: number;
    image?: string;
}

interface Customer {
    name: string;
    image?: string;
    type?: string;
}

interface PaymentModalProps {
    showPaymentModal: boolean;
    setShowPaymentModal: (show: boolean) => void;
    selectedCustomer: Customer | null;
    cart: CartItem[];
    subtotal: number;
    totalPayable: number;
    adjustments: {
        tax: number;
        extra: number;
        discount: number;
        shipping: number;
    };
    setCart: (cart: any[]) => void;
    setStep: (step: any) => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({
    showPaymentModal,
    setShowPaymentModal,
    selectedCustomer,
    cart,
    subtotal,
    totalPayable,
    adjustments,
    setCart,
    setStep,
}) => {
    const [cashReceived, setCashReceived] = useState<number>(0);
    const [deliveryType, setDeliveryType] = useState<'pickup' | 'delivery'>('pickup');
    const [address, setAddress] = useState('');

    if (!showPaymentModal) return null;

    return (
        <div className="fixed inset-0 z-[1000] flex items-end justify-center bg-slate-900/60 p-0 backdrop-blur-sm md:items-center md:p-4">
            <div className="flex h-[90vh] w-full max-w-lg animate-in flex-col overflow-hidden rounded-t-[24px] bg-white shadow-2xl duration-300 slide-in-from-bottom md:h-[80vh] md:max-h-[700px] md:max-w-4xl md:rounded-[24px]">

                {/* Compact Header */}
                <div className="flex items-center justify-between border-b border-slate-100 bg-white px-4 py-3 shrink-0">
                    <h3 className="text-sm font-bold tracking-tight text-slate-800 uppercase">
                        Order Summary
                    </h3>
                    <button
                        onClick={() => setShowPaymentModal(false)}
                        className="rounded-full p-1.5 transition-colors hover:bg-slate-100"
                    >
                        <X size={18} className="text-slate-400" />
                    </button>
                </div>

                <div className="flex flex-1 overflow-hidden flex-col md:flex-row">

                    {/* Left Side: Summary (Now with internal scrolling) */}
                    <div className="flex w-full flex-col border-r border-slate-100 bg-slate-50 md:w-72 overflow-hidden">

                        {/* 1. Customer Info (Fixed) */}
                        <div className="border-b border-slate-200 bg-white/50 p-3 shrink-0">
                            <div className="flex items-center gap-2">
                                {selectedCustomer?.image ? (
                                    <img
                                        src={selectedCustomer.image}
                                        alt="Avatar"
                                        className="h-8 w-8 rounded-full border border-emerald-100 object-cover"
                                    />
                                ) : (
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                                        <User size={14} />
                                    </div>
                                )}
                                <div className="min-w-0">
                                    <p className="truncate text-[11px] font-bold text-slate-800">
                                        {selectedCustomer?.name || 'Walk-In Customer'}
                                    </p>
                                    <p className="text-[9px] font-medium text-slate-400 italic">Active Session</p>
                                </div>
                            </div>
                        </div>

                        {/* 2. Scrollable Product List (Flex-1 + Overflow) */}
                        <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
                            {cart.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center gap-2 rounded-lg border border-slate-100 bg-white p-2 shadow-sm"
                                >
                                    <div className="h-9 w-9 flex-shrink-0 overflow-hidden rounded bg-slate-50">
                                        {item.image ? (
                                            <img src={item.image} className="h-full w-full object-cover" alt="" />
                                        ) : (
                                            <ShoppingBag className="m-auto mt-2 text-slate-200" size={14} />
                                        )}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-[10px] font-bold text-slate-700">{item.name}</p>
                                        <p className="text-[9px] text-slate-400">{item.cartQty} x {item.price}</p>
                                    </div>
                                    <p className="text-[10px] font-bold text-slate-800">Tk {item.price * item.cartQty}</p>
                                </div>
                            ))}
                        </div>

                        {/* 3. Fixed Summary Bottom (Fixed) */}
                        <div className="space-y-1 border-t border-slate-200 bg-white p-3 shrink-0">
                            <div className="flex justify-between text-[10px] font-medium text-slate-500">
                                <span>Subtotal</span>
                                <span>Tk {subtotal}</span>
                            </div>
                            <div className="flex justify-between text-[10px] font-medium text-slate-500">
                                <span>Adjustments</span>
                                <span>Tk {adjustments.tax + adjustments.shipping - adjustments.discount}</span>
                            </div>
                            <div className="flex items-center justify-between border-t border-slate-100 pt-1">
                                <span className="text-xs font-bold text-slate-800 uppercase">Total Payable</span>
                                <span className="text-sm font-black text-emerald-600">Tk {totalPayable}</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Inputs */}
                    <div className="flex h-full flex-1 flex-col overflow-hidden bg-white">
                        <div className="flex-1 overflow-y-auto p-4 md:p-6 custom-scrollbar">
                            {/* Toggle & Payment Method */}
                            <div className="mb-4 flex flex-wrap items-center gap-2">
                                <div className="flex w-fit rounded-xl bg-slate-100 p-1">
                                    <button
                                        onClick={() => setDeliveryType('pickup')}
                                        className={`flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-[11px] font-bold transition-all ${deliveryType === 'pickup' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500'}`}
                                    >
                                        <ShoppingBag size={14} /> Pick-up
                                    </button>
                                    <button
                                        onClick={() => setDeliveryType('delivery')}
                                        className={`flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-[11px] font-bold transition-all ${deliveryType === 'delivery' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500'}`}
                                    >
                                        <Truck size={14} /> Delivery
                                    </button>
                                </div>
                                <div className="flex w-fit items-center gap-2 rounded-xl border border-emerald-500 bg-emerald-50/50 px-3 py-2 text-[11px] font-bold text-emerald-700">
                                    <Banknote size={14} /> Cash
                                </div>
                            </div>

                            {deliveryType === 'delivery' && (
                                <div className="mb-4 animate-in duration-200 slide-in-from-top-1">
                                    <textarea
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs transition-all outline-none focus:border-emerald-500"
                                        rows={2}
                                        placeholder="Shipping address..."
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                    />
                                </div>
                            )}

                            {/* Received & Change Due */}
                            <div className="mb-4 grid grid-cols-2 gap-3">
                                <div>
                                    <label className="mb-1 ml-1 block text-[10px] font-bold text-slate-400 uppercase">Received</label>
                                    <div className="relative">
                                        <span className="absolute top-1/2 left-3 -translate-y-1/2 text-xs font-bold text-slate-300">Tk.</span>
                                        <input
                                            autoFocus
                                            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-3 pl-8 text-sm font-black outline-none focus:border-emerald-500"
                                            type="number"
                                            onChange={(e) => setCashReceived(Number(e.target.value))}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="mb-1 ml-1 block text-[10px] font-bold text-slate-400 uppercase">Change Due</label>
                                    <div className="flex h-[38px] items-center justify-between rounded-lg bg-slate-900 px-3">
                                        <span className="text-[10px] font-bold text-white/40">Tk.</span>
                                        <span className="text-xs font-black text-amber-400">
                                            {Math.max(0, cashReceived - totalPayable).toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Fixed Footer within Modal (Bottom Right) */}
                        <div className="flex items-center justify-end gap-2 border-t border-slate-100 bg-slate-50/30 p-4 shrink-0">
                            <button
                                onClick={() => setShowPaymentModal(false)}
                                className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-[11px] font-bold text-slate-500 uppercase transition-all hover:bg-slate-50"
                            >
                                <RotateCcw size={14} /> Cancel
                            </button>

                            <button
                                onClick={() => {
                                    setShowPaymentModal(false);
                                    setCart([]);
                                    setStep('pos');
                                }}
                                className="flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-2 text-[11px] font-bold text-white uppercase shadow-md shadow-emerald-100 transition-all hover:bg-emerald-600 active:scale-95"
                            >
                                <Check size={16} /> Complete Order
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentModal;
