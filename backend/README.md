# HomeStyle Backend API

Servidor de API RESTful para la plataforma HomeStyle construido con Node.js y Express.

## Característica y Arquitectura
- **Autenticación JWT**: Emisión y validación de JSON Web Tokens (duración 24h).
- **Seguridad**: Contraseñas encriptadas con `bcryptjs`.
- **Lógica de Publicación**: Filtrado de productos basado en `publishedAt`.
- **Flujo Logístico de Pedidos**: Generación automática de IDs (ej: `HS-JK8L`) e hitos de entrega calculados omitiendo fines de semana (días hábiles).
- **Persistencia**: Base de datos ligera persistida en disco.

## Instrucciones para Ejecutar

1. **Instalar dependencias**:
   ```bash
   cd backend
   npm install
   ```

2. **Poblar datos iniciales (Seed)**:
   ```bash
   npm run seed
   ```

3. **Iniciar el servidor en desarrollo**:
   ```bash
   npm run dev
   # O producción: npm start
   ```
   El servidor correrá en `http://localhost:5000`.

## Cuentas de Prueba Precargadas
- **Administrador**: `admin@homestyle.com` / `admin123`
- **Usuario Cliente**: `user@homestyle.com` / `user123`
