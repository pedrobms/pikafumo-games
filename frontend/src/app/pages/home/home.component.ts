import {Component, inject} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {Router, RouterLink} from '@angular/router';
import {AuthService} from '../../core/services/auth.service';
import {MatDialog} from '@angular/material/dialog';
import {MatSnackBar} from '@angular/material/snack-bar';
import {BettingService} from '../../core/services/betting.service';
import {BetDialogComponent} from '../../shared/components/bet-dialog/bet-dialog.component';

interface Game {
  id: string;
  name: string;
  description: string;
  image: string;
  route: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, RouterLink],
  templateUrl: './home.component.html'
})
export class HomeComponent {
  private authService = inject(AuthService);
  private bettingService = inject(BettingService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  eventos: any[] = [];

  games: Game[] = [
    {
      id: 'dino',
      name: 'Dino Run',
      description: 'Corra e pule dos cactos neste clássico viciante!',
      image: 'assets/games/dino-preview.png',
      route: '/game/dino'
    },
    {
      id: 'flappy',
      name: 'Flappy Clone',
      description: 'Desvie dos canos e bata suas asas.',
      image: 'assets/games/flappy-preview.png',
      route: '/game/flappy'
    }
  ];

  ngOnInit() {
    this.carregarApostas();
  }

  carregarApostas() {
    this.bettingService.getEventosAbertos().subscribe(data => this.eventos = data);
  }

  abrirAposta(evento: any, opcao: any) {
    const dialogRef = this.dialog.open(BetDialogComponent, {
      width: '350px',
      data: { eventoNome: evento.titulo, opcaoNome: opcao.descricao, odd: opcao.odd }
    });

    dialogRef.afterClosed().subscribe(valor => {
      if (valor) {
        this.bettingService.fazerAposta(opcao.id, valor).subscribe({
          next: () => this.snackBar.open('Aposta realizada!', 'OK', { duration: 2000 }),
          error: (err) => this.snackBar.open(err.error || 'Erro ao apostar', 'Fechar')
        });
      }
    });
  }

  logout() {
    this.authService.logout();
  }
}
