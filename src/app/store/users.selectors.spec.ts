/// <reference types="jest" />
import { selectUsers, selectUsersLoading, selectUsersError } from './users.selectors';

const mockState = {
  users: {
    ids: [1],
    entities: {
      1: { id: 1, nome: 'Ana', email: 'ana@test.com', cpf: '000', telefone: '000', tipoTelefone: 'celular' }
    },
    loading: false,
    error: null,
  }
};

describe('Users Selectors', () => {
  it('selectUsers deve retornar a lista', () => {
    expect(selectUsers(mockState as any)).toHaveLength(1);
    expect(selectUsers(mockState as any)[0].nome).toBe('Ana');
  });

  it('selectUsersLoading deve retornar false', () => {
    expect(selectUsersLoading(mockState as any)).toBe(false);
  });

  it('selectUsersError deve retornar null', () => {
    expect(selectUsersError(mockState as any)).toBeNull();
  });

  it('selectUsersLoading deve retornar true quando loading', () => {
    const loadingState = { users: { ...mockState.users, loading: true } };
    expect(selectUsersLoading(loadingState as any)).toBe(true);
  });

  it('selectUsersError deve retornar mensagem de erro', () => {
    const errorState = { users: { ...mockState.users, error: 'Falhou' } };
    expect(selectUsersError(errorState as any)).toBe('Falhou');
  });
});