# Blog Frontend — Tech Challenge Fase 03

Interface gráfica desenvolvida em React para a aplicação de blogging dinâmico.

## Tecnologias

- React 18
- Vite
- React Router DOM
- Styled Components
- Docker + Nginx

## Setup Local

### Pré-requisitos
- Node.js 20+
- Backend rodando em `http://localhost:3000`

### Instalação
```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev
```

Acesse `http://localhost:5173`

## Docker
```bash
# Build da imagem
docker build -t blog-frontend .

# Rodar o container
docker run -p 8080:80 blog-frontend
```

Acesse `http://localhost:8080`

## Arquitetura
```
src/
  pages/          # Páginas da aplicação
  components/     # Componentes reutilizáveis
  services/       # Comunicação com a API
  context/        # Gerenciamento de estado global
```

### Páginas

| Rota | Página | Acesso |
|------|--------|--------|
| `/` | Lista de posts | Público |
| `/post/:id` | Detalhe do post | Público |
| `/login` | Login | Público |
| `/create` | Criar post | Autenticado |
| `/edit/:id` | Editar post | Autenticado |
| `/admin` | Painel admin | Autenticado |

## Autenticação

Autenticação implementada no frontend com credenciais fixas para demonstração. O backend da fase anterior não possui endpoint de autenticação.

Credenciais de acesso:
- **Usuário**: professor
- **Senha**: 1234

## Integração com Backend

A comunicação com a API é centralizada em `src/services/api.js`. A URL base pode ser alterada na variável `BASE_URL`.

Endpoints utilizados:

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/posts` | Listar posts |
| GET | `/posts/:id` | Buscar post |
| POST | `/posts` | Criar post |
| PUT | `/posts/:id` | Editar post |
| DELETE | `/posts/:id` | Excluir post |
| GET | `/posts/search?q=` | Buscar por termo |

## Decisões Técnicas

- **Vite** no lugar de Create React App: build mais rápido e configuração mais moderna
- **Styled Components**: estilização com escopo por componente, sem conflitos de CSS
- **Context API**: gerenciamento de estado de autenticação sem biblioteca externa
- **Nginx**: servidor estático eficiente para servir o build em produção