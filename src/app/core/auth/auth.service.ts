import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../enviroments/environments';
import { finalize, tap } from 'rxjs';

type Role = 'Administrador' | 'Cliente';

export interface LoginResponse {
  message: string;
  access_token: string;
  token_type: string;
  user: { id: number; email: string; name: string };
  role: Role;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private httpClient = inject(HttpClient);
  private apiURL = `${environment.apiURL}`;

  private _role = signal<Role | null>(localStorage.getItem('role') as Role | null);
  role = this._role.asReadonly();
  estaLogueado = computed(() => this._role() !== null);
  esAdmin = computed(() => this._role() === 'Administrador');

  register(name: string, email: string, password: string) {
    return this.httpClient.post<LoginResponse>(`${this.apiURL}register`, { name, email, password }).pipe(
      tap((response) => {
        localStorage.setItem('access_token', response.access_token);
        localStorage.setItem('user_data', JSON.stringify(response.user));
        localStorage.setItem('role', response.role);
        this._role.set(response.role);
      })
    );
  }

  direccionPredeterminada(): string {
    try {
      return JSON.parse(localStorage.getItem('user_data') ?? '{}').direccion_envio ?? '';
    } catch {
      return '';
    }
  }

  guardarDireccion(direccion: string) {
    return this.httpClient
      .put<{ message: string; user: any }>(`${this.apiURL}perfil/direccion`, { direccion_envio: direccion })
      .pipe(tap((res) => localStorage.setItem('user_data', JSON.stringify(res.user))));
  }

  login(email: string, password: string) {
    return this.httpClient.post<LoginResponse>(`${this.apiURL}login`, { email, password }).pipe(
      tap((response) => {
        localStorage.setItem('access_token', response.access_token);
        localStorage.setItem('user_data', JSON.stringify(response.user));
        localStorage.setItem('role', response.role);
        this._role.set(response.role);
      })
    );
  }

  logout() {
    return this.httpClient.post<any>(`${this.apiURL}logout`, {}).pipe(
      finalize(() => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('user_data');
        localStorage.removeItem('role');
        this._role.set(null);
      })
    );
  }
}