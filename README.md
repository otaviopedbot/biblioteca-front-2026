# Biblioteca Express — Frontend

Interface web do sistema de biblioteca, construída com **React**, **Vite**, **React Router** e **Axios**.

## Arquitetura

```
src/
  components/     # UI reutilizável (BookCard, BookForm, Navbar...)
  contexts/       # AuthContext (sessão JWT)
  hooks/          # useAuth
  layouts/        # MainLayout, AdminLayout
  pages/          # Páginas públicas, usuário e admin
  routes/         # AppRoutes, ProtectedRoute
  services/       # Clientes HTTP por domínio
```

A autenticação usa **Context API**: o token JWT fica em `localStorage` e é enviado automaticamente pelo interceptor do Axios.

## Pré-requisitos

- Node.js 18+
- API rodando em `http://localhost:3000` (ver `../api/README.md`)

## Variáveis de ambiente

Copie `.env.example` para `.env`:

| Variável | Descrição |
|----------|-----------|
| `VITE_API_URL` | Base da API (padrão: `http://localhost:3000/api`) |

## Instalação local

```bash
cd front
npm install
cp .env.example .env
npm run dev
```

Acesse: **http://localhost:8000**

## Docker

Na raiz do projeto:

```bash
docker compose up --build dockernodefront
```

Certifique-se de que a API está no ar e que `CORS_ORIGIN` na API aponta para `http://localhost:8000`.

## Páginas

### Públicas
- `/` — Home com destaques
- `/catalogo` — Catálogo com busca, filtros e paginação
- `/livros/:id` — Detalhes, comentários e aluguel
- `/login` — Entrada
- `/registro` — Cadastro

### Usuário (autenticado)
- `/meus-alugueis` — Histórico e ações (devolver/cancelar)
- `/perfil` — Dados da conta

### Admin
- `/admin` — Dashboard com estatísticas
- `/admin/livros` — CRUD de livros
- `/admin/estoque` — Adicionar exemplares
- `/admin/usuarios` — Listagem de usuários
- `/admin/alugueis` — Gestão de aluguéis

## Usuários de teste

| E-mail | Senha | Perfil |
|--------|-------|--------|
| admin@biblioteca.com | admin123 | ADMIN |
| user@biblioteca.com | user123 | USER |

## Scripts

```bash
npm run dev      # Desenvolvimento (porta 8000)
npm run build    # Build de produção
npm run preview  # Preview do build
```

## Integração com a API

Todas as chamadas usam o prefixo `/api` configurado em `VITE_API_URL`. Rotas consumidas:

- `POST /auth/register`, `POST /auth/login`, `GET /auth/me`
- `GET /books`, `GET /books/:id`, `POST/PUT/DELETE /books`, `PATCH /books/:id/stock`
- `POST /books/:id/comments`, `PUT/DELETE /comments/:id`
- `POST /rentals`, `GET /rentals/me`, `GET /rentals`, `PATCH /rentals/:id/return|cancel|status`
- `GET /users`, `GET /stats`
