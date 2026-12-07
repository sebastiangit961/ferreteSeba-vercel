import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { SkeletonModule } from 'primeng/skeleton';
import { Producto } from '../../../core/models/producto.model';
import { Categoria } from '../../../core/models/categoria.model';
import { Marcas } from '../../../core/models/marca.model';
import { CarritoService } from '../../../core/services/carrito.service';
import { FiltrosProducto, ProductosService } from '../../admin/producto/producto.service';
import { CategoriasService } from '../../admin/categorias/categorias.service';
import { MarcasService } from '../../admin/marca/marca.service';
import { ProductoCard } from '../../../shared/components/producto-card/producto-card';
import { FiltrosCatalogo } from './filtros-catalogo/filtros-catalogo';

@Component({
  selector: 'app-catalogo',
  imports: [ButtonModule, SkeletonModule, ProductoCard, FiltrosCatalogo],
  templateUrl: './catalogo.html',
})
export class Catalogo implements OnInit, OnDestroy {
  private productosService = inject(ProductosService);
  private categoriasService = inject(CategoriasService);
  private marcasService = inject(MarcasService);
  private carrito = inject(CarritoService);
  private toast = inject(MessageService);

  protected productos = signal<Producto[]>([]);
  protected categorias = signal<Categoria[]>([]);
  protected marcas = signal<Marcas[]>([]);
  protected cargando = signal(true);
  protected error = signal(false);
  protected skeletons = Array.from({ length: 8 });

  private filtros: FiltrosProducto = {};
  private sub?: Subscription;

  ngOnInit() {
    this.categoriasService.obtenerCategorias().subscribe({ next: (d) => this.categorias.set(d) });
    this.marcasService.obtenerMarcas().subscribe({ next: (d) => this.marcas.set(d) });
    this.cargarProductos();
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }

  aplicarFiltros(f: FiltrosProducto) {
    this.filtros = f;
    this.cargarProductos();
  }

  cargarProductos() {
    this.sub?.unsubscribe();
    this.cargando.set(true);
    this.error.set(false);

    this.sub = this.productosService.obtenerProducto({ ...this.filtros, estado: 'Activo' }).subscribe({
      next: (data) => {
        this.productos.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set(true);
        this.cargando.set(false);
      },
    });
  }

  agregarAlCarrito(producto: Producto) {
    const ok = this.carrito.agregar(producto);
    this.toast.add(
      ok
        ? { severity: 'success', summary: 'Producto agregado al carrito', life: 2500 }
        : { severity: 'warn', summary: 'Stock máximo alcanzado', detail: `Solo hay ${producto.stock} unidades.`, life: 3000 }
    );
  }
}