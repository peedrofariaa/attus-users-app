import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { CreateUserDto, UpdateUserDto, User } from '../models/user.model';

const MOCK_USERS: User[] = [
  { id: 1,  nome: 'Ana Lima',       email: 'ana@attus.com.br',      cpf: '529.982.247-25', telefone: '(41) 99999-0001', tipoTelefone: 'celular'     },
  { id: 2,  nome: 'Bruno Souza',    email: 'bruno@attus.com.br',    cpf: '111.444.777-35', telefone: '(41) 3333-0002',  tipoTelefone: 'comercial'   },
  { id: 3,  nome: 'Carla Mendes',   email: 'carla@attus.com.br',    cpf: '265.374.481-40', telefone: '(41) 98888-0003', tipoTelefone: 'celular'     },
  { id: 4,  nome: 'Diego Rocha',    email: 'diego@attus.com.br',    cpf: '162.832.947-63', telefone: '(41) 2222-0004',  tipoTelefone: 'residencial' },
  { id: 5,  nome: 'Elena Ferreira', email: 'elena@attus.com.br',    cpf: '398.543.260-01', telefone: '(41) 97777-0005', tipoTelefone: 'celular'     },
  { id: 6,  nome: 'Felipe Nunes',   email: 'felipe@attus.com.br',   cpf: '784.116.520-42', telefone: '(41) 3111-0006',  tipoTelefone: 'comercial'   },
  { id: 7,  nome: 'Gabriela Costa', email: 'gabi@attus.com.br',     cpf: '071.439.530-06', telefone: '(41) 96666-0007', tipoTelefone: 'celular'     },
];

@Injectable({ providedIn: 'root' })
export class UserService {
  private users: User[] = [...MOCK_USERS];
  private nextId = this.users.length + 1;

  getAll(): Observable<User[]> {
    return of([...this.users]).pipe(delay(600));
  }

  create(dto: CreateUserDto): Observable<User> {
    const newUser: User = { ...dto, id: this.nextId++ };
    this.users = [...this.users, newUser];
    return of(newUser).pipe(delay(400));
  }

  update(id: number, dto: UpdateUserDto): Observable<User> {
    const idx = this.users.findIndex(u => u.id === id);
    if (idx === -1) return throwError(() => new Error('Usuário não encontrado'));
    const updated: User = { ...this.users[idx], ...dto };
    this.users = this.users.map(u => (u.id === id ? updated : u));
    return of(updated).pipe(delay(400));
  }
}