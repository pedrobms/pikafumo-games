import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormArray, ReactiveFormsModule, Validators } from '@angular/forms';
import { AdminService } from '../../core/services/admin.service';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-admin-eventos',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSnackBarModule
  ],
  templateUrl: './admin-eventos.component.html'
})
export class AdminEventosComponent {
  private fb = inject(FormBuilder);
  private adminService = inject(AdminService);
  private snackBar = inject(MatSnackBar);

  eventForm = this.fb.group({
    titulo: ['', Validators.required],
    descricao: [''],
    dataExpiracao: [new Date(), Validators.required],
    opcoes: this.fb.array([])
  });

  // Getter para facilitar acesso no HTML
  get opcoes() {
    return this.eventForm.get('opcoes') as FormArray;
  }

  // Inicializa com 2 opções por padrão
  constructor() {
    this.addOpcao();
    this.addOpcao();
  }

  addOpcao() {
    const opcaoForm = this.fb.group({
      descricao: ['', Validators.required],
      oddInicial: [2.0, [Validators.required, Validators.min(1.01)]]
    });
    this.opcoes.push(opcaoForm);
  }

  removeOpcao(index: number) {
    this.opcoes.removeAt(index);
  }

  onSubmit() {
    if (this.eventForm.valid) {
      this.adminService.criarEvento(this.eventForm.value).subscribe({
        next: () => {
          this.snackBar.open('Evento criado com sucesso!', 'OK', { duration: 3000 });
          this.eventForm.reset();
          this.opcoes.clear();
          this.addOpcao();
          this.addOpcao();
        },
        error: (err) => {
          this.snackBar.open('Erro ao criar evento.', 'Fechar');
          console.error(err);
        }
      });
    }
  }
}
