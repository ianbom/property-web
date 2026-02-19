<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::get('dashboard', function () {
    return Inertia::render('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::get('/properties', function () {
    return Inertia::render('property/index');
})->name('properties.index');

Route::get('/properties/map', function () {
    return Inertia::render('property/map');
})->name('properties.map');

Route::get('/landingpage', function () {
    return Inertia::render('landingpage');
})->name('landingpage');

require __DIR__.'/settings.php';
