# 🥒 Cucumber BDD Framework

[![Cucumber](https://img.shields.io/badge/Cucumber-23D96C?logo=cucumber&logoColor=white)](https://cucumber.io)
[![Java](https://img.shields.io/badge/Java-ED8B00?logo=openjdk&logoColor=white)](https://java.com)
[![Gherkin](https://img.shields.io/badge/Gherkin-4DB33D?logo=cucumber&logoColor=white)](https://cucumber.io/docs/gherkin/)

## 📋 Descrição

Framework BDD (Behavior-Driven Development) utilizando **Cucumber** com **Java** e cenários escritos em **Gherkin**. Permite colaboração entre devs, QAs e stakeholders.

---

## 🚀 Features

- ✅ **Gherkin** - Cenários em linguagem natural
- ✅ **Step Definitions** - Mapeamento Java
- ✅ **Hooks** - Before/After
- ✅ **Data Tables** - Dados tabulares
- ✅ **Scenario Outline** - Parametrização
- ✅ **Tags** - Filtragem de testes
- ✅ **Reports** - Cucumber Reports

---

## 📦 Quick Start

```bash
# Executar testes
mvn clean test

# Executar com tags
mvn test -Dcucumber.filter.tags="@smoke"

# Gerar relatório
mvn verify
```

---

## 📁 Estrutura

```
09-cucumber-bdd-framework/
├── src/test/
│   ├── java/
│   │   └── steps/              # Step Definitions
│   │       ├── LoginSteps.java
│   │       └── Hooks.java
│   └── resources/
│       └── features/           # Arquivos .feature
│           └── login.feature
├── pom.xml
└── README.md
```
