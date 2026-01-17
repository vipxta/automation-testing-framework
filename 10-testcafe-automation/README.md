# ☕ TestCafe Automation Framework

[![TestCafe](https://img.shields.io/badge/TestCafe-36B6E5?logo=testcafe&logoColor=white)](https://testcafe.io)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)](https://nodejs.org)

## 📋 Descrição

Framework de automação E2E utilizando **TestCafe** com **TypeScript**. TestCafe não requer WebDriver, roda direto no browser via proxy, e possui auto-wait integrado.

---

## 🚀 Features

- ✅ **No WebDriver** - Não precisa de drivers
- ✅ **Auto-Wait** - Espera automática
- ✅ **Cross-Browser** - Chrome, Firefox, Safari, Edge
- ✅ **Parallel Execution** - Execução paralela
- ✅ **Mobile Emulation** - Testes responsivos
- ✅ **Screenshots & Videos** - Evidências
- ✅ **CI/CD Ready** - Integração contínua

---

## 📦 Quick Start

```bash
# Instalar dependências
npm install

# Executar testes
npm test

# Executar em browser específico
npx testcafe chrome tests/
npx testcafe firefox tests/

# Executar em modo headless
npx testcafe chrome:headless tests/

# Executar com relatório
npx testcafe chrome tests/ --reporter html:report.html
```

---

## 📁 Estrutura

```
10-testcafe-automation/
├── tests/
│   ├── login.test.ts       # Testes de login
│   └── cart.test.ts        # Testes de carrinho
├── pages/
│   ├── LoginPage.ts        # Page Object
│   └── HomePage.ts         # Page Object
├── .testcaferc.json        # Configuração
├── package.json
└── README.md
```

---

## 🎯 Exemplo de Teste

```typescript
import { Selector } from 'testcafe';

fixture('Login Tests')
  .page('https://www.saucedemo.com');

test('Login with valid credentials', async t => {
  await t
    .typeText('#user-name', 'standard_user')
    .typeText('#password', 'secret_sauce')
    .click('#login-button')
    .expect(Selector('.title').innerText).eql('Products');
});
```
