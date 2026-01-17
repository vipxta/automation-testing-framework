# ============================================================================
# DOCKERFILE - TEST AUTOMATION CONTAINER
# ============================================================================
#
# Imagem Docker para execução de testes automatizados.
# Inclui Python, Node.js, Java, Chrome e Firefox.
#
# @author Isaac Meneguini Albuquerque
# @version 1.0.0
# ============================================================================

# Base image com Python
FROM python:3.11-slim

# Metadados
LABEL maintainer="Isaac Meneguini <isaac.m.albuquerque@gmail.com>"
LABEL description="Test Automation Container"
LABEL version="1.0.0"

# Evita prompts interativos
ENV DEBIAN_FRONTEND=noninteractive

# Diretório de trabalho
WORKDIR /app

# Instala dependências do sistema
RUN apt-get update && apt-get install -y --no-install-recommends \
    # Utilitários
    curl \
    wget \
    gnupg \
    unzip \
    git \
    # Chrome dependencies
    libnss3 \
    libxss1 \
    libasound2 \
    libatk-bridge2.0-0 \
    libgtk-3-0 \
    # Firefox dependencies
    libdbus-glib-1-2 \
    libxt6 \
    # Cleanup
    && rm -rf /var/lib/apt/lists/*

# Instala Node.js
RUN curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get install -y nodejs \
    && npm install -g newman newman-reporter-htmlextra

# Instala Chrome
RUN wget -q -O - https://dl.google.com/linux/linux_signing_key.pub | apt-key add - \
    && echo "deb [arch=amd64] http://dl.google.com/linux/chrome/deb/ stable main" >> /etc/apt/sources.list.d/google-chrome.list \
    && apt-get update \
    && apt-get install -y google-chrome-stable \
    && rm -rf /var/lib/apt/lists/*

# Instala Firefox
RUN apt-get update && apt-get install -y firefox-esr \
    && rm -rf /var/lib/apt/lists/*

# Copia requirements e instala dependências Python
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copia código do projeto
COPY . .

# Variáveis de ambiente para testes
ENV PYTHONPATH=/app
ENV HEADLESS=true
ENV BROWSER=chrome

# Comando padrão
CMD ["pytest", "tests/", "-v", "--html=reports/report.html"]
