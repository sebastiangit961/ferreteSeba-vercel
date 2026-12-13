import { Component, inject, OnInit, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TextareaModule } from 'primeng/textarea';
import { CarritoService } from '../../../core/services/carrito.service';
import { AuthService } from '../../../core/auth/auth.service';
import { PedidoService } from '../../../core/services/pedido.service';
import { MetodoPago } from '../../../core/models/pedido.model';
import { CheckboxModule } from 'primeng/checkbox';

@Component({
    selector: 'app-checkout',
    imports: [ReactiveFormsModule, RouterLink, CurrencyPipe, ButtonModule, InputTextModule, SelectModule, TextareaModule, CheckboxModule],
    templateUrl: './checkout.html',
})
export class Checkout implements OnInit {
    private fb = inject(FormBuilder);
    private router = inject(Router);
    private auth = inject(AuthService);
    private toast = inject(MessageService);
    private pedidoService = inject(PedidoService);
    protected carrito = inject(CarritoService);

    protected enviando = signal(false);
    protected metodos = ['Tarjeta', 'Transferencia', 'Efectivo'];

    form = this.fb.group({
        direccion_envio: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(255)]],
        metodo_pago: ['Tarjeta', Validators.required],
        numero_tarjeta: ['', [Validators.required, Validators.minLength(12)]],
        vencimiento: ['', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/\d{2}$/)]],
        cvv: ['', [Validators.required, Validators.pattern(/^\d{3,4}$/)]],
        guardar_direccion: [false],
    });

    protected metodo = toSignal(this.form.controls.metodo_pago.valueChanges, { initialValue: 'Tarjeta' });

    constructor() {
        this.form.controls.metodo_pago.valueChanges.pipe(takeUntilDestroyed()).subscribe((m) => {
            const tarjeta = m === 'Tarjeta';
            for (const c of [this.form.controls.numero_tarjeta, this.form.controls.vencimiento, this.form.controls.cvv]) {
                tarjeta ? c.enable() : c.disable();
            }
        });
    }

    ngOnInit() {
        if (!this.auth.estaLogueado()) {
            this.toast.add({ severity: 'info', summary: 'Iniciá sesión para continuar con la compra', life: 4000 });
            this.router.navigate(['/login']);
            return;
        }
        if (this.carrito.items().length === 0) {
            this.router.navigate(['/carrito']);
            return;
        }

        const guardada = this.auth.direccionPredeterminada();
        if (guardada) {
            this.form.patchValue({ direccion_envio: guardada });
        } else {
            this.form.patchValue({ guardar_direccion: true });
        }
    }

    confirmar() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }

        const v = this.form.getRawValue();
        this.enviando.set(true);

        this.pedidoService.crearPedido({
            direccion_envio: v.direccion_envio!,
            metodo_pago: v.metodo_pago as MetodoPago,
            numero_tarjeta: v.metodo_pago === 'Tarjeta' ? v.numero_tarjeta!.replace(/\s/g, '') : null,
            items: this.carrito.items().map((i) => ({ producto_id: i.producto.id!, cantidad: i.cantidad })),
        }).pipe(finalize(() => this.enviando.set(false))).subscribe({
            next: (res) => {
                if (v.guardar_direccion && v.direccion_envio !== this.auth.direccionPredeterminada()) {
                    this.auth.guardarDireccion(v.direccion_envio!).subscribe({ error: () => { } });
                }
                this.carrito.vaciar();
                this.toast.add({ severity: 'success', summary: res.message, life: 4000 });
                this.router.navigate(['/mis-pedidos', res.data.id]);
            },
            error: (err) => {
                this.toast.add({
                    severity: 'error',
                    summary: 'No se pudo confirmar el pedido',
                    detail: err.error?.message ?? 'Ocurrió un error inesperado.',
                    life: 6000,
                });
            },
        });
    }
}