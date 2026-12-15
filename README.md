# 👗 App de Moda Feminina — Backend

API REST do aplicativo de moda, desenvolvida para a **Atividade Individual 06 (App Fullstack)** do curso de Análise e Desenvolvimento de Sistemas — SENAC.

Este é o repositório do **backend**, feito em **Node.js + Express + MongoDB**. O frontend está no repositório [atividade6-front](https://github.com/mayaramarinaa/atividade6-front).

---

## ✨ Sobre o projeto

Este é o **backend** do app de moda feminina. Ele guarda os produtos em um banco de dados MongoDB e oferece um **CRUD completo** (cadastrar, listar, editar e excluir) para o aplicativo em React Native.

O frontend está no repositório [atividade6-front](https://github.com/mayaramarinaa/atividade6-front).

---

## 🛠️ Tecnologias utilizadas

![Node.js](https://img.shields.io/badge/NODE.JS-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/EXPRESS-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MONGODB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/MONGOOSE-880000?style=for-the-badge&logo=mongoose&logoColor=white)
![GitHub](https://img.shields.io/badge/GITHUB-181717?style=for-the-badge&logo=github&logoColor=white)

---

## 📌 Rotas da API

| Método | Rota | O que faz |
|---|---|---|
| GET | `/produtos` | Lista todos os produtos |
| GET | `/produtos/:id` | Busca um produto pelo id |
| POST | `/produtos` | Cadastra um produto |
| PUT | `/produtos/:id` | Edita um produto |
| DELETE | `/produtos/:id` | Exclui um produto |

Exemplo de produto (JSON):

```json
{
  "nome": "Vestido floral",
  "preco": 89.9,
  "categoria": "Vestidos",
  "imagem": "https://link-da-imagem.com/foto.jpg",
  "descricao": "Vestido leve para o verão"
}
```

Os campos `nome` e `preco` são obrigatórios, e o preço não pode ser negativo.

---

## 🚀 Como rodar o projeto

**Pré-requisitos:** Node.js e uma conta gratuita no MongoDB Atlas.

**1. Clonar o repositório e instalar as dependências**

```bash
git clone https://github.com/mayaramarinaa/atividade6-back.git
cd atividade6-back
npm install
```

**2. Configurar o banco de dados**

- Crie um cluster gratuito em https://www.mongodb.com/atlas
- Em *Database Access*, crie um usuário e uma senha.
- Em *Network Access*, libere o acesso (`0.0.0.0/0`).
- Em *Connect → Drivers*, copie a string de conexão.

**3. Criar o arquivo `.env`**

Copie o arquivo `.env.example`, renomeie para `.env` e coloque a sua string de conexão:

```
MONGO_URI=mongodb+srv://USUARIO:SENHA@SEU-CLUSTER.mongodb.net/modaapp
PORT=3000
```

**4. Iniciar o servidor**

```bash
npm start
```

Se tudo der certo, o terminal mostra `Conectado ao MongoDB`. Teste abrindo http://localhost:3000/produtos no navegador.

---

## 📁 Estrutura

```
atividade6-back/
├── server.js            # inicia o servidor e conecta no banco
├── models/Produto.js    # modelo do produto (Mongoose)
├── routes/produtos.js   # rotas do CRUD
├── .env.example         # exemplo de configuração
├── package.json
└── README.md
```

---

## 🔗 Repositórios

- ⚙️ **Backend:** https://github.com/mayaramarinaa/atividade6-back
- 🌐 **Frontend:** https://github.com/mayaramarinaa/atividade6-front

---

## 👩‍💻 Autoria

Desenvolvido por **Mayara Marina** como atividade acadêmica.

- GitHub: [@mayaramarinaa](https://github.com/mayaramarinaa)
