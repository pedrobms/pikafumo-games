import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { BetDialogComponent } from '../../shared/components/bet-dialog/bet-dialog.component';
import {BettingService} from '../../core/services/betting.service';

@Component({
  selector: 'app-betting-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatChipsModule, MatSnackBarModule],
  templateUrl: './betting-list.component.html',
})
export class BettingListComponent implements OnInit {
  private bettingService = inject(BettingService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  eventos: any[] = [];

  ngOnInit() {
    this.carregarEventos();
  }

  carregarEventos() {
    this.bettingService.getEventosAbertos().subscribe(data => {
      this.eventos = data;
    });
  }

  abrirAposta(evento: any, opcao: any) {
    const dialogRef = this.dialog.open(BetDialogComponent, {
      width: '350px',
      data: { eventoNome: evento.titulo, opcaoNome: opcao.descricao, odd: opcao.odd }
    });

    dialogRef.afterClosed().subscribe(valorAposta => {
      if (valorAposta) {
        this.confirmarAposta(opcao.id, valorAposta);
      }
    });
  }

  confirmarAposta(opcaoId: number, valor: number) {
    this.bettingService.fazerAposta(opcaoId, valor).subscribe({
      next: () => {
        this.snackBar.open('Aposta realizada com sucesso! Boa sorte.', 'OK', { duration: 3000 });
      },
      error: (err) => {
        this.snackBar.open(err.error || 'Erro ao apostar. Verifique seu saldo.', 'Fechar', { duration: 3000 });
      }
    });
  }
}
