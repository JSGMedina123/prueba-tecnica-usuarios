<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\UsuarioRequest;
use App\Models\Usuario;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class UsuarioController extends Controller
{
    /**
     * GET /api/usuarios
     * Lista todos los usuarios. Soporta busqueda simple via ?q= y paginacion via ?per_page=
     */
    public function index(Request $request): JsonResponse
    {
        $query = Usuario::query();

        if ($busqueda = $request->query('q')) {
            $query->where(function ($q) use ($busqueda) {
                $q->where('nombres', 'like', "%{$busqueda}%")
                    ->orWhere('apellidos', 'like', "%{$busqueda}%")
                    ->orWhere('identificacion', 'like', "%{$busqueda}%")
                    ->orWhere('nombre_usuario', 'like', "%{$busqueda}%")
                    ->orWhere('correo_personal', 'like', "%{$busqueda}%");
            });
        }

        $perPage = (int) $request->query('per_page', 15);

        $usuarios = $query->orderByDesc('id')->paginate($perPage);

        return response()->json($usuarios);
    }

    /**
     * POST /api/usuarios
     * Crea un nuevo usuario.
     */
    public function store(UsuarioRequest $request): JsonResponse
    {
        $usuario = Usuario::create($request->validated());

        return response()->json([
            'message' => 'Usuario creado correctamente.',
            'data' => $usuario,
        ], 201);
    }

    /**
     * GET /api/usuarios/{usuario}
     * Muestra el detalle de un usuario.
     */
    public function show(Usuario $usuario): JsonResponse
    {
        return response()->json(['data' => $usuario]);
    }

    /**
     * PUT/PATCH /api/usuarios/{usuario}
     * Actualiza un usuario existente.
     */
    public function update(UsuarioRequest $request, Usuario $usuario): JsonResponse
    {
        $usuario->update($request->validated());

        return response()->json([
            'message' => 'Usuario actualizado correctamente.',
            'data' => $usuario,
        ]);
    }

    /**
     * DELETE /api/usuarios/{usuario}
     * Elimina un usuario.
     */
    public function destroy(Usuario $usuario): JsonResponse
    {
        $usuario->delete();

        return response()->json([
            'message' => 'Usuario eliminado correctamente.',
        ]);
    }
}
