<h1 align="center"> Gerenciador de Produtos</h1>

<p align="center">
  <img src="./public/preview.png" width="100%">
</p>

<p align="center">
  Aplicação web para gerenciamento de produtos de e-commerce desenvolvida como desafio técnico para vaga Front-End Júnior.
</p>

<p align="center">
  <a href="#tecnologias">Tecnologias</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#funcionalidades">Funcionalidades</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#execucao">Execução</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#decisoes">Decisões Técnicas</a>
</p>

---

## 🚀 Tecnologias <a id="tecnologias"></a>

- React
- TypeScript
- SCSS
- Vite
- json-server
- Vitest

---

## ✨ Funcionalidades <a id="funcionalidades"></a>

- Cadastro de produtos
- Edição de produtos
- Exclusão de produtos
- Filtros por categoria, faixa de preço e status
- Validação de formulário
- Feedback visual de carregamento, erro e sucesso
- Busca de categorias com e sem acento
- Layout responsivo para desktop e mobile
- Teste de regra de negócio utilizando Vitest

---

## ⚙️ Como executar o projeto <a id="execucao"></a>

### Instalar dependências

```bash
npm install
```

### Rodar o frontend

```bash
npm run dev
```

### Rodar a API fake

```bash
npx json-server db.json --port 3000
```

### Rodar os testes

```bash
npm run test
```

---

## 🧠 Decisões técnicas <a id="decisoes"></a>

- Escolhi React por já possuir conhecimento prévio e por estar aprofundando meus estudos em JavaScript e React.
- A lógica dos filtros foi separada para deixar o código mais organizado, reutilizável e facilitar os testes.
- O json-server foi utilizado para simular uma API REST e permitir testes de envio e coleta de dados.
- O Vitest foi utilizado para validar a regra de negócio dos filtros e garantir o funcionamento esperado.

---

Feito com 💜 por **[AlissonFA](https://www.linkedin.com/in/alissonfa/)**