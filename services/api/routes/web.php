<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});


// API Routes
Route::prefix('api')->group(function () {
    // Auth Routes
    Route::post('/register', [App\Http\Controllers\Api\AuthController::class, 'register']);
    Route::post('/login', [App\Http\Controllers\Api\AuthController::class, 'login']);
    Route::post('/logout', [App\Http\Controllers\Api\AuthController::class, 'logout'])->middleware('auth:sanctum');

    // Public Routes
    Route::get('/categories', [App\Http\Controllers\Api\CategoryController::class, 'index']);
    Route::get('/categories/{category}', [App\Http\Controllers\Api\CategoryController::class, 'show']);
    Route::get('/products', [App\Http\Controllers\Api\ProductController::class, 'index']);
    Route::get('/products/{product}', [App\Http\Controllers\Api\ProductController::class, 'show']);

    // Protected Routes
    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/user', [App\Http\Controllers\Api\AuthController::class, 'user']);
        Route::put('/user', [App\Http\Controllers\Api\AuthController::class, 'updateProfile']);
        Route::post('/products', [App\Http\Controllers\Api\ProductController::class, 'store']);
        Route::put('/products/{product}', [App\Http\Controllers\Api\ProductController::class, 'update']);
        Route::delete('/products/{product}', [App\Http\Controllers\Api\ProductController::class, 'destroy']);
    });
});
