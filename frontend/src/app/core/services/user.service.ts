import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export interface RankingItem {
  nome: string;
  pontos: number;
  skinEquipada: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/usuarios/ranking`;

  getRanking() {
    return this.http.get<RankingItem[]>(this.apiUrl);
  }
}
