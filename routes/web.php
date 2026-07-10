<?php

use App\Http\Controllers\Admin\PortfolioContentController;
use App\Http\Controllers\Admin\PortfolioDashboardController;
use App\Http\Controllers\PortfolioController;
use Illuminate\Support\Facades\Route;

// Public route: menampilkan portfolio dan mengambil data dari backend untuk React/Inertia.
Route::get('/', PortfolioController::class)->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    // Semua route di grup ini wajib login, jadi CRUD portfolio tidak bisa diakses publik.
    Route::get('dashboard', PortfolioDashboardController::class)->name('dashboard');

    // Update data global seperti hero, about, footer, social link, dan media lanyard.
    Route::post('admin/settings', [PortfolioContentController::class, 'updateSettings'])
        ->name('admin.settings.update');

    // Route CRUD generic: {type} menentukan tabel/resource mana yang sedang dikelola.
    Route::post('admin/{type}', [PortfolioContentController::class, 'store'])
        ->name('admin.content.store');
    Route::patch('admin/{type}/{id}', [PortfolioContentController::class, 'update'])
        ->name('admin.content.update');
    Route::delete('admin/{type}/{id}', [PortfolioContentController::class, 'destroy'])
        ->name('admin.content.destroy');
});

require __DIR__.'/settings.php';
