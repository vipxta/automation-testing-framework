/**
 * ============================================================================
 * PLAYWRIGHT CONFIGURATION
 * ============================================================================
 * 
 * Configuração principal do Playwright para testes cross-browser.
 * 
 * RECURSOS CONFIGURADOS:
 * - Múltiplos browsers (Chrome, Firefox, Safari, Edge)
 * - Execução paralela
 * - Screenshots e videos automáticos
 * - Retries em caso de falha
 * - Relatórios HTML
 * 
 * @author Isaac Meneguini Albuquerque
 * @version 1.0.0
 */

import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  
  // ===========================================================================
  // DIRETÓRIO DE TESTES
  // ===========================================================================
  /**
   * Pasta onde o Playwright busca os arquivos de teste.
   * Padrão: qualquer arquivo .spec.ts dentro de tests/
   */
  testDir: './tests',
  
  // ===========================================================================
  // EXECUÇÃO PARALELA
  // ===========================================================================
  /**
   * fullyParallel: true = executa todos os testes em paralelo
   * Isso acelera drasticamente a execução em máquinas com múltiplos cores.
   * 
   * CUIDADO: Testes devem ser independentes (não compartilhar estado)
   */
  fullyParallel: true,
  
  /**
   * workers: Número de processos paralelos
   * undefined = usa o número de CPUs disponíveis
   * Em CI, geralmente limitamos para evitar sobrecarga
   */
  workers: process.env.CI ? 2 : undefined,
  
  // ===========================================================================
  // RETRIES (Tentativas em caso de falha)
  // ===========================================================================
  /**
   * Número de retentativas quando um teste falha.
   * Em CI, usamos mais retries pois o ambiente pode ser instável.
   */
  retries: process.env.CI ? 2 : 0,
  
  // ===========================================================================
  // REPORTER (Relatórios)
  // ===========================================================================
  /**
   * Formatos de relatório gerados:
   * - html: Relatório visual interativo
   * - list: Output no terminal
   * - json: Para integração com outras ferramentas
   */
  reporter: [
    ['html', { outputFolder: 'reports/html' }],
    ['list'],
    ['json', { outputFile: 'reports/results.json' }]
  ],
  
  // ===========================================================================
  // CONFIGURAÇÕES GLOBAIS (use)
  // ===========================================================================
  /**
   * Configurações aplicadas a TODOS os testes.
   * Podem ser sobrescritas em projetos específicos ou no próprio teste.
   */
  use: {
    /**
     * BASE URL
     * Todas as navegações relativas usam esta URL como prefixo.
     * page.goto('/login') -> https://www.saucedemo.com/login
     */
    baseURL: 'https://www.saucedemo.com',
    
    /**
     * TRACE
     * Grava um trace detalhado da execução (DOM, network, screenshots).
     * 'on-first-retry' = grava apenas quando o teste falha e é retentado.
     * Traces podem ser visualizados em: https://trace.playwright.dev
     */
    trace: 'on-first-retry',
    
    /**
     * SCREENSHOT
     * Captura screenshot automaticamente.
     * 'only-on-failure' = apenas quando o teste falha.
     */
    screenshot: 'only-on-failure',
    
    /**
     * VIDEO
     * Grava vídeo da execução do teste.
     * 'retain-on-failure' = mantém apenas vídeos de testes que falharam.
     */
    video: 'retain-on-failure',
    
    /**
     * TIMEOUTS
     */
    actionTimeout: 10000,      // Timeout para ações (click, fill, etc)
    navigationTimeout: 30000,  // Timeout para navegação
  },
  
  // ===========================================================================
  // PROJETOS (Browsers)
  // ===========================================================================
  /**
   * Cada projeto representa uma configuração de browser diferente.
   * Os testes são executados em TODOS os projetos configurados.
   */
  projects: [
    // -------------------------------------------------------------------------
    // CHROME (Desktop)
    // -------------------------------------------------------------------------
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        // Configurações específicas para Chrome
        viewport: { width: 1920, height: 1080 },
        launchOptions: {
          // slowMo: 100, // Descomente para debug visual
        }
      },
    },
    
    // -------------------------------------------------------------------------
    // FIREFOX (Desktop)
    // -------------------------------------------------------------------------
    {
      name: 'firefox',
      use: { 
        ...devices['Desktop Firefox'],
        viewport: { width: 1920, height: 1080 },
      },
    },
    
    // -------------------------------------------------------------------------
    // SAFARI (Desktop) - WebKit
    // -------------------------------------------------------------------------
    {
      name: 'webkit',
      use: { 
        ...devices['Desktop Safari'],
        viewport: { width: 1920, height: 1080 },
      },
    },
    
    // -------------------------------------------------------------------------
    // MOBILE CHROME (Android)
    // -------------------------------------------------------------------------
    {
      name: 'mobile-chrome',
      use: { 
        ...devices['Pixel 5'],
        // Emula um dispositivo Pixel 5
      },
    },
    
    // -------------------------------------------------------------------------
    // MOBILE SAFARI (iPhone)
    // -------------------------------------------------------------------------
    {
      name: 'mobile-safari',
      use: { 
        ...devices['iPhone 13'],
        // Emula um iPhone 13
      },
    },
  ],
  
  // ===========================================================================
  // TIMEOUT GLOBAL
  // ===========================================================================
  /**
   * Tempo máximo para cada teste individual.
   * Se o teste não completar nesse tempo, falha automaticamente.
   */
  timeout: 60000, // 60 segundos
  
  // ===========================================================================
  // EXPECT (Assertions)
  // ===========================================================================
  expect: {
    /**
     * Timeout para assertions (expect).
     * O Playwright fica tentando a assertion até esse timeout.
     */
    timeout: 10000,
  },
});
