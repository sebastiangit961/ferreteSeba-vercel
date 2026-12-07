import { Component, computed, input, output, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { Producto } from '../../../core/models/producto.model';

@Component({
  selector: 'app-producto-card',
  imports: [RouterLink, ButtonModule, CurrencyPipe],
  templateUrl: './producto-card.html',
})
export class ProductoCard {
  producto = input.required<Producto>();
  agregar = output<Producto>();

  protected imagenFallida = signal(false);
  protected sinStock = computed(() => (this.producto().stock ?? 0) <= 0);
}