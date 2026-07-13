<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'app' => 'PruebaGF API',
        'status' => 'ok',
    ]);
});
