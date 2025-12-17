// frontend/src/app/core/services/game.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private apiUrl = `${environment.apiUrl}/historico`;

  constructor(private http: HttpClient) {}

  saveScore(game: string, points: number) {
    return this.http.post(this.apiUrl, { jogo: game, pontos: points });
  }
}
