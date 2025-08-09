# API RESTful para Cadastro de Veterinários 

## Descrição

Essa API tem como objetivo permitir o cadastro e gerenciamento de Veterinários. Ela oferece endpoints para criar e monstrar o veterinários 

## 🚀 Tecnologias Utilizadas

- ⚙️ Node.js
- 📁 Express
- 🍃 MongoDB — banco de dados NoSQL
- 🧪 Postman — para testar as rotas da API

### Funcionalidades:

- **Cadastro de veterinários** (POST)
- **Listagem de veterinários** (GET)

---



## Endpoints

### 1. ▶️ **Criar um novo produto**

- **Método:** `POST`
- **Rota:** `/api/cadastro`
- **Corpo da requisição:**
  ```json
  {
    "nome": "veterinario Exemplo",
    "CRMV": "Descrição do produto",
    "Telefone": (11) 99281972,
    "Email": true
  }


### 2. ▶️ **Listar todos os Veterinários**
- **Método:** `GET`
- **Rota:** `/api/produtos`
- **Descrição:** Retorna todos os veterinários cadastrados.


