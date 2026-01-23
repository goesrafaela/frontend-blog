# TechBlog — Frontend (React + TypeScript)

Frontend do sistema de blog. Permite visualizar artigos publicamente e, após autenticação, criar, editar e excluir artigos.

## Stack

- React + TypeScript
- Vite
- React Router DOM
- Axios

## Requisitos

- Node.js 18+
- NPM (ou Yarn/PNPM)

## Como rodar

### 1) Instalar dependências

```bash
npm install
```

### 2) Ambiente (opcional)

Por padrão, a API é consumida em `http://localhost:3000`.

Se quiser configurar via variável de ambiente, crie um arquivo `.env` na raiz:

```env
VITE_API_URL=http://localhost:3000
```

> Se você não usar `.env`, mantenha/ajuste a `baseURL` em `src/api/axios.ts`.

### 3) Rodar em desenvolvimento

```bash
npm run dev
```

A aplicação ficará disponível em:

- http://localhost:5173

## Estrutura de pastas (resumo)

- `src/api/` → configuração do Axios + interceptor do token
- `src/components/` → componentes reutilizáveis (Navbar, modais, cards, forms)
- `src/contexts/` → AuthContext (login/logout, sessão persistida)
- `src/pages/` → páginas (Home, Lista, Detalhe, Dashboard, Create/Edit, Settings)
- `src/routes/` → rotas + `PrivateRoute`

## Autenticação (frontend)

- No login, o JWT é salvo no `localStorage` na chave `token`
- Um interceptor do Axios injeta automaticamente:
  - `Authorization: Bearer <token>`
- Ao recarregar a página, o `AuthProvider` chama `GET /users/me`:
  - se ok → mantém o usuário logado
  - se falhar → remove o token e desloga

## Upload de banner (frontend)

Nas páginas de criação/edição de post, o upload é enviado via `FormData`:

- Campos: `title`, `content`
- Arquivo: `banner`

## Rotas do Frontend

Públicas:

- `/` → Home
- `/posts` → Lista de artigos
- `/posts/:id` → Detalhe do artigo
- `/login` → Login
- `/register` → Cadastro

Privadas:

- `/my-posts` → Dashboard
- `/posts/new` → Criar artigo
- `/posts/:id/edit` → Editar artigo
- `/settings` → Configurações do perfil

## Scripts

- `npm run dev` → desenvolvimento
- `npm run build` → build de produção
- `npm run preview` → pré-visualizar build

---

Frontend desenvolvido para fins de avaliação técnica.
