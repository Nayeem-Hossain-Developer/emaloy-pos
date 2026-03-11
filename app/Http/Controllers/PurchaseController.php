<?php

namespace App\Http\Controllers;

use App\Models\Purchase;
// use App\Models\PurchaseItem;
// use App\Models\Party;
// use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class PurchaseController extends Controller
{
    /**
     * Show the purchase creation form.
     */
    public function create()
    {
        return Inertia::render('QuickPurchase', [
            'parties' => [
                [
                    'id' => 1,
                    'name' => 'Abir Khan',
                    'balance' => 500.00,
                ],
                [
                    'id' => 2,
                    'name' => 'Rahim Enterprise',
                    'balance' => -1200.50,
                ],
                [
                    'id' => 3,
                    'name' => 'Sarkar Traders',
                    'balance' => 0.00,
                ],
            ],
            'products' => [
                [
                    'id' => 101,
                    'name' => 'Apple iPhone 15 Pro',
                    'purchase_price' => 95000,
                    'sales_price' => 110000,
                    'stock' => 15,
                ],
                [
                    'id' => 102,
                    'name' => 'Samsung Galaxy S24 Ultra',
                    'purchase_price' => 88000,
                    'sales_price' => 105000,
                    'stock' => 8,
                ],
                [
                    'id' => 103,
                    'name' => 'Sony WH-1000XM5 Headphones',
                    'purchase_price' => 28000,
                    'sales_price' => 35000,
                    'stock' => 25,
                ],
                [
                    'id' => 104,
                    'name' => 'Logitech G Pro X Superlight',
                    'purchase_price' => 12000,
                    'sales_price' => 15500,
                    'stock' => 40,
                ],
            ],
        ]);
    }

    /**
     * Store a newly created purchase in storage.
     */
    // public function store(Request $request)
    // {
    //     // 1. Validation
    //     $validated = $request->validate([
    //         'party_id'       => 'required|exists:parties,id',
    //         'bill_no'        => 'required|string|max:50',
    //         'invoice_date'   => 'required|date',
    //         'items'          => 'required|array|min:1',
    //         'items.*.product_id' => 'required|exists:products,id',
    //         'items.*.quantity'   => 'required|numeric|min:0.01',
    //         'items.*.rate'       => 'required|numeric|min:0',
    //         'items.*.discount_amount' => 'nullable|numeric|min:0',
    //         'items.*.amount'     => 'required|numeric',
    //         'notes'          => 'nullable|string',
    //         'tax_percent'    => 'nullable|numeric',
    //         'discount_total' => 'nullable|numeric',
    //         'paid_amount'    => 'nullable|numeric',
    //         'payment_mode'   => 'required|string',
    //         'attachment'     => 'nullable|image|mimes:jpeg,png,jpg|max:2048',
    //     ]);

    //     try {
    //         DB::beginTransaction();

    //         // 2. Handle Image Upload
    //         $attachmentPath = null;
    //         if ($request->hasFile('attachment')) {
    //             $attachmentPath = $request->file('attachment')->store('purchases/attachments', 'public');
    //         }

    //         // 3. Create Main Purchase Record
    //         $purchase = Purchase::create([
    //             'party_id'       => $validated['party_id'],
    //             'bill_no'        => $validated['bill_no'],
    //             'invoice_date'   => $validated['invoice_date'],
    //             'notes'          => $validated['notes'],
    //             'subtotal'       => collect($request->items)->sum('amount'), // Calculated on server for security
    //             'tax_percent'    => $validated['tax_percent'] ?? 0,
    //             'discount_total' => $validated['discount_total'] ?? 0,
    //             'total_amount'   => $this->calculateTotal($request),
    //             'paid_amount'    => $validated['paid_amount'] ?? 0,
    //             'payment_mode'   => $validated['payment_mode'],
    //             'attachment'     => $attachmentPath,
    //             'created_by'     => auth()->id(),
    //         ]);

    //         // 4. Save Purchase Items & Update Stock
    //         foreach ($request->items as $item) {
    //             $purchase->items()->create([
    //                 'product_id' => $item['product_id'],
    //                 'quantity'   => $item['quantity'],
    //                 'rate'       => $item['rate'],
    //                 'discount'   => $item['discount_amount'] ?? 0,
    //                 'amount'     => $item['amount'],
    //             ]);

    //             // Update Product Stock (Increment for Purchase)
    //             Product::where('id', $item['product_id'])->increment('stock', $item['quantity']);
    //         }

    //         // 5. Update Party Balance (Optional)
    //         $dueAmount = $purchase->total_amount - ($validated['paid_amount'] ?? 0);
    //         if ($dueAmount > 0) {
    //             Party::where('id', $validated['party_id'])->increment('balance', $dueAmount);
    //         }

    //         DB::commit();

    //         return redirect()->route('purchase.index')->with('success', 'Purchase recorded successfully.');

    //     } catch (\Exception $e) {
    //         DB::rollBack();
    //         // Delete uploaded file if DB fails
    //         if ($attachmentPath) Storage::disk('public')->delete($attachmentPath);

    //         return back()->withErrors(['error' => 'Failed to save purchase: ' . $e->getMessage()]);
    //     }
    // }

    /**
     * Helper to verify total on server side.
     */
    private function calculateTotal($request)
    {
        $itemsTotal = collect($request->items)->sum('amount');
        $tax = ($itemsTotal * ($request->tax_percent ?? 0)) / 100;
        $charges = collect($request->charges)->sum('value');

        return ($itemsTotal + $tax + $charges) - ($request->discount_total ?? 0);
    }
}
