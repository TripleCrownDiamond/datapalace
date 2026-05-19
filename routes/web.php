<?php

use App\Http\Controllers\MarketingController;
use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::controller(MarketingController::class)->group(function () {
    Route::get('/', 'home')->name('site.home');
    Route::get('/services', 'services')->name('site.services');
    Route::get('/services/{slug}', 'service')->name('site.service.show');
    Route::get('/solutions', 'solutions')->name('site.solutions');
    Route::get('/infrastructure', 'infrastructure')->name('site.infrastructure');
    Route::get('/pricing', 'pricing')->name('site.pricing');
    Route::get('/industries', 'industries')->name('site.industries');
    Route::get('/about-us', 'about')->name('site.about');
    Route::get('/contact', 'contact')->name('site.contact');
    Route::get('/privacy-policy', 'privacyPolicy')->name('site.privacy');
    Route::get('/legal-notice', 'legalNotice')->name('site.legal');
    Route::post('/contact-feedback', 'submitFeedback')->name('site.feedback.submit');
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';