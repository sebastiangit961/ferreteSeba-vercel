import { Component, inject, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { MenuModule } from 'primeng/menu';
import { BadgeModule } from 'primeng/badge';
import { RippleModule } from 'primeng/ripple';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [MenuModule, BadgeModule, RippleModule, AvatarModule, ButtonModule, RouterModule],
  templateUrl: './sidebar.html',
  styles: ``
})
export class Sidebar implements OnInit {
  private auth = inject(AuthService);
  private router = inject(Router);

  menuItems: MenuItem[] = [];

  ngOnInit(): void {
    this.menuItems = [
      { label: 'Dashboard', icon: 'pi pi-home', routerLink: '/admin/dashboard' },
      { label: 'Categorías', icon: 'pi pi-sitemap', routerLink: '/admin/lista-categorias' },
      { label: 'Productos', icon: 'pi pi-box', routerLink: '/admin/lista-productos' },
      { label: 'Marcas', icon: 'pi pi-tags', routerLink: '/admin/lista-marcas' },
      { label: 'Pedidos', icon: 'pi pi-shopping-bag', routerLink: '/admin/lista-pedidos' },
      { label: 'Usuarios', icon: 'pi pi-users', routerLink: '/admin/lista-usuarios' },
      { label: 'Ver tienda', icon: 'pi pi-shop', routerLink: '/catalogo' },

    ];
  }

  cerrarSesion() {
    this.auth.logout().subscribe({
      complete: () => this.router.navigate(['/login']),
      error: () => this.router.navigate(['/login']),
    });
  }
}