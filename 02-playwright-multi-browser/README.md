# 🎭 Playwright Multi-Browser Testing

[![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://typescriptlang.org)

## 📋 Descrição

Framework de automação cross-browser utilizando **Playwright** com suporte a Chrome, Firefox, Safari e Edge. Inclui testes paralelos, screenshots, videos e traces para debug.

---

## 🚀 Features

- ✅ **Cross-Browser** - Chrome, Firefox, Safari, Edge
- ✅ **Parallel Execution** - Testes em paralelo
- ✅ **Auto-Wait** - Espera inteligente de elementos
- ✅ **Screenshots & Videos** - Evidências automáticas
- ✅ **Trace Viewer** - Debug visual de falhas
- ✅ **API Testing** - Testes de API integrados
- ✅ **Mobile Emulation** - Emulação de dispositivos

---

## 📦 Quick Start

```bash
# Instalar dependências
npm install

# Instalar browsers
npx playwright install

# Executar testes
npm test

# Executar em browser específico
npm run test:chrome
npm run test:firefox

# Modo UI (debug visual)
npm run test:ui

# Gerar relatório
npm run report
```

---

## 📁 Estrutura

```
02-playwright-multi-browser/
├── tests/
│   ├── login.spec.ts       # Testes de login
│   ├── cart.spec.ts        # Testes de carrinho
│   └── api.spec.ts         # Testes de API
├── pages/
│   ├── LoginPage.ts        # Page Object
│   └── HomePage.ts         # Page Object
├── playwright.config.ts    # Configuração
└── package.json
```

---

## 🎯 Exemplo de Teste

```typescript
import { test, expect } from '@playwright/test';

test('login com credenciais válidas', async ({ page }) => {
  await page.goto('/login');
  await page.fill('[data-test="username"]', 'user');
  await page.fill('[data-test="password"]', 'pass');
  await page.click('[data-test="login-button"]');
  
  await expect(page).toHaveURL(/inventory/);
});
```

---

## 📊 Browsers Suportados

| Browser | Engine | Status |
|---------|--------|--------|
| Chrome | Chromium | ✅ |
| Firefox | Gecko | ✅ |
| Safari | WebKit | ✅ |
| Edge | Chromium | ✅ |
