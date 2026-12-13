import { Routes } from '@angular/router';
import { AdminLayout } from './core/layouts/admin-layout/admin-layout';
import { PublicLayout } from './core/layouts/public-layout/public-layout';
import { adminRoutes } from './features/admin/admin.routes';
import { Login } from './features/public/login-page/login';
import { Catalogo } from './features/public/catalogo/catalogo';
import { DetalleProducto } from './features/public/detalle-producto/detalle-producto';
import { Carrito } from './features/public/carrito/carrito';
import { Checkout } from './features/public/checkout/checkout';
import { MisPedidos } from './features/public/pedidos/pedidos';
import { PedidoDetalle } from './features/public/pedido-detalle/pedido-detalle';
import { Register } from './features/public/register-page/register';
import { adminGuard } from './core/auth/admin.guard';

export const routes: Routes = [
  { path: 'login', component: Login, title: 'Iniciar sesión' },
  { path: 'register', component: Register, title: 'Crear cuenta' },
  { path: 'admin', component: AdminLayout, children: adminRoutes, canActivate: [adminGuard] },
  {
    path: '',
    component: PublicLayout,
    children: [
      { path: 'catalogo', component: Catalogo, title: 'Catálogo' },
      { path: 'producto/:id', component: DetalleProducto, title: 'Detalle de producto' },
      { path: 'carrito', component: Carrito, title: 'Carrito' },
      { path: 'checkout', component: Checkout, title: 'Checkout' },
      { path: 'mis-pedidos', component: MisPedidos, title: 'Mis pedidos' },
      { path: 'mis-pedidos/:id', component: PedidoDetalle, title: 'Detalle de pedido' },
      { path: '', pathMatch: 'full', redirectTo: 'catalogo' },
    ],
  },
  { path: '**', redirectTo: 'catalogo' },
];