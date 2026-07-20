# ESPECIFICACIÓN DE REQUERIMIENTOS - BACKEND HOMESTYLE

## 1. INTRODUCCIÓN
Este documento describe los requerimientos funcionales y técnicos para el desarrollo del backend de la plataforma HomeStyle. El objetivo es transicionar de una lógica basada en `localStorage` a una arquitectura cliente-servidor robusta y escalable.

---

## 2. ENTIDADES Y MODELOS DE DATOS

### 2.1 Usuarios (Users)
Gestión de cuentas para clientes y administradores.
| Campo | Tipo | Validaciones | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | UUID / ObjectId | Único, Autogenerado | Identificador interno. |
| `fullName` | String | Requerido, mín 3 caracteres | Nombre completo del usuario. |
| `email` | String | Único, Formato Email | Correo electrónico de acceso. |
| `password` | String | Min 8 caracteres | Contraseña (debe guardarse con Hash BCrypt). |
| `role` | Enum | ['USER', 'ADMIN'] | Nivel de acceso al sistema. |
| `createdAt` | Date | Autogenerado | Fecha de registro. |

### 2.2 Colecciones / Productos (Collections)
Catálogo de prendas con sistema de publicación programada.
| Campo | Tipo | Validaciones | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | String / Long | Único | Identificador del producto. |
| `ref` | String | Único (Ej: REF_OC001) | Referencia interna de inventario. |
| `tag` | String | Ej: INDUSTRIAL_CORE | Categoría o estilo del producto. |
| `name` | String | Requerido, MAYÚSCULAS | Nombre comercial de la prenda. |
| `description`| Text | Opcional | Descripción detallada. |
| `imageUrl` | String | URL Válida | Enlace a la imagen del producto. |
| `price` | Decimal | > 0 | Precio de venta. |
| `publishedAt`| Date | Default: +24h | Fecha programada para que sea visible en el Home. |
| `specs` | JSON | Opcional | Especificaciones (Material, Peso/GSM, Fit). |

### 2.3 Pedidos (Orders)
Registro de transacciones y seguimiento logístico.
| Campo | Tipo | Validaciones | Descripción |
| :--- | :--- | :--- | :--- |
| `orderId` | String | Único (Ej: HS-JK8L) | ID de seguimiento para el cliente. |
| `customerName`| String | Requerido | Nombre de quien recibe el pedido. |
| `status` | Enum | REVISADO, EMPACADO... | Estado actual del pedido (ver 3.3). |
| `items` | Array<Obj> | Mínimo 1 item | Snapshot de productos (ID, nombre, precio, cant). |
| `total` | Decimal | Requerido | Suma total de la transacción. |
| `dates` | Object | Fechas | Milestones de entrega (estimados vs reales). |
| `createdAt` | Date | Autogenerado | Fecha de la orden. |

---

## 3. FUNCIONALIDADES Y LÓGICA DE NEGOCIO

### 3.1 Autenticación (JWT)
- **Registro**: Crear usuario con rol `USER` por defecto.
- **Login**: Retornar un Token JWT válido por 24h.
- **Autorización**: Restringir el acceso a rutas `/admin/*` solo a usuarios con `role: ADMIN`.

### 3.2 Lógica de Publicación de Productos
- Los productos deben filtrarse en el frontend según su `publishedAt`.
- El API público `GET /collections` solo debe retornar productos donde `publishedAt <= now`.

### 3.3 Flujo Logístico de Pedidos
Al crear un pedido, el sistema debe calcular automáticamente las fechas estimadas (Milestones) basándose en **Días Hábiles** (omitiendo Sábados y Domingos):
1. **REVISADO**: Momento de la compra.
2. **EMPACADO**: +1 día hábil.
3. **ENVIADO**: +2 días hábiles después de la compra.
4. **ENTREGADO**: +5 días hábiles después de la compra.

---

## 4. ENDPOINTS REQUERIDOS (API REST)

### 4.1 Módulo: Público
- `POST /auth/register`: Crear cuenta.
- `POST /auth/login`: Iniciar sesión.
- `GET /collections`: Listar productos publicados.
- `POST /orders`: Crear pedido (Checkout).
- `GET /orders/:orderId`: Consultar estado de pedido por código.

### 4.2 Módulo: Administrativo (Protegido)
- `GET /admin/collections`: Listar todos los productos (incluyendo no publicados).
- `POST /admin/collections`: Crear nuevo producto.
- `PUT /admin/collections/:id`: Editar producto.
- `DELETE /admin/collections/:id`: Eliminar producto.
- `GET /admin/orders`: Listar todos los pedidos del sistema.
- `PATCH /admin/orders/:id/status`: Actualizar estado logístico.

---

## 5. REQUERIMIENTOS NO FUNCIONALES
- **Persistencia**: Base de datos (Relacional o NoSQL según preferencia del equipo).
- **Seguridad**: Encriptación de contraseñas y validación de tokens en cada petición privada.
- **Imágenes**: Se recomienda integrar un servicio como Cloudinary o AWS S3 para el manejo de archivos.
