import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { UserService } from '../services/user.service';
import * as UsersActions from './users.actions';

@Injectable()
export class UsersEffects {
  loadUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.loadUsers),
      switchMap(() =>
        this.userService.getAll().pipe(
          map(users => UsersActions.loadUsersSuccess({ users })),
          catchError(err => of(UsersActions.loadUsersError({ error: err.message })))
        )
      )
    )
  );

  createUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.createUser),
      switchMap(({ dto }) =>
        this.userService.create(dto).pipe(
          map(user => UsersActions.createUserSuccess({ user })),
          catchError(() => of())
        )
      )
    )
  );

  updateUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.updateUser),
      switchMap(({ id, dto }) =>
        this.userService.update(id, dto).pipe(
          map(user => UsersActions.updateUserSuccess({ user })),
          catchError(() => of())
        )
      )
    )
  );

  constructor(private actions$: Actions, private userService: UserService) {}
}