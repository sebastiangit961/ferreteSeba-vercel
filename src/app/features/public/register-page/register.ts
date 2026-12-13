import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { AuthService } from '../../../core/auth/auth.service';

function passwordsIguales(group: AbstractControl): ValidationErrors | null {
  const p = group.get('password')?.value;
  const c = group.get('confirmar')?.value;
  return p === c ? null : { noCoinciden: true };
}

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink, InputTextModule, PasswordModule, ButtonModule, CardModule],
  templateUrl: './register.html',
})
export class Register {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private toast = inject(MessageService);
  private router = inject(Router);

  protected isLoading = signal(false);

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(255)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirmar: ['', Validators.required],
  }, { validators: passwordsIguales });

  registrar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toast.add({ severity: 'warn', summary: 'Revisa los campos del formulario', life: 5000 });
      return;
    }

    const v = this.form.getRawValue();
    this.isLoading.set(true);

    this.authService.register(v.name!, v.email!, v.password!).pipe(
      finalize(() => this.isLoading.set(false))
    ).subscribe({
      next: (res) => {
        this.toast.add({ severity: 'success', summary: res.message, life: 4000 });
        this.router.navigate(['/catalogo']);
      },
      error: (err: HttpErrorResponse) => {
        const primero = err.status === 422 && err.error?.errors
          ? (Object.values(err.error.errors)[0] as string[])[0]
          : null;
        this.toast.add({
          severity: err.status === 422 ? 'warn' : 'error',
          summary: primero ?? 'Error inesperado, intenta de nuevo',
          life: 6000,
        });
      },
    });
  }
}