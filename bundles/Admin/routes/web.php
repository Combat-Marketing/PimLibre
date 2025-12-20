<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use PimLibre\Bundle\Admin\Http\Controllers\DashboardController;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('admin.dashboard');
});
