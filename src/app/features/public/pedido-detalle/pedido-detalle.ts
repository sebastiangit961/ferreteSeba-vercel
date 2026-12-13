import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { SkeletonModule } from 'primeng/skeleton';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { Pedido } from '../../../core/models/pedido.model';
import { PedidoService } from '../../../core/services/pedido.service';
import { AuthService } from '../../../core/auth/auth.service';
import { Estado } from '../../../shared/components/estado-pedido';

@Component({
  selector: 'app-pedido-detalle',
  imports: [RouterLink, CurrencyPipe, DatePipe, ButtonModule, SkeletonModule, TableModule, TagModule],
  templateUrl: './pedido-detalle.html',
})
export class PedidoDetalle implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private auth = inject(AuthService);
  private pedidoService = inject(PedidoService);

  protected pedido = signal<Pedido | null>(null);
  protected cargando = signal(true);
  protected error = signal<string | null>(null);
  protected severidad = Estado;

  protected instrucciones = computed(() => {
    const p = this.pedido();
    if (!p || p.estado_pago !== 'Pendiente de pago') return null;
    return p.metodo_pago === 'Transferencia'
      ? 'Transferí el total a la cuenta CBU 0000000000000000000000 (alias ferreteseba.pagos) e informá el número de pedido.'
      : 'Abonás en efectivo al recibir el pedido o al retirarlo en el local.';
  });

  ngOnInit() {
    if (!this.auth.estaLogueado()) {
      this.router.navigate(['/login']);
      return;
    }
    this.route.paramMap.subscribe((params) => this.cargar(Number(params.get('id'))));
  }

  private cargar(id: number) {
    this.cargando.set(true);
    this.error.set(null);
    this.pedidoService.obtenerPedido(id).subscribe({
      next: (p) => {
        this.pedido.set(p);
        this.cargando.set(false);
      },
      error: (err) => {
        this.error.set(err.status === 404 ? 'Pedido no encontrado.' : err.status === 403 ? 'No tenés acceso a este pedido.' : 'No se pudo cargar el pedido.');
        this.cargando.set(false);
      },
    });
  }
}