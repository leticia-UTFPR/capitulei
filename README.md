# 📚 Capitulei

> Encontre, explore e se apaixone por novas histórias.

O **Capitulei** é uma aplicação web desenvolvida em React que permite buscar livros de forma simples e intuitiva utilizando a API do Google Books. Inspirado na personagem Capitu, de *Dom Casmurro*, o projeto representa a imersão no universo da leitura e descoberta de novas narrativas.

---

## ✨ Funcionalidades

🔎 **Busca de livros em tempo real**

* Integração com a API do Google Books
* Resultados filtrados e ordenados por relevância

📚 **Exibição dinâmica de resultados**

* Título, autor e capa dos livros
* Layout responsivo baseado em template moderno

❤️ **Sistema de favoritos**

* Adicione livros à sua lista
* Evita duplicações automaticamente

⚡ **Feedback de carregamento**

* Botão com estado "Buscando..."
* Tratamento de erros de busca

🎯 **Validação de formulário**

* Utilizando React Hook Form
* Feedback visual direto no input

---

## 🛠️ Tecnologias utilizadas

* ⚛️ React
* 🧠 useReducer (gerenciamento de estado)
* 📦 Context API
* 📋 React Hook Form
* 🌐 Google Books API
* 🎨 CSS puro
* 🔥 Vite

---

## 🧱 Estrutura do projeto

```
src/
│
├── components/
│   ├── BookCard.jsx
│   └── SearchForm.jsx
│
├── contexts/
│   └── BooksContext.jsx
│
├── reducers/
│   └── booksReducer.js
│
├── services/
│   └── googleBooks.js
│
├── pages/
│   └── Home.jsx
│
├── assets/
│   └── images/
│
└── styles/
    └── global.css
```

---

## 🚀 Como executar o projeto

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/capitulei

# Acesse a pasta
cd capitulei

# Instale as dependências
npm install

# Execute o projeto
npm run dev
```

---

## 🔐 Configuração da API

Este projeto utiliza a **Google Books API**.

1. Crie uma chave em:
   https://console.cloud.google.com/

2. Substitua no arquivo:

```
src/services/googleBooks.js
```

```js
const API_KEY = "SUA_API_KEY_AQUI";
```

---

## 📸 Preview

> Interface moderna com foco em experiência do usuário

* Busca centralizada
* Cards responsivos
* Destaque visual para livros

---

## 🎯 Objetivo acadêmico

Este projeto foi desenvolvido como parte da disciplina de **Programação Fullstack**, com foco em:

* Consumo de API externa
* Gerenciamento de estado com React
* Criação de interfaces modernas
* Boas práticas de organização de código

---

## 👩‍💻 Autora

**Letícia Marchioni dos Santos**

---

## 💡 Possíveis melhorias futuras

* Persistência de favoritos (localStorage)
* Paginação ou infinite scroll
* Exibição de avaliações dos livros
* Dark/Light mode
* Animações e microinterações

---

## ⭐ Considerações finais

O **Capitulei** vai além de uma simples busca de livros:
é uma experiência de exploração literária construída com tecnologia moderna e foco no usuário.

---

> “Um livro é um sonho que você segura nas mãos.” ✨
