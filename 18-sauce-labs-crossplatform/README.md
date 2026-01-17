# 🌶️ Sauce Labs Cross-Platform Testing

[![Sauce Labs](https://img.shields.io/badge/Sauce%20Labs-E2231A?logo=saucelabs&logoColor=white)](https://saucelabs.com)
[![Selenium](https://img.shields.io/badge/Selenium-43B02A?logo=selenium&logoColor=white)](https://selenium.dev)
[![Appium](https://img.shields.io/badge/Appium-663399?logo=appium&logoColor=white)](https://appium.io)

## 📋 Descrição

Testes cross-platform em **Sauce Labs** com suporte a Web (Selenium) e Mobile (Appium). Sauce Labs oferece execução paralela em centenas de combinações de browser/OS.

---

## 🚀 Features

- ✅ **Virtual Machines** - VMs para Web testing
- ✅ **Real Devices** - Dispositivos reais mobile
- ✅ **Parallel Execution** - Execução massiva paralela
- ✅ **Video Recording** - Gravação automática
- ✅ **Screenshots** - Captura de tela
- ✅ **Network Logs** - HAR files
- ✅ **Visual Testing** - Screener

---

## 📦 Quick Start

```bash
# Configurar credenciais
export SAUCE_USERNAME="your_username"
export SAUCE_ACCESS_KEY="your_access_key"

# Executar testes
pytest tests/ --sauce
```

---

## 📁 Estrutura

```
18-sauce-labs-crossplatform/
├── tests/
│   ├── test_web.py         # Testes web
│   └── test_mobile.py      # Testes mobile
├── config/
│   └── capabilities.py     # Capabilities
├── requirements.txt
└── README.md
```
