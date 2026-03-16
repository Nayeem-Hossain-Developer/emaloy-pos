import React from 'react';
import { X, Package, Database } from 'lucide-react';

interface Variant {
    id: string | number;
    name: string;
    price: number;
    sku?: string;
    stock?: number;
    weight?: string;
    packaging?: string;
}

interface Product {
    name: string;
    image?: string;
    sku?: string;
    variants: Variant[];
}

interface Props {
    isOpen: boolean;
    product: Product | null;
    onClose: () => void;
    onSelect: (product: Product, variant: Variant) => void;
}

const VariantPickerModal: React.FC<Props> = ({ isOpen, product, onClose, onSelect }) => {
    if (!isOpen || !product) return null;

    return (
        <div className="fixed inset-0 z-[1600] flex items-center justify-center bg-black/60 p-2 backdrop-blur-sm sm:p-4">
            {/* Modal Container: Added max-h-[85vh] and h-fit */}
            <div className="flex w-full max-w-4xl max-h-[85vh] h-fit overflow-hidden rounded-2xl md:rounded-3xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">

                {/* Left Side: Product Preview (Hidden on Mobile) */}
                <div className="relative hidden w-2/5 bg-slate-50 p-8 md:block">
                    <div className="absolute left-6 top-6 rounded-full bg-slate-900 px-4 py-1 text-[10px] font-bold tracking-widest text-white uppercase">
                        {product.sku || 'SKU-001'}
                    </div>
                    <div className="flex h-full items-center justify-center">
                        <img
                            src={product.image || 'https://via.placeholder.com/400'}
                            alt={product.name}
                            className="h-auto w-full rounded-2xl object-contain drop-shadow-2xl"
                        />
                    </div>
                </div>

                {/* Right Side: Variant Selection */}
                <div className="flex flex-1 flex-col overflow-hidden">
                    {/* Sticky Header for Mobile */}
                    <div className="border-b bg-white p-4 md:border-none md:p-10 md:pb-6">
                        <div className="flex items-start justify-between">
                            <div>
                                <h2 className="text-lg font-black leading-tight text-slate-800 md:text-3xl">
                                    {product.name}
                                </h2>
                                <p className="mt-1 text-[10px] font-bold tracking-widest text-slate-400 uppercase md:mt-2 md:text-xs">
                                    Select Variation
                                </p>
                            </div>
                            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 md:hidden">
                                <X size={20} />
                            </button>
                        </div>
                    </div>

                    {/* Scrollable Content: Using flex-1 to fill space and overflow-y-auto */}
                    <div className="custom-scrollbar flex-1 space-y-2 overflow-y-auto p-4 pt-3 md:space-y-3 md:px-10 md:pt-0">
                        {product.variants.map((variant) => (
                            <button
                                key={variant.id}
                                onClick={() => onSelect(product, variant)}
                                className="group relative flex w-full items-center justify-between overflow-hidden rounded-xl border-2 border-slate-100 bg-white p-3 transition-all hover:border-emerald-500 hover:bg-emerald-50/30 md:rounded-2xl md:p-4"
                            >
                                <div className="flex items-center gap-3 md:gap-4">
                                    {/* Compact Icon for Mobile */}
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 group-hover:bg-white md:h-12 md:w-12">
                                        <Package size={18} className="text-slate-400 group-hover:text-emerald-500 md:size-5" />
                                    </div>

                                    <div className="text-left">
                                        <h4 className="text-xs font-bold text-slate-700 group-hover:text-emerald-700 md:text-sm">
                                            {variant.name}
                                        </h4>
                                        <div className="mt-0.5 flex items-center gap-2 text-[8px] font-bold text-slate-400 uppercase md:mt-1 md:gap-3 md:text-[10px]">
                                            <span>{variant.weight || 'N/A'}</span>
                                            <span className="border-l pl-2">Bx: {variant.packaging || '1'}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <div className="text-sm font-black text-emerald-600 md:text-xl">
                                        Tk. {variant.price.toLocaleString()}
                                    </div>
                                    <div className="mt-0.5 flex items-center justify-end gap-1 text-[9px] font-bold text-slate-400 md:mt-1 md:text-[10px]">
                                        <Database size={8} />
                                        {variant.stock || 0} Left
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Sticky Footer for Mobile */}
                    <div className="border-t md:border-0 bg-slate-50 p-4 md:bg-white md:p-10 md:pt-0">
                        <button
                            onClick={onClose}
                            className="w-full rounded-xl bg-white border border-slate-200 py-3 text-[10px] font-black tracking-widest text-slate-400 uppercase transition-all hover:bg-slate-100 hover:text-slate-600 md:rounded-2xl md:bg-slate-100 md:border-none md:py-4 md:text-xs"
                        >
                            Close Window
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VariantPickerModal;
