# 🏗️ Tricentis Tosca Integration

[![Tosca](https://img.shields.io/badge/Tricentis%20Tosca-00B4D8?logo=tricentis&logoColor=white)](https://www.tricentis.com/products/automate-continuous-testing-tosca)
[![Model-Based](https://img.shields.io/badge/Model--Based-Testing-green)](https://www.tricentis.com)

Automação enterprise com Tricentis Tosca utilizando Model-Based Testing.

---

## ⚠️ AVISO IMPORTANTE - FERRAMENTA ENTERPRISE PAGA

| Item | Detalhes |
|------|----------|
| **Preço** | 💲 **Muito caro** - licenças enterprise (estimado $50.000-$200.000+/ano) |
| **Modelo** | Licença por usuário/máquina |
| **Versão Gratuita** | ❌ Não existe |
| **Trial** | ✅ Disponível mediante solicitação comercial |

> **IMPORTANTE**: Tricentis Tosca é uma ferramenta **enterprise de alto custo**, geralmente usada por grandes corporações. Para projetos pessoais ou empresas menores, **considere fortemente as alternativas gratuitas** listadas abaixo.

---

## 🆓 Alternativas Gratuitas/Open Source

### Model-Based Testing
| Ferramenta | Licença | Recursos |
|------------|---------|----------|
| **[GraphWalker](https://graphwalker.github.io)** | MIT | Model-based testing open source |
| **[Spec Explorer](https://learn.microsoft.com/en-us/spec-explorer)** | Gratuito | Microsoft, model-based |

### Automação Geral (Scriptless-like)
| Ferramenta | Licença | Comparação com Tosca |
|------------|---------|----------------------|
| **[Katalon Studio](https://katalon.com)** | Freemium | Record & Playback, Multi-tech |
| **[Robot Framework](https://robotframework.org)** | Apache 2.0 | Keyword-driven (similar) |
| **[TestComplete](https://smartbear.com/product/testcomplete)** | 💲 Pago | Mais barato que Tosca |

### Automação Tradicional (Code-based)
| Ferramenta | Licença | Recursos |
|------------|---------|----------|
| **[Cypress](https://cypress.io)** | MIT | Moderno, JavaScript |
| **[Playwright](https://playwright.dev)** | Apache 2.0 | Microsoft, Multi-browser |
| **[Selenium](https://selenium.dev)** | Apache 2.0 | Padrão da indústria |

---

## 📋 Pré-requisitos (se tiver licença)

- Windows 10/11 ou Windows Server
- Licença Tricentis Tosca válida
- Tosca Commander instalado
- .NET Framework 4.8+
- Mínimo 8GB RAM (recomendado 16GB+)

---

## 🛠️ Instalação (com licença)

1. Entre em contato com Tricentis para obter licença
2. Baixe o instalador do portal de clientes
3. Execute a instalação (requer admin)
4. Ative a licença via Tricentis License Server
5. Abra o Tosca Commander

---

## 🚀 Execução

### Via Tosca Commander (GUI)

1. Abra Tosca Commander
2. Conecte-se ao workspace
3. Navegue até Execution Lists
4. Clique com direito > Run

### Via Tosca CI (Linha de comando)

```bash
# Executar lista de execução
ToscaCIClient.exe -m distributed -t "tcp://server:8732/TOSCARemoteExecutionService" -r "Results" -c "Configuration.xml"
```

### Integração Jenkins

```groovy
pipeline {
    agent any
    stages {
        stage('Tosca Tests') {
            steps {
                toscaExecution(
                    executionListPath: 'Regression Suite',
                    resultsPath: 'Results'
                )
            }
        }
    }
}
```

---

## 🎯 Funcionalidades

- ✅ Model-Based Testing
- ✅ Scriptless Automation
- ✅ Risk-Based Testing
- ✅ Test Data Management
- ✅ Multi-Technology (Web, Mobile, API, SAP)
- ✅ Enterprise Integration (ALM, Jira, Azure DevOps)
- ✅ Distributed Execution

---

## 📁 Estrutura

```
12-tricentis-tosca-integration/
├── docs/
│   ├── tosca_integration_guide.md
│   └── alternatives_comparison.md
├── workspace/
│   ├── Modules/
│   ├── TestCases/
│   ├── TestData/
│   └── ExecutionLists/
└── README.md
```

---

## 👤 Autor

**Isaac Meneguini Albuquerque**
- 📧 isaacmeneguini@gmail.com
- 💼 [LinkedIn](https://www.linkedin.com/in/isaac-meneguini-albuquerque/)
