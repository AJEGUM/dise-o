# Backend de Diseño

API sencilla para registrarse e iniciar sesión. Node + Express 5 + MySQL, con nodemon en desarrollo.

## Puesta en marcha

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Configura `.env` (si no existe, copia `.env.example`). Lo mínimo es:

   - `DB_PASSWORD`: la contraseña de tu usuario de MySQL.
   - `JWT_SECRET`: una cadena larga y aleatoria. Puedes generarla con `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`.

3. Crea la base de datos con el script del esquema (las tablas quedan vacías):

   ```bash
   npm run db:schema
   # o, con el cliente de MySQL:
   mysql -u root -p < database/schema.sql
   ```

4. Arranca la API:

   ```bash
   npm run dev   # con nodemon, se reinicia al guardar
   npm start     # sin nodemon
   ```

   Queda en `http://localhost:3000/api`. En desarrollo el frontend la llama directamente (ver `Frontend/src/app/core/api.ts`); el origen del frontend debe estar en `CORS_ORIGIN`.

## Rutas

| Método | Ruta                 | Cuerpo                              | Respuesta                     |
| ------ | -------------------- | ----------------------------------- | ----------------------------- |
| GET    | `/api/salud`         | —                                   | `{ ok, db }`                  |
| POST   | `/api/auth/registro` | `{ nombre, correo, contrasena }`    | `201 { usuario, token }`      |
| POST   | `/api/auth/login`    | `{ correo, contrasena }`            | `{ usuario, token }`          |
| GET    | `/api/auth/me`       | Cabecera `Authorization: Bearer …`  | `{ usuario }`                 |

Los errores tienen la forma `{ "error": { "message": "…", "field": "correo" } }`. `field` solo aparece cuando el error es de un campo concreto. Códigos: 400 (datos inválidos), 401 (credenciales o token), 409 (correo ya registrado) y 503 (sin conexión con MySQL).

## Estructura

```
database/schema.sql      esquema de la base (tabla usuarios, vacía)
scripts/apply-schema.js  aplica el esquema usando los datos de .env
src/
  server.js              arranca el servidor y prueba la conexión a MySQL
  app.js                 Express: CORS, JSON, rutas y manejo de errores
  config/                variables de entorno y pool de MySQL
  routes/                rutas de /api y /api/auth
  middleware/            validación, autenticación con JWT y errores
  controllers/           reciben la petición y responden
  services/              lógica: hash con bcrypt, tokens JWT
  queries/               consultas SQL parametrizadas
  utils/                 HttpError
```

Las contraseñas se guardan con bcrypt (10 rondas). El token es un JWT firmado con `JWT_SECRET` que vence según `JWT_EXPIRES_IN` (7 días por defecto).
