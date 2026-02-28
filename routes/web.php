<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});
// Catch-all route for React
Route::get('/{any}', function () {
    return view('welcome'); // use your existing Blade
})->where('any', '.*');