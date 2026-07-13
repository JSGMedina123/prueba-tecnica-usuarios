<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UsuarioRequest extends FormRequest
{
    /**
     * Autoriza la peticion. No hay control de roles en esta prueba.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Reglas de validacion compartidas entre creacion y actualizacion.
     * Al actualizar, se ignoran los valores unicos del propio registro.
     */
    public function rules(): array
    {
        // Cuando la ruta es PUT/PATCH /usuarios/{usuario}, $this->route('usuario')
        // contiene el id o el modelo, segun el binding usado en routes/api.php
        $usuarioId = $this->route('usuario');

        return [
            'identificacion' => [
                'required', 'string', 'max:20',
                Rule::unique('usuarios', 'identificacion')->ignore($usuarioId),
            ],
            'nombre_usuario' => [
                'required', 'string', 'max:50',
                Rule::unique('usuarios', 'nombre_usuario')->ignore($usuarioId),
            ],
            'apellidos' => ['required', 'string', 'max:100'],
            'nombres' => ['required', 'string', 'max:100'],
            'fecha_nacimiento' => ['required', 'date', 'before:today'],
            'celular' => ['nullable', 'string', 'max:20'],
            'telefono' => ['nullable', 'string', 'max:20'],
            'correo_personal' => [
                'required', 'email', 'max:150',
                Rule::unique('usuarios', 'correo_personal')->ignore($usuarioId),
            ],
            'estado_civil' => [
                'required',
                Rule::in(['soltero', 'casado', 'divorciado', 'viudo', 'union_libre']),
            ],
            'sexo' => ['required', Rule::in(['masculino', 'femenino', 'otro'])],
            'direccion' => ['required', 'string', 'max:255'],
        ];
    }

    /**
     * Mensajes de error en espanol para mejor experiencia de usuario.
     */
    public function messages(): array
    {
        return [
            'required' => 'Este campo es obligatorio.',
            'email' => 'Ingresa un correo electronico valido.',
            'unique' => 'Este valor ya se encuentra registrado.',
            'date' => 'Ingresa una fecha valida.',
            'before' => 'La fecha de nacimiento debe ser anterior a hoy.',
            'in' => 'El valor seleccionado no es valido.',
            'max' => 'El campo supera la longitud maxima permitida.',
        ];
    }
}
