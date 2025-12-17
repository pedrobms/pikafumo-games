import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { HomeComponent } from './pages/home/home.component';
import { DinoComponent } from './games/dino/dino.component';
import { MainLayoutComponent } from './shared/layouts/main-layout/main-layout.component';
import {authGuard} from './core/guards/auth-guard';
import {BettingListComponent} from './pages/betting-list/betting-list.component';

export const routes: Routes = [
  // Rotas Públicas
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // Rotas Protegidas
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'apostas', component: BettingListComponent },
      { path: 'home', component: HomeComponent },
      { path: 'game/dino', component: DinoComponent },
      { path: '', redirectTo: 'home', pathMatch: 'full' }
    ]
  },

  // Catch-all
  { path: '**', redirectTo: 'login' }
];
