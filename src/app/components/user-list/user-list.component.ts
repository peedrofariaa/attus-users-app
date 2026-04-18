import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { Store } from '@ngrx/store';
import { BehaviorSubject, combineLatest, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from '../../models/user.model';
import { loadUsers, createUser, updateUser } from '../../store/users.actions';
import { selectUsers, selectUsersLoading, selectUsersError } from '../../store/users.selectors';
import { UserModalComponent } from '../user-modal/user-modal.component';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatPaginatorModule,
    UserModalComponent,
  ],
  template: `
    <div class="page-wrapper">
      <div class="list-card">

        <div class="list-subheader">
          <span>Usuários cadastrados</span>
        </div>

        <div class="center-state" *ngIf="loading$ | async">
          <mat-spinner diameter="40"></mat-spinner>
        </div>

        <div class="center-state" *ngIf="error$ | async as error">
          <mat-icon class="big-icon">error_outline</mat-icon>
          <p>{{ error }}</p>
          <button mat-raised-button color="warn" (click)="reload()">Tentar novamente</button>
        </div>

        <ng-container *ngIf="!(loading$ | async) && !(error$ | async)">
          <ng-container *ngIf="pagedUsers$ | async as users">

            <div class="center-state" *ngIf="users.length === 0">
              <mat-icon class="big-icon">person_search</mat-icon>
              <p>Nenhum usuário encontrado</p>
            </div>

            <div class="user-row" *ngFor="let user of users; trackBy: trackById">
              <mat-icon class="row-icon">account_circle</mat-icon>
              <span class="row-name">{{ user.nome }}</span>
              <span class="row-email">{{ user.email }}</span>
              <button mat-icon-button class="row-edit" (click)="openModal(user)" aria-label="Editar">
                <mat-icon>edit</mat-icon>
              </button>
            </div>

          </ng-container>
        </ng-container>

      </div>

      <mat-paginator
        *ngIf="!(loading$ | async) && !(error$ | async)"
        [length]="totalFiltered$ | async"
        [pageSize]="pageSize"
        [pageSizeOptions]="[5, 10, 25]"
        (page)="onPageChange($event)"
        showFirstLastButtons>
      </mat-paginator>
    </div>

    <button mat-fab color="warn" class="fab" aria-label="Novo usuário" (click)="openModal()">
      <mat-icon>add</mat-icon>
    </button>

    <div class="overlay" *ngIf="modalOpen" (click)="closeModal()"></div>

    <div class="modal-popup" *ngIf="modalOpen">
      <app-user-modal
        [user]="selectedUser"
        (saved)="onSaved($event)"
        (cancelled)="closeModal()">
      </app-user-modal>
    </div>
  `,
  styles: [`
    .page-wrapper {
      max-width: 1100px;
      margin: 0 auto;
      padding: 24px 24px 100px;
    }
    .list-card {
      background: white;
      border-radius: 4px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      overflow: hidden;
    }
    .list-subheader {
      display: flex;
      align-items: center;
      padding: 12px 16px;
      border-bottom: 1px solid #eee;
      font-size: 13px;
      color: #666;
      font-weight: 500;
    }
    .user-row {
      display: flex;
      align-items: center;
      padding: 12px 16px;
      border-bottom: 1px solid #f0f0f0;
      gap: 16px;
    }
    .user-row:last-child { border-bottom: none; }
    .user-row:hover { background: #fafafa; }
    .row-icon { color: #bbb; flex-shrink: 0; }
    .row-name { font-weight: 500; font-size: 14px; min-width: 200px; }
    .row-email { color: #666; font-size: 14px; flex: 1; }
    .row-edit { color: #999; margin-left: auto; }
    .center-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 48px 16px;
      gap: 12px;
      color: #999;
    }
    .big-icon { font-size: 40px; width: 40px; height: 40px; }
    .fab {
      position: fixed;
      bottom: 32px;
      right: 32px;
      z-index: 99;
    }
    .overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.5);
      z-index: 200;
    }
    .modal-popup {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 201;
      background: white;
      border-radius: 4px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.3);
      width: 620px;
      max-width: 95vw;
      max-height: 90vh;
      overflow-y: auto;
    }
  `],
})
export class UserListComponent implements OnInit {
  @Input() set searchTerm(value: string) {
    this._searchTerm = value;
    this.pageIndex = 0;
    this.filterChange$.next();
  }
  private _searchTerm = '';

  pageSize  = 10;
  pageIndex = 0;
  modalOpen = false;
  selectedUser: User | undefined = undefined;

  private pageChange$  = new BehaviorSubject<void>(undefined);
  private filterChange$ = new BehaviorSubject<void>(undefined);

  loading$ = this.store.select(selectUsersLoading);
  error$   = this.store.select(selectUsersError);

  filteredUsers$: Observable<User[]> = combineLatest([
    this.store.select(selectUsers),
    this.filterChange$.asObservable(),
  ]).pipe(
    map(([users]) =>
      !this._searchTerm
        ? users
        : users.filter(u =>
            u.nome.toLowerCase().includes(this._searchTerm.toLowerCase())
          )
    )
  );

  totalFiltered$ = this.filteredUsers$.pipe(map(u => u.length));

  pagedUsers$: Observable<User[]> = combineLatest([
    this.filteredUsers$,
    this.pageChange$.asObservable(),
  ]).pipe(
    map(([users]) =>
      users.slice(
        this.pageIndex * this.pageSize,
        this.pageIndex * this.pageSize + this.pageSize
      )
    )
  );

  constructor(private store: Store) {}

  ngOnInit(): void { this.store.dispatch(loadUsers()); }
  reload(): void   { this.store.dispatch(loadUsers()); }
  trackById(_: number, user: User): number { return user.id; }

  onPageChange(event: PageEvent): void {
    this.pageSize  = event.pageSize;
    this.pageIndex = event.pageIndex;
    this.pageChange$.next();
  }

  openModal(user?: User): void {
    this.selectedUser = user;
    this.modalOpen = true;
  }

  closeModal(): void {
    this.modalOpen = false;
    this.selectedUser = undefined;
  }

  onSaved(result: any): void {
    if (result.id) {
      const { id, ...dto } = result;
      this.store.dispatch(updateUser({ id, dto }));
    } else {
      this.store.dispatch(createUser({ dto: result }));
    }
    this.closeModal();
  }
}