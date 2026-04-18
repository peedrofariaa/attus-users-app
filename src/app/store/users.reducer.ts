import { createEntityAdapter, EntityAdapter, EntityState } from '@ngrx/entity';
import { createReducer, on } from '@ngrx/store';
import { User } from '../models/user.model';
import * as UsersActions from './users.actions';

export interface UsersState extends EntityState<User> {
  loading: boolean;
  error: string | null;
}

const adapter: EntityAdapter<User> = createEntityAdapter<User>();

export const initialState: UsersState = adapter.getInitialState({
  loading: false,
  error: null,
});

export const usersReducer = createReducer(
  initialState,
  on(UsersActions.loadUsers,        state => ({ ...state, loading: true, error: null })),
  on(UsersActions.loadUsersSuccess, (state, { users }) => adapter.setAll(users, { ...state, loading: false })),
  on(UsersActions.loadUsersError,   (state, { error }) => ({ ...state, loading: false, error })),
  on(UsersActions.createUserSuccess, (state, { user }) => adapter.addOne(user, state)),
  on(UsersActions.updateUserSuccess, (state, { user }) => adapter.upsertOne(user, state))
);

export const { selectAll: selectAllUsersFromAdapter } = adapter.getSelectors();