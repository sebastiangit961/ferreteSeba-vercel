import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../enviroments/environments';
import { EstadoPedido, NuevoPedido, Pedido } from '../models/pedido.model';

@Injectable({ providedIn: 'root' })
export class PedidoService {
  private httpClient = inject(HttpClient);
  private apiURL = `${environment.apiURL}`;

  crearPedido(pedido: NuevoPedido) {
    return this.httpClient.post<{ message: string; instrucciones: string | null; data: Pedido }>(
      `${this.apiURL}pedidos`, pedido
    );
  }

  misPedidos() {
    return this.httpClient.get<Pedido[]>(`${this.apiURL}mis-pedidos`);
  }

  obtenerPedido(id: number) {
    return this.httpClient.get<Pedido>(`${this.apiURL}pedidos/${id}`);
  }

  obtenerTodos(filtros: { estado?: string | null; search?: string | null } = {}) {
    let params = new HttpParams();
    if (filtros.estado) params = params.set('estado', filtros.estado);
    if (filtros.search) params = params.set('search', filtros.search);
    return this.httpClient.get<Pedido[]>(`${this.apiURL}pedidos`, { params });
  }

  actualizarEstado(id: number, estado: EstadoPedido, reintegrar_stock?: boolean) {
    return this.httpClient.put<any>(`${this.apiURL}pedidos/${id}/estado`, { estado, reintegrar_stock });
  }
}