import { Routes } from '@angular/router';
import { AdminLayout } from './core/layouts/admin-layout/admin-layout';
import { PublicLayout } from './core/layouts/public-layout/public-layout';
import { adminRoutes } from './features/admin/admin.routes';
import { Login } from './features/public/login-page/login';
import { Catalogo } from './features/public/catalogo/catalogo';
import { DetalleProducto } from './features/public/detalle-producto/detalle-producto';
import { Carrito } from './features/public/carrito/carrito';

export const routes: Routes = [
  { path: 'login', component: Login, title: 'Iniciar sesión' },
  { path: 'admin', component: AdminLayout, children: adminRoutes },
  {
    path: '',
    component: PublicLayout,
    children: [
      { path: 'catalogo', component: Catalogo, title: 'Catálogo' },
      { path: 'producto/:id', component: DetalleProducto, title: 'Detalle de producto' },
      { path: 'carrito', component: Carrito, title: 'Carrito' },
      { path: '', pathMatch: 'full', redirectTo: 'catalogo' },
    ],
  },
  { path: '**', redirectTo: 'catalogo' },
];