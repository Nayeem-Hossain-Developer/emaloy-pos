import React, { useState, useRef } from 'react';
import { X, Camera, Calendar, ArrowDownLeft, ArrowUpRight, User, ChevronLeft, Info } from 'lucide-react';

interface AddPartyModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (party: any) => void;
}

export default function AddPartyModal({ isOpen, onClose, onSave }: AddPartyModalProps) {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        type: 'Customer', // 2. Party Type (Changeable)
        balance: '',
        balanceType: 'Receive', // 3. To Receive / To Give (Changeable)
        address: '',
        email: '',
        image: null as string | null
    });

    const [activeTab, setActiveTab] = useState<'credit' | 'additional'>('credit');
    const fileInputRef = useRef<HTMLInputElement>(null);

    if (!isOpen) return null;

    const handleSave = () => {
        if (!formData.name) return alert("Name is required");
        onSave({
            ...formData,
            id: Date.now(),
            balance: parseFloat(formData.balance || '0'),
            status: formData.balanceType === 'Receive' ? 'To Receive' : 'To Give'
        });
        onClose();
    };

    // 5. Profile Picture Functional Logic
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFormData({ ...formData, image: URL.createObjectURL(file) });
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 z-[1000] flex items-center justify-center p-4">
            {/* 1. Modal max height 85% */}
            <div className="bg-white w-full max-w-lg rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 max-h-[85vh] flex flex-col">

                {/* Modal Header */}
                <div className="p-4 border-b flex justify-between items-center bg-white shrink-0">
                    <div className="flex items-center gap-3">
                        <button onClick={onClose} className="md:hidden"><ChevronLeft/></button>
                        <h2 className="text-lg font-bold text-slate-800">Add New Party</h2>
                    </div>
                    <button onClick={onClose} className="hidden md:block p-1 text-slate-400 hover:bg-slate-100 rounded-full"><X size={24}/></button>
                </div>

                {/* Modal Body - 9. Smaller Form Design */}
                <div className="p-5 overflow-y-auto space-y-5">

                    {/* Profile Section */}
                    <div className="flex flex-col items-center gap-2">
                        <div className="relative">
                            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center overflow-hidden border-2 border-slate-200">
                                {formData.image ? (
                                    <img src={formData.image} className="w-full h-full object-cover" alt="profile" />
                                ) : (
                                    <User size={32} className="text-slate-300"/>
                                )}
                            </div>
                            <button
                                onClick={() => fileInputRef.current?.click()}
                                className="absolute bottom-0 right-0 p-1.5 bg-emerald-500 text-white rounded-full border-2 border-white shadow-md hover:bg-emerald-600"
                            >
                                <Camera size={14}/>
                            </button>
                            <input type="file" ref={fileInputRef} hidden onChange={handleImageChange} accept="image/*" />
                        </div>
                    </div>

                    {/* Basic Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-500 uppercase">Full Name*</label>
                            <input
                                className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:border-emerald-500"
                                placeholder="Enter name"
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-500 uppercase">Phone Number</label>
                            <input
                                className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:border-emerald-500"
                                placeholder="Phone"
                                value={formData.phone}
                                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                            />
                        </div>
                    </div>

                    {/* 2. Changeable Party Type */}
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Party Type</label>
                        <div className="flex gap-2">
                            {['Customer', 'Supplier'].map(type => (
                                <button
                                    key={type}
                                    onClick={() => setFormData({...formData, type})}
                                    className={`flex-1 py-2 rounded-lg font-bold text-xs transition-all border-2 ${formData.type === type ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-100 bg-slate-50 text-slate-400'}`}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Tabs Section */}
                    <div className="pt-2">
                        <div className="flex gap-6 border-b border-slate-100 mb-4">
                            <button
                                onClick={() => setActiveTab('credit')}
                                className={`text-xs font-bold pb-2 transition-all ${activeTab === 'credit' ? 'text-emerald-600 border-b-2 border-emerald-600' : 'text-slate-400'}`}
                            >
                                Credit Info
                            </button>
                            <button
                                onClick={() => setActiveTab('additional')}
                                className={`text-xs font-bold pb-2 transition-all ${activeTab === 'additional' ? 'text-emerald-600 border-b-2 border-emerald-600' : 'text-slate-400'}`}
                            >
                                Additional Info
                            </button>
                        </div>

                        {activeTab === 'credit' ? (
                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500 uppercase">Opening Balance</label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-400 text-xs">Tk.</span>
                                            <input
                                                type="number"
                                                className="w-full h-10 pl-9 pr-3 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none"
                                                placeholder="0"
                                                value={formData.balance}
                                                onChange={(e) => setFormData({...formData, balance: e.target.value})}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500 uppercase">As of Date</label>
                                        <div className="relative h-10 flex items-center px-3 bg-slate-100 border border-slate-200 rounded-lg text-slate-500 text-xs">
                                            <span>07 Mar 2026</span>
                                            <Calendar className="ml-auto" size={14}/>
                                        </div>
                                    </div>
                                </div>

                                {/* 3. To Receive / To Give Toggle */}
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setFormData({...formData, balanceType: 'Receive'})}
                                        className={`flex-1 py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-2 transition-all ${formData.balanceType === 'Receive' ? 'bg-emerald-500 text-white shadow-lg' : 'bg-slate-100 text-slate-400'}`}
                                    >
                                        <ArrowDownLeft size={14}/> To Receive
                                    </button>
                                    <button
                                        onClick={() => setFormData({...formData, balanceType: 'Give'})}
                                        className={`flex-1 py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-2 transition-all ${formData.balanceType === 'Give' ? 'bg-red-500 text-white shadow-lg' : 'bg-slate-100 text-slate-400'}`}
                                    >
                                        <ArrowUpRight size={14}/> To Give
                                    </button>
                                </div>
                            </div>
                        ) : (
                            /* 4. Additional Info Tab: Address and Email */
                            <div className="space-y-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase">Address</label>
                                    <input
                                        className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:border-emerald-500"
                                        placeholder="Enter Address"
                                        value={formData.address}
                                        onChange={(e) => setFormData({...formData, address: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase">Email Address</label>
                                    <input
                                        type="email"
                                        className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:border-emerald-500"
                                        placeholder="Email Address"
                                        value={formData.email}
                                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Modal Footer */}
                <div className="p-4 bg-slate-50 border-t shrink-0">
                    <button
                        onClick={handleSave}
                        className="w-full py-3 bg-emerald-500 text-white rounded-xl font-bold text-sm shadow-xl active:scale-[0.98] transition-all"
                    >
                        Save Party
                    </button>
                </div>
            </div>
        </div>
    );
}
