# 🌲 Cypress E2E Framework

[![Cypress](https://img.shields.io/badge/Cypress-17202C?logo=cypress&logoColor=white)](https://cypress.io)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://typescriptlang.org)

## 📋 Descrição

Framework completo de testes E2E utilizando **Cypress** com **TypeScript**, implementando padrões de mercado como Page Object Model, Custom Commands, Fixtures e relatórios com Mochawesome.

---

## 🚀 Features

- ✅ **Page Object Model** - Estrutura organizada e reutilizável
- ✅ **Custom Commands** - Comandos personalizados para ações comuns
- ✅ **TypeScript** - Tipagem estática e autocomplete
- ✅ **Fixtures** - Dados de teste centralizados
- ✅ **Mochawesome Reports** - Relatórios HTML profissionais
- ✅ **Screenshots & Videos** - Evidências automáticas
- ✅ **CI/CD Ready** - Integração com pipelines

---

## 📦 Instalação

```bash
# Clonar e instalar dependências
cd 01-cypress-e2e-framework
npm install

# Abrir Cypress (modo interativo)
npm run cy:open

# Executar testes (modo headless)
npm run cy:run

# Gerar relatórios
npm run report
```

---

## 📁 Estrutura do Projeto

```
01-cypress-e2e-framework/
├── cypress/
│   ├── e2e/                    # Arquivos de teste
│   │   ├── login.cy.ts         # Testes de login
│   │   ├── cart.cy.ts          # Testes de carrinho
│   │   └── checkout.cy.ts      # Testes de checkout
│   ├── fixtures/               # Dados de teste
│   │   └── users.json          # Usuários de teste
│   ├── pages/                  # Page Objects
│   │   ├── LoginPage.ts        # Página de login
│   │   ├── HomePage.ts         # Página inicial
│   │   └── CartPage.ts         # Página do carrinho
│   └── support/                # Configurações e comandos
│       ├── commands.ts         # Custom commands
│       └── e2e.ts              # Setup global
├── cypress.config.ts           # Configuração principal
├── package.json                # Dependências
└── tsconfig.json               # Config TypeScript
```

---

## 🎯 Exemplo de Teste

```typescript
// Teste de login com Page Object
describe('Login Tests', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

  it('should login with valid credentials', () => {
    LoginPage.fillEmail('user@test.com');
    LoginPage.fillPassword('password123');
    LoginPage.clickSubmit();
    
    cy.url().should('include', '/dashboard');
    cy.contains('Welcome').should('be.visible');
  });
});
```

---

## 📊 Tecnologias

| Tecnologia | Versão | Uso |
|------------|--------|-----|
| Cypress | 13.x | Framework de testes |
| TypeScript | 5.x | Linguagem |
| Mochawesome | 7.x | Relatórios |
| Faker.js | 8.x | Dados dinâmicos |
