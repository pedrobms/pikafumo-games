import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { AuthService } from './auth.service';
import {environment} from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BettingService {
  private http = inject(HttpClient);
  private authService = inject(AuthService); // Para atualizar saldo após aposta
  private apiUrl = `${environment.apiUrl}/apostas`;

  getEventosAbertos() {
    return this.http.get<any[]>(`${this.apiUrl}/eventos`);
  }

  fazerAposta(opcaoId: number, valor: number) {
    return this.http.post(`${this.apiUrl}/palpitar`, { opcaoId, valor }).pipe(
      // Após apostar com sucesso, atualiza o saldo na Navbar automaticamente
      tap(() => this.authService.updateUserPoints())
    );
  }

  getMeusPalpites() {
    return this.http.get<any[]>(`${this.apiUrl}/meus-palpites`);
  }
}
