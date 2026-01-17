# 🚀 CI/CD Test Pipeline

[![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?logo=github-actions&logoColor=white)](https://github.com/features/actions)
[![Jenkins](https://img.shields.io/badge/Jenkins-D24939?logo=jenkins&logoColor=white)](https://jenkins.io)
[![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)](https://docker.com)

## 📋 Descrição

Configurações de pipeline CI/CD para integração de testes automatizados com **GitHub Actions**, **Jenkins** e **Docker**.

---

## 🚀 Features

- ✅ **GitHub Actions** - Workflows automatizados
- ✅ **Jenkins Pipeline** - Jenkinsfile declarativo
- ✅ **Docker** - Containers para testes
- ✅ **Parallel Execution** - Testes paralelos
- ✅ **Artifacts** - Relatórios e screenshots
- ✅ **Notifications** - Slack/Email
- ✅ **Multi-Stage** - Build, Test, Deploy

---

## 📁 Estrutura

```
20-cicd-test-pipeline/
├── .github/
│   └── workflows/
│       ├── tests.yml           # GitHub Actions
│       └── deploy.yml          # Deploy workflow
├── jenkins/
│   ├── Jenkinsfile          # Pipeline declarativo
│   └── Jenkinsfile.scripted # Pipeline scripted
├── docker/
│   ├── Dockerfile          # Imagem de teste
│   └── docker-compose.yml  # Orquestração
├── scripts/
│   ├── run_tests.sh        # Script de execução
│   └── notify.sh           # Notificações
└── README.md
```
