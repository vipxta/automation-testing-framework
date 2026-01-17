# ☕ Rest-Assured Framework

[![Rest-Assured](https://img.shields.io/badge/Rest--Assured-4DB33D?logo=java&logoColor=white)](https://rest-assured.io)
[![Java](https://img.shields.io/badge/Java-ED8B00?logo=openjdk&logoColor=white)](https://java.com)
[![JUnit](https://img.shields.io/badge/JUnit-25A162?logo=junit5&logoColor=white)](https://junit.org)

## 📋 Descrição

Framework de testes de API REST utilizando **Rest-Assured** com **Java**. Rest-Assured oferece DSL fluente para testes de API em Java.

---

## 🚀 Features

- ✅ **Fluent DSL** - Sintaxe given/when/then
- ✅ **JSON/XML** - Suporte a ambos formatos
- ✅ **JsonPath** - Extração de dados
- ✅ **Schema Validation** - Validação de schema
- ✅ **Authentication** - Basic, OAuth, JWT
- ✅ **Request Specification** - Templates reusáveis
- ✅ **Allure Reports** - Relatórios detalhados

---

## 📦 Quick Start

```bash
# Executar testes
mvn clean test

# Executar com relatório
mvn clean test allure:serve
```

---

## 🎯 Exemplo

```java
given()
    .baseUri("https://api.example.com")
    .header("Authorization", "Bearer " + token)
.when()
    .get("/products")
.then()
    .statusCode(200)
    .body("size()", greaterThan(0));
```
