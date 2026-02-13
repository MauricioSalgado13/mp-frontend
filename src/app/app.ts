import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, MatToolbarModule, MatButtonModule, MatIconModule, MatDividerModule],
  template: `
    <mat-toolbar color="primary" *ngIf="isAuthenticated$ | async">
      <img src="img/mp_logo.png" alt="Monte de Piedad" class="img-logo"/>
      <span class="title">Monte de Piedad - Prueba Técnica</span>
      <span class="spacer"></span>
      <button mat-button routerLink="/profile">
        <mat-icon class="toolbar-icon" aria-hidden="false" aria-label="Mi Perfil">person</mat-icon>
        Mi Perfil
      </button>
      <button mat-button routerLink="/weather">
        <mat-icon class="toolbar-icon" aria-hidden="false" aria-label="Clima">wb_sunny</mat-icon>
        Clima
      </button>
      <button mat-button routerLink="/pokemon">
        <mat-icon class="toolbar-icon" aria-hidden="false" aria-label="Mis Pokémon">pets</mat-icon>
        Mis Pokémon
      </button>
      <button mat-button (click)="logout()">
        <mat-icon class="toolbar-icon" aria-hidden="false" aria-label="Cerrar Sesión">logout</mat-icon>
        Cerrar Sesión
      </button>
    </mat-toolbar>
    <mat-divider></mat-divider>
    <router-outlet></router-outlet>
  `,
  styles: [`
    mat-toolbar {
      margin-bottom: 5px;
    }
    .title {
      font-size: 20px;
      font-weight: bold;
    }
    .spacer {
      flex: 1 1 auto;
    }
    button {
      margin: 0 5px;
    }
    .img-logo {
      width: 70px !important;
      padding-right: 10px !important;
    }
    .toolbar-icon {
      margin-right: 8px;
      vertical-align: middle;
    }
    .mat-mdc-button:hover {
      background-color: #891928 !important;
      color: white !important;
    }
  `]
})
export class App implements OnInit {
  isAuthenticated$: any;

  constructor(private authService: AuthService, private router: Router) {
    this.isAuthenticated$ = this.authService.token$;
  }

  ngOnInit() {}

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
