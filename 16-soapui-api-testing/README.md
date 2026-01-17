# 🧼 SoapUI API Testing

[![SoapUI](https://img.shields.io/badge/SoapUI-FCDC00?logo=soapui&logoColor=black)](https://www.soapui.org)
[![Groovy](https://img.shields.io/badge/Groovy-4298B8?logo=apache-groovy&logoColor=white)](https://groovy-lang.org)

## 📋 Descrição

Testes de APIs SOAP e REST utilizando **SoapUI** com scripts **Groovy**. SoapUI é uma ferramenta open-source para testes funcionais de web services.

---

## 🚀 Features

- ✅ **SOAP Testing** - Web services SOAP
- ✅ **REST Testing** - APIs RESTful
- ✅ **Groovy Scripts** - Scripts customizados
- ✅ **Assertions** - Validações diversas
- ✅ **Data-Driven** - Testes com dados externos
- ✅ **Mock Services** - Simulação de serviços
- ✅ **Security Testing** - Testes de segurança

---

## 📦 Quick Start

```bash
# Executar via linha de comando (SoapUI Pro)
testrunner.sh -s "TestSuite" -r project.xml

# Executar com Maven
mvn test -Dsoapui.projectFile=project.xml
```

---

## 📁 Estrutura

```
16-soapui-api-testing/
├── projects/
│   └── api_tests.xml       # Projeto SoapUI
├── scripts/
│   ├── setup.groovy        # Script de setup
│   └── assertions.groovy   # Assertions customizadas
└── README.md
```
