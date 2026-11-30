# MineStore · Frontend

MineStore es una tienda de Minecraft donde se compra con la moneda emblemática del juego: la **esmeralda**. Este repositorio contiene el frontend (React + Vite), que consume la API REST del backend.

- **Sitio desplegado (Vercel):** https://minestore-front.vercel.app/
- **API desplegada (Render):** https://minestore-back.onrender.com
- **Documentación de la API (Swagger):** https://minestore-back.onrender.com/swagger-ui/index.html
- **Repositorio del backend:** https://github.com/hector-941D/minestore-back

## Funcionalidades

- Catálogo de productos y detalle de cada producto, cargados desde la base de datos.
- Carrito de compras con cantidades y total en esmeraldas.
- Registro de clientes (región y comuna desde la API) e inicio de sesión con **JWT**.
- Sesión persistente: se mantiene al recargar la página (localStorage) y se envía en cada petición mediante un interceptor de axios.
- Checkout que crea la venta real en el backend (`POST /api/v1/ventas`).
- Panel de administración de productos (crear, editar y eliminar).
- Listado de ventas para Administrador y Vendedor.
- Sección "Más vendidos" en la página de inicio.

## Roles y permisos

| Ruta | Acceso |
|---|---|
| `/`, `/products`, `/products/:id`, `/contact`, `/login`, `/register` | Público |
| `/checkout` | Cualquier usuario con sesión iniciada |
| `/ventas` | Administrador y Vendedor |
| `/admin` | Solo Administrador |

Un usuario sin sesión que intenta entrar a una ruta protegida es enviado a `/login`; con sesión pero sin el rol necesario, vuelve al inicio. El enlace "Administración" y el enlace "Ventas" del menú solo aparecen para los roles autorizados.

## Tecnologías

- React 19 y Vite
- react-router-dom 7
- react-bootstrap y Bootstrap 5
- axios
- react-hook-form
- Karma y Jasmine para pruebas

## Requisitos previos

- Node.js 20 o superior y npm.
- Backend en ejecución (local o el desplegado en Render).

## Instalación y ejecución

```bash
git clone https://github.com/ironpi1/minestore-front.git
cd minestore-front
npm install
npm run dev
```

La aplicación queda en http://localhost:5173.

### Variables de entorno

Crea un archivo `.env` en la raíz del proyecto (opcional):

```
VITE_API_URL=https://minestore-back.onrender.com
```

Si no se define, la aplicación usa por defecto la API desplegada en Render. Para trabajar con un backend local, usa `VITE_API_URL=http://localhost:8080`.

### Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación de producción |
| `npm run preview` | Vista previa de la compilación |
| `npm run lint` | Revisión con ESLint |

## Estructura del proyecto

El proyecto sigue **Atomic Design**:

```
src/
├── components/
│   ├── atoms/        Button, Image, Input, Text
│   ├── molecules/    CardBody, DynamicForm, QuantitySelector
│   └── organisms/    NavBar, ProductCard, CartDrawer
├── pages/            Home, Products, ProductDetail, Login, Register,
│                     Checkout, Admin, Ventas, Contact
├── context/          AuthContext/AuthProvider, CartContext/CartProvider
├── hooks/            useAuth, useCart, useFetch
├── routes/           ProtectedRoute
├── services/         api (axios), endpoints, products, orders
├── utils/            roles, storage, errors
└── styles/           Estilos separados por nivel de Atomic Design
```

## Autenticación

1. `POST /api/v1/auth/login` con `correo_electronico` y `contrasena`.
2. El backend responde con el token JWT, el `id_usuario` y el rol.
3. El token, el rol y el id se guardan en localStorage (`mine_auth`).
4. Un interceptor de axios agrega `Authorization: Bearer <token>` a cada petición.
5. `ProtectedRoute` valida la sesión y el rol antes de mostrar una página protegida.

## Usuarios de prueba

| Rol | Correo | Contraseña |
|---|---|---|
| Administrador | `admin@minemine.cl` | `password123` |
| Vendedor | `vendedor@minemine.cl` | `vendedor123` |
| Cliente | `cliente@minemine.cl` | `<cliente123` |

## Despliegue

El frontend se despliega en **Vercel**. El archivo `vercel.json` redirige todas las rutas a `index.html` para que React Router funcione al recargar. El dominio de Vercel está autorizado en la configuración CORS del backend.

## Equipo

- Frontend: ironpi1
- Backend: hector-941D

Proyecto de la asignatura Desarrollo Fullstack II (DSY1104), Evaluación Parcial 3.
