import { Routes } from '@angular/router';

import { ListaCategorias } from './categorias/list-categoria/list-categoria';
import { FormCategoria } from './categorias/form-categoria/form-categoria';
import { ListaUsuarios } from './usuario/list-usuario/list-usuario';
import { ListaProductos } from './producto/list-producto/list-producto';
import { FormProducto } from './producto/form-producto/form-producto';

import { ListaMarcas } from './marca/list-marca/list-marca';
import { FormMarca } from './marca/form-marca/form-marca';
import { DashboardAdmin } from './dashboard/dashboard-admin';
import { ListaPedidos } from './pedido/list-pedido/list-pedido';

export const adminRoutes: Routes = [

  {
    path: 'dashboard',
    component: DashboardAdmin,
    title: 'Dashboard'
  },

  {
    path: 'lista-categorias',
    component: ListaCategorias,
    title: 'Categorías'
  },

  {
    path: 'lista-usuarios',
    component: ListaUsuarios,
    title: 'Usuarios'
  },
  {
    path: 'form-categoria',
    component: FormCategoria,
    title: 'Nueva Categoría'
  },

  {
    path: 'form-categoria/:id',
    component: FormCategoria,
    title: 'Editar Categoría'
  },

  {
    path: 'lista-productos',
    component: ListaProductos,
    title: 'Productos'
  },

  {
    path: 'form-producto',
    component: FormProducto,
    title: 'Nuevo Producto'
  },

  {
    path: 'form-producto/:id',
    component: FormProducto,
    title: 'Editar Producto'
  },

  {
    path: 'lista-marcas',
    component: ListaMarcas,
    title: 'Marcas'
  },

  {
    path: 'form-marca',
    component: FormMarca,
    title: 'Nueva Marca'
  },

  {
    path: 'form-marca/:id',
    component: FormMarca,
    title: 'Editar Marca'
  },

  {
    path: 'lista-pedidos',
    component: ListaPedidos,
    title: 'Pedidos'
  },

  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard'
  },

  {
    path: '**',
    redirectTo: 'dashboard'
  }

];