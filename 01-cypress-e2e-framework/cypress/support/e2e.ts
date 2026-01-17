/**
 * ============================================================================
 * CYPRESS E2E SUPPORT FILE
 * ============================================================================
 * 
 * Este arquivo é carregado automaticamente ANTES de cada arquivo de teste.
 * É o lugar ideal para:
 * 
 * 1. Importar comandos customizados
 * 2. Configurar hooks globais (beforeEach, afterEach)
 * 3. Configurar handlers de erros
 * 4. Importar plugins e bibliotecas
 * 
 * ORDEM DE EXECUÇÃO:
 * 1. Este arquivo (e2e.ts) carrega
 * 2. beforeEach global executa
 * 3. Arquivo de teste carrega
 * 4. beforeEach do teste executa
 * 5. Teste executa
 * 6. afterEach do teste executa
 * 7. afterEach global executa
 * 
 * @author Isaac Meneguini Albuquerque
 * @version 1.0.0
 */

// =============================================================================
// IMPORTS
// =============================================================================

/**
 * Importa todos os comandos customizados.
 * Isso registra os comandos no objeto Cypress global.
 */
import './commands';

// =============================================================================
// CONFIGURAÇÃO DE ERROS
// =============================================================================

/**
 * Handler para erros não capturados.
 * 
 * COMPORTAMENTO PADRÃO:
 * O Cypress falha o teste quando ocorre um erro não capturado.
 * 
 * COM ESTE HANDLER:
 * - Loga o erro no console
 * - Retorna false para IGNORAR o erro (não falha o teste)
 * 
 * CUIDADO:
 * Ignorar erros pode mascarar problemas reais.
 * Use com cautela e apenas para erros conhecidos e inofensivos.
 */
Cypress.on('uncaught:exception', (err, runnable) => {
  // Loga o erro para debug
  console.error('Uncaught Exception:', err.message);
  
  // Lista de erros que podem ser ignorados
  const ignorableErrors = [
    'ResizeObserver loop limit exceeded',  // Erro comum e inofensivo
    'Script error.',                        // Erros de scripts externos
    'Non-Error promise rejection',          // Promises rejeitadas sem erro
  ];
  
  // Verifica se o erro pode ser ignorado
  const shouldIgnore = ignorableErrors.some(msg => err.message.includes(msg));
  
  if (shouldIgnore) {
    cy.log(`⚠️ Ignoring known error: ${err.message}`);
    return false; // Retorna false para não falhar o teste
  }
  
  // Para outros erros, deixa o comportamento padrão (falha o teste)
  return true;
});

// =============================================================================
// HOOKS GLOBAIS
// =============================================================================

/**
 * beforeEach GLOBAL
 * 
 * Executa antes de CADA teste em TODOS os arquivos.
 * Ideal para:
 * - Limpar estado
 * - Configurar interceptors comuns
 * - Definir viewport
 */
beforeEach(() => {
  // -------------------------------------------------
  // LIMPA ESTADO ANTERIOR
  // -------------------------------------------------
  /**
   * Limpa cookies e localStorage para garantir que cada teste
   * comece com estado limpo (isolamento de testes).
   */
  cy.clearCookies();
  cy.clearLocalStorage();
  
  // -------------------------------------------------
  // INTERCEPTORS COMUNS
  // -------------------------------------------------
  /**
   * Intercepta requisições de analytics para:
   * 1. Evitar chamadas externas durante testes
   * 2. Acelerar execução
   * 3. Evitar poluição de dados de analytics
   */
  cy.intercept('https://www.google-analytics.com/**', { statusCode: 200 }).as('analytics');
  cy.intercept('https://www.googletagmanager.com/**', { statusCode: 200 }).as('gtm');
  
  // -------------------------------------------------
  // CONFIGURA VIEWPORT
  // -------------------------------------------------
  /**
   * Garante que todos os testes usem o mesmo tamanho de tela.
   * Isso evita falhas por elementos não visíveis em telas menores.
   */
  cy.viewport(1920, 1080);
  
  // -------------------------------------------------
  // LOG DE INÍCIO
  // -------------------------------------------------
  cy.log('='.repeat(50));
  cy.log('🚀 Starting new test');
  cy.log('='.repeat(50));
});

/**
 * afterEach GLOBAL
 * 
 * Executa após CADA teste em TODOS os arquivos.
 * Ideal para:
 * - Capturar evidências em caso de falha
 * - Limpar dados criados pelo teste
 * - Logging
 */
afterEach(function() {
  // -------------------------------------------------
  // CAPTURA SCREENSHOT EM CASO DE FALHA
  // -------------------------------------------------
  /**
   * this.currentTest contém informações sobre o teste atual.
   * Se o teste falhou, capturamos um screenshot para debug.
   * 
   * NOTA: O Cypress já faz isso automaticamente se screenshotOnRunFailure: true
   * Este código é apenas para demonstração de como acessar o estado do teste.
   */
  if (this.currentTest?.state === 'failed') {
    const testName = this.currentTest.title.replace(/[^a-zA-Z0-9]/g, '_');
    cy.log(`❌ Test failed: ${this.currentTest.title}`);
    // Screenshot já é capturado automaticamente pelo Cypress
  } else {
    cy.log('✅ Test passed!');
  }
});

// =============================================================================
// CONFIGURAÇÕES ADICIONAIS
// =============================================================================

/**
 * Desabilita logs de fetch/XHR no Command Log.
 * Isso limpa a visualização quando há muitas requisições.
 * Comente esta linha se precisar debugar requisições.
 */
// Cypress.Server.defaults({
//   ignore: (xhr) => true
// });

/**
 * EXPORT vazio necessário para TypeScript.
 * Isso faz o arquivo ser tratado como módulo ES6.
 */
export {};
