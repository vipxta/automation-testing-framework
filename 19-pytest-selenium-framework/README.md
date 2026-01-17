# 🐍 Pytest + Selenium Framework

[![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white)](https://python.org)
[![Pytest](https://img.shields.io/badge/Pytest-0A9EDC?logo=pytest&logoColor=white)](https://pytest.org)
[![Selenium](https://img.shields.io/badge/Selenium-43B02A?logo=selenium&logoColor=white)](https://selenium.dev)

## 📋 Descrição

Framework de automação web utilizando **Pytest** com **Selenium** e relatórios **Allure**. Combina a simplicidade do Python com poder do Pytest.

---

## 🚀 Features

- ✅ **Pytest Fixtures** - Setup/teardown flexível
- ✅ **Page Object Model** - Estrutura organizada
- ✅ **Parametrize** - Testes data-driven
- ✅ **Markers** - Categorização de testes
- ✅ **Allure Reports** - Relatórios interativos
- ✅ **Parallel Execution** - pytest-xdist
- ✅ **Screenshots** - Captura em falhas

---

## 📦 Quick Start

```bash
pip install -r requirements.txt
pytest tests/ -v --html=report.html
pytest tests/ --alluredir=allure-results && allure serve allure-results
```
