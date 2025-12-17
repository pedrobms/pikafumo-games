import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {NavbarComponent} from '../../components/navbar/navbar.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, NavbarComponent],
  template: `
    <div class="flex flex-col min-h-screen bg-gray-100">
      <app-navbar></app-navbar>

      <main class="flex-grow p-4">
        <router-outlet></router-outlet>
      </main>

      <footer class="bg-gray-800 text-white text-center p-2 text-sm">
        &copy; 2025 PikaFumo Games - Developed with Angular & Spring
      </footer>
    </div>
  `,
  styles: []
})
export class MainLayoutComponent {}
