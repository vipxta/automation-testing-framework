# 📊 Katalon Studio Scripts

[![Katalon](https://img.shields.io/badge/Katalon-0D47A1?logo=katalon&logoColor=white)](https://katalon.com)
[![Groovy](https://img.shields.io/badge/Groovy-4298B8?logo=apache-groovy&logoColor=white)](https://groovy-lang.org)

## 📋 Descrição

Scripts e keywords customizadas para **Katalon Studio**. Katalon é uma plataforma de automação que combina Record & Playback com scripting em Groovy.

---

## 🚀 Features

- ✅ **Groovy Scripts** - Scripts customizados
- ✅ **Custom Keywords** - Keywords reutilizáveis
- ✅ **Test Listeners** - Hooks Before/After
- ✅ **Data-Driven** - Testes parametrizados
- ✅ **Object Repository** - Gestão de elementos
- ✅ **Reports** - Relatórios integrados
- ✅ **CI/CD** - Katalon Runtime Engine

---

## 📦 Quick Start

```bash
# Abrir projeto no Katalon Studio
# File > Open Project > Selecionar pasta

# Executar via linha de comando (Katalon Runtime Engine)
katalonc -noSplash -runMode=console \
  -projectPath="/path/to/project" \
  -testSuitePath="Test Suites/LoginSuite" \
  -browserType="Chrome"
```

---

## 📁 Estrutura

```
11-katalon-studio-scripts/
├── Keywords/
│   └── com/custom/
│       ├── LoginKeywords.groovy
│       └── CommonKeywords.groovy
├── Scripts/
│   └── LoginTest/
│       └── Script1.groovy
├── TestCases/
│   └── LoginTest.tc
└── README.md
```
