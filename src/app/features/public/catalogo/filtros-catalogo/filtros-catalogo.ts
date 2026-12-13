import { Component, computed, inject, input, output } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { SelectModule } from 'primeng/select';
import { InputNumberModule } from 'primeng/inputnumber';
import { ButtonModule } from 'primeng/button';
import { Categoria } from '../../../../core/models/categoria.model';
import { Marcas } from '../../../../core/models/marca.model';
import { FiltrosProducto } from '../../../admin/producto/producto.service';

@Component({
  selector: 'app-filtros-catalogo',
  imports: [ReactiveFormsModule, InputTextModule, IconFieldModule, InputIconModule, SelectModule, InputNumberModule, ButtonModule],
  templateUrl: './filtros-catalogo.html',
})
export class FiltrosCatalogo {
  private fb = inject(FormBuilder);

  categorias = input<Categoria[]>([]);
  marcas = input<Marcas[]>([]);
  filtrosChange = output<FiltrosProducto>();

  protected ordenes = [
    { label: 'Precio: menor a mayor', value: 'precio_asc' },
    { label: 'Precio: mayor a menor', value: 'precio_desc' },
    { label: 'Nombre: A a Z', value: 'nombre_asc' },
    { label: 'Nombre: Z a A', value: 'nombre_desc' },
  ];

  form = this.fb.group({
    search: [''],
    categoria_id: [null as number | null],
    subcategoria_id: [null as number | null],
    marca_id: [null as number | null],
    precio_min: [null as number | null],
    precio_max: [null as number | null],
    orden: [null as string | null],
  });

  private categoriaSel = toSignal(this.form.controls.categoria_id.valueChanges, { initialValue: null as number | null });

  protected padres = computed(() => this.categorias().filter((c) => !c.parent_id));
  protected subcategorias = computed(() => {
    const id = this.categoriaSel();
    return id ? this.categorias().filter((c) => c.parent_id === id) : [];
  });

  constructor() {
    this.form.controls.categoria_id.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.form.controls.subcategoria_id.setValue(null, { emitEvent: false }));

    this.form.valueChanges.pipe(debounceTime(350), takeUntilDestroyed()).subscribe(() => this.emitir());
  }

  private emitir() {
    const v = this.form.getRawValue();
    this.filtrosChange.emit({
      search: v.search?.trim() || null,
      categoria_id: v.subcategoria_id ?? v.categoria_id,
      marca_id: v.marca_id,
      precio_min: v.precio_min,
      precio_max: v.precio_max,
      orden: v.orden,
    });
  }

  resetear() {
    this.form.reset();
  }
}