Prueba Técnica — CRUD de Usuarios
Sistema de registro y consulta de usuarios: **Laravel** (API) + **React** (frontend).

## Requisitos

- PHP 8.2+, Composer
- Node.js 18+, npm
- MySQL 8+

## Base de datos

Puedes crear la base de dos formas:

**Opción A — Usando el script SQL **

> ⚠️ Si usas PowerShell (por ejemplo, la terminal del Visual Studio Code), el operador `<` no funciona. Usa este comando en su lugar:

```powershell
Get-Content database\pruebaGF.sql | mysql -u tu usuario -p
```
Esto creara la base `PruebaGF`, la tabla `usuarios` y 2 registros de ejemplo.

**Opción B — Dejar que Laravel la cree con migraciones**

Crea la base vacía manualmente:
```powershell
mysql -u tu_usuario -p
```
```sql
CREATE DATABASE PruebaGF;
EXIT;
```
Y luego usa `php artisan migrate` 

## Backend (Laravel)

```powershell
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Edita `.env` y configura la base:
DB_DATABASE=PruebaGF
DB_USERNAME=tu_usuario
DB_PASSWORD=tu_password

Si elegiste la Opción B de la base de datos:
```powershell
php artisan migrate
```

Levanta el servidor:
```powershell
php artisan serve
```

API disponible en `http://localhost:8000/api/usuarios`

## Frontend (React)

```powershell
cd frontend
npm install
cp .env.example .env
npm run dev
```

App disponible en `http://localhost:5173`

## Endpoints

| Método | Ruta               | Acción             |
|--------|--------------------|---------------------|
| GET    | /api/usuarios       | Listar usuarios     |
| POST   | /api/usuarios       | Crear usuario       |
| GET    | /api/usuarios/{id}  | Ver un usuario      |
| PUT    | /api/usuarios/{id}  | Actualizar usuario  |
| DELETE | /api/usuarios/{id}  | Eliminar usuario    |

