import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import {AuthService} from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule,
    RouterLink
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  registerForm = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    senha: ['', [Validators.required, Validators.minLength(6)]]
  });

  onSubmit() {
    if (this.registerForm.valid) {
      const { nome, email, senha } = this.registerForm.value;

      this.authService.register({
        nome: nome!,
        email: email!,
        senha: senha!
      }).subscribe({
        next: () => {
          this.snackBar.open('Conta criada com sucesso! Faça login.', 'OK', {
            duration: 4000,
            panelClass: ['bg-green-600', 'text-white'] // Estilo opcional se quiser customizar
          });
          this.router.navigate(['/login']);
        },
        error: (err) => {
          const msg = err.error || 'Erro ao criar conta. Tente outro email.';
          this.snackBar.open(msg, 'Fechar', { duration: 4000 });
        }
      });
    }
  }
}
