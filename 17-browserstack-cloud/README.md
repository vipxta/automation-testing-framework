# ☁️ BrowserStack Cloud Testing

[![BrowserStack](https://img.shields.io/badge/BrowserStack-FF6C37?logo=browserstack&logoColor=white)](https://browserstack.com)
[![Selenium](https://img.shields.io/badge/Selenium-43B02A?logo=selenium&logoColor=white)](https://selenium.dev)

Testes em nuvem usando BrowserStack para execução cross-browser e cross-device.

---

## 💰 Licença e Preços

| Plano | Preço | Recursos |
|-------|-------|----------|
| **Free Trial** | ✅ Gratuito | 100 minutos de teste |
| **Live** | 💲 $29/mês | Testes manuais |
| **Automate** | 💲 $149/mês | Selenium/Playwright, 5 parallel |
| **Automate Pro** | 💲 $449/mês | 25 parallel |
| **App Automate** | 💲 $199/mês | Mobile testing |
| **Enterprise** | 💲 Sob consulta | Customizado |

> **Nota**: BrowserStack é **pago**, mas oferece **100 minutos grátis** para avaliação. Para projetos open source, há planos especiais.

---

## 🆓 Alternativas Gratuitas/Mais Baratas

| Ferramenta | Licença/Preço | Recursos |
|------------|--------------|----------|
| **[Selenium Grid](https://selenium.dev/documentation/grid)** | ✅ Gratuito | Self-hosted, configurável |
| **[Playwright](https://playwright.dev)** | ✅ Gratuito | Local, browsers incluso |
| **[Moon](https://aerokube.com/moon)** | ✅ Gratuito | Kubernetes-based grid |
| **[Selenoid](https://aerokube.com/selenoid)** | ✅ Gratuito | Docker-based grid |
| **[LambdaTest](https://lambdatest.com)** | Freemium | 60 min/mês grátis |
| **[TestingBot](https://testingbot.com)** | 💲 $29/mês | Mais barato |

### Montar Grid Local (100% Gratuito)

```bash
# Docker Selenium Grid
docker run -d -p 4444:4444 -p 7900:7900 --shm-size="2g" selenium/standalone-chrome

# Acessar: http://localhost:4444
```

---

## 📋 Pré-requisitos

- Conta no BrowserStack (free trial disponível)
- Username e Access Key
- Selenium/Playwright configurado no projeto

---

## 🛠️ Configuração

### 1. Obter Credenciais

1. Acesse [browserstack.com](https://browserstack.com)
2. Crie uma conta (free trial)
3. Vá em Account > Settings > Automate
4. Copie Username e Access Key

### 2. Configurar Variáveis de Ambiente

```bash
export BROWSERSTACK_USERNAME="your_username"
export BROWSERSTACK_ACCESS_KEY="your_access_key"
```

### 3. Instalar SDK

```bash
# Node.js
npm install browserstack-local

# Python
pip install browserstack-sdk

# Java
# Adicionar ao pom.xml/build.gradle
```

---

## 🚀 Execução

### JavaScript (Selenium WebDriver)

```javascript
const { Builder } = require('selenium-webdriver');

const capabilities = {
  'bstack:options': {
    os: 'Windows',
    osVersion: '11',
    browserVersion: 'latest',
    userName: process.env.BROWSERSTACK_USERNAME,
    accessKey: process.env.BROWSERSTACK_ACCESS_KEY,
  },
  browserName: 'Chrome',
};

const driver = new Builder()
  .usingServer('https://hub-cloud.browserstack.com/wd/hub')
  .withCapabilities(capabilities)
  .build();

await driver.get('https://example.com');
await driver.quit();
```

### Python (Selenium)

```python
from selenium import webdriver
import os

options = {
    'os': 'Windows',
    'osVersion': '11',
    'browserName': 'Chrome',
    'browserVersion': 'latest',
}

driver = webdriver.Remote(
    command_executor=f'https://{os.environ["BROWSERSTACK_USERNAME"]}:{os.environ["BROWSERSTACK_ACCESS_KEY"]}@hub-cloud.browserstack.com/wd/hub',
    options=webdriver.ChromeOptions()
)

driver.get('https://example.com')
driver.quit()
```

---

## 🎯 Funcionalidades

- ✅ 3000+ combinações browser/OS
- ✅ Real devices (mobile)
- ✅ Local testing (sites internos)
- ✅ Visual testing
- ✅ Integração CI/CD
- ✅ Video recording

---

## 📁 Estrutura

```
17-browserstack-cloud/
├── config/
│   ├── browserstack.yml
│   └── capabilities.json
├── tests/
│   ├── crossbrowser.spec.js
│   └── mobile.spec.js
├── package.json
└── README.md
```

---

## 👤 Autor

**Isaac Meneguini Albuquerque**
- 📧 isaacmeneguini@gmail.com
- 💼 [LinkedIn](https://www.linkedin.com/in/isaac-meneguini-albuquerque/)
