import { createAction, props } from '@ngrx/store';
import { CreateUserDto, UpdateUserDto, User } from '../models/user.model';

export const loadUsers        = createAction('[Users] Load Users');
export const loadUsersSuccess = createAction('[Users] Load Users Success', props<{ users: User[] }>());
export const loadUsersError   = createAction('[Users] Load Users Error',   props<{ error: string }>());

export const createUser        = createAction('[Users] Create User',         props<{ dto: CreateUserDto }>());
export const createUserSuccess = createAction('[Users] Create User Success', props<{ user: User }>());

export const updateUser        = createAction('[Users] Update User',         props<{ id: number; dto: UpdateUserDto }>());
export const updateUserSuccess = createAction('[Users] Update User Success', props<{ user: User }>());