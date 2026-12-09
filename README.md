# FerreteSeba - Frontend

Tienda online de ferreteria desarrollada en Angular. Incluye un catalogo publico con busqueda, filtros y carrito de compras, y un panel administrativo para gestionar categorias, marcas y productos.

- Frontend: https://github.com/wilonchoD/ferreteSeba
- Backend (API): https://github.com/wilonchoD/api-ferreteria-laravel

- railway back: https://backend-ferreteria-railway-production.up.railway.app

## Tecnologias

- Angular 21 (componentes standalone, Signals, modo zoneless, rutas con parametros)
- PrimeNG 21 con @primeuix/themes
- Tailwind CSS 4 y tailwindcss-primeui
- PrimeIcons y Font Awesome
- RxJS 7.8
- TypeScript 5.9
- Vitest

## Funcionalidades

### Catalogo publico
- Busqueda por nombre de producto
- Filtros por categoria, subcategoria, marca y rango de precios
- Ordenamiento por precio (menor a mayor y mayor a menor)
- Estados de carga, error y sin resultados

### Detalle de producto
- Ruta `/producto/:id` con nombre, marca, categoria, precio, descripcion e imagen
- Selector de cantidad y boton para agregar al carrito

### Carrito de compras
- Agregar productos, modificar cantidades (limitadas por stock) y eliminar
- Persistencia en Local Storage: se conserva al recargar la pagina

### Autenticacion
- Login con redireccion segun el rol
- Cerrar sesion desde el sitio publico y desde el panel admin

### Panel administrativo
- CRUD de categorias (con categoria padre), marcas y productos
- Acceso con rol Administrador

## Estructura del proyecto

```
src/app
|-- core
|   |-- auth            # interceptor y AuthService
|   |-- layouts         # admin-layout y public-layout
|   |-- models
|   `-- services        # CarritoService
|-- features
|   |-- admin           # categorias, marca, producto, dashboard, sidebar
|   `-- public          # catalogo, detalle-producto, carrito, login-page
`-- shared
    `-- components      # producto-card (componente reutilizable)
```

## Rutas

| Ruta | Descripcion |
|---|---|
| `/catalogo` | Catalogo publico |
| `/producto/:id` | Detalle de producto |
| `/carrito` | Carrito de compras |
| `/login` | Inicio de sesion |
| `/admin/...` | Panel administrativo |

## Instalacion

Requisitos: Node.js, npm y la API corriendo (ver repositorio del backend).

```bash
git clone https://github.com/wilonchoD/ferreteSeba.git
cd ferreteSeba
npm install
ng serve
```

La aplicacion queda en `http://localhost:4200`.

## Configuracion de la API

La URL de la API se define en `src/enviroments/environments.ts`:

```ts
export const environment = {
  production: false,
  apiURL: "http://127.0.0.1:8000/api/"
};
```

## Imagenes de productos

Las imagenes se sirven desde `public/img/productos/`. En el campo "URL de la imagen" del panel admin se puede usar una ruta local (`/img/productos/nombre.jpg`) o una URL externa. Si el campo queda vacio, se muestra un icono por defecto.

## Usuarios de prueba

| Rol | Email | Clave |
|---|---|---|
| Administrador | admin@tienda.com | password123 |
| Cliente | cliente@tienda.com | password123 |

Estos usuarios se crean con los seeders del backend.

## Build

```bash
ng build
```

## Autor

wilonchoD
