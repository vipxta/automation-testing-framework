# 📨 Postman + Newman API Testing

[![Postman](https://img.shields.io/badge/Postman-FF6C37?logo=postman&logoColor=white)](https://postman.com)
[![Newman](https://img.shields.io/badge/Newman-FF6C37?logo=postman&logoColor=white)](https://learning.postman.com/docs/collections/using-newman-cli/command-line-integration-with-newman/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://javascript.com)

## 📋 Descrição

Automação de testes de API utilizando **Postman Collections** e **Newman** para execução via linha de comando. Ideal para integração CI/CD.

---

## 🚀 Features

- ✅ **Postman Collections** - Organização de requests
- ✅ **Environments** - Variáveis de ambiente
- ✅ **Pre-request Scripts** - Setup antes da request
- ✅ **Test Scripts** - Validações pós-request
- ✅ **Newman CLI** - Execução automatizada
- ✅ **HTML Reports** - Relatórios visuais
- ✅ **CI/CD Ready** - GitHub Actions, Jenkins

---

## 📦 Quick Start

```bash
# Instalar Newman globalmente
npm install -g newman newman-reporter-htmlextra

# Executar collection
newman run collections/api_tests.json

# Executar com environment
newman run collections/api_tests.json -e environments/staging.json

# Gerar relatório HTML
newman run collections/api_tests.json -r htmlextra --reporter-htmlextra-export report.html
```

---

## 📁 Estrutura

```
13-postman-newman-api/
├── collections/
│   ├── api_tests.json       # Coleção principal
│   └── smoke_tests.json     # Testes smoke
├── environments/
│   ├── staging.json         # Ambiente staging
│   └── production.json      # Ambiente produção
├── tests/
│   └── test_scripts.js      # Scripts de teste
└── README.md
```
