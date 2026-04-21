# Gestão de Testes UI

Frontend da aplicação de gestão de testes de software.

## Descrição

Sistema para gestão de testes de software incluindo plano de testes, suites de testes, casos de testes, execução e defeitos.

## Tecnologias

- Vue.js 3
- Vite
- Pinia (gerenciamento de estado)
- Vue Router
- Axios

## Pré-requisitos

- Node.js 18+
- Docker e Docker Compose

## Configuração

### 1. Clone o projeto

```bash
git clone https://github.com/manoel-leal/gestao-testes-ui.git
cd gestao-testes-ui
```

### 2. Inicie o backend

O backend deve estar em execução para o frontend funcionar.

Repositório do backend: https://github.com/manoel-leal/gestao-testes-api-sandbox

Siga as instruções do README do backend para configurá-lo e iniciá-lo.

### 3. Inicie o frontend

```bash
docker compose up -d
```

A aplicação estará disponível em: http://localhost:5173

## Credenciais

- Usuário: admin
- Senha: admin

## Comandos Docker

- Iniciar: `docker compose up -d`
- Parar: `docker compose down`
- Logs: `docker compose logs -f web`
