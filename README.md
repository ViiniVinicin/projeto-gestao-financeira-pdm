# Gestão Financeira

Projeto da atividade de gestão financeira em React Native com Expo e backend Node.js.

## Como rodar

Pré-requisitos:

- Node.js 22.5 ou superior
- npm
- Android Studio com um emulador Android configurado

Instale as dependências uma vez:

```bash
npm install
```

Depois rode tudo com um comando na raiz do repositório:

```bash
npm start
```

Ou, se preferir chamar o script diretamente:

```bash
npm run dev
```

Esse comando sobe a API em `http://localhost:3000` e abre o app Expo no emulador Android.

### Correção do erro ENOENT do npm

Se o `npm install` falhar com `ENOENT` dentro de `AppData\Local\npm-cache`, o cache local do npm ficou inconsistente. Rode:

```bash
npm cache verify
npm install
```

Depois disso os binários de desenvolvimento, como `concurrently` e `wait-on`, ficam disponíveis para `npm start` / `npm run dev`.

## Login do app

Use o usuário criado pelo seed da API:

- E-mail: `aluno@iesb.com.br`
- Senha: `123456`

## Estrutura

- `gestao-financeira`: app Expo/React Native seguindo o template das 8 aulas.
- `gestao-financeira-api`: API Node.js com SQLite, categorias, transações, login e validação com Zod.
- `gestao-financeira-api/postman/collection.json`: Collection `Gestão Financeira API` para validar os endpoints pedidos.

## Endpoints principais

- `GET /`
- `POST /auth/login`
- `GET /categories`
- `POST /categories`
- `PUT /categories/:id`
- `DELETE /categories/:id`
- `GET /transactions?month=04&year=2026`
- `POST /transactions`
- `PUT /transactions/:id`
- `DELETE /transactions/:id`

## Observação sobre Android

No Postman use `http://localhost:3000`. No app Android, o Expo usa `http://10.0.2.2:3000` para acessar a API do computador host a partir do emulador.
