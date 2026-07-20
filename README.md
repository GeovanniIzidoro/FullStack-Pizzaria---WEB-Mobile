# 🍕 FullStack Pizzaria — Web & Mobile

> Sistema completo de gerenciamento para pizzarias e restaurantes, composto por uma **API REST**, uma **interface Web** para administração e um **aplicativo Mobile** para atendimento e garçons.

---

## 📌 Sobre o Projeto

O **FullStack Pizzaria** foi desenvolvido para otimizar o fluxo de atendimento em pizzarias. Com ele, os garçons conseguem abrir mesas, lançar e gerenciar pedidos diretamente pelo smartphone em tempo real, enquanto a equipe acompanha e gerencia os produtos e categorias através do painel.

---

## 🚀 Funcionalidades

### 📱 **Mobile (Aplicativo do Garçom)**

- [x] Autenticação segura de usuários.
- [x] Abertura e identificação de mesas.
- [x] Listagem dinâmica de categorias e produtos cadastrados.
- [x] Controle interativo de quantidade de itens.
- [x] Lançamento e remoção de itens na mesa em tempo real.
- [x] Avanço e finalização do pedido para a cozinha.

### 💻 **Web (Painel Administrativo & Cozinha)**

- [x] Login e autenticação de administradores.
- [x] Cadastro de categorias e novos produtos (pizzas, bebidas, etc.).
- [x] Visualização dos pedidos recebidos.
- [x] Atualização de status e andamento dos pedidos.

### 🛠️ **Backend (API REST)**

- [x] Autenticação via JWT (JSON Web Token).
- [x] Rotas para gerenciamento de categorias, produtos e pedidos.
- [x] Conexão com banco de dados relacional via Prisma ORM.

---

## 🛠️ Tecnologias Utilizadas

### **Backend**

- **Node.js** com **TypeScript**
- **Express**
- **Prisma ORM**
- **PostgreSQL / MySQL**

### **Mobile**

- **React Native** com **Expo** (Expo Router)
- **TypeScript**
- **Axios** (Consumo da API REST)
- **AsyncStorage** (Persistência local)

### **Web**

- **React.js** / **Next.js**
- **TypeScript**

---

## 🔧 Como Executar o Projeto

### 📋 **Pré-requisitos**

Certifique-se de ter instalado em sua máquina:

- [Git](https://git-scm.com)
- [Node.js](https://nodejs.org/en/) (versão 18 ou superior)
- Gerenciador de pacotes **npm** ou **yarn**
- [Expo Go](https://expo.dev/go) instalado no celular (para testar o mobile)

---

### 1️⃣ Clonar o Repositório

```bash
git clone [https://github.com/GeovanniIzidoro/FullStack-Pizzaria---WEB-Mobile.git](https://github.com/GeovanniIzidoro/FullStack-Pizzaria---WEB-Mobile.git)
cd FullStack-Pizzaria---WEB-Mobile


2️⃣ Configurar e Executar o Backend

cd backend
npm install
# Configure o arquivo .env com a URL do seu banco de dados e chave secreta
npx prisma migrate dev
npm run dev


3️⃣ Configurar e Executar a Aplicação Web


cd ../web
npm install
npm run dev


4️⃣ Configurar e Executar o Aplicativo Mobile


cd ../mobile
npm install
npx expo start


📦 Estrutura do Repositório


FullStack-Pizzaria---WEB-Mobile/
├── backend/    # API Node.js + Prisma + TypeScript
├── web/        # Painel Web em React / Next.js
└── mobile/     # Aplicativo Mobile em React Native + Expo
```
