# 🔷 Selenium + NUnit (C# SDET Framework)

[![C#](https://img.shields.io/badge/C%23-239120?logo=csharp&logoColor=white)](https://docs.microsoft.com/dotnet/csharp/)
[![.NET](https://img.shields.io/badge/.NET-512BD4?logo=dotnet&logoColor=white)](https://dotnet.microsoft.com/)
[![NUnit](https://img.shields.io/badge/NUnit-FF4500?logo=nunit&logoColor=white)](https://nunit.org/)

## 📋 Descrição

Framework SDET (Software Development Engineer in Test) utilizando **C#**, **.NET 8**, **Selenium WebDriver** e **NUnit**. Ideal para profissionais que trabalham em ambientes Microsoft/.NET.

---

## 🚀 Features

- ✅ **NUnit 3** - Framework de testes robusto
- ✅ **Page Object Model** - Arquitetura organizada
- ✅ **Fluent Assertions** - Assertions legíveis
- ✅ **ExtentReports** - Relatórios HTML
- ✅ **Parallel Execution** - Testes paralelos
- ✅ **Dependency Injection** - Arquitetura limpa
- ✅ **Allure Reports** - Integração opcional

---

## 📦 Quick Start

```bash
# Restaurar pacotes
dotnet restore

# Executar testes
dotnet test

# Executar com filtro
dotnet test --filter "Category=Smoke"

# Gerar relatório
dotnet test --logger "html;logfilename=report.html"
```

---

## 📁 Estrutura

```
04-selenium-nunit-csharp/
├── Pages/
│   ├── LoginPage.cs        # Page Object
│   └── HomePage.cs         # Page Object
├── Tests/
│   ├── LoginTests.cs       # Testes de login
│   └── BaseTest.cs         # Classe base
├── Utils/
│   ├── DriverFactory.cs    # Factory de WebDriver
│   └── ConfigReader.cs     # Leitura de configs
├── SeleniumNUnit.csproj    # Projeto .NET
└── appsettings.json        # Configurações
```

---

## 🎯 Exemplo de Teste

```csharp
[Test, Category("Smoke")]
public void Login_WithValidCredentials_ShouldRedirectToProducts()
{
    _loginPage.EnterUsername("standard_user");
    _loginPage.EnterPassword("secret_sauce");
    _loginPage.ClickLogin();
    
    Assert.That(_homePage.IsProductsDisplayed(), Is.True);
}
```
