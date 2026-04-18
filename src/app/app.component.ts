import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { UserListComponent } from './components/user-list/user-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MatToolbarModule, MatIconModule, MatButtonModule, ReactiveFormsModule, UserListComponent],
  template: `
    <mat-toolbar class="topbar">
      <button mat-icon-button aria-label="Menu">
        <mat-icon>menu</mat-icon>
      </button>
      <span class="topbar-title">USUÁRIOS</span>
      <span class="spacer"></span>
      <div class="search-wrapper">
        <mat-icon class="search-icon">search</mat-icon>
        <input
          class="search-input"
          placeholder="Pesquisar..."
          [formControl]="searchControl" />
      </div>
    </mat-toolbar>

    <main class="main-content">
      <app-user-list [searchTerm]="searchControl.value ?? ''" />
    </main>
  `,
  styles: [`
    .topbar {
      background-color: #616161;
      color: white;
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .topbar-title {
      font-size: 15px;
      font-weight: 500;
      letter-spacing: 1px;
      margin-left: 4px;
    }
    .spacer { flex: 1; }
    .search-wrapper {
      display: flex;
      align-items: center;
      background: rgba(255,255,255,0.15);
      border-radius: 4px;
      padding: 4px 10px;
      gap: 6px;
      width: 260px;
    }
    .search-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
      color: rgba(255,255,255,0.7);
    }
    .search-input {
      background: transparent;
      border: none;
      outline: none;
      color: white;
      font-size: 14px;
      width: 100%;
    }
    .search-input::placeholder { color: rgba(255,255,255,0.6); }
    .main-content {
      background: #f5f5f5;
      min-height: calc(100vh - 64px);
    }
  `]
})
export class AppComponent {
  searchControl = new FormControl('');
}