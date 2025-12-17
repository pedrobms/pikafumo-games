import { Component, Inject, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bet-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, FormsModule],
  template: `
    <h2 mat-dialog-title>Apostar em: {{ data.opcaoNome }}</h2>
    <mat-dialog-content>
      <p class="text-gray-600 mb-2">Evento: {{ data.eventoNome }}</p>
      <p class="font-bold text-indigo-600 mb-4">Odd: {{ data.odd }}x</p>

      <mat-form-field appearance="fill" class="w-full">
        <mat-label>Valor da Aposta (Pontos)</mat-label>
        <input matInput type="number" [(ngModel)]="valor" min="1" cdkFocusInitial>
      </mat-form-field>

      <div class="bg-gray-100 p-3 rounded text-sm" *ngIf="valor > 0">
        Retorno potencial: <strong>{{ (valor * data.odd).toFixed(0) }}</strong> pontos
      </div>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button (click)="onNoClick()">Cancelar</button>
      <button mat-raised-button color="primary" [mat-dialog-close]="valor" [disabled]="!valor || valor <= 0">
        CONFIRMAR
      </button>
    </mat-dialog-actions>
  `
})
export class BetDialogComponent {
  readonly dialogRef = inject(MatDialogRef<BetDialogComponent>);
  valor: number = 0;

  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {}

  onNoClick(): void {
    this.dialogRef.close();
  }
}
