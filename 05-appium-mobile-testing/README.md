# 📱 Appium Mobile Testing Framework

[![Appium](https://img.shields.io/badge/Appium-663399?logo=appium&logoColor=white)](https://appium.io)
[![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white)](https://python.org)
[![Android](https://img.shields.io/badge/Android-3DDC84?logo=android&logoColor=white)](https://developer.android.com)
[![iOS](https://img.shields.io/badge/iOS-000000?logo=apple&logoColor=white)](https://developer.apple.com)

## 📋 Descrição

Framework de automação mobile utilizando **Appium** com **Python** para testes de aplicativos Android e iOS (nativos, híbridos e web mobile).

---

## 🚀 Features

- ✅ **Cross-Platform** - Android e iOS
- ✅ **Apps Nativos** - Testes de apps nativos
- ✅ **Apps Híbridos** - WebViews suportados
- ✅ **Web Mobile** - Browsers mobile
- ✅ **Page Object Model** - Estrutura organizada
- ✅ **Gestures** - Swipe, pinch, zoom
- ✅ **Parallel Execution** - Device farms

---

## 📦 Quick Start

```bash
# Instalar Appium
npm install -g appium
appium driver install uiautomator2  # Android
appium driver install xcuitest      # iOS

# Instalar dependências Python
pip install -r requirements.txt

# Iniciar servidor Appium
appium

# Executar testes
pytest tests/ -v --html=report.html
```

---

## 📁 Estrutura

```
05-appium-mobile-testing/
├── tests/
│   ├── test_login.py       # Testes de login
│   └── conftest.py         # Fixtures Pytest
├── pages/
│   ├── base_page.py        # Page Object base
│   └── login_page.py       # Page Object login
├── config/
│   └── capabilities.py     # Desired Capabilities
├── requirements.txt
└── README.md
```

---

## 🎯 Exemplo de Teste

```python
def test_login_success(driver):
    login_page = LoginPage(driver)
    login_page.enter_username("user@test.com")
    login_page.enter_password("password123")
    login_page.tap_login()
    
    assert login_page.is_home_displayed()
```
