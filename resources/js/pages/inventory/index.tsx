import React, { useState, useRef } from 'react';
import { Head } from '@inertiajs/react';
import {
    Search, Filter, Plus, Settings, Download, Pencil, Trash2,
    Camera, Info, ChevronDown, Package, X
} from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';

export default function InventoryPage({ auth }: { auth: any }) {
    // --- State Management ---
    const [view, setView] = useState('All');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalTab, setModalTab] = useState('Stock Details');
    const [selectedItem, setSelectedItem] = useState<any>(null);
    const [lowStockAlert, setLowStockAlert] = useState(false);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Mock Data
    const [items, setItems] = useState([
        { id: 1, name: 'box', category: 'General', code: 'BOX001', salesPrice: 300, purchasePrice: 200, quantity: 103, unit: 'PCS', description: 'medicine box' },
        { id: 2, name: 'Roxol', category: 'Soap', code: 'ROX002', salesPrice: 75, purchasePrice: 60, quantity: 117, unit: 'PCS', description: 'Cleaning soap' },
        { id: 3, name: 'T-shirt', category: 'General', code: '--', salesPrice: 200, purchasePrice: 150, quantity: 50, unit: 'PCS', description: '' }
    ]);

    // --- Actions ---
    const handleEdit = (item: any) => {
        setSelectedItem(item);
        setImagePreview(null);
        setIsModalOpen(true);
    };

    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this item?")) {
            setItems(items.filter(i => i.id !== id));
        }
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedItem(null);
        setImagePreview(null);
    };

    return (
        <DashboardLayout user={auth.user}>
            <Head title="Inventory Management" />

            <div className="p-4 md:p-8 space-y-6">
                {/* --- HEADER SECTION --- */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-xl md:text-2xl font-black text-slate-800">Items List ({items.length})</h1>
                        <p className="text-xs text-slate-400 font-bold uppercase tracking-wider hidden md:block">Manage stock and pricing</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-500 hover:bg-slate-50 transition-colors">
                            <Settings size={20} />
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                            <Download size={18} /> <span className="hidden md:inline">Import</span>
                        </button>
                        <button
                            onClick={() => { setSelectedItem(null); setIsModalOpen(true); }}
                            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2.5 bg-emerald-500 text-white rounded-xl font-bold text-sm shadow-lg shadow-emerald-100 active:scale-95 transition-all"
                        >
                            <Plus size={18} /> Add Item
                        </button>
                    </div>
                </div>

                {/* --- FILTER & SEARCH BAR --- */}
                <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-3">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 ring-emerald-500/20" placeholder="Search items..." />
                    </div>
                    <div className="flex gap-2 overflow-x-auto no-scrollbar">
                        {['All Categories', 'All Stock'].map(f => (
                            <button key={f} className="flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-[11px] font-bold text-slate-600 whitespace-nowrap">
                                {f} <ChevronDown size={14} />
                            </button>
                        ))}
                    </div>
                </div>

                {/* --- DESKTOP TABLE VIEW --- */}
                <div className="hidden md:block bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-widest">
                                <th className="px-6 py-4">Item Name</th>
                                <th className="px-6 py-4">Category</th>
                                <th className="px-6 py-4">Code</th>
                                <th className="px-6 py-4">Sales</th>
                                <th className="px-6 py-4">Purchase</th>
                                <th className="px-6 py-4">Stock</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {items.map(item => (
                                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-6 py-3 font-bold text-slate-700">{item.name}</td>
                                    <td className="px-6 py-3 text-sm text-slate-500">{item.category}</td>
                                    <td className="px-6 py-3 text-sm text-slate-400 italic">{item.code}</td>
                                    <td className="px-6 py-3 font-bold text-slate-700">Tk. {item.salesPrice}</td>
                                    <td className="px-6 py-3 text-slate-500 text-sm">Tk. {item.purchasePrice}</td>
                                    <td className="px-6 py-3">
                                        <span className={`px-2 py-1 rounded-lg text-[10px] font-black ${item.quantity < 10 ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'}`}>
                                            {item.quantity} {item.unit}
                                        </span>
                                    </td>
                                    <td className="px-6 py-3 text-right">
                                        <div className="flex justify-end gap-1">
                                            <button onClick={() => handleEdit(item)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><Pencil size={14} /></button>
                                            <button onClick={() => handleDelete(item.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><Trash2 size={14} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* --- MOBILE CARD VIEW --- */}
                <div className="md:hidden space-y-3">
                    {items.map(item => (
                        <div key={item.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-black text-slate-800">{item.name}</h3>
                                <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded border uppercase">{item.category}</span>
                            </div>
                            <div className="flex justify-between items-end">
                                <div className="text-sm font-bold text-emerald-600">Tk. {item.salesPrice}</div>
                                <div className="text-[10px] font-black text-slate-500 uppercase">Stock: {item.quantity}</div>
                                <div className="flex gap-1">
                                    <button onClick={() => handleEdit(item)} className="p-2 bg-slate-50 rounded-lg"><Pencil size={14} /></button>
                                    <button onClick={() => handleDelete(item.id)} className="p-2 bg-red-50 text-red-500 rounded-lg"><Trash2 size={14} /></button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* --- COMPACT ADD/EDIT ITEM MODAL --- */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-slate-900/60 z-[1000] flex items-center justify-center p-2 sm:p-4 backdrop-blur-sm">
                    <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[95vh] animate-in zoom-in-95 duration-200">
                        {/* Modal Header */}
                        <div className="p-4 border-b flex justify-between items-center bg-slate-50/50">
                            <h2 className="text-base font-black text-slate-800 flex items-center gap-2">
                                <Package size={18} className="text-emerald-500" />
                                {selectedItem ? 'Edit Item' : 'New Item'}
                            </h2>
                            <button onClick={closeModal} className="p-1.5 text-slate-400 hover:bg-slate-200 rounded-full transition-colors"><X size={20} /></button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-5 space-y-4 overflow-y-auto custom-scrollbar">
                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Product Name</label>
                                <input
                                    className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-emerald-500 font-bold text-sm transition-all"
                                    placeholder="e.g. T-shirt"
                                    defaultValue={selectedItem?.name}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Category</label>
                                    <div className="relative">
                                        <select className="w-full h-10 pl-3 pr-8 bg-slate-50 border border-slate-200 rounded-xl outline-none appearance-none font-bold text-xs text-slate-700">
                                            <option>General</option>
                                            <option>Soap</option>
                                            <option>Electronics</option>
                                        </select>
                                        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Unit</label>
                                    <select className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-xs text-slate-700">
                                        <option>PCS</option>
                                        <option>KG</option>
                                        <option>Box</option>
                                    </select>
                                </div>
                            </div>

                            {/* Tabs */}
                            <div className="flex gap-6 border-b border-slate-100 pt-2">
                                {['Stock Details', 'Others'].map(tab => (
                                    <button
                                        key={tab}
                                        onClick={() => setModalTab(tab)}
                                        className={`pb-2 text-[11px] font-black transition-all border-b-2 ${modalTab === tab ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-slate-400'}`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>

                            <div className="min-h-[180px]">
                                {modalTab === 'Stock Details' ? (
                                    <div className="space-y-4 animate-in fade-in duration-300">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-1">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Sales Price</label>
                                                <div className="relative">
                                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-400 text-xs">Tk.</span>
                                                    <input className="w-full h-10 pl-9 pr-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-black text-xs text-slate-700" defaultValue={selectedItem?.salesPrice} />
                                                </div>
                                            </div>
                                            <div className="space-y-1">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Purchase Price</label>
                                                <div className="relative">
                                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-400 text-xs">Tk.</span>
                                                    <input className="w-full h-10 pl-9 pr-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-black text-xs text-slate-700" defaultValue={selectedItem?.purchasePrice} />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
                                            <div className="flex items-center gap-2 text-slate-600">
                                                <Info size={16} className="text-emerald-500" />
                                                <span className="text-[11px] font-bold">Low Stock Alert</span>
                                            </div>
                                            {/* Functional Toggle */}
                                            <button
                                                onClick={() => setLowStockAlert(!lowStockAlert)}
                                                className={`w-10 h-5 rounded-full relative transition-colors duration-200 ${lowStockAlert ? 'bg-emerald-500' : 'bg-slate-300'}`}
                                            >
                                                <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all duration-200 ${lowStockAlert ? 'left-6' : 'left-1'}`}></div>
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-4 animate-in fade-in duration-300">
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Item Code</label>
                                            <input className="w-full h-10 px-4 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-xs" placeholder="BOX001" defaultValue={selectedItem?.code} />
                                        </div>
                                        <div className="flex items-start gap-4">
                                            <div className="flex-1 space-y-1">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Description</label>
                                                <textarea className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-medium text-xs h-20 resize-none" placeholder="Item details..." defaultValue={selectedItem?.description}></textarea>
                                            </div>
                                            {/* Image Upload Logic */}
                                            <div className="space-y-1">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 text-center block">Image</label>
                                                <input type="file" ref={fileInputRef} onChange={handleImageChange} className="hidden" accept="image/*" />
                                                <div
                                                    onClick={() => fileInputRef.current?.click()}
                                                    className="w-20 h-20 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center gap-1 cursor-pointer hover:bg-emerald-50 hover:border-emerald-200 group transition-all overflow-hidden"
                                                >
                                                    {imagePreview ? (
                                                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                                    ) : (
                                                        <>
                                                            <Camera className="text-slate-300 group-hover:text-emerald-500" size={18} />
                                                            <span className="text-[8px] font-black text-slate-400">ADD</span>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="p-4 bg-slate-50 border-t flex gap-3">
                            <button onClick={closeModal} className="flex-1 py-2.5 border border-slate-200 text-slate-500 rounded-xl font-bold text-xs hover:bg-slate-100 transition-all">Cancel</button>
                            <button className="flex-[2] py-2.5 bg-emerald-500 text-white rounded-xl font-black text-xs shadow-lg shadow-emerald-100 active:scale-95 transition-all">
                                {selectedItem ? 'UPDATE ITEM' : 'SAVE ITEM'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </DashboardLayout>
    );
}
