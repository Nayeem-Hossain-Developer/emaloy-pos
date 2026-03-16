import React, { useState, useEffect, useMemo } from 'react';
import { Head, useForm } from '@inertiajs/react';
import {
    Trash2,
    Plus,
    X,
    Calendar,
    Camera,
    ChevronDown,
    Search,
    Link,
} from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';

interface Product {
    id: number;
    name: string;
    purchase_price: number;
    sales_price: number;
    stock: number;
}

interface Party {
    id: number;
    name: string;
    balance: number;
}

interface Item {
    id: string;
    product_id: number | null;
    name: string;
    quantity: number;
    unit: string;
    rate: number;
    discount_percent: number;
    discount_amount: number;
    amount: number;
}

export default function PurchasePage({
    parties,
    products,
    auth,
}: {
    parties: Party[];
    products: Product[];
    auth: any;
}) {
    const { data, setData, post, processing } = useForm({
        party_id: '',
        bill_no: '1',
        invoice_date: new Date().toISOString().split('T')[0],
        items: [
            {
                id: crypto.randomUUID(),
                product_id: null,
                name: '',
                quantity: 1,
                unit: 'PCS',
                rate: 0,
                discount_percent: 0,
                discount_amount: 0,
                amount: 0,
            },
        ],
        notes: '',
        discount_percent: null,
        discount_total: null,
        tax_percent: null,
        tax_total: 0,
        charges: [] as { label: string; value: number }[],
        paid_amount: 0,
        payment_mode: 'Cash',
        attachment: null as File | null,
    });

    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [partySearch, setPartySearch] = useState('');
    const [productSearch, setProductSearch] = useState('');

    // --- Filtering ---
    const filteredParties = parties.filter((p) =>
        p.name.toLowerCase().includes(partySearch.toLowerCase()),
    );
    const filteredProducts = products.filter((p) =>
        p.name.toLowerCase().includes(productSearch.toLowerCase()),
    );

    // --- Calculations ---
    const subTotal = useMemo(() => {
        return data.items.reduce(
            (acc, item) => acc + item.quantity * item.rate,
            0,
        );
    }, [data.items]);

    const totalAmount = useMemo(() => {
        const itemTotalAfterItemDiscount = data.items.reduce(
            (acc, item) => acc + item.amount,
            0,
        );
        const chargesTotal = data.charges.reduce(
            (acc, c) => acc + Number(c.value),
            0,
        );
        // const taxAmount = (itemTotalAfterItemDiscount * data.tax_percent) / 100;
        return (
            itemTotalAfterItemDiscount +
            data.tax_total +
            chargesTotal -
            data.discount_total
        );
    }, [data.items, data.discount_total, data.tax_percent, data.charges]);

    // --- Handlers ---
    const updateItem = (id: string, field: keyof Item, value: any) => {
        const newItems = data.items.map((item) => {
            if (item.id === id) {
                let updated = { ...item, [field]: value };
                const base = updated.quantity * updated.rate;

                // Reactive Discount Calculation
                if (field === 'discount_percent') {
                    updated.discount_amount = (base * Number(value)) / 100;
                } else if (field === 'discount_amount') {
                    updated.discount_percent =
                        base > 0 ? (Number(value) / base) * 100 : 0;
                }

                updated.amount = base - (updated.discount_amount || 0);
                return updated;
            }
            return item;
        });
        setData('items', newItems);
    };

    const handleProductSelect = (index: number, product: Product) => {
        const newItems = [...data.items];
        newItems[index] = {
            ...newItems[index],
            product_id: product.id,
            name: product.name,
            rate: product.purchase_price,
            amount: product.purchase_price * newItems[index].quantity,
        };
        setData('items', newItems);
        setActiveDropdown(null);
        setProductSearch('');
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('attachment', file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const removeImage = () => {
        setData('attachment', null);
        setImagePreview(null);
    };

    const handleDiscountChange = (
        type: 'percent' | 'amount',
        value: number,
    ) => {
        const numValue = Number(value);
        if (type === 'percent') {
            const calculatedAmount = (subTotal * numValue) / 100;
            setData({
                ...data,
                discount_percent: numValue,
                discount_total: calculatedAmount,
            });
        } else {
            const calculatedPercent =
                subTotal > 0 ? (numValue / subTotal) * 100 : 0;
            setData({
                ...data,
                discount_total: numValue,
                discount_percent: calculatedPercent,
            });
        }
    };

    const handleTaxChange = (type: 'percent' | 'amount', value: number) => {
        const numValue = Number(value);
        if (type === 'percent') {
            const calculatedAmount = (subTotal * numValue) / 100;
            setData({
                ...data,
                tax_percent: numValue,
                tax_total: calculatedAmount,
            });
        } else {
            const calculatedPercent =
                subTotal > 0 ? (numValue / subTotal) * 100 : 0;
            setData({
                ...data,
                tax_total: numValue,
                tax_percent: calculatedPercent,
            });
        }
    };

    const dueAmount = totalAmount - (data.paid_amount || 0);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('purchase.store')); // Ensure your route helper is set up
    };

    return (
        <DashboardLayout user={auth.user}>
            <Head title="Create Purchase Bill" />

            <div className="min-h-screen bg-gray-50 p-6 font-sans">
                <div className="mb-6 flex items-center">
                    <h1 className="text-xl font-semibold text-gray-800">
                        Create Purchase Bill
                    </h1>
                </div>

                <form
                    onSubmit={submit}
                    className="rounded-xl border border-gray-100 bg-white p-8 shadow-sm"
                >
                    {/* Header Section */}
                    <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                        <div className="relative">
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                Select Party
                            </label>
                            <div
                                onClick={() =>
                                    setActiveDropdown(
                                        activeDropdown === 'party'
                                            ? null
                                            : 'party',
                                    )
                                }
                                className="flex w-full cursor-pointer items-center justify-between rounded-lg border bg-white px-4 py-2"
                            >
                                <span
                                    className={
                                        data.party_id
                                            ? 'text-black'
                                            : 'text-gray-400'
                                    }
                                >
                                    {parties.find(
                                        (p) =>
                                            p.id.toString() === data.party_id,
                                    )?.name || 'Select Party'}
                                </span>
                                <ChevronDown
                                    size={18}
                                    className="text-gray-400"
                                />
                            </div>
                            {activeDropdown === 'party' && (
                                <div className="absolute z-50 mt-1 max-h-60 w-full overflow-y-auto rounded-lg border bg-white shadow-lg">
                                    <div className="sticky top-0 border-b bg-white p-2">
                                        <div className="relative">
                                            <Search
                                                className="absolute top-2 left-2 text-gray-400"
                                                size={14}
                                            />
                                            <input
                                                type="text"
                                                placeholder="Search Party..."
                                                className="w-full rounded border py-1 pr-3 pl-8 text-sm focus:ring-emerald-500"
                                                autoFocus
                                                value={partySearch}
                                                onChange={(e) =>
                                                    setPartySearch(
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>
                                    </div>
                                    {filteredParties.map((party) => (
                                        <div
                                            key={party.id}
                                            onClick={() => {
                                                setData(
                                                    'party_id',
                                                    party.id.toString(),
                                                );
                                                setActiveDropdown(null);
                                                setPartySearch('');
                                            }}
                                            className="flex cursor-pointer items-center justify-between px-4 py-2 hover:bg-emerald-50"
                                        >
                                            <span className="text-sm">
                                                {party.name}
                                            </span>
                                            <span className="text-xs text-emerald-500">
                                                Tk. {party.balance}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                Bill No
                            </label>
                            <input
                                type="text"
                                value={data.bill_no}
                                onChange={(e) =>
                                    setData('bill_no', e.target.value)
                                }
                                className="w-full rounded-lg border px-4 py-2 focus:ring-emerald-500"
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                Invoice Date
                            </label>
                            <input
                                type="date"
                                value={data.invoice_date}
                                onChange={(e) =>
                                    setData('invoice_date', e.target.value)
                                }
                                className="w-full rounded-lg border px-4 py-2 focus:ring-emerald-500"
                            />
                        </div>
                    </div>

                    {/* Items Table */}
                    <div className="mb-4 overflow-x-auto rounded-lg border">
                        <table className="w-full border-collapse text-left">
                            <thead className="bg-gray-50 text-sm text-gray-600 uppercase">
                                <tr>
                                    <th className="border-b p-3 text-center">
                                        S.N.
                                    </th>
                                    <th className="w-1/3 border-b p-3">
                                        Item Name
                                    </th>
                                    <th className="border-b p-3">Qty</th>
                                    <th className="border-b p-3">Rate</th>
                                    <th className="border-b p-3">Discount</th>
                                    <th className="border-b p-3">Amount</th>
                                    <th className="border-b p-3"></th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                {data.items.map((item, index) => (
                                    <tr
                                        key={item.id}
                                        className="border-b hover:bg-gray-50"
                                    >
                                        <td className="p-3 text-center">
                                            {index + 1}
                                        </td>
                                        <td className="relative p-3">
                                            <input
                                                placeholder="Search product..."
                                                value={item.name}
                                                onFocus={() =>
                                                    setActiveDropdown(
                                                        `item-${index}`,
                                                    )
                                                }
                                                onChange={(e) => {
                                                    updateItem(
                                                        item.id,
                                                        'name',
                                                        e.target.value,
                                                    );
                                                    setProductSearch(
                                                        e.target.value,
                                                    );
                                                }}
                                                className="w-full border-none bg-transparent p-0 focus:ring-0"
                                            />
                                            {activeDropdown ===
                                                `item-${index}` && (
                                                <div className="absolute left-0 z-40 mt-2 w-[450px] overflow-hidden rounded-lg border bg-white shadow-xl">
                                                    <div className="grid grid-cols-4 border-b bg-gray-50 p-2 text-[10px] font-bold text-gray-400 uppercase">
                                                        <span>Name</span>
                                                        <span>Stock</span>
                                                        <span>Sales</span>
                                                        <span>Purchase</span>
                                                    </div>
                                                    <div className="max-h-48 overflow-y-auto">
                                                        {filteredProducts.map(
                                                            (p) => (
                                                                <div
                                                                    key={p.id}
                                                                    onClick={() =>
                                                                        handleProductSelect(
                                                                            index,
                                                                            p,
                                                                        )
                                                                    }
                                                                    className="grid cursor-pointer grid-cols-4 border-b p-2 text-xs last:border-0 hover:bg-emerald-50"
                                                                >
                                                                    <span className="font-semibold">
                                                                        {p.name}
                                                                    </span>
                                                                    <span>
                                                                        {
                                                                            p.stock
                                                                        }
                                                                    </span>
                                                                    <span>
                                                                        {
                                                                            p.sales_price
                                                                        }
                                                                    </span>
                                                                    <span className="font-bold text-emerald-600">
                                                                        {
                                                                            p.purchase_price
                                                                        }
                                                                    </span>
                                                                </div>
                                                            ),
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                        </td>
                                        <td className="p-3">
                                            <input
                                                type="number"
                                                value={item.quantity}
                                                onChange={(e) =>
                                                    updateItem(
                                                        item.id,
                                                        'quantity',
                                                        Number(e.target.value),
                                                    )
                                                }
                                                className="w-16 rounded border px-2 py-1"
                                            />
                                        </td>
                                        <td className="p-3">
                                            <input
                                                type="number"
                                                value={item.rate}
                                                onChange={(e) =>
                                                    updateItem(
                                                        item.id,
                                                        'rate',
                                                        Number(e.target.value),
                                                    )
                                                }
                                                className="w-20 rounded border px-2 py-1"
                                            />
                                        </td>
                                        <td className="p-3">
                                            <div className="flex items-center gap-1">
                                                <input
                                                    type="number"
                                                    placeholder="%"
                                                    value={
                                                        item.discount_percent ||
                                                        ''
                                                    }
                                                    onChange={(e) =>
                                                        updateItem(
                                                            item.id,
                                                            'discount_percent',
                                                            e.target.value,
                                                        )
                                                    }
                                                    className="w-12 rounded border px-1 py-1 text-xs"
                                                />
                                                <input
                                                    type="number"
                                                    placeholder="Tk"
                                                    value={
                                                        item.discount_amount ||
                                                        ''
                                                    }
                                                    onChange={(e) =>
                                                        updateItem(
                                                            item.id,
                                                            'discount_amount',
                                                            e.target.value,
                                                        )
                                                    }
                                                    className="w-16 rounded border px-1 py-1 text-xs"
                                                />
                                            </div>
                                        </td>
                                        <td className="p-3 font-semibold text-emerald-700">
                                            Tk. {item.amount.toFixed(2)}
                                        </td>
                                        <td className="p-3 text-center">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    data.items.length > 1 &&
                                                    setData(
                                                        'items',
                                                        data.items.filter(
                                                            (i) =>
                                                                i.id !==
                                                                item.id,
                                                        ),
                                                    )
                                                }
                                                className="text-red-400 hover:text-red-600"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot>
                                <tr className="bg-gray-50 font-bold">
                                    <td colSpan={2} className="p-3">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setData('items', [
                                                    ...data.items,
                                                    {
                                                        id: crypto.randomUUID(),
                                                        product_id: null,
                                                        name: '',
                                                        quantity: 1,
                                                        unit: 'PCS',
                                                        rate: 0,
                                                        discount_percent: 0,
                                                        discount_amount: 0,
                                                        amount: 0,
                                                    },
                                                ])
                                            }
                                            className="flex items-center gap-1 text-emerald-500 hover:underline"
                                        >
                                            <Plus size={16} /> Add Item
                                        </button>
                                    </td>
                                    <td colSpan={3} className="p-3 text-right">
                                        Sub Total
                                    </td>
                                    <td
                                        colSpan={2}
                                        className="p-3 text-emerald-700"
                                    >
                                        Tk. {subTotal.toFixed(2)}
                                    </td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>

                    <div className="mt-8 grid grid-cols-1 gap-12 md:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Notes
                            </label>
                            <textarea
                                rows={3}
                                className="w-full rounded-lg border p-3"
                                onChange={(e) =>
                                    setData('notes', e.target.value)
                                }
                            ></textarea>

                            <div className="mt-4">
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Attachment
                                </label>
                                <div className="relative h-24 w-24">
                                    <label className="flex h-full w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-lg border-2 border-dashed hover:bg-gray-50">
                                        {imagePreview ? (
                                            <img
                                                src={imagePreview}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <Camera
                                                className="text-gray-400"
                                                size={24}
                                            />
                                        )}
                                        <input
                                            type="file"
                                            className="hidden"
                                            onChange={handleImageChange}
                                            accept="image/*"
                                        />
                                    </label>
                                    {imagePreview && (
                                        <button
                                            type="button"
                                            onClick={removeImage}
                                            className="absolute -top-2 -right-2 rounded-full bg-red-500 p-1 text-white shadow-lg hover:bg-red-600"
                                        >
                                            <X size={12} />
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {/* Action Buttons */}
                            <div className="flex justify-end gap-4 text-xs font-bold tracking-wider text-emerald-600 uppercase">
                                {data.discount_total === null && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setData({
                                                ...data,
                                                discount_total: 0,
                                                discount_percent: 0,
                                            })
                                        }
                                        className="hover:text-emerald-700"
                                    >
                                        + Add Discount
                                    </button>
                                )}
                                {data.tax_percent === null && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setData({
                                                ...data,
                                                tax_percent: 0,
                                                tax_total: 0,
                                            })
                                        }
                                        className="hover:text-emerald-700"
                                    >
                                        + Add Tax
                                    </button>
                                )}
                                <button
                                    type="button"
                                    onClick={() =>
                                        setData('charges', [
                                            ...data.charges,
                                            { label: 'Shipping', value: 0 },
                                        ])
                                    }
                                    className="hover:text-emerald-700"
                                >
                                    + Add Charges
                                </button>
                            </div>

                            <div className="space-y-3">
                                {/* Global Discount Input Group */}
                                {data.discount_total !== null && (
                                    <div className="flex animate-in items-center justify-end gap-3 fade-in slide-in-from-top-1">
                                        <span className="text-sm text-gray-500">
                                            Discount
                                        </span>
                                        <div className="flex items-center gap-2">
                                            {/* Percentage Input */}
                                            <div className="relative">
                                                <input
                                                    type="number"
                                                    className="w-20 rounded border px-2 py-1 pr-6 text-right"
                                                    value={
                                                        data.discount_percent
                                                    }
                                                    onChange={(e) =>
                                                        handleDiscountChange(
                                                            'percent',
                                                            Number(
                                                                e.target.value,
                                                            ),
                                                        )
                                                    }
                                                />
                                                <span className="absolute top-1/2 right-2 -translate-y-1/2 text-gray-400">
                                                    %
                                                </span>
                                            </div>

                                            <Link
                                                size={14}
                                                className="text-emerald-500"
                                            />

                                            {/* Amount Input */}
                                            <div className="relative">
                                                <input
                                                    type="number"
                                                    className="w-32 rounded border py-1 pr-3 pl-8 text-right"
                                                    value={data.discount_total}
                                                    onChange={(e) =>
                                                        handleDiscountChange(
                                                            'amount',
                                                            Number(
                                                                e.target.value,
                                                            ),
                                                        )
                                                    }
                                                />
                                                <span className="absolute top-1/2 left-2 -translate-y-1/2 text-gray-400">
                                                    Tk.
                                                </span>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setData({
                                                        ...data,
                                                        discount_total: null,
                                                        discount_percent: null,
                                                    })
                                                }
                                                className="text-red-400 hover:text-red-600"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* Global Tax Input Group */}
                                {data.tax_percent !== null && (
                                    <div className="flex animate-in items-center justify-end gap-3 fade-in slide-in-from-top-1">
                                        <span className="text-sm text-gray-500">
                                            Tax / VAT
                                        </span>
                                        <div className="flex items-center gap-2">
                                            <div className="relative">
                                                <input
                                                    type="number"
                                                    className="w-20 rounded border px-2 py-1 pr-6 text-right"
                                                    value={data.tax_percent}
                                                    onChange={(e) =>
                                                        handleTaxChange(
                                                            'percent',
                                                            Number(
                                                                e.target.value,
                                                            ),
                                                        )
                                                    }
                                                />
                                                <span className="absolute top-1/2 right-2 -translate-y-1/2 text-gray-400">
                                                    %
                                                </span>
                                            </div>

                                            <Link
                                                size={14}
                                                className="text-emerald-500"
                                            />

                                            <div className="relative">
                                                <input
                                                    type="number"
                                                    className="w-32 rounded border py-1 pr-3 pl-8 text-right"
                                                    value={data.tax_total}
                                                    onChange={(e) =>
                                                        handleTaxChange(
                                                            'amount',
                                                            Number(
                                                                e.target.value,
                                                            ),
                                                        )
                                                    }
                                                />
                                                <span className="absolute top-1/2 left-2 -translate-y-1/2 text-gray-400">
                                                    Tk.
                                                </span>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setData({
                                                        ...data,
                                                        tax_percent: null,
                                                        tax_total: null,
                                                    })
                                                }
                                                className="text-red-400 hover:text-red-600"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* Dynamic Charges */}
                                {data.charges.map((charge, idx) => (
                                    <div
                                        key={idx}
                                        className="flex animate-in items-center justify-end gap-3 fade-in slide-in-from-right-2"
                                    >
                                        <input
                                            value={charge.label}
                                            onChange={(e) => {
                                                const c = [...data.charges];
                                                c[idx].label = e.target.value;
                                                setData('charges', c);
                                            }}
                                            className="w-24 border-b text-right text-xs outline-none focus:border-emerald-500"
                                        />
                                        <input
                                            type="number"
                                            className="w-40 rounded border px-3 py-1 text-right"
                                            value={charge.value}
                                            onChange={(e) => {
                                                const c = [...data.charges];
                                                c[idx].value = Number(
                                                    e.target.value,
                                                );
                                                setData('charges', c);
                                            }}
                                        />
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setData(
                                                    'charges',
                                                    data.charges.filter(
                                                        (_, i) => i !== idx,
                                                    ),
                                                )
                                            }
                                        >
                                            <X
                                                size={14}
                                                className="text-red-400"
                                            />
                                        </button>
                                    </div>
                                ))}

                                <div className="space-y-3 border-t pt-4">
                                    {/* Total Amount Display */}
                                    <div className="flex items-center justify-end gap-3">
                                        <span className="font-bold text-gray-800">
                                            Total Amount
                                        </span>
                                        <div className="w-48 rounded-lg border border-emerald-100 bg-emerald-50 px-4 py-2 text-right text-lg font-black text-emerald-700">
                                            Tk. {totalAmount.toFixed(2)}
                                        </div>
                                    </div>

                                    {/* Payment Method & Paid Amount */}
                                    <div className="flex items-center justify-end gap-3">
                                        <span className="text-xs font-semibold text-gray-500 uppercase">
                                            Paid Amount
                                        </span>
                                        <div className="relative">
                                            <input
                                                type="number"
                                                value={data.paid_amount}
                                                onChange={(e) =>
                                                    setData(
                                                        'paid_amount',
                                                        Number(e.target.value),
                                                    )
                                                }
                                                className="w-32 rounded border border-gray-300 px-3 py-1 text-right text-sm font-bold text-emerald-600 outline-none focus:ring-1 focus:ring-emerald-500"
                                            />
                                            <span className="absolute top-1/2 left-2 -translate-y-1/2 text-[10px] text-gray-400">
                                                Tk.
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-end gap-3">
                                        <span className="text-xs font-semibold text-gray-500 uppercase">
                                             Due Amount
                                        </span>
                                        <div className="relative">
                                            <input
                                                type="number"
                                                value={dueAmount}
                                                className="w-32 readOnly rounded border border-gray-300 px-3 py-1 text-right text-sm font-bold text-emerald-600 outline-none focus:ring-1 focus:ring-emerald-500"
                                            />
                                            <span className="absolute top-1/2 left-2 -translate-y-1/2 text-[10px] text-gray-400">
                                                Tk.
                                            </span>
                                        </div>
                                    </div>

                                    {/* Short Warning if Overpaid */}
                                    {dueAmount < 0 && (
                                        <div className="flex justify-end">
                                            <span className="text-[10px] font-medium text-orange-500 italic">
                                                Note: Change to return: Tk.{' '}
                                                {Math.abs(dueAmount).toFixed(2)}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 flex justify-end gap-3 border-t pt-6">
                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-lg bg-emerald-500 px-8 py-3 font-bold text-white shadow-lg shadow-emerald-100 transition-all hover:bg-emerald-600 active:scale-95"
                        >
                            Save Purchase Bill
                        </button>
                    </div>
                </form>
            </div>
        </DashboardLayout>
    );
}
