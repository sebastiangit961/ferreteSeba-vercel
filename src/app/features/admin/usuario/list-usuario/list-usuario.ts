import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { MessageService } from 'primeng/api';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { Usuario, UsuarioService } from '../../../../core/services/usuario.service';

@Component({
  selector: 'app-lista-usuarios',
  imports: [DatePipe, FormsModule, IconFieldModule, InputIconModule, InputTextModule, TableModule, TagModule],
  templateUrl: './list-usuario.html',
})
export class ListaUsuarios implements OnInit {
  private usuarioService = inject(UsuarioService);
  private route = inject(ActivatedRoute);
  private toast = inject(MessageService);

  protected usuarios = signal<Usuario[]>([]);
  protected cargando = signal(true);
  protected filtro = signal('');
  protected filtrados = computed(() => {
    const f = this.filtro().trim().toLowerCase();
    return f
      ? this.usuarios().filter((u) => u.name.toLowerCase().includes(f) || u.email.toLowerCase().includes(f))
      : this.usuarios();
  });

  ngOnInit() {
    this.filtro.set(this.route.snapshot.queryParamMap.get('search') ?? '');
    this.usuarioService.obtenerUsuarios().subscribe({
      next: (data) => {
        this.usuarios.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los usuarios.' });
        this.cargando.set(false);
      },
    });
  }
}