# PikaFumo Games - Monorepo

## Tecnologias

*   **Backend:** Java 21, Spring Boot 3.4, Spring Security (JWT), Flyway, JPA/Hibernate.
*   **Frontend:** Angular 17+, Tailwind CSS 3, Angular Material.
*   **Banco de Dados:** PostgreSQL 15.
*   **Infraestrutura:** Docker e Docker Compose.

## Pre-requisitos

1.  Java JDK 21
2.  Node.js (v18 ou superior)
3.  Docker e Docker Compose
4.  Maven
5.  Angular CLI

## Como Rodar Localmente

### 1. Banco de Dados

Na raiz do projeto, suba o container do banco de dados:

```bash
docker-compose up -d postgres
```

O banco estara acessivel na porta 5436.

### 2. Backend (API)

Abra um terminal, navegue ate a pasta backend e execute:

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

A API iniciara na porta 8080. As migracoes do banco de dados (Flyway) serao executadas automaticamente.

### 3. Frontend (Web)

Abra um novo terminal, navegue ate a pasta frontend e execute:

```bash
cd frontend
npm install
ng serve -o
```

A aplicacao abrira no navegador em http://localhost:4200.

## Credenciais

O banco de dados e populado automaticamente com um usuario administrador para testes (definido na migracao V1 do Flyway).

*   **Email:** admin@pikafumo.com
*   **Senha:** A senha depende do hash gerado no script SQL (123456). Caso nao funcione, recomenda-se criar um novo usuario via tela de registro e alterar a flag is_admin no banco de dados.

## Estrutura do Projeto

*   **backend/**: Codigo fonte da API Java Spring Boot.
*   **frontend/**: Codigo fonte da aplicacao Angular.
*   **docker-compose.yml**: Orquestracao dos containers locais.