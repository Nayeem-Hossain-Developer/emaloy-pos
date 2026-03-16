<?php

use App\Http\Controllers\PurchaseController;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'auth/login', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
    Route::inertia('pos', 'QuickPos');
    Route::get('quick/purchase', [PurchaseController::class,'create']);
    Route::inertia('pos/edit', 'editPos');
    Route::inertia('admin-orders', 'orders/adminOrder');
    Route::inertia('online-orders', 'orders/onlineOrder');
    //details
    Route::inertia('admin-order/details', 'orders/adminOrderDetails');
    Route::inertia('online-order/details', 'orders/onlineOrderDetails');
    //party
    Route::inertia('party', 'party/manage');
    //inventory
    Route::inertia('inventory', 'inventory/index');
    //transaction
    Route::inertia('transaction', 'transaction/index');
    Route::inertia('pos/test', 'QuickPos copy');
    Route::inertia('customer/transaction', 'transaction/CustomerTransaction');

});

require __DIR__.'/settings.php';
