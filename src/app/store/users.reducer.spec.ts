/// <reference types="jest" />
import { usersReducer, initialState } from './users.reducer';
import { loadUsers, loadUsersSuccess, loadUsersError, createUserSuccess, updateUserSuccess } from './users.actions';
import { createEntityAdapter } from '@ngrx/entity';
import { User } from '../models/user.model';

const adapter = createEntityAdapter<User>();

const mockUser: User = {
  id: 1, nome: 'Ana', email: 'ana@test.com',
  cpf: '000', telefone: '000', tipoTelefone: 'celular'
};

describe('Users Reducer', () => {
  it('deve retornar o estado inicial', () => {
    const state = usersReducer(undefined, { type: '@@INIT' } as any);
    expect(state.loading).toBe(false);
    expect(state.error).toBeNull();
    expect(state.ids).toEqual([]);
  });

  it('loadUsers deve setar loading true', () => {
    const state = usersReducer(initialState, loadUsers());
    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
  });

  it('loadUsersSuccess deve popular entidades e desligar loading', () => {
    const state = usersReducer(
      { ...initialState, loading: true },
      loadUsersSuccess({ users: [mockUser] })
    );
    expect(state.loading).toBe(false);
    expect(state.ids).toContain(1);
    expect(state.entities[1]?.nome).toBe('Ana');
  });

  it('loadUsersError deve setar erro e desligar loading', () => {
    const state = usersReducer(
      { ...initialState, loading: true },
      loadUsersError({ error: 'Erro!' })
    );
    expect(state.error).toBe('Erro!');
    expect(state.loading).toBe(false);
  });

  it('createUserSuccess deve adicionar usuário', () => {
    const novo: User = { ...mockUser, id: 2, nome: 'Bruno' };
    const state = usersReducer(
      adapter.setAll([mockUser], initialState),
      createUserSuccess({ user: novo })
    );
    expect(state.ids).toHaveLength(2);
    expect(state.entities[2]?.nome).toBe('Bruno');
  });

  it('updateUserSuccess deve atualizar usuário existente', () => {
    const atualizado: User = { ...mockUser, nome: 'Ana Editada' };
    const state = usersReducer(
      adapter.setAll([mockUser], initialState),
      updateUserSuccess({ user: atualizado })
    );
    expect(state.entities[1]?.nome).toBe('Ana Editada');
  });
});