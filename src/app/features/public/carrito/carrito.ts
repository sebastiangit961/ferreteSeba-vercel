import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConfirmationService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { CarritoService } from '../../../core/services/carrito.service';

@Component({
  selector: 'app-carrito',
  imports: [RouterLink, CurrencyPipe, ButtonModule, TableModule],
  templateUrl: './carrito.html',
})
export class Carrito {
  protected carrito = inject(CarritoService);
  private confirmationService = inject(ConfirmationService);

  vaciar() {
    this.confirmationService.confirm({
      message: '¿Querés vaciar el carrito?',
      header: 'Confirmación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => this.carrito.vaciar(),
    });
  }
}