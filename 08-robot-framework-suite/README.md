# 🤖 Robot Framework Suite

[![Robot Framework](https://img.shields.io/badge/Robot%20Framework-000000?logo=robot-framework&logoColor=white)](https://robotframework.org)
[![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white)](https://python.org)
[![Selenium](https://img.shields.io/badge/Selenium-43B02A?logo=selenium&logoColor=white)](https://selenium.dev)

## 📋 Descrição

Suite de testes BDD utilizando **Robot Framework** com **SeleniumLibrary**. Robot Framework usa sintaxe keyword-driven, permitindo testes legíveis por não-programadores.

---

## 🚀 Features

- ✅ **Keyword-Driven** - Sintaxe legível
- ✅ **SeleniumLibrary** - Automação web
- ✅ **BDD Style** - Given/When/Then
- ✅ **Data-Driven** - Testes parametrizados
- ✅ **Custom Keywords** - Keywords reutilizáveis
- ✅ **HTML Reports** - Relatórios detalhados
- ✅ **Parallel Execution** - Via Pabot

---

## 📦 Quick Start

```bash
# Instalar dependências
pip install -r requirements.txt

# Executar todos os testes
robot tests/

# Executar teste específico
robot tests/login.robot

# Executar com tags
robot --include smoke tests/

# Executar em paralelo
pabot --processes 4 tests/
```

---

## 📁 Estrutura

```
08-robot-framework-suite/
├── tests/
│   ├── login.robot         # Testes de login
│   └── cart.robot          # Testes de carrinho
├── resources/
│   ├── common.resource     # Keywords comuns
│   └── pages/
│       ├── login_page.resource
│       └── home_page.resource
├── keywords/
│   └── custom_keywords.py  # Keywords Python
├── requirements.txt
└── README.md
```
