import { Component, inject, OnInit, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { SkeletonModule } from 'primeng/skeleton';
import { Producto } from '../../../core/models/producto.model';
import { CarritoService } from '../../../core/services/carrito.service';
import { ProductosService } from '../../admin/producto/producto.service';

@Component({
  selector: 'app-detalle-producto',
  imports: [RouterLink, CurrencyPipe, ButtonModule, SkeletonModule],
  templateUrl: './detalle-producto.html',
})
export class DetalleProducto implements OnInit {
  private route = inject(ActivatedRoute);
  private productosService = inject(ProductosService);
  private carrito = inject(CarritoService);
  private toast = inject(MessageService);

  protected producto = signal<Producto | null>(null);
  protected cargando = signal(true);
  protected error = signal<string | null>(null);
  protected cantidad = signal(1);
  protected imagenFallida = signal(false);

  ngOnInit() {
    this.route.paramMap.subscribe((params) => this.cargar(Number(params.get('id'))));
  }

  private cargar(id: number) {
    this.cargando.set(true);
    this.error.set(null);
    this.cantidad.set(1);
    this.imagenFallida.set(false);

    this.productosService.obtenerProductoPorId(id).subscribe({
      next: (p) => {
        this.producto.set(p);
        this.cargando.set(false);
      },
      error: (err) => {
        this.error.set(err.status === 404 ? 'Producto no encontrado.' : 'No se pudo cargar el producto.');
        this.cargando.set(false);
      },
    });
  }

  cambiarCantidad(delta: number) {
    const max = this.producto()?.stock ?? 1;
    this.cantidad.update((c) => Math.min(max, Math.max(1, c + delta)));
  }

  agregar() {
    const p = this.producto();
    if (!p) return;
    const ok = this.carrito.agregar(p, this.cantidad());
    this.toast.add(
      ok
        ? { severity: 'success', summary: 'Producto agregado al carrito', life: 2500 }
        : { severity: 'warn', summary: 'Stock máximo alcanzado', detail: `Solo hay ${p.stock} unidades.`, life: 3000 }
    );
  }
}