import React from 'react';

const ThermalReceipt = React.forwardRef(({ cart, total, adjustments, customer }: any, ref: any) => {
    return (
        /* 3. Print Preview Fix: Use opacity-0 and absolute/fixed to hide from UI but keep in DOM */
        <div
            ref={ref}
            className="opacity-0 pointer-events-none fixed top-0 left-0 print:opacity-100 print:static print:block p-4 text-black font-mono text-[12px] w-[80mm]"
        >
            <div className="text-center border-b pb-2 mb-2">
                <h2 className="text-lg font-bold">MY PHARMA POS</h2>
                <p>Date: {new Date().toLocaleDateString()}</p>
                <p>Customer: {customer?.name || 'Walk-In Customer'}</p>
            </div>
            <table className="w-full mb-2 border-collapse">
                <thead>
                    <tr className="border-b">
                        <th className="text-left">Item</th>
                        <th className="text-center">Qty</th>
                        <th className="text-right">Price</th>
                    </tr>
                </thead>
                <tbody>
                    {cart.map((item: any, i: number) => (
                        <tr key={i}>
                            <td className="py-1">{item.name} {item.selectedVariant?.name}</td>
                            <td className="text-center">{item.cartQty}</td>
                            <td className="text-right">{(item.price * item.cartQty).toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="border-t pt-2 space-y-1">
                <div className="flex justify-between"><span>Subtotal:</span><span>Tk. {total}</span></div>
                {adjustments.discount > 0 && <div className="flex justify-between"><span>Discount:</span><span>-Tk. {adjustments.discount}</span></div>}
                <div className="flex justify-between font-bold text-sm border-t pt-1"><span>Total Payable:</span><span>Tk. {total}</span></div>
            </div>
            <div className="text-center mt-6 border-t pt-2">
                <p>Thank you for your visit!</p>
            </div>
        </div>
    );
});

export default ThermalReceipt;
