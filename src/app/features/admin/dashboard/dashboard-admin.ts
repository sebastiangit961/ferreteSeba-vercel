import { Component, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { catchError, debounceTime, distinctUntilChanged, of, switchMap } from 'rxjs';
import { CardModule } from 'primeng/card';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { SkeletonModule } from 'primeng/skeleton';
import { DashboardService, ResultadoBusqueda, ResumenDashboard } from '../../../core/services/dashboard.service';
import { ProductosService } from '../producto/producto.service';

@Component({
    selector: 'app-dashboard-admin',
    imports: [
        RouterLink, ReactiveFormsModule, CardModule, SkeletonModule,
        IconFieldModule, InputIconModule, InputTextModule,
    ],
    templateUrl: './dashboard-admin.html',
    styles: ``,
})
export class DashboardAdmin implements OnInit {
    private dashboardService = inject(DashboardService);
    private productosService = inject(ProductosService);
    private router = inject(Router);

    protected resumen = signal<ResumenDashboard | null>(null);
    protected cargando = signal(true);
    protected error = signal(false);

    protected busqueda = new FormControl('', { nonNullable: true });
    protected resultados = signal<ResultadoBusqueda | null>(null);

    constructor() {
        this.busqueda.valueChanges.pipe(
            debounceTime(350),
            distinctUntilChanged(),
            switchMap((q) =>
                q.trim() ? this.dashboardService.buscar(q.trim()).pipe(catchError(() => of(null))) : of(null)
            ),
            takeUntilDestroyed()
        ).subscribe((r) => this.resultados.set(r));
    }

    ngOnInit() {
        this.dashboardService.obtenerResumen().subscribe({
            next: (d) => {
                this.resumen.set(d);
                this.cargando.set(false);
            },
            error: () => {
                this.error.set(true);
                this.cargando.set(false);
            },
        });
    }

    irAProducto(id: number) {
        this.productosService.obtenerProductoPorId(id).subscribe((p) => {
            this.productosService.setProductoEditar(p);
            this.router.navigate(['/admin/form-producto']);
        });
    }
}