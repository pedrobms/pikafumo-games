import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import {AuthService} from '../../core/services/auth.service';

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
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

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

  logout() {
    this.authService.logout();
  }
}
