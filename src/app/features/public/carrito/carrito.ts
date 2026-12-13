import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { CarritoService } from '../../../core/services/carrito.service';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-carrito',
  imports: [RouterLink, CurrencyPipe, ButtonModule, TableModule],
  templateUrl: './carrito.html',
})
export class Carrito {
  protected carrito = inject(CarritoService);
  private auth = inject(AuthService);
  private router = inject(Router);
  private toast = inject(MessageService);
  private confirmationService = inject(ConfirmationService);

  vaciar() {
    this.confirmationService.confirm({
      message: '¿Querés vaciar el carrito?',
      header: 'Confirmación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => this.carrito.vaciar(),
    });
  }

  continuar() {
    if (!this.auth.estaLogueado()) {
      this.toast.add({ severity: 'info', summary: 'Iniciá sesión para continuar con la compra', life: 4000 });
      this.router.navigate(['/login']);
      return;
    }
    this.router.navigate(['/checkout']);
  }
}