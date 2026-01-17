/**
 * ============================================================================
 * CYPRESS CONFIGURATION FILE
 * ============================================================================
 * 
 * Este arquivo é o coração da configuração do Cypress. Aqui definimos:
 * - URL base da aplicação
 * - Timeouts para diferentes operações
 * - Configurações de screenshots e vídeos
 * - Configurações do reporter (Mochawesome)
 * - Variáveis de ambiente
 * 
 * @author Isaac Meneguini Albuquerque
 * @version 1.0.0
 */

import { defineConfig } from 'cypress';

export default defineConfig({
  
  // =========================================================================
  // CONFIGURAÇÕES DE TESTES E2E
  // =========================================================================
  e2e: {
    /**
     * URL BASE DA APLICAÇÃO
     * Todas as chamadas cy.visit('/rota') usarão esta URL como prefixo
     * Exemplo: cy.visit('/login') -> https://example.com/login
     */
    baseUrl: 'https://www.saucedemo.com',
    
    /**
     * PASTA DE SPECS
     * Define onde o Cypress vai buscar os arquivos de teste
     * Padrão: qualquer arquivo .cy.ts dentro de cypress/e2e
     */
    specPattern: 'cypress/e2e/**/*.cy.ts',
    
    /**
     * ARQUIVO DE SUPORTE
     * Carregado antes de cada arquivo de teste
     * Ideal para configurar comandos globais e hooks
     */
    supportFile: 'cypress/support/e2e.ts',
    
    /**
     * SETUP NODE EVENTS
     * Permite configurar plugins e eventos do Node.js
     * Usado para configurar o reporter Mochawesome
     */
    setupNodeEvents(on, config) {
      // Configuração do reporter Mochawesome para gerar relatórios HTML
      require('cypress-mochawesome-reporter/plugin')(on);
      
      // Retorna a configuração modificada
      return config;
    },
  },
  
  // =========================================================================
  // TIMEOUTS (em milissegundos)
  // =========================================================================
  
  /**
   * DEFAULT COMMAND TIMEOUT
   * Tempo máximo que o Cypress espera por um comando (cy.get, cy.click, etc)
   * Se o elemento não for encontrado nesse tempo, o teste falha
   */
  defaultCommandTimeout: 10000, // 10 segundos
  
  /**
   * PAGE LOAD TIMEOUT
   * Tempo máximo para carregar uma página (cy.visit)
   * Importante para sites lentos ou com muitos recursos
   */
  pageLoadTimeout: 30000, // 30 segundos
  
  /**
   * REQUEST TIMEOUT
   * Tempo máximo para requisições HTTP (cy.request, cy.intercept)
   */
  requestTimeout: 10000, // 10 segundos
  
  /**
   * RESPONSE TIMEOUT
   * Tempo máximo para aguardar resposta do servidor
   */
  responseTimeout: 30000, // 30 segundos
  
  // =========================================================================
  // SCREENSHOTS E VÍDEOS
  // =========================================================================
  
  /**
   * SCREENSHOT ON RUN FAILURE
   * Captura screenshot automaticamente quando um teste falha
   * Essencial para debug e evidências
   */
  screenshotOnRunFailure: true,
  
  /**
   * SCREENSHOTS FOLDER
   * Pasta onde os screenshots serão salvos
   */
  screenshotsFolder: 'cypress/screenshots',
  
  /**
   * VIDEO
   * Grava vídeo de toda a execução do teste
   * Útil para análise posterior e evidências
   */
  video: true,
  
  /**
   * VIDEOS FOLDER
   * Pasta onde os vídeos serão salvos
   */
  videosFolder: 'cypress/videos',
  
  // =========================================================================
  // VIEWPORT (Tamanho da tela)
  // =========================================================================
  
  /**
   * VIEWPORT WIDTH/HEIGHT
   * Define o tamanho da janela do navegador durante os testes
   * 1920x1080 é Full HD, padrão de mercado
   */
  viewportWidth: 1920,
  viewportHeight: 1080,
  
  // =========================================================================
  // REPORTER (Mochawesome)
  // =========================================================================
  
  /**
   * REPORTER
   * Define qual reporter será usado para gerar relatórios
   * Mochawesome gera relatórios HTML bonitos e detalhados
   */
  reporter: 'mochawesome',
  
  /**
   * REPORTER OPTIONS
   * Configurações específicas do Mochawesome
   */
  reporterOptions: {
    reportDir: 'reports',              // Pasta dos relatórios
    overwrite: false,                  // Não sobrescrever relatórios anteriores
    html: true,                        // Gerar HTML
    json: true,                        // Gerar JSON (para merge)
    timestamp: 'mmddyyyy_HHMMss',      // Adicionar timestamp ao nome
    charts: true,                      // Incluir gráficos
    reportPageTitle: 'Cypress E2E Report', // Título da página
  },
  
  // =========================================================================
  // VARIÁVEIS DE AMBIENTE
  // =========================================================================
  
  /**
   * ENV
   * Variáveis de ambiente disponíveis em Cypress.env('NOME')
   * Nunca commitar senhas reais - usar CI/CD secrets
   */
  env: {
    // Credenciais de teste (Sauce Demo)
    STANDARD_USER: 'standard_user',
    LOCKED_USER: 'locked_out_user',
    PASSWORD: 'secret_sauce',
    
    // Ambiente
    ENVIRONMENT: 'staging',
    
    // API
    API_URL: 'https://api.example.com',
  },
  
  // =========================================================================
  // RETRY (Tentativas em caso de falha)
  // =========================================================================
  
  /**
   * RETRIES
   * Número de tentativas em caso de falha
   * Diferente para modo interativo (runMode) e headless (openMode)
   */
  retries: {
    runMode: 2,    // 2 tentativas em modo headless (CI/CD)
    openMode: 0,   // 0 tentativas em modo interativo (desenvolvimento)
  },
});
