# Práctica 8 — Arquitectura MVC y autenticación con JWT

API de productos con Node.js, Express, Mongoose, bcryptjs y JWT.

## Iniciar en Windows

1. Abre esta carpeta en VS Code y ejecuta `npm ci` en la terminal.
2. En PowerShell, ejecuta `Copy-Item .env.example .env`.
3. Ejecuta `node -p "require('node:crypto').randomBytes(32).toString('hex')"` y coloca el valor generado en `JWT_SECRET` dentro de `.env`.
4. Inicia MongoDB local o coloca la URI de tu base en `MONGODB_URI`. Usa una base de pruebas al ejecutar la colección.
5. Ejecuta `npm start`.

## Postman

Importa `Practica_8.postman_collection.json` y ejecuta la colección en orden con el Collection Runner. La primera petición genera el correo y la contraseña de prueba. El login conserva el JWT en una variable de colección y la creación conserva el identificador del producto. Cambia `baseUrl` si usas otro puerto.

En Compass, conéctate a la misma base y abre la colección `usuarios`. El campo `password` contiene un hash de bcrypt.

## Adaptación a Práctica 7

El modelo de ejemplo usa `nombre`, `precio`, `descripcion` y `stock`. Si tu Práctica 7 usa otros campos, copia su esquema en `models/Producto.js` y alinea los campos permitidos del controlador y los cuerpos JSON de la colección.
