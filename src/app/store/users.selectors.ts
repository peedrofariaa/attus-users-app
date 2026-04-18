import { createFeatureSelector, createSelector } from '@ngrx/store';
import { UsersState, selectAllUsersFromAdapter } from './users.reducer';

export const selectUsersState   = createFeatureSelector<UsersState>('users');
export const selectUsers        = createSelector(selectUsersState, selectAllUsersFromAdapter);
export const selectUsersLoading = createSelector(selectUsersState, s => s.loading);
export const selectUsersError   = createSelector(selectUsersState, s => s.error);