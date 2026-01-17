# 🥋 Karate DSL Suite

[![Karate](https://img.shields.io/badge/Karate-DSL-green)](https://karatelabs.github.io/karate/)
[![Cucumber](https://img.shields.io/badge/Gherkin-23D96C?logo=cucumber&logoColor=white)](https://cucumber.io)

## 📋 Descrição

Framework de testes de API com **Karate DSL**. Karate combina sintaxe Gherkin com capacidades de API testing, sem necessidade de Step Definitions em Java.

---

## 🚀 Features

- ✅ **Gherkin Syntax** - Testes legíveis
- ✅ **No Step Definitions** - Sem código Java
- ✅ **JSON/XML Native** - Suporte nativo
- ✅ **Schema Validation** - Validação de schema
- ✅ **Data-Driven** - Scenario Outline
- ✅ **Parallel Execution** - Execução paralela
- ✅ **Mock Server** - Server-side mocking

---

## 📦 Quick Start

```bash
mvn clean test
mvn test -Dtest=TestRunner
```

---

## 🎯 Exemplo

```gherkin
Scenario: Get user by ID
  Given url 'https://api.example.com/users/1'
  When method get
  Then status 200
  And match response.id == 1
```
