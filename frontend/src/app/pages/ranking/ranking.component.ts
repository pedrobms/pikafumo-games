import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService, RankingItem } from '../../core/services/user.service';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-ranking',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatCardModule, MatIconModule],
  templateUrl: './ranking.component.html'
})
export class RankingComponent implements OnInit {
  private userService = inject(UserService);

  ranking: RankingItem[] = [];
  displayedColumns: string[] = ['posicao', 'nome', 'skin', 'pontos'];

  ngOnInit() {
    this.userService.getRanking().subscribe(data => this.ranking = data);
  }

  // Helper para definir cor do troféu
  getTrophyColor(index: number): string {
    switch(index) {
      case 0: return 'text-yellow-400'; // Ouro
      case 1: return 'text-gray-400';   // Prata
      case 2: return 'text-orange-400'; // Bronze
      default: return 'text-transparent';
    }
  }
}
