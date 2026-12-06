import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Marcas } from '../../../core/models/marca.model';
import { environment } from '../../../../enviroments/environments';

@Injectable({ providedIn: 'root' })
export class MarcasService {
  private httpClient = inject(HttpClient);
  private apiURL = `${environment.apiURL}marcas`;

  private _marca_editar = signal<Marcas | null>(null);
  marcaEditar = this._marca_editar.asReadonly();

  setMarcaEditar(marca: Marcas | null) {
    this._marca_editar.set(marca);
  }

  obtenerMarcas() {
    return this.httpClient.get<any>(this.apiURL);
  }

  guardarMarca(marca: Marcas) {
    return this.httpClient.post<any>(this.apiURL, marca);
  }

  actualizarMarca(marca: Marcas, id_marca: number) {
    return this.httpClient.put<any>(`${this.apiURL}/${id_marca}`, marca);
  }

  eliminarMarca(id_marca: number) {
    return this.httpClient.delete<any>(`${this.apiURL}/${id_marca}`);
  }
}