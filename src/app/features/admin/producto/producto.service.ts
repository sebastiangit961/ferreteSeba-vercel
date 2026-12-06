import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Producto } from '../../../core/models/producto.model';
import { environment } from '../../../../enviroments/environments';

export interface FiltrosProducto {
  search?: string | null;
  categoria_id?: number | null;
  marca_id?: number | null;
  precio_min?: number | null;
  precio_max?: number | null;
  orden?: string | null;
  estado?: string | null;
}

@Injectable({ providedIn: 'root' })
export class ProductosService {
  private httpClient = inject(HttpClient);
  private apiURL = `${environment.apiURL}productos`;

  private _producto_editar = signal<Producto | null>(null);
  productoEditar = this._producto_editar.asReadonly();

  setProductoEditar(producto: Producto | null) {
    this._producto_editar.set(producto);
  }

  obtenerProducto(filtros: FiltrosProducto = {}) {
    let params = new HttpParams();
    Object.entries(filtros).forEach(([k, v]) => {
      if (v !== null && v !== undefined && v !== '') params = params.set(k, String(v));
    });
    return this.httpClient.get<Producto[]>(this.apiURL, { params });
  }

  obtenerProductoPorId(id: number) {
    return this.httpClient.get<Producto>(`${this.apiURL}/${id}`);
  }

  guardarProducto(producto: Producto) {
    return this.httpClient.post<any>(this.apiURL, producto);
  }

  actualizarProducto(producto: Producto, id_producto: number) {
    return this.httpClient.put<any>(`${this.apiURL}/${id_producto}`, producto);
  }

  eliminarProducto(id_producto: number) {
    return this.httpClient.delete<any>(`${this.apiURL}/${id_producto}`);
  }
}