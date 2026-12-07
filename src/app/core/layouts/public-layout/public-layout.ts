import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CarritoService } from '../../services/carrito.service';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-public-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './public-layout.html',
})
export class PublicLayout {
  protected carrito = inject(CarritoService);
  protected auth = inject(AuthService);
  private router = inject(Router);

  cerrarSesion() {
    this.auth.logout().subscribe({
      complete: () => this.router.navigate(['/catalogo']),
      error: () => this.router.navigate(['/catalogo']),
    });
  }
}