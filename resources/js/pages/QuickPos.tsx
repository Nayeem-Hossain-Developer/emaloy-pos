import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Head, Link } from '@inertiajs/react';
import { useReactToPrint } from 'react-to-print';
import {
    Search,
    ChevronLeft,
    Info,
    Plus,
    Minus,
    ChevronUp,
    X,
    UserPlus,
    CreditCard,
    ArrowRight,
    User,
    Tag,
    Percent,
    Truck,
    LayoutGrid,
    Maximize,
    Printer,
    Clock,
    RotateCw,
    ShoppingCart,
    Pencil,
    Trash2,
    ChevronDown,
    Calendar,
    Banknote,
    RefreshCw,
    PlusCircle,
    ChevronRight,
    Crown,
    Save,
    Calculator,
} from 'lucide-react';
import ThermalReceipt from '@/components/custom/pos-print';
import PaymentModal from '@/components/pos/PaymentModal';
import EditItemModal from '@/components/pos/EditItemModal';
import SmartCalculatorModal from '@/components/pos/SmartCalculatorModal';
import VariantPickerModal from '@/components/pos/VariantPickerModal';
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
    category: string;
    variants?: Variant[];
}
interface CartItem extends Product {
    cartQty: number;
    selectedVariant?: Variant;
    discountPercent?: number;
    discountAmount?: number;
}

// --- Thermal Printer Component (Hidden from UI, used for printing) ---

