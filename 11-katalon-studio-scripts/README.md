# 🎯 Katalon Studio Scripts

[![Katalon](https://img.shields.io/badge/Katalon-0D9488?logo=katalon&logoColor=white)](https://katalon.com)
[![Groovy](https://img.shields.io/badge/Groovy-4298B8?logo=apache-groovy&logoColor=white)](https://groovy-lang.org)

Scripts de automação para Katalon Studio com keyword-driven testing e integração CI/CD.

---

## 💰 Licença e Preços

| Edição | Preço | Recursos |
|--------|-------|----------|
| **Free** | ✅ **Gratuito** | IDE completa, Web/Mobile/API testing, Record & Playback |
| **Platform Starter** | 💲 $175/mês | + TestOps, 2000 execuções/mês |
| **Platform Business** | 💲 $399/mês | + Parallel, Unlimited executions |
| **Platform Enterprise** | 💲 Sob consulta | + Private Cloud, SSO |

> **Boa notícia**: A versão **Free é muito completa** e suficiente para a maioria dos projetos! Inclui automação Web, Mobile e API.

---

## 🆓 Alternativas 100% Open Source

| Ferramenta | Licença | Comparação |
|------------|---------|------------|
| **[Cypress](https://cypress.io)** | MIT | Mais moderno, JS-based |
| **[Playwright](https://playwright.dev)** | Apache 2.0 | Multi-browser, Microsoft |
| **[Selenium](https://selenium.dev)** | Apache 2.0 | Padrão da indústria |
| **[Robot Framework](https://robotframework.org)** | Apache 2.0 | Keyword-driven (similar) |

---

## 📋 Pré-requisitos

- Sistema Operacional: Windows, macOS ou Linux
- Java JDK 8 ou superior (incluso no Katalon)
- Mínimo 4GB RAM (recomendado 8GB)
- Espaço em disco: 2GB+

---

## 🛠️ Instalação

### 1. Download do Katalon Studio

```bash
# Acesse: https://katalon.com/download
# Faça login (gratuito) e baixe a versão para seu SO
```

### 2. Instalação

```bash
# Windows
# Execute o instalador .exe

# macOS
# Arraste para Applications

# Linux
tar -xzf Katalon_Studio_Linux_64.tar.gz
cd Katalon_Studio_Linux_64
./katalon
```

### 3. Ativação

1. Abra o Katalon Studio
2. Faça login com sua conta Katalon
3. Selecione licença Free (ou paga se tiver)
4. Comece a usar!

---

## 🚀 Execução

### Via GUI

1. Abra o Katalon Studio
2. File > Open Project > Selecione este projeto
3. Clique com direito no Test Suite > Run

### Via CLI (Requer licença Runtime Engine)

```bash
# Windows
katalonc -noSplash -runMode=console -projectPath="path/to/project.prj" -testSuitePath="Test Suites/Regression"

# Linux/macOS
./katalonc -noSplash -runMode=console -projectPath="path/to/project.prj" -testSuitePath="Test Suites/Regression"
```

### Via Docker

```bash
docker run -v $(pwd):/katalon/project katalonstudio/katalon \
  -browserType="Chrome" \
  -projectPath="/katalon/project/project.prj" \
  -testSuitePath="Test Suites/Regression"
```

---

## 🎯 Funcionalidades

- ✅ Keyword-Driven Testing
- ✅ Record & Playback
- ✅ Data-Driven Testing
- ✅ Web, Mobile, API Testing
- ✅ Integração CI/CD
- ✅ Relatórios HTML

---

## 📁 Estrutura

```
11-katalon-studio-scripts/
├── Test Cases/
│   ├── Login/
│   │   ├── TC_Login_Valid.tc
│   │   └── TC_Login_Invalid.tc
│   └── Checkout/
├── Test Suites/
│   ├── Smoke.ts
│   └── Regression.ts
├── Object Repository/
├── Keywords/
│   └── CustomKeywords.groovy
├── Data Files/
└── README.md
```

---

## 👤 Autor

**Isaac Meneguini Albuquerque**
- 📧 isaacmeneguini@gmail.com
- 💼 [LinkedIn](https://www.linkedin.com/in/isaac-meneguini-albuquerque/)
