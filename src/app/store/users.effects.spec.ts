/// <reference types="jest" />
import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable, of, throwError } from 'rxjs';
import { Action } from '@ngrx/store';
import { UsersEffects } from './users.effects';
import { UserService } from '../services/user.service';
import * as UsersActions from './users.actions';

describe('UsersEffects', () => {
  let actions$: Observable<Action>;
  let effects: UsersEffects;
  let userService: jest.Mocked<UserService>;

  const mockUser = {
    id: 1, nome: 'Ana', email: 'ana@test.com',
    cpf: '000', telefone: '000', tipoTelefone: 'celular' as const
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        UsersEffects,
        provideMockActions(() => actions$),
        {
          provide: UserService,
          useValue: {
            getAll: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
          }
        },
      ],
    });

    effects = TestBed.inject(UsersEffects);
    userService = TestBed.inject(UserService) as jest.Mocked<UserService>;
  });

  it('loadUsers$ deve disparar loadUsersSuccess', (done) => {
    userService.getAll.mockReturnValue(of([mockUser]));
    actions$ = of(UsersActions.loadUsers());

    effects.loadUsers$.subscribe(action => {
      expect(action).toEqual(UsersActions.loadUsersSuccess({ users: [mockUser] }));
      done();
    });
  });

  it('loadUsers$ deve disparar loadUsersError em caso de falha', (done) => {
    userService.getAll.mockReturnValue(throwError(() => new Error('Falhou')));
    actions$ = of(UsersActions.loadUsers());

    effects.loadUsers$.subscribe(action => {
      expect(action).toEqual(UsersActions.loadUsersError({ error: 'Falhou' }));
      done();
    });
  });

  it('createUser$ deve disparar createUserSuccess', (done) => {
    const dto = { nome: 'Ana', email: 'ana@test.com', cpf: '000', telefone: '000', tipoTelefone: 'celular' as const };
    userService.create.mockReturnValue(of(mockUser));
    actions$ = of(UsersActions.createUser({ dto }));

    effects.createUser$.subscribe(action => {
      expect(action).toEqual(UsersActions.createUserSuccess({ user: mockUser }));
      done();
    });
  });

  it('updateUser$ deve disparar updateUserSuccess', (done) => {
    userService.update.mockReturnValue(of(mockUser));
    actions$ = of(UsersActions.updateUser({ id: 1, dto: { nome: 'Ana Editada' } }));

    effects.updateUser$.subscribe(action => {
      expect(action).toEqual(UsersActions.updateUserSuccess({ user: mockUser }));
      done();
    });
  });
});