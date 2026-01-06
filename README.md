# AgilStore - Sistema de Gestão de Inventário

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License" />
</p>

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação](#-instalação)
- [Configuração](#-configuração)
- [Uso](#-uso)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [API Endpoints](#-api-endpoints)
- [Licença](#-licença)
- [Créditos](#-créditos)

## 🎯 Sobre o Projeto

O **AgilStore** é um sistema full-stack de gerenciamento de inventário desenvolvido para facilitar o controle de estoque de produtos. A aplicação permite cadastrar, visualizar e excluir produtos com informações detalhadas como nome, categoria, quantidade e preço.

O projeto foi construído com uma arquitetura moderna, utilizando **Node.js** no backend para processamento de dados e **React** com **Tailwind CSS** no frontend para uma interface responsiva e intuitiva.

## ✨ Funcionalidades

### Backend
- ✅ **CRUD Completo**: Operações de criação, leitura, atualização e exclusão de produtos
- ✅ **Persistência de Dados**: Armazenamento em arquivo JSON local
- ✅ **Validação de Dados**: Verificação de campos obrigatórios e valores negativos
- ✅ **Filtragem e Ordenação**: Filtrar por categoria e ordenar por nome, preço ou quantidade
- ✅ **API RESTful**: Endpoints padronizados e documentados

### Frontend
- ✅ **Interface Moderna**: Design limpo e responsivo com Tailwind CSS
- ✅ **Formulário Intuitivo**: Cadastro de produtos com validação em tempo real
- ✅ **Tabela de Dados**: Visualização organizada com opção de exclusão
- ✅ **Feedback Visual**: Confirmações e mensagens de erro amigáveis
- ✅ **Atualização Automática**: Lista de produtos atualizada após operações

## 🔧 Pré-requisitos

Antes de iniciar, certifique-se de que seu sistema possui:

- **Node.js** (versão 16 ou superior)
- **npm** (gerenciador de pacotes)
- **Git** (para clonagem do repositório)

### Verificando Versões

```bash
node --version
npm --version
git --version
```

## 🚀 Instalação

### 1. Clonar o Repositório

```bash
git clone https://github.com/VitorSaucedo/agilstore.git
cd agilstore
```

### 2. Instalar Dependências

#### Backend
```bash
cd backend
npm install
```

#### Frontend
```bash
cd ../frontend
npm install
```

#### Dependências Raiz (Opcional - para execução simultânea)
```bash
cd ..
npm install
```

## ⚙️ Configuração

### Variáveis de Ambiente

O projeto não requer configuração de variáveis de ambiente por padrão, mas você pode personalizar:

**Backend** (`backend/src/server.js`):
- `PORT`: Porta do servidor (padrão: 3001)

**Frontend** (`frontend/src/services/api.js`):
- `baseURL`: URL da API (padrão: http://localhost:3001/api)

### Configuração do Tailwind CSS

O frontend utiliza Tailwind CSS com configuração padrão em `frontend/tailwind.config.js`. Você pode personalizar cores, espaçamentos e temas conforme necessário.

## 🏃‍♂️ Uso

### Opção 1: Execução Simultânea (Recomendada)

A partir da raiz do projeto:
```bash
npm run dev
```

Isso iniciará:
- Backend em `http://localhost:3001`
- Frontend em `http://localhost:5173`

### Opção 2: Execução Separada

#### Backend
```bash
cd backend
npm run dev
```

#### Frontend
```bash
cd frontend
npm run dev
```

## 📖 Exemplos de Uso

### Cadastrar Novo Produto

1. Acesse `http://localhost:5173`
2. Preencha o formulário:
   - **Nome**: "Smartphone Samsung Galaxy"
   - **Categoria**: "Eletrônicos"
   - **Quantidade**: 50
   - **Preço**: 1500.00
3. Clique em "➕ Adicionar ao Estoque"
4. O produto aparecerá na tabela automaticamente

### Visualizar Produtos

- A tabela principal mostra todos os produtos cadastrados
- Cada linha contém: ID, Nome, Categoria, Quantidade e Preço
- Os produtos são exibidos em ordem alfabética por padrão

### Excluir Produto

1. Localize o produto na tabela
2. Clique no botão "Excluir" na coluna de ações
3. Confirme a exclusão no diálogo
4. O produto será removido e a lista atualizada

## 📁 Estrutura do Projeto

```
agilstore/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── productController.js      # Controlador de produtos
│   │   ├── data/
│   │   │   └── inventario.json           # Banco de dados JSON
│   │   ├── repository/
│   │   │   └── inventoryRepository.js    # Camada de persistência
│   │   ├── services/
│   │   │   └── inventoryService.js       # Lógica de negócio
│   │   ├── routes/
│   │   │   └── productRoutes.js          # Rotas da API
│   │   └── server.js                     # Servidor Express
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProductForm.jsx           # Formulário de cadastro
│   │   │   └── ProductTable.jsx          # Tabela de produtos
│   │   ├── services/
│   │   │   └── api.js                    # Configuração da API
│   │   ├── App.jsx                       # Componente principal
│   │   ├── main.jsx                      # Ponto de entrada
│   │   └── index.css                     # Estilos globais
│   ├── public/
│   │   └── index.html                    # HTML base
│   ├── tailwind.config.js                # Configuração Tailwind
│   ├── postcss.config.js
│   ├── package.json
│   └── package-lock.json
│
├── package.json                          # Scripts globais
├── package-lock.json
└── README.md
```

## 🛠 Tecnologias Utilizadas

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Framework web
- **CORS**: Middleware para compartilamento de recursos
- **ES Modules**: Sistema de módulos moderno

### Frontend
- **React**: Biblioteca de interface
- **Vite**: Bundler e servidor de desenvolvimento
- **Tailwind CSS**: Framework CSS
- **Axios**: Cliente HTTP
- **PostCSS**: Processador CSS

### Ferramentas de Desenvolvimento
- **Nodemon**: Recarregamento automático do servidor
- **ESLint**: Análise estática de código
- **Concurrently**: Execução simultânea de comandos

## 🔌 API Endpoints

### Base URL
`http://localhost:3001/api/produtos`

### Endpoints

#### GET /api/produtos
Lista todos os produtos com opções de filtro e ordenação.

**Query Parameters** (opcionais):
- `filtro`: Filtra por categoria
- `ordem`: Ordena por "nome", "preco" ou "quantidade"

**Exemplo**:
```bash
curl "http://localhost:3001/api/produtos?filtro=Eletrônicos&ordem=preco"
```

#### POST /api/produtos
Cadastra um novo produto.

**Body**:
```json
{
  "nome": "Produto Teste",
  "categoria": "Testes",
  "quantidade": 10,
  "preco": 99.99
}
```

#### PUT /api/produtos/:id
Atualiza um produto existente.

**Body** (campos opcionais):
```json
{
  "quantidade": 20,
  "preco": 109.99
}
```

#### DELETE /api/produtos/:id
Exclui um produto pelo ID.

## 📋 Regras de Negócio

### Validações
- ❌ Nome e categoria são obrigatórios
- ❌ Quantidade não pode ser negativa
- ❌ Preço não pode ser negativo
- ✅ ID é gerado automaticamente (timestamp)

### Comportamentos
- Exclusão: Requer confirmação do usuário
- Atualização: Mescla dados antigos com novos
- Listagem: Ordenação alfabética padrão

## 📄 Licença

Este projeto está licenciado sob a licença MIT.

## 👥 Créditos

### Desenvolvedor
- **Vitor Saucedo** - Desenvolvimento Full Stack