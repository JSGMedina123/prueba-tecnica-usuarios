<?php

use App\Http\Controllers\Api\UsuarioController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes - PruebaGF
|--------------------------------------------------------------------------
| Todas las rutas quedan expuestas bajo el prefijo /api
| (definido automaticamente por Laravel a traves de bootstrap/app.php)
*/

Route::apiResource('usuarios', UsuarioController::class);
