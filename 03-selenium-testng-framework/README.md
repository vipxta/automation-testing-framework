# 🕷️ Selenium WebDriver + TestNG Framework

[![Selenium](https://img.shields.io/badge/Selenium-43B02A?logo=selenium&logoColor=white)](https://selenium.dev)
[![Java](https://img.shields.io/badge/Java-ED8B00?logo=openjdk&logoColor=white)](https://java.com)
[![TestNG](https://img.shields.io/badge/TestNG-FF7300?logo=testng&logoColor=white)](https://testng.org)

## 📋 Descrição

Framework de automação web utilizando **Selenium WebDriver** com **TestNG** e **Java**. Implementa Page Object Model, WebDriverManager para gestão de drivers e ExtentReports para relatórios.

---

## 🚀 Features

- ✅ **Page Object Model** - Estrutura organizada
- ✅ **WebDriverManager** - Download automático de drivers
- ✅ **TestNG** - Framework de testes robusto
- ✅ **Data Provider** - Testes data-driven
- ✅ **ExtentReports** - Relatórios HTML profissionais
- ✅ **Parallel Execution** - Execução paralela
- ✅ **Cross-Browser** - Chrome, Firefox, Edge

---

## 📦 Quick Start

```bash
# Clonar e navegar
cd 03-selenium-testng-framework

# Compilar e executar testes
mvn clean test

# Executar suite específica
mvn test -DsuiteXmlFile=testng.xml

# Gerar relatório
mvn surefire-report:report
```

---

## 📁 Estrutura

```
03-selenium-testng-framework/
├── src/
│   ├── main/java/
│   │   ├── pages/           # Page Objects
│   │   ├── utils/           # Utilitários
│   │   └── config/          # Configurações
│   └── test/java/
│       └── tests/           # Classes de teste
├── resources/
│   └── testng.xml          # Suite de testes
├── pom.xml                  # Dependências Maven
└── README.md
```

---

## 🎯 Exemplo de Teste

```java
@Test(description = "Login com credenciais válidas")
public void testLoginSuccess() {
    loginPage.enterUsername("standard_user");
    loginPage.enterPassword("secret_sauce");
    loginPage.clickLogin();
    
    Assert.assertTrue(homePage.isProductsDisplayed());
}
```
