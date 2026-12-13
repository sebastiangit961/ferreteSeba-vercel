import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../.././enviroments/environments';

export interface Usuario {
  id: number;
  name: string;
  email: string;
  rol: string | null;
  created_at: string;
}

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private httpClient = inject(HttpClient);

  obtenerUsuarios() {
    return this.httpClient.get<Usuario[]>(`${environment.apiURL}usuarios`);
  }
}