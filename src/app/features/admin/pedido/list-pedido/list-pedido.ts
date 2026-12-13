import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { DialogModule } from 'primeng/dialog';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { EstadoPedido, Pedido } from '../../../../core/models/pedido.model';
import { PedidoService } from '../../../../core/services/pedido.service';
import { Estado } from '../../../../shared/components/estado-pedido';
import { ActivatedRoute } from '@angular/router';

const TRANSICIONES: Record<EstadoPedido, EstadoPedido[]> = {
  Pendiente: ['Procesando', 'Cancelado'],
  Procesando: ['Enviado', 'Cancelado'],
  Enviado: ['Entregado'],
  Entregado: [],
  Cancelado: [],
};

@Component({
  selector: 'app-lista-pedidos',
  imports: [
    CurrencyPipe, DatePipe, FormsModule, ReactiveFormsModule, ButtonModule, CheckboxModule, DialogModule,
    IconFieldModule, InputIconModule, InputTextModule, SelectModule, TableModule, TagModule,
  ],
  templateUrl: './list-pedido.html',
})
export class ListaPedidos implements OnInit {
  private fb = inject(FormBuilder);
  private pedidoService = inject(PedidoService);
  private toast = inject(MessageService);

  private route = inject(ActivatedRoute);
  protected pedidos = signal<Pedido[]>([]);
  protected cargando = signal(true);
  protected estados = ['Pendiente', 'Procesando', 'Enviado', 'Entregado', 'Cancelado'];
  protected severidad = Estado;

  protected detalleVisible = signal(false);
  protected seleccionado = signal<Pedido | null>(null);
  protected nuevoEstado = signal<EstadoPedido | null>(null);
  protected reintegrar = signal(true);
  protected guardando = signal(false);
  protected opcionesEstado = computed(() => {
    const p = this.seleccionado();
    return p ? TRANSICIONES[p.estado] : [];
  });

  filtros = this.fb.group({
    search: [''],
    estado: [null as string | null],
  });

  constructor() {
    this.filtros.valueChanges.pipe(debounceTime(350), takeUntilDestroyed()).subscribe(() => this.cargar());
  }

  ngOnInit() {
    const q = this.route.snapshot.queryParamMap;
    this.filtros.patchValue(
      { estado: q.get('estado'), search: q.get('search') ?? '' },
      { emitEvent: false }
    );
    this.cargar();
  }

  cargar() {
    const v = this.filtros.getRawValue();
    this.cargando.set(true);
    this.pedidoService.obtenerTodos({ estado: v.estado, search: v.search?.trim() }).subscribe({
      next: (data) => {
        this.pedidos.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los pedidos.' });
        this.cargando.set(false);
      },
    });
  }

  limpiar() {
    this.filtros.reset({ search: '', estado: null });
  }

  verDetalle(p: Pedido) {
    this.pedidoService.obtenerPedido(p.id).subscribe({
      next: (completo) => {
        this.seleccionado.set(completo);
        this.nuevoEstado.set(null);
        this.reintegrar.set(true);
        this.detalleVisible.set(true);
      },
      error: () => this.toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudo cargar el pedido.' }),
    });
  }

  guardarEstado() {
    const p = this.seleccionado();
    const estado = this.nuevoEstado();
    if (!p || !estado) return;

    this.guardando.set(true);
    this.pedidoService
      .actualizarEstado(p.id, estado, estado === 'Cancelado' ? this.reintegrar() : undefined)
      .subscribe({
        next: (res) => {
          this.toast.add({ severity: 'success', summary: res.message });
          this.guardando.set(false);
          this.detalleVisible.set(false);
          this.cargar();
        },
        error: (err) => {
          this.guardando.set(false);
          this.toast.add({
            severity: 'error',
            summary: 'Error al actualizar',
            detail: err.error?.message ?? 'Ocurrió un error inesperado.',
          });
        },
      });
  }
}