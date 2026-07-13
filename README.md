# Prueba Técnica — CRUD de Usuarios

Sistema de registro y consulta de usuarios compuesto por:

- **backend/** — API REST en Laravel 11
- **frontend/** — SPA en React (Vite)
- **database/pruebaGF.sql** — script de creación de la base de datos `PruebaGF`

## Estructura del repositorio

```
.
├── backend/            Laravel API
├── frontend/            React (Vite)
├── database/
│   └── pruebaGF.sql     Script SQL de la base de datos
└── README.md
```

## Requisitos previos

- PHP >= 8.2 y Composer
- Node.js >= 18 y npm
- MySQL 8+ (o PostgreSQL 13+)
- Git

## 1. Base de datos

Crea la base de datos ejecutando el script incluido:

```bash
mysql -u root -p < database/pruebaGF.sql
```

Esto crea la base `PruebaGF`, la tabla `usuarios` y dos registros de ejemplo.
(Si prefieres que Laravel cree la tabla por ti, basta con crear la base vacía
`CREATE DATABASE PruebaGF;` y luego correr las migraciones del paso 2 —
no es necesario ejecutar el script SQL en ese caso).

## 2. Backend (Laravel)

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Edita `.env` y confirma los datos de conexión (`DB_DATABASE=PruebaGF`,
usuario y contraseña de tu MySQL/PostgreSQL local).

Si no ejecutaste el script `database/pruebaGF.sql`, corre las migraciones:

```bash
php artisan migrate
```

Levanta el servidor:

```bash
php artisan serve
```

La API quedará disponible en `http://localhost:8000/api`.

### Endpoints disponibles

| Método | Endpoint              | Descripción                  |
|--------|------------------------|-------------------------------|
| GET    | /api/usuarios          | Lista usuarios (soporta `?q=` búsqueda y `?per_page=`) |
| POST   | /api/usuarios          | Crea un usuario               |
| GET    | /api/usuarios/{id}     | Muestra un usuario             |
| PUT    | /api/usuarios/{id}     | Actualiza un usuario           |
| DELETE | /api/usuarios/{id}     | Elimina un usuario             |

Campos esperados en el body (JSON) para POST/PUT:

```json
{
  "identificacion": "0912345678",
  "nombre_usuario": "jperez",
  "apellidos": "Perez Lopez",
  "nombres": "Juan Carlos",
  "fecha_nacimiento": "1990-05-14",
  "celular": "0991234567",
  "telefono": "042123456",
  "correo_personal": "jperez@example.com",
  "estado_civil": "soltero",
  "sexo": "masculino",
  "direccion": "Av. Siempre Viva 123, Guayaquil"
}
```

Valores válidos:
- `estado_civil`: `soltero`, `casado`, `divorciado`, `viudo`, `union_libre`
- `sexo`: `masculino`, `femenino`, `otro`

## 3. Frontend (React)

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

La app queda disponible en `http://localhost:5173`. Por defecto apunta a
`http://localhost:8000/api`; si tu backend corre en otro puerto, ajusta
`VITE_API_URL` en el archivo `.env` del frontend.

## Funcionalidad implementada

- Formulario de registro con todos los campos solicitados.
- Validaciones en el cliente (obligatoriedad, formato de correo, formato
  numérico de identificación/celular/teléfono, fecha de nacimiento anterior
  a hoy) y validaciones equivalentes en el backend (`UsuarioRequest`).
- Listado de usuarios registrados con búsqueda simple por nombre,
  identificación, usuario o correo.
- Edición de un registro existente (el formulario se precarga con los datos).
- Eliminación de un registro con confirmación.
- Mensajes de éxito/error tras cada operación.

## Notas técnicas

- El backend usa `apiResource` de Laravel para exponer el CRUD completo con
  un único controlador (`App\Http\Controllers\Api\UsuarioController`).
- La validación se centraliza en un Form Request (`UsuarioRequest`), reutilizado
  tanto en creación como en actualización, ignorando las reglas `unique` sobre
  el propio registro al editar.
- CORS está configurado en `config/cors.php` para aceptar peticiones desde
  `http://localhost:5173` (variable `FRONTEND_URL` en `.env`).
- El frontend está organizado en `api/` (cliente axios), `components/`
  (formulario y tabla) y `utils/` (validaciones), separando responsabilidades.

## Pendientes / posibles mejoras futuras

- Autenticación y autorización sobre los endpoints.
- Paginación visual en el frontend (el backend ya pagina las respuestas).
- Tests automatizados (Feature tests en Laravel, tests de componentes en React).
