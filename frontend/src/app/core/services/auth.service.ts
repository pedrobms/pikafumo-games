import {inject, Injectable, signal} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../environments/environment';
import {tap} from 'rxjs/operators';
import {Router} from '@angular/router';
import {BehaviorSubject} from 'rxjs';

interface AuthResponse {
  token: string;
  nome: string;
  admin: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;
  private http = inject(HttpClient);
  private router = inject(Router);

  // Estado reativo dos pontos
  private pontosSubject = new BehaviorSubject<number>(0);
  pontos$ = this.pontosSubject.asObservable();

  // Signals para gerenciamento de estado reativo simples
  currentUser = signal<AuthResponse | null>(this.getUserFromStorage());

  login(credentials: { email: string; senha: string }) {
    return this.http.post<any>(`${this.apiUrl}/login`, credentials).pipe(
      tap(response => {
        this.handleAuthSuccess(response);
        this.updateUserPoints();
      })
    );
  }

  register(data: any) {
    return this.http.post(`${this.apiUrl}/register`, data);
  }

  logout() {
    localStorage.removeItem('pikafumo_auth');
    this.currentUser.set(null);
    this.pontosSubject.next(0);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    const user = this.getUserFromStorage();
    return user ? user.token : null;
  }

  isLoggedIn(): boolean {
    return this.currentUser() !== null;
  }

  isAdmin(): boolean {
    const user = this.currentUser();
    console.log('isAdmin check:', user);
    return user ? user.admin : false;
  }

  updateUserPoints() {
    this.http.get<any>(`${this.apiUrl}/me`).subscribe({
      next: (user) => {
        this.pontosSubject.next(user.pontos);
      },
      error: () => console.error('Erro ao buscar saldo')
    });
  }

  getUserName(): string | null {
    const user = this.getUserFromStorage();
    return user ? user.nome : null;
  }

  private handleAuthSuccess(response: AuthResponse) {
    localStorage.setItem('pikafumo_auth', JSON.stringify(response));
    this.currentUser.set(response);
  }

  private getUserFromStorage(): AuthResponse | null {
    const stored = localStorage.getItem('pikafumo_auth');
    return stored ? JSON.parse(stored) : null;
  }
}
