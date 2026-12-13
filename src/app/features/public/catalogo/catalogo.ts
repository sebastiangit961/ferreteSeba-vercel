import { Component, computed, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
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
  imports: [ButtonModule, PaginatorModule, SkeletonModule, ProductoCard, FiltrosCatalogo],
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

  protected filtros = signal<FiltrosProducto>({});
  protected total = signal(0);
  protected first = signal(0);
  protected rows = 8;

  protected mensajeVacio = computed(() => {
    const f = this.filtros();
    if (f.search) return `No encontramos productos que coincidan con '${f.search}'.`;
    if (f.categoria_id) {
      const c = this.categorias().find((x) => x.id === f.categoria_id);
      if (c) return `Actualmente no tenemos stock de productos en ${c.nombre}.`;
    }
    if (f.marca_id || f.precio_min != null || f.precio_max != null) return 'No se encontraron productos.';
    return 'Disculpa, no hay productos disponibles por el momento.';
  });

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
    this.filtros.set(f);
    this.first.set(0);
    this.cargarProductos();
  }

  cambiarPagina(e: PaginatorState) {
    this.first.set(e.first ?? 0);
    this.cargarProductos();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cargarProductos() {
    this.sub?.unsubscribe();
    this.cargando.set(true);
    this.error.set(false);

    const pagina = Math.floor(this.first() / this.rows) + 1;
    const filtros = { ...this.filtros(), estado: 'Activo', con_stock: true };

    this.sub = this.productosService.obtenerPagina(filtros, pagina, this.rows).subscribe({
      next: (res) => {
        this.productos.set(res.data);
        this.total.set(res.total);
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
        : { severity: 'warn', summary: 'Stock máximo alcanzado', detail: `Solo quedan ${producto.stock} unidades en stock.`, life: 3000 }
    );
  }
}