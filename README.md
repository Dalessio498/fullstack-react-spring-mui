# 🏢 Sistema de Gestão de Funcionários (React + Spring Boot)

Este é um projeto *Full Stack* desenvolvido para fins de estudo (SENAI), focado na integração entre uma interface moderna construída com **React** e uma API robusta feita em **Java com Spring Boot**. 

O sistema conta com uma tela de autenticação segura e um painel de controle para visualização e busca de funcionários utilizando tabelas dinâmicas.

## 🚀 Funcionalidades

* **Autenticação de Usuários:** Tela de login integrada com o backend para validação de credenciais.
* **Listagem Dinâmica:** Tabela interativa de funcionários utilizando o poderoso `DataGrid` do Material UI.
* **Filtro em Tempo Real:** Barra de pesquisa para filtrar funcionários instantaneamente pelo nome.
* **Integração CORS Resolvida:** Comunicação fluida entre diferentes portas (Frontend 3000 <-> Backend 8080).

## 💻 Tecnologias Utilizadas

**Frontend:**
* [React](https://reactjs.org/) (Componentes Funcionais e Hooks como `useState`, `useEffect`)
* [Material UI (MUI)](https://mui.com/) (Componentes de interface: Cards, Inputs, Botões e Tipografia)
* `@mui/x-data-grid` (Para a renderização e paginação avançada da tabela)

**Backend:**
* [Java](https://www.java.com/)
* [Spring Boot](https://spring.io/projects/spring-boot) (Rest Controllers, Mapeamento de Rotas)
* Padrão de Projeto DTO (Data Transfer Object) para segurança no tráfego de dados.

## 📁 Estrutura do Projeto

### Backend (Spring Boot)
O backend foi construído no pacote `br.com.senai.ReactLogin` e fornece duas rotas principais:
* `POST /api/login`: Recebe um JSON com `usuario` e `senha`. Retorna `true` se válido.
* `GET /api/funcionarios`: Retorna uma lista em JSON contendo os dados dos funcionários (ID, Nome, Cargo e Salário).

### Frontend (React)
* `Login.jsx`: Componente responsável por capturar os dados do usuário e fazer a requisição de login.
* `Funcionarios.jsx`: Componente que busca os dados da API ao carregar a página e os exibe em uma tabela com suporte a busca.
* `Menu.jsx`: Estrutura de navegação do sistema pós-login.

## ⚙️ Como executar o projeto na sua máquina

### 1. Rodando o Backend (Java)
1. Abra a pasta do backend na sua IDE de preferência (IntelliJ, Eclipse, VS Code).
2. Atualize as dependências do Maven.
3. Execute a classe principal da aplicação Spring Boot.
4. O servidor iniciará na porta `8080`.

> **Credenciais de Teste:** O sistema possui um usuário padrão configurado em código:
> * **Usuário:** `admin`
> * **Senha:** `123`

### 2. Rodando o Frontend (React)
1. Abra a pasta do frontend no terminal ou VS Code.
2. Instale as dependências do projeto executando:
   ```bash
   npm install