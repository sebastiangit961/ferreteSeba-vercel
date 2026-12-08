import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { CategoriasService } from '../categorias.service';
import { Categoria } from '../../../../core/models/categoria.model';

@Component({
  selector: 'app-form-categoria',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, Button, InputTextModule, RouterLink, SelectModule],
  templateUrl: './form-categoria.html',
  styles: ``
})
export class FormCategoria implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private categoriasService = inject(CategoriasService);
  private toastService = inject(MessageService);

  protected categoriasPadre = signal<Categoria[]>([]);
  isEditMode = false;
  showDebug = false;

  formCategoria = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
    parent_id: [null as number | null]
  });

  ngOnInit() {
    this.obtenerCategoriasPadre();

    const editar = this.categoriasService.categoria_editar();
    if (editar) {
      this.isEditMode = true;
      this.formCategoria.patchValue({ nombre: editar.nombre, parent_id: editar.parent_id ?? null });
    } else {
      this.formCategoria.reset();
    }
  }

  obtenerCategoriasPadre() {
    this.categoriasService.obtenerCategoriasParaParents().subscribe({
      next: (data) => this.categoriasPadre.set(data),
      error: () => this.toastService.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar las categorías padre.' })
    });
  }

  guardarCategoria() {
    if (this.formCategoria.invalid) {
      this.formCategoria.markAllAsTouched();
      return;
    }

    const categoria: Categoria = {
      nombre: this.formCategoria.value.nombre!,
      parent_id: this.formCategoria.value.parent_id ? Number(this.formCategoria.value.parent_id) : null
    };

    const editar = this.categoriasService.categoria_editar();
    const peticion = editar
      ? this.categoriasService.actualizarCategoria(categoria, editar.id!)
      : this.categoriasService.guardarCategoria(categoria);

    peticion.subscribe({
      next: (data) => {
        this.toastService.add({ severity: 'success', summary: data.message });
        this.finalizarGuardado();
      },
      error: (err) => this.toastService.add({
        severity: 'error',
        summary: 'Error al guardar',
        detail: err.error?.message ?? 'Ocurrió un error inesperado.'
      })
    });
  }

  finalizarGuardado() {
    this.formCategoria.reset();
    this.router.navigate(['/admin/lista-categorias']);
  }
}