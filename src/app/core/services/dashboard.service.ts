import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../enviroments/environments';

export interface ResumenDashboard {
    pedidos_pendientes: number;
    productos_agotados: number;
    usuarios_nuevos_semana: number;
    total_categorias: number;
    total_marcas: number;
    total_productos: number;
    umbral_stock_bajo: number;
    stock_bajo: { id: number; nombre: string; stock: number }[];
}

export interface ResultadoBusqueda {
    pedidos: { id: number; estado: string; total_pedido: number; user?: { name: string; email: string } }[];
    productos: { id: number; nombre: string; stock: number }[];
    clientes: { id: number; name: string; email: string }[];
}

@Injectable({ providedIn: 'root' })
export class DashboardService {
    private httpClient = inject(HttpClient);
    private apiURL = `${environment.apiURL}dashboard`;

    obtenerResumen() {
        return this.httpClient.get<ResumenDashboard>(`${this.apiURL}/resumen`);
    }

    buscar(q: string) {
        return this.httpClient.get<ResultadoBusqueda>(`${this.apiURL}/buscar`, { params: new HttpParams().set('q', q) });
    }
}