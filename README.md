# 🚀 Express API com TypeScript

Este projeto é uma API simples criada com **Express** e **TypeScript**, servindo como base para o desenvolvimento de aplicações back-end modernas e tipadas.

---

## 📖 Descrição do Projeto

O objetivo deste projeto é fornecer uma estrutura inicial para construir APIs REST utilizando **Node.js**, **Express** e **TypeScript**.  
Ele já vem configurado com:

- Estrutura de pastas organizada (controllers, routes, etc.)
- Configuração de TypeScript (`tsconfig.json`)
- Scripts para desenvolvimento, build e execução
- Rotas de exemplo (`/api/users`)

---

## ⚙️ Requisitos

Antes de começar, você precisa ter instalado em sua máquina:

- [Node.js](https://nodejs.org/) (>= 18.x)
- [npm](https://www.npmjs.com/) (>= 9.x) ou [yarn](https://yarnpkg.com/)

---

## 📦 Instalação

Clone o repositório:

```bash
git clone https://github.com/FranciscoGSilverio/C214-Eng-Software.git
cd C214-Eng-Software.git
```

Instale as dependências

```bash
npm install
```

Inicie em modo de desenvolvimento
```bash
npm run dev
```

Ou faça a build
```bash
npm run build
```

Estrutura de pastas:

```bash
C214-Eng-Software.git/
│── src/
│   ├── index.ts           # Ponto de entrada da aplicação
│   ├── routes/            # Definição das rotas
│   │    └── userRoutes.ts
│   ├── controllers/       # Controladores (lógica de negócio)
│   │    └── userController.ts
│── tsconfig.json          # Configurações do TypeScript
│── package.json           # Scripts e dependências
│── README.md              # Documentação do projeto

```
--
## Resolução do conflito de merge

Ambos os colaboradores modificaram a mesma linha de código no arquivo index.js.

Para resolver foi necessário atualizar o repositório local e aceitar a mudança que julgar adequada. No caso foi mantida a mudança puxada do repositório, não a local

--
## Resolução da regressão identificada pelos testes

Ao gerar uma regressão na implementação de um controller, o teste unitário referente a função modificada foi quebrado.

![Alt text](./assets/test-error.png)

Para que o teste funcionasse novamente, foi necessário atualizar a função para que atenda aos requisitos.

