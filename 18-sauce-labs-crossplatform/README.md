# 🌶️ Sauce Labs Cross-Platform Testing

[![Sauce Labs](https://img.shields.io/badge/Sauce%20Labs-E2231A?logo=saucelabs&logoColor=white)](https://saucelabs.com)
[![Appium](https://img.shields.io/badge/Appium-663399?logo=appium&logoColor=white)](https://appium.io)

Testes cross-platform em nuvem com Sauce Labs para Web e Mobile.

---

## 💰 Licença e Preços

| Plano | Preço | Recursos |
|-------|-------|----------|
| **Free Trial** | ✅ Gratuito | Trial limitado |
| **Free Open Source** | ✅ Gratuito | Para projetos OSS |
| **Team** | 💲 $149/mês | 3 parallel, 120 min VMs |
| **Enterprise** | 💲 Sob consulta | Customizado |

> **Boa notícia**: Sauce Labs oferece **plano gratuito para projetos open source**! Solicite em [saucelabs.com/open-source](https://saucelabs.com/open-source)

---

## 🆓 Alternativas Gratuitas

| Ferramenta | Licença | Recursos |
|------------|---------|----------|
| **[Selenium Grid](https://selenium.dev/documentation/grid)** | ✅ Gratuito | Self-hosted |
| **[Selenoid](https://aerokube.com/selenoid)** | ✅ Gratuito | Docker-based |
| **[Appium](https://appium.io)** | ✅ Gratuito | Mobile local |
| **[LambdaTest](https://lambdatest.com)** | Freemium | 60 min/mês grátis |
| **[TestingBot](https://testingbot.com)** | 💲 $29/mês | Mais barato |

### Montar Ambiente Local (100% Gratuito)

```bash
# Selenium Grid com Docker
docker run -d -p 4444:4444 selenium/standalone-chrome

# Appium para mobile
npm install -g appium
appium
```

---

## 📋 Pré-requisitos

- Conta no Sauce Labs
- Username e Access Key
- Selenium/Appium configurado

---

## 🛠️ Configuração

### 1. Obter Credenciais

1. Acesse [saucelabs.com](https://saucelabs.com)
2. Crie uma conta (free trial ou open source)
3. Vá em Account > User Settings
4. Copie Username e Access Key

### 2. Variáveis de Ambiente

```bash
export SAUCE_USERNAME="your_username"
export SAUCE_ACCESS_KEY="your_access_key"
```

---

## 🚀 Execução

### Web Testing

```javascript
const { Builder } = require('selenium-webdriver');

const capabilities = {
  browserName: 'chrome',
  browserVersion: 'latest',
  platformName: 'Windows 11',
  'sauce:options': {
    username: process.env.SAUCE_USERNAME,
    accessKey: process.env.SAUCE_ACCESS_KEY,
    name: 'My Test'
  }
};

const driver = new Builder()
  .usingServer('https://ondemand.us-west-1.saucelabs.com/wd/hub')
  .withCapabilities(capabilities)
  .build();
```

### Mobile Testing (Appium)

```javascript
const capabilities = {
  platformName: 'Android',
  'appium:deviceName': 'Google Pixel 6',
  'appium:platformVersion': '13',
  'appium:app': 'storage:filename=myapp.apk',
  'sauce:options': {
    username: process.env.SAUCE_USERNAME,
    accessKey: process.env.SAUCE_ACCESS_KEY
  }
};
```

---

## 🎯 Funcionalidades

- ✅ 2000+ browser/OS combinations
- ✅ Real mobile devices
- ✅ Emulators/Simulators
- ✅ Sauce Connect (local testing)
- ✅ Visual testing
- ✅ Error reporting
- ✅ CI/CD integration

---

## 📁 Estrutura

```
18-sauce-labs-crossplatform/
├── config/
│   ├── sauce.yml
│   └── capabilities/
│       ├── web.json
│       └── mobile.json
├── tests/
│   ├── web/
│   └── mobile/
├── package.json
└── README.md
```

---

## 👤 Autor

**Isaac Meneguini Albuquerque**
- 📧 isaacmeneguini@gmail.com
- 💼 [LinkedIn](https://www.linkedin.com/in/isaac-meneguini-albuquerque/)
