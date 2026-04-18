/// <reference types="jest" />
import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { UserService } from './user.service';

describe('UserService', () => {
  let service: UserService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserService);
  });

  it('deve ser criado', () => {
    expect(service).toBeTruthy();
  });

  it('getAll() deve retornar 7 usuários mockados', fakeAsync(() => {
    let users: any[] = [];
    service.getAll().subscribe(u => (users = u));
    tick(600);
    expect(users.length).toBe(7);
    expect(users[0].nome).toBe('Ana Lima');
  }));

  it('create() deve adicionar novo usuário com id incrementado', fakeAsync(() => {
    const dto = {
      nome: 'Novo User', email: 'novo@test.com',
      cpf: '000.000.000-00', telefone: '(41) 99999-0000',
      tipoTelefone: 'celular' as const,
    };
    let created: any;
    service.create(dto).subscribe(u => (created = u));
    tick(400);
    expect(created.id).toBe(8);
    expect(created.nome).toBe('Novo User');

    let users: any[] = [];
    service.getAll().subscribe(u => (users = u));
    tick(600);
    expect(users.length).toBe(8);
  }));

  it('update() deve atualizar campos do usuário', fakeAsync(() => {
    let updated: any;
    service.update(1, { nome: 'Ana Editada' }).subscribe(u => (updated = u));
    tick(400);
    expect(updated.nome).toBe('Ana Editada');
    expect(updated.email).toBe('ana@attus.com.br');
  }));

  it('update() deve emitir erro para id inexistente', fakeAsync(() => {
    let error: any;
    service.update(999, { nome: 'X' }).subscribe({ error: e => (error = e) });
    tick();
    expect(error.message).toBe('Usuário não encontrado');
  }));
});