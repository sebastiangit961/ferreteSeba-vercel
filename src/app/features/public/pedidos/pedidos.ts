import { Component, inject, OnInit, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { SkeletonModule } from 'primeng/skeleton';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { Pedido } from '../../../core/models/pedido.model';
import { PedidoService } from '../../../core/services/pedido.service';
import { AuthService } from '../../../core/auth/auth.service';
import { Estado } from '../../../shared/components/estado-pedido';

@Component({
  selector: 'app-mis-pedidos',
  imports: [RouterLink, CurrencyPipe, DatePipe, ButtonModule, SkeletonModule, TableModule, TagModule],
  templateUrl: './pedidos.html',
})
export class MisPedidos implements OnInit {
  private pedidoService = inject(PedidoService);
  private auth = inject(AuthService);
  private router = inject(Router);

  protected pedidos = signal<Pedido[]>([]);
  protected cargando = signal(true);
  protected error = signal(false);
  protected severidad = Estado;

  ngOnInit() {
    if (!this.auth.estaLogueado()) {
      this.router.navigate(['/login']);
      return;
    }
    this.cargar();
  }

  cargar() {
    this.cargando.set(true);
    this.error.set(false);
    this.pedidoService.misPedidos().subscribe({
      next: (data) => {
        this.pedidos.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set(true);
        this.cargando.set(false);
      },
    });
  }
}