export default function QuickPos() {
    const printRef = useRef<HTMLDivElement>(null);
    const [discountType, setDiscountType] = useState('fixed');
    const [editingItem, setEditingItem] = useState<{
        item: CartItem;
        index: number;
    } | null>(null);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [step, setStep] = useState<'pos' | 'party' | 'checkout'>('pos');
    const [cashReceived, setCashReceived] = useState<number>(0);
    const [selectedCustomer, setSelectedCustomer] = useState<{
        name: string;
        phone: string;
    } | null>(null);

    // Feature States
    const [searchQuery, setSearchQuery] = useState('');
    const [customerSearch, setCustomerSearch] = useState('');
    const [showCustomerDropdown, setShowCustomerDropdown] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('All Items');
    const [currentTime, setCurrentTime] = useState(new Date());

    // Modals
    const [variantPicker, setVariantPicker] = useState<Product | null>(null);
    const [showUserModal, setShowUserModal] = useState(false);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [showAdjustmentModal, setShowAdjustmentModal] = useState<{
        type: string;
        visible: boolean;
    }>({ type: '', visible: false });
    const [activeProductInfo, setActiveProductInfo] = useState<Product | null>(
        null,
    );
    const [showCartSlider, setShowCartSlider] = useState(false);
    const [isOpenCalculator, setIsOpenCalculator] = useState(false);

    // Adjustments
    const [adjustments, setAdjustments] = useState({
        discount: 0,
        coupon: 0,
        shipping: 0,
        tax: 0,
        extra: 0,
    });

    // Mock Data
    const products: Product[] = [
        {
            id: 1,
            name: 'Paracetamol Box',
            category: 'Medicine',
            qty: 103,
            price: 300,
            purchasePrice: 200,
            description: 'Standard box',
            image: 'https://cdn-icons-png.flaticon.com/512/1043/1043431.png',
        },
        {
            id: 2,
            name: 'Roxol Syrup',
            category: 'Health Care',
            qty: 117,
            price: 75,
            purchasePrice: 50,
            description: 'Syrup',
            image: 'https://cdn-icons-png.flaticon.com/512/822/822143.png',
            variants: [
                { id: 101, name: '100ml', price: 75, stock: 50 },
                { id: 102, name: '200ml', price: 140, stock: 67 },
            ],
        },
        {
            id: 3,
            name: 'Aloe Vera Gel',
            category: 'Natural',
            qty: 50,
            price: 150,
            purchasePrice: 100,
            description: 'Organic gel',
            image: 'https://cdn-icons-png.flaticon.com/512/1043/1043431.png',
        },
    ];

    const customers = [
        { name: 'John Doe', phone: '01700000000' },
        { name: 'Jane Smith', phone: '01800000000' },
        { name: 'Walking Customer', phone: '000' },
    ];

    // Customer Filtering Logic
    const filteredCustomers = useMemo(() => {
        return customers.filter(
            (c) =>
                c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
                c.phone.includes(customerSearch),
        );
    }, [customerSearch]);

    // --- Effects ---
    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    // --- Logic ---
    const filteredProducts = useMemo(() => {
        return products.filter((p) => {
            const matchesSearch = p.name
                .toLowerCase()
                .includes(searchQuery.toLowerCase());
            const matchesCategory =
                selectedCategory === 'All Items' ||
                p.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, selectedCategory]);

    const handleFullScreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    };

    // const handlePrint = () => {
    //     if (cart.length === 0) return alert("Cart is empty");
    //     window.print();
    // };
    const receiptRef = useRef<HTMLDivElement>(null);

    const handlePrint = useReactToPrint({
        contentRef: receiptRef,
        documentTitle: 'Receipt',
    });

    const handleAddToCart = (product: Product, variant?: Variant) => {
        if (product.variants && !variant) {
            setVariantPicker(product);
            return;
        }
        setCart((prev) => {
            const itemKey = variant
                ? `${product.id}-${variant.id}`
                : `${product.id}`;
            const exists = prev.find(
                (i) =>
                    (variant
                        ? `${i.id}-${i.selectedVariant?.id}`
                        : `${i.id}`) === itemKey,
            );
            if (exists)
                return prev.map((i) =>
                    (variant
                        ? `${i.id}-${i.selectedVariant?.id}`
                        : `${i.id}`) === itemKey
                        ? { ...i, cartQty: i.cartQty + 1 }
                        : i,
                );
            return [
                ...prev,
                {
                    ...product,
                    cartQty: 1,
                    selectedVariant: variant,
                    price: variant ? variant.price : product.price,
                },
            ];
        });
        setVariantPicker(null);
    };

    const updateQty = (id: number, delta: number, variantId?: number) => {
        setCart((prev) =>
            prev
                .map((item) => {
                    if (
                        item.id === id &&
                        (variantId
                            ? item.selectedVariant?.id === variantId
                            : item.selectedVariant === undefined)
                    ) {
                        const newQty = item.cartQty + delta;
                        return newQty > 0 ? { ...item, cartQty: newQty } : item;
                    }
                    return item;
                })
                .filter((item) => item.cartQty > 0),
        );
    };

    const handleRemoveFromCart = (index: number) => {
        setCart((prev) => prev.filter((_, i) => i !== index));
    };

    const handleSaveEdit = (updatedItem: CartItem) => {
        if (editingItem) {
            setCart((prev) =>
                prev.map((item, i) =>
                    i === editingItem.index ? updatedItem : item,
                ),
            );
            setEditingItem(null);
        }
    };

    // const subtotal = useMemo(
    //     () => cart.reduce((acc, item) => acc + item.price * item.cartQty, 0),
    //     [cart],
    // );

    const subtotal = useMemo(
        () =>
            cart.reduce(
                (acc, item) =>
                    acc +
                    item.price * item.cartQty -
                    (item.discountAmount || 0),
                0,
            ),
        [cart],
    );

    const totalPayable =
        subtotal -
        adjustments.discount -
        adjustments.coupon +
        adjustments.shipping +
        adjustments.tax +
        adjustments.extra;

    return (
        <div className="flex min-h-screen flex-col bg-[#F4F7F9] text-sm text-slate-800 md:flex-row">
            <Head title="Quick POS" />

            {/* 1. Complete Order Modal (Rendered early for priority) */}
            {/* {showPaymentModal && (
                <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/70 p-4">
                    <div className="w-full max-w-md animate-in overflow-hidden rounded-2xl bg-white shadow-2xl duration-200 zoom-in-95">
                        <div className="flex items-center justify-between border-b bg-slate-50 p-3">
                            <h3 className="text-sm font-bold">
                                Payment Terminal
                            </h3>
                            <button
                                onClick={() => setShowPaymentModal(false)}
                                className="rounded-full p-1 transition-colors hover:bg-slate-200"
                            >
                                <X size={18} />
                            </button>
                        </div>
                        <div className="space-y-4 p-5">
                            <div>
                                <label className="mb-1 block text-[10px] font-bold text-slate-400 uppercase">
                                    Cash Received
                                </label>
                                <input
                                    autoFocus
                                    className="h-10 w-full rounded-lg border bg-slate-50 px-3 text-lg font-black outline-none focus:border-emerald-500"
                                    type="number"
                                    onChange={(e) =>
                                        setCashReceived(Number(e.target.value))
                                    }
                                />
                            </div>
                            <div className="flex items-center justify-between rounded-lg bg-emerald-50 p-3 text-xs font-bold text-emerald-800">
                                <span>Change Due</span>
                                <span>
                                    Tk.{' '}
                                    {Math.max(0, cashReceived - totalPayable)}
                                </span>
                            </div>
                            <button
                                onClick={() => {
                                    setShowPaymentModal(false);
                                    setCart([]);
                                    alert('Order Complete!');
                                }}
                                className="w-full rounded-lg bg-emerald-600 py-2.5 text-xs font-bold text-white uppercase shadow-lg"
                            >
                                Complete Order
                            </button>
                        </div>
                    </div>
                </div>
            )} */}

            <PaymentModal
                showPaymentModal={showPaymentModal}
                setShowPaymentModal={setShowPaymentModal}
                selectedCustomer={selectedCustomer}
                cart={cart}
                subtotal={subtotal}
                totalPayable={totalPayable}
                adjustments={adjustments}
                setCart={setCart}
                setStep={(value: string) =>
                    setStep(value as 'pos' | 'party' | 'checkout')
                }
            />

            {/* Hidden Receipt Component */}
            <ThermalReceipt
                ref={receiptRef}
                cart={cart}
                total={totalPayable}
                adjustments={adjustments}
                customer={selectedCustomer}
            />

            {/* --- LEFT: PRODUCT BROWSER --- */}
            <div className="flex h-screen flex-1 flex-col overflow-hidden">
                <header className="flex items-center justify-between border-b bg-white p-3">
                    <div className="flex items-center gap-2">
                        <Link
                            href="/dashboard"
                            className="rounded-lg p-1.5 hover:bg-slate-100"
                        >
                            <ChevronLeft size={18} />
                        </Link>
                        <h1 className="text-base font-bold">Quick POS</h1>
                    </div>

                    {/* Header Widgets: Timer, Fullscreen, Print */}
                    <div className="flex items-center gap-4">
                        <div className="hidden items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 font-bold text-slate-500 md:flex">
                            <Clock size={14} />
                            <span>
                                {currentTime.toLocaleTimeString([], {
                                    hour: '2-digit',
                                    minute: '2-digit',
                                    hour12: true,
                                })}
                            </span>
                        </div>

                        <div className="flex gap-2">
                            <button
                                onClick={() => setIsOpenCalculator(true)}
                                className="rounded-lg bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
                                title="Print Receipt"
                            >
                                <Calculator size={18} />
                            </button>
                            <button
                                onClick={handlePrint}
                                className="rounded-lg bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
                                title="Print Receipt"
                            >
                                <Printer size={18} />
                            </button>
                            <button
                                onClick={handleFullScreen}
                                className="rounded-lg bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
                                title="Full Screen"
                            >
                                <Maximize size={18} />
                            </button>
                        </div>
                    </div>
                </header>

                <div className="space-y-3 bg-white p-3">
                    <div className="flex gap-2">
                        <div className="relative flex-1">
                            <Search
                                className="absolute top-1/2 left-3 -translate-y-1/2 text-slate-400"
                                size={16}
                            />
                            <input
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-4 pl-9 text-xs outline-none focus:ring-1 focus:ring-emerald-500"
                                placeholder="Search product name..."
                            />
                        </div>
                        {/* 1. Reload Button */}
                        <button
                            onClick={() => {
                                setSearchQuery('');
                                setSelectedCategory('All Items');
                            }}
                            className="rounded-lg border bg-white p-2 text-slate-600 shadow-sm hover:bg-slate-50"
                            title="Reload Products"
                        >
                            <RotateCw size={18} />
                        </button>
                    </div>

                    <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
                        {[
                            'All Items',
                            'Medicine',
                            'Health Care',
                            'Natural',
                        ].map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`rounded-md border px-3 py-1 text-xs font-semibold whitespace-nowrap shadow-sm transition-colors ${selectedCategory === cat ? 'border-emerald-600 bg-emerald-600 text-white' : 'bg-white text-slate-600'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3 overflow-y-auto p-3 pb-24 lg:grid-cols-4 2xl:grid-cols-6">
                    {filteredProducts.map((product) => (
                        <div
                            key={product.id}
                            className="group relative flex flex-col rounded-xl border bg-white p-3 transition-shadow hover:shadow-md"
                        >
                            <button
                                onClick={() => setActiveProductInfo(product)}
                                className="absolute top-2 right-2 text-slate-300 md:hidden"
                            >
                                <Info size={18} />
                            </button>
                            <img
                                src={product.image}
                                className="mx-auto mb-2 h-20 object-contain"
                                alt={product.name}
                            />
                            <h3 className="mb-1 truncate text-xs font-bold">
                                {product.name}
                            </h3>
                            <p className="text-[10px] font-bold text-slate-400">
                                Stock: {product.qty}
                            </p>
                            <div className="mt-auto flex items-center justify-between pt-2">
                                <p className="text-sm font-bold text-emerald-600">
                                    Tk. {product.price}
                                </p>
                                <button
                                    onClick={() => handleAddToCart(product)}
                                    className="rounded-md bg-emerald-600 p-1.5 text-white hover:bg-emerald-700"
                                >
                                    {product.variants ? (
                                        <LayoutGrid size={16} />
                                    ) : (
                                        <Plus size={16} />
                                    )}
                                </button>
                            </div>
                        </div>
                    ))}
                    {filteredProducts.length === 0 && (
                        <div className="col-span-full py-20 text-center text-slate-400">
                            No products found.
                        </div>
                    )}
                </div>
            </div>

            {/* --- RIGHT: DESKTOP SIDEBAR --- */}
            <div className="hidden h-screen w-96 flex-col border-l bg-white shadow-xl md:flex">
                {/* 2. Customer Search Functional Dropdown */}
                <div className="relative border-b p-3">
                    <div className="flex gap-2">
                        <div className="relative flex-1">
                            <User
                                className="absolute top-1/2 left-2 -translate-y-1/2 text-slate-400"
                                size={14}
                            />
                            <input
                                className="w-full rounded border border-slate-200 bg-slate-50 py-1.5 pr-2 pl-7 text-xs outline-none focus:border-emerald-500"
                                placeholder="Search Customer..."
                                value={customerSearch || ''}
                                onChange={(e) => {
                                    setCustomerSearch(e.target.value);
                                    setShowCustomerDropdown(true);
                                }}
                                onFocus={() => setShowCustomerDropdown(true)}
                                onBlur={() => {
                                    setTimeout(() => {
                                        setShowCustomerDropdown(false);
                                    }, 200);
                                }}
                            />
                        </div>
                        <button
                            onClick={() => setShowUserModal(true)}
                            className="rounded border border-emerald-100 bg-emerald-50 p-1.5 text-emerald-600"
                        >
                            <UserPlus size={16} />
                        </button>
                    </div>

                    {/* Customer Dropdown Results */}
                    {showCustomerDropdown && (
                        <div className="absolute right-0 left-0 z-50 mx-3 mt-1 max-h-48 overflow-y-auto rounded-lg border bg-white shadow-xl">
                            {filteredCustomers.length > 0 ? (
                                filteredCustomers.map((c, i) => (
                                    <div
                                        key={i}
                                        className="cursor-pointer border-b p-2 hover:bg-emerald-50"
                                        onClick={() => {
                                            setSelectedCustomer(c);
                                            setCustomerSearch(c.name);
                                            setShowCustomerDropdown(false);
                                        }}
                                    >
                                        <div className="text-xs font-bold">
                                            {c.name}
                                        </div>
                                        <div className="text-[10px] text-slate-400">
                                            {c.phone}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-3 text-center text-xs text-slate-400">
                                    No customer found
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Cart Items List */}
                <div className="flex-1 space-y-2 overflow-y-auto p-3">
                    {cart.length === 0 ? (
                        <div className="flex h-full flex-col items-center justify-center text-center">
                            {/* Empty Icon */}
                            <div className="mb-4 rounded-full bg-slate-100 p-4 text-slate-400">
                                <ShoppingCart size={48} strokeWidth={1.5} />
                            </div>

                            {/* Title Text */}
                            <h3 className="text-lg font-semibold text-slate-700">
                                Cart is empty
                            </h3>

                            {/* Subtitle */}
                            <p className="text-sm text-slate-500">
                                Scan or click product to add
                            </p>
                        </div>
                    ) : (
                        cart.map((item, idx) => (
                            <div
                                key={idx}
                                className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-3">
                                        {/* Product Image */}
                                        <img
                                            src={item.image} // Replace with your actual image path/url
                                            alt={item.name}
                                            className="h-12 w-12 flex-shrink-0 rounded-lg border border-slate-100 object-cover"
                                        />

                                        {/* Text Content */}
                                        <div>
                                            <h3 className="text-sm leading-tight font-bold text-slate-800">
                                                {item.name}
                                                {item.selectedVariant && (
                                                    <span className="ml-1 text-[9px] text-emerald-500">
                                                        (
                                                        {
                                                            item.selectedVariant
                                                                .name
                                                        }
                                                        )
                                                    </span>
                                                )}
                                            </h3>
                                            <p className="mt-0.5 text-[11px] text-slate-400">
                                                {item.cartQty} x Tk.{' '}
                                                {item.price}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <button
                                            onClick={() =>
                                                setEditingItem({
                                                    item,
                                                    index: idx,
                                                })
                                            }
                                            className="text-slate-600"
                                        >
                                            <Pencil size={15} />
                                        </button>
                                        <button
                                            className="text-red-400"
                                            onClick={() =>
                                                handleRemoveFromCart(idx)
                                            }
                                        >
                                            <Trash2 size={15} />
                                        </button>
                                    </div>
                                </div>

                                <div className="mt-2 flex items-center justify-between">
                                    {/* Quantity Controls - Compact Pill */}
                                    <div className="flex items-center gap-1 rounded-md border border-slate-100 bg-slate-50 p-0.5">
                                        <button
                                            className="p-1"
                                            onClick={() =>
                                                updateQty(
                                                    item.id,
                                                    -1,
                                                    item.selectedVariant?.id,
                                                )
                                            }
                                        >
                                            <Minus size={14} />
                                        </button>
                                        <span className="min-w-[20px] text-center text-xs font-bold">
                                            {item.cartQty}
                                        </span>
                                        <button
                                            className="p-1 text-emerald-600"
                                            onClick={() =>
                                                updateQty(
                                                    item.id,
                                                    1,
                                                    item.selectedVariant?.id,
                                                )
                                            }
                                        >
                                            <Plus size={14} />
                                        </button>
                                    </div>

                                    {/* Total Price */}
                                    <span className="text-sm font-bold text-emerald-600">
                                        Tk. {item.price * item.cartQty}
                                    </span>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Totals & Checkout */}
                <div className="space-y-3 border-t bg-slate-50 p-4">
                    <div className="grid grid-cols-3 gap-1.5">
                        <button
                            onClick={() =>
                                setShowAdjustmentModal({
                                    type: 'Coupon',
                                    visible: true,
                                })
                            }
                            className={`flex flex-col items-center rounded-lg border py-2 text-[10px] font-bold transition-all hover:border-emerald-200 hover:bg-emerald-50 ${adjustments.coupon > 0 ? 'border-emerald-200 bg-emerald-50' : 'border-slate-200 bg-white text-slate-500'}`}
                        >
                            <Tag size={18} className="mb-1 text-emerald-600" />
                            <span className="text-[10px] font-bold">
                                Coupon
                            </span>
                        </button>
                        <button
                            onClick={() =>
                                setShowAdjustmentModal({
                                    type: 'Discount',
                                    visible: true,
                                })
                            }
                            className={`flex flex-col items-center rounded-lg border py-2 text-[10px] font-bold transition-all hover:border-blue-200 hover:bg-blue-50 ${adjustments.discount > 0 ? 'border-blue-200 bg-blue-50' : 'border-slate-200 bg-white text-slate-500'}`}
                        >
                            <Percent size={18} className="mb-1 text-blue-600" />
                            <span className="text-[10px] font-bold">
                                Discount
                            </span>
                        </button>
                        <button
                            onClick={() =>
                                setShowAdjustmentModal({
                                    type: 'Shipping',
                                    visible: true,
                                })
                            }
                            className={`flex flex-col items-center rounded-lg border py-2 text-[10px] font-bold transition-all hover:border-amber-200 hover:bg-amber-50 ${adjustments.shipping > 0 ? 'border-amber-200 bg-amber-50' : 'border-slate-200 bg-white text-slate-500'}`}
                        >
                            <Truck size={18} className="mb-1 text-amber-600" />
                            <span className="text-[10px] font-bold">
                                Shipping
                            </span>
                        </button>
                    </div>

                    <div className="space-y-1 border-b border-dashed pb-2 text-xs font-bold">
                        <div className="flex justify-between text-slate-400">
                            <span>Subtotal</span>
                            <span>Tk. {subtotal}</span>
                        </div>
                        {adjustments.coupon > 0 && (
                            <div className="flex justify-between text-xs font-bold text-red-500">
                                <span>Coupon</span>
                                <span>-Tk. {adjustments.coupon}</span>
                            </div>
                        )}
                        {adjustments.discount > 0 && (
                            <div className="flex justify-between text-xs font-bold text-red-500">
                                <span>Discount</span>
                                <span>-Tk. {adjustments.discount}</span>
                            </div>
                        )}
                        {adjustments.shipping > 0 && (
                            <div className="flex justify-between text-xs font-bold text-emerald-500">
                                <span>Shipping</span>
                                <span>+Tk. {adjustments.shipping}</span>
                            </div>
                        )}
                        <div className="flex justify-between border-t pt-1 text-slate-900">
                            <span>TOTAL</span>
                            <span>Tk. {totalPayable}</span>
                        </div>
                    </div>

                    <button
                        onClick={() => setShowPaymentModal(true)}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 py-2.5 text-xs font-bold text-white uppercase"
                    >
                        Pay Now <ArrowRight size={14} />
                    </button>
                </div>
            </div>

            {/* 3. Mobile Footer (Restored original logic) */}
            <div className="fixed right-0 bottom-0 left-0 z-[100] flex items-center justify-between border-t bg-white p-3 shadow-2xl md:hidden">
                <button
                    onClick={() => setShowCartSlider(true)}
                    className="flex items-center gap-2"
                >
                    <ChevronUp size={18} className="text-slate-400" />
                    <div>
                        <p className="text-[9px] leading-none font-bold text-slate-400 uppercase">
                            {cart.length} Items
                        </p>
                        <p className="text-base font-black text-emerald-600">
                            Tk. {totalPayable}
                        </p>
                    </div>
                </button>
                <button
                    onClick={() => setStep('party')}
                    className="rounded-xl bg-emerald-600 px-10 py-2.5 text-sm font-bold text-white"
                >
                    Next
                </button>
            </div>

            {/* --- SHARED MODALS (Variant, Adjustment etc) --- */}
            {/* Mobile Product Info Slider */}
            {activeProductInfo && (
                <div className="fixed inset-0 z-[1500] flex items-end bg-black/60 md:hidden">
                    <div className="w-full animate-in rounded-t-3xl bg-white p-5 duration-300 slide-in-from-bottom">
                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-lg font-bold">Item Details</h2>
                            <button
                                onClick={() => setActiveProductInfo(null)}
                                className="rounded-full bg-slate-100 p-1"
                            >
                                <X size={18} />
                            </button>
                        </div>
                        <div className="space-y-4 pb-8">
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-slate-500">
                                    Item Name:
                                </span>
                                <span className="font-bold">
                                    {activeProductInfo.name}
                                </span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-slate-500">
                                    Sales Price:
                                </span>
                                <span className="font-bold">
                                    Tk. {activeProductInfo.price}
                                </span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-slate-500">
                                    Purchase Price:
                                </span>
                                <span className="font-bold">
                                    Tk. {activeProductInfo.purchasePrice}
                                </span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-slate-500">
                                    Description:
                                </span>
                                <span className="font-bold">
                                    {activeProductInfo.description}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Adjustment Modal */}
            {showAdjustmentModal.visible && (
                <div className="fixed inset-0 z-[1600] flex items-center justify-center bg-black/60 p-4">
                    <div className="w-full max-w-xs rounded-2xl bg-white p-4 shadow-2xl">
                        <div className="mb-4 flex items-center justify-between">
                            <h3 className="text-xs font-bold tracking-wider uppercase">
                                Add {showAdjustmentModal.type}
                            </h3>
                            <button
                                onClick={() =>
                                    setShowAdjustmentModal({
                                        type: '',
                                        visible: false,
                                    })
                                }
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {showAdjustmentModal.type.toLowerCase() ===
                            'discount' && (
                            <div className="mb-3 flex gap-2">
                                <button
                                    onClick={() => setDiscountType('fixed')}
                                    className={`flex-1 rounded-md py-1.5 text-[10px] font-bold uppercase transition-colors ${
                                        discountType === 'fixed'
                                            ? 'bg-emerald-600 text-white'
                                            : 'bg-slate-100 text-slate-500'
                                    }`}
                                >
                                    Fixed
                                </button>
                                <button
                                    onClick={() => setDiscountType('percent')}
                                    className={`flex-1 rounded-md py-1.5 text-[10px] font-bold uppercase transition-colors ${
                                        discountType === 'percent'
                                            ? 'bg-emerald-600 text-white'
                                            : 'bg-slate-100 text-slate-500'
                                    }`}
                                >
                                    Percent (%)
                                </button>
                            </div>
                        )}

                        <input
                            autoFocus
                            type="number"
                            className="mb-4 h-10 w-full rounded-lg border bg-slate-50 px-3 text-sm font-bold outline-none"
                            placeholder="0.00"
                            onChange={(e) => {
                                const val = Number(e.target.value);
                                setAdjustments((p) => ({
                                    ...p,
                                    [showAdjustmentModal.type.toLowerCase()]:
                                        val,
                                }));
                            }}
                        />
                        <button
                            onClick={() =>
                                setShowAdjustmentModal({
                                    type: '',
                                    visible: false,
                                })
                            }
                            className="w-full rounded-lg bg-emerald-600 py-2 text-xs font-bold text-white uppercase"
                        >
                            Apply
                        </button>
                    </div>
                </div>
            )}

            {/* Variant Modal */}
            {/* {variantPicker && (
                <div className="fixed inset-0 z-[1600] flex items-center justify-center bg-black/60 p-4">
                    <div className="w-full max-w-xs rounded-2xl bg-white p-4 shadow-2xl">
                        <div className="mb-3 flex items-center justify-between">
                            <h3 className="text-xs font-bold text-slate-400 uppercase">
                                Select Variant
                            </h3>
                            <button onClick={() => setVariantPicker(null)}>
                                <X size={16} />
                            </button>
                        </div>
                        <div className="space-y-2">
                            {variantPicker.variants?.map((v) => (
                                <button
                                    key={v.id}
                                    onClick={() =>
                                        handleAddToCart(variantPicker, v)
                                    }
                                    className="flex w-full justify-between rounded-lg border border-transparent bg-slate-50 p-2.5 text-xs font-bold hover:border-emerald-500"
                                >
                                    <span>{v.name}</span>
                                    <span className="text-emerald-600">
                                        Tk. {v.price}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )} */}

            <VariantPickerModal
                isOpen={variantPicker ? true:false}
                product={variantPicker}
                onClose={() => setVariantPicker(null)}
                onSelect={handleAddToCart}
            />

            {/* User Modal */}
            {showUserModal && (
                <div className="fixed inset-0 z-[1600] flex items-center justify-center bg-black/60 p-4">
                    <div className="w-full max-w-xs rounded-2xl bg-white p-4 shadow-2xl">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-sm font-bold">Add New Party</h2>
                            <button onClick={() => setShowUserModal(false)}>
                                <X size={18} />
                            </button>
                        </div>
                        <form
                            className="space-y-3"
                            onSubmit={(e) => {
                                e.preventDefault();
                                setShowUserModal(false);
                                setSelectedCustomer({ name: 'New Customer' });
                            }}
                        >
                            <input
                                className="h-9 w-full rounded-lg border bg-slate-50 px-3 text-xs"
                                placeholder="Full Name"
                                required
                            />
                            <input
                                className="h-9 w-full rounded-lg border bg-slate-50 px-3 text-xs"
                                placeholder="Phone Number"
                                required
                            />
                            <button
                                type="submit"
                                className="w-full rounded-lg bg-emerald-600 py-2 text-xs font-bold text-white uppercase"
                            >
                                Save
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {showCartSlider && (
                <div
                    className="fixed inset-0 z-[500] bg-black/40 md:hidden"
                    onClick={() => setShowCartSlider(false)}
                >
                    <div
                        className="absolute right-0 bottom-0 left-0 flex max-h-[85vh] animate-in flex-col rounded-t-[25px] bg-white duration-300 slide-in-from-bottom"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Slim Top Handle */}
                        <div className="mx-auto my-2.5 h-1 w-10 rounded-full bg-slate-200" />

                        {/* Header - Compact */}
                        <div className="flex items-center justify-between px-5 py-1">
                            <div
                                onClick={() => setShowCartSlider(false)}
                                className="flex items-center gap-1.5 rounded-full border border-slate-100 bg-slate-50 px-2.5 py-0.5"
                            >
                                <ChevronDown
                                    size={14}
                                    className="text-slate-500"
                                />
                                <span className="text-xs font-semibold text-slate-700">
                                    {cart.length} Items
                                </span>
                            </div>
                            <button
                                onClick={() => setCart([])}
                                className="text-sm font-bold text-red-500 hover:text-red-600"
                            >
                                Clear Items
                            </button>
                        </div>

                        {/* Items List - Tighter spacing */}
                        <div className="flex-1 space-y-3 overflow-y-auto p-4">
                            {cart.map((item, i) => (
                                <div
                                    key={i}
                                    className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm"
                                >
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <h3 className="text-sm leading-tight font-bold text-slate-800">
                                                {item.name}
                                                {item.selectedVariant && (
                                                    <span className="ml-1 text-[9px] text-emerald-500">
                                                        {' '}
                                                        (
                                                        {
                                                            item.selectedVariant
                                                                .name
                                                        }{' '}
                                                        ){' '}
                                                    </span>
                                                )}
                                            </h3>
                                            <p className="mt-0.5 text-[11px] text-slate-400">
                                                {item.cartQty} x Tk.{' '}
                                                {item.price}
                                            </p>
                                        </div>
                                        <div className="flex gap-3">
                                            <button
                                                onClick={() =>
                                                    setEditingItem({
                                                        item,
                                                        index: i,
                                                    })
                                                }
                                                className="text-slate-600"
                                            >
                                                <Pencil size={15} />
                                            </button>
                                            <button
                                                onClick={() =>
                                                    handleRemoveFromCart(i)
                                                }
                                                className="text-red-400"
                                            >
                                                <Trash2 size={15} />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="mt-2 flex items-center justify-between">
                                        {/* Quantity Controls - Compact Pill */}
                                        <div className="flex items-center gap-1 rounded-md border border-slate-100 bg-slate-50 p-0.5">
                                            <button
                                                className="p-1"
                                                onClick={() =>
                                                    updateQty(
                                                        item.id,
                                                        -1,
                                                        item.selectedVariant
                                                            ?.id,
                                                    )
                                                }
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="min-w-[20px] text-center text-xs font-bold">
                                                {item.cartQty}
                                            </span>
                                            <button
                                                className="p-1 text-emerald-600"
                                                onClick={() =>
                                                    updateQty(
                                                        item.id,
                                                        1,
                                                        item.selectedVariant
                                                            ?.id,
                                                    )
                                                }
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>

                                        {/* Total Price */}
                                        <span className="text-sm font-bold text-emerald-600">
                                            Tk. {item.price * item.cartQty}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Footer - Reduced sizes */}
                        <div className="space-y-3 border-t border-slate-50 p-4">
                            <div className="flex items-center justify-between px-1">
                                <span className="text-md font-semibold text-slate-600">
                                    Subtotal:
                                </span>
                                <span className="text-md font-extrabold text-emerald-600">
                                    Tk.{' '}
                                    {cart.reduce(
                                        (acc, curr) =>
                                            acc + curr.price * curr.cartQty,
                                        0,
                                    )}
                                </span>
                            </div>
                            <button
                                onClick={() => {
                                    setStep('party');
                                    setShowCartSlider(false);
                                }}
                                className="w-full rounded-xl bg-emerald-600 py-3 text-xs font-bold text-white active:bg-emerald-600"
                            >
                                Continue Billing
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* --- MOBILE STEP VIEWS (Party & Checkout) --- */}
            {step === 'party' && (
                <div className="fixed inset-0 z-[600] flex animate-in flex-col bg-white duration-300 slide-in-from-right">
                    <header className="flex items-center gap-3 border-b p-3">
                        <button onClick={() => setStep('pos')}>
                            <ChevronLeft />
                        </button>
                        <h1 className="text-base font-bold">Select Party</h1>
                    </header>
                    <div className="flex-1 p-4">
                        <div className="mb-4 flex gap-2">
                            <div className="relative flex-1">
                                <Search
                                    className="absolute top-1/2 left-3 -translate-y-1/2 text-slate-400"
                                    size={16}
                                />
                                <input
                                    className="h-10 w-full rounded-lg border bg-slate-50 pr-4 pl-9 text-sm outline-none"
                                    placeholder="Search party..."
                                />
                            </div>
                            <button
                                onClick={() => setShowUserModal(true)}
                                className="rounded-lg border border-emerald-100 bg-emerald-50 p-2.5 text-emerald-600"
                            >
                                <UserPlus size={20} />
                            </button>
                        </div>
                        <div
                            onClick={() => setStep('checkout')}
                            className="flex items-center gap-4 rounded-xl border border-emerald-100 bg-emerald-50 p-4 transition-transform active:scale-95"
                        >
                            <div className="rounded-full bg-emerald-600 p-2.5 text-white">
                                <CreditCard size={18} />
                            </div>
                            <span className="font-bold">Cash Sale</span>
                        </div>
                    </div>
                </div>
            )}

            {step === 'checkout' && (
                <div className="fixed inset-0 z-[700] flex animate-in flex-col bg-[#F8F9FA] duration-300 slide-in-from-right">
                    {/* Header */}
                    <header className="sticky top-0 flex items-center justify-between border-b bg-white p-4">
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setStep('party')}
                                className="text-slate-600"
                            >
                                <ChevronLeft />
                            </button>
                            <h1 className="text-lg font-bold text-slate-800">
                                Confirm Sale
                            </h1>
                        </div>
                    </header>

                    <div className="flex-1 space-y-4 overflow-y-auto p-4 pb-32">
                        <div className="grid grid-cols-2 gap-3">
                            <div className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm">
                                <p className="text-[11px] font-medium text-slate-400">
                                    Invoice Number
                                </p>
                                <div className="mt-1 flex items-center justify-between">
                                    <p className="text-sm font-bold text-slate-800">
                                        #4
                                    </p>
                                    <ChevronDown
                                        size={14}
                                        className="text-slate-400"
                                    />
                                </div>
                            </div>
                            <div className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm">
                                <p className="text-[11px] font-medium text-slate-400">
                                    Date
                                </p>
                                <div className="mt-1 flex items-center justify-between">
                                    <p className="text-sm font-bold text-slate-800">
                                        07 Feb 2026
                                    </p>
                                    <Calendar
                                        size={14}
                                        className="text-slate-400"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Cash Sale Card */}
                        <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-emerald-500 p-2 text-white">
                                    <Banknote size={20} />
                                </div>
                                <span className="font-bold text-slate-800">
                                    Cash Sale
                                </span>
                            </div>
                            <button className="flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-xs font-bold text-slate-500">
                                <RefreshCw size={12} /> Change
                            </button>
                        </div>

                        {/* Add Items Button */}
                        <button
                            onClick={() => setStep('pos')}
                            className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-emerald-500 bg-emerald-50/50 py-3 text-sm font-bold text-emerald-600"
                        >
                            <PlusCircle size={18} /> Add Items
                        </button>

                        {/* Billing Items Accordion */}
                        <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
                            <span className="text-sm font-bold text-slate-800">
                                Billing Items ({cart.length})
                            </span>
                            <Plus size={20} className="text-slate-400" />
                        </div>

                        {/* Adjustment Buttons Row (Horizontal Layout) */}
                        <div className="flex flex-wrap justify-end gap-x-4 gap-y-2 py-2">
                            <button
                                onClick={() =>
                                    setShowAdjustmentModal({
                                        type: 'discount',
                                        visible: true,
                                    })
                                }
                                className="flex items-center gap-1.5 text-xs font-bold text-emerald-600"
                            >
                                <Plus size={14} /> Add Discount
                            </button>
                            <button
                                onClick={() =>
                                    setShowAdjustmentModal({
                                        type: 'coupon',
                                        visible: true,
                                    })
                                }
                                className="flex items-center gap-1.5 text-xs font-bold text-emerald-600"
                            >
                                <Plus size={14} /> Add Coupon
                            </button>
                            <button
                                onClick={() =>
                                    setShowAdjustmentModal({
                                        type: 'shipping',
                                        visible: true,
                                    })
                                }
                                className="flex items-center gap-1.5 text-xs font-bold text-emerald-600"
                            >
                                <Plus size={14} /> Add Additional Charges
                            </button>
                        </div>

                        {/* Summary Details */}
                        <div className="space-y-4 rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <span className="text-base font-bold text-slate-800">
                                    Total Amount
                                </span>
                                <span className="text-base font-bold text-slate-800">
                                    Tk. {totalPayable}
                                </span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-slate-400">
                                    Payment Mode
                                </span>
                                <button className="flex items-center gap-1 text-sm font-bold text-slate-800">
                                    Cash{' '}
                                    <ChevronRight
                                        size={16}
                                        className="text-slate-400"
                                    />
                                </button>
                            </div>
                        </div>

                        {/* Notes Section */}
                        <div className="rounded-xl border border-slate-100 bg-white p-1 shadow-sm">
                            <textarea
                                placeholder="Notes or Remarks"
                                className="w-full rounded-xl p-3 text-sm outline-none placeholder:text-slate-300"
                                rows={3}
                            />
                        </div>
                    </div>

                    {/* Footer Buttons */}
                    <div className="fixed right-0 bottom-0 left-0 grid grid-cols-2 gap-3 border-t bg-white p-4">
                        <button
                            onClick={handlePrint}
                            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-3.5 text-sm font-bold text-slate-700 active:bg-slate-50"
                        >
                            <div className="rounded-full bg-amber-100 p-1">
                                <Crown size={12} className="text-amber-600" />
                            </div>
                            Save & Print
                        </button>
                        <button
                            onClick={() => {
                                // setCart([]);
                                // setStep('pos');
                                setShowPaymentModal(true);
                            }}
                            className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-200 active:bg-emerald-600"
                        >
                            <Save size={18} />
                            Save Only
                        </button>
                    </div>
                </div>
            )}

            {editingItem && (
                <EditItemModal
                    item={editingItem.item}
                    onClose={() => setEditingItem(null)}
                    onSave={handleSaveEdit}
                />
            )}

            {isOpenCalculator && (
                <SmartCalculatorModal
                    onClose={() => setIsOpenCalculator(false)}
                />
            )}
        </div>
    );
}
