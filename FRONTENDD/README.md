# AutoLog — Frontend

Projeto React + Vite com as telas de **Login (Funcionário e Administrador)** do Figma.

## Como rodar

Você precisa ter o **Node.js** instalado (versão 18 ou superior). Se não tiver:
https://nodejs.org (baixe a versão LTS)

Depois, no terminal, dentro da pasta do projeto:

```bash
# 1. instalar as dependências (só precisa fazer isso uma vez)
npm install

# 2. rodar o projeto em modo desenvolvimento
npm run dev
```

Vai abrir automaticamente em `http://localhost:5173`.

## Rotas disponíveis

- `/login/funcionario` → tela de login com "Funcionário" pré-selecionado
- `/login/admin` → tela de login com "Administrador" pré-selecionado
- `/dashboard` → tela temporária, só para fechar o fluxo (login funciona de verdade: valida campos, salva sessão no `localStorage` e redireciona)

## Estrutura

```
src/
  pages/
    LoginPage.jsx   -> tela de login (Funcionário/Admin, é a mesma tela com toggle)
    LoginPage.css
    Dashboard.jsx    -> placeholder até você mandar o print do dashboard real
    Dashboard.css
  styles/
    index.css        -> variáveis globais de cor/tema (tokens)
  App.jsx             -> rotas
  main.jsx            -> entrada da aplicação
```

## Próximos passos

Manda os prints das próximas telas (Dashboard, Produtos, Categorias, Entradas, Saídas, Alertas, Relatórios, Usuários) que eu vou montando uma por uma, reaproveitando os tokens de cor já definidos em `src/styles/index.css`.
