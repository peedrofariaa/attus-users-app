# Attus Users App

Aplicação Angular para gerenciamento de usuários, desenvolvida como desafio técnico.

## Tecnologias

- Angular 17
- Angular Material
- NgRx (Store, Effects, Entity)
- RxJS
- Jest

## Instalação

```bash
npm install
```

## Executar

```bash
npm start
```

Acesse http://localhost:4200

## Testes

```bash
# Rodar testes
npm test

# Cobertura
npm run test:coverage
```

## Funcionalidades

- Listagem de usuários com filtro por nome (debounce 300ms)
- Paginação na listagem
- Cadastro e edição de usuários em modal
- Validação de CPF, telefone e e-mail
- Estado de loading e mensagem de erro
- Dados mockados via array estático no service