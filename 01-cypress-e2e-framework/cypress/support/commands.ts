/**
 * ============================================================================
 * CYPRESS CUSTOM COMMANDS
 * ============================================================================
 * 
 * Custom Commands são extensões do Cypress que permitem criar comandos
 * reutilizáveis em todos os testes. Funcionam como "atalhos" para ações comuns.
 * 
 * TIPOS DE COMANDOS:
 * 1. Parent Commands: Iniciam uma nova cadeia (como cy.visit)
 * 2. Child Commands: Encadeiam a partir de um comando anterior (como .click)
 * 3. Dual Commands: Funcionam como parent ou child
 * 
 * VANTAGENS:
 * - Reuso de código
 * - Abstração de lógica complexa
 * - Testes mais legíveis
 * - Manutenção centralizada
 * 
 * @author Isaac Meneguini Albuquerque
 * @version 1.0.0
 */

import LoginPage from '../pages/LoginPage';
import HomePage from '../pages/HomePage';

// =============================================================================
// DECLARAÇÃO DE TIPOS (TypeScript)
// =============================================================================
/**
 * Extende a interface Chainable do Cypress com nossos comandos customizados.
 * Isso habilita autocomplete e type checking no IDE.
 */
declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Comando customizado para fazer login
       * @param username - Nome do usuário
       * @param password - Senha do usuário
       * @example cy.login('user', 'pass')
       */
      login(username: string, password: string): Chainable<void>;
      
      /**
       * Login como usuário padrão do sistema
       * @example cy.loginAsStandardUser()
       */
      loginAsStandardUser(): Chainable<void>;
      
      /**
       * Login via API (mais rápido que UI)
       * @param username - Nome do usuário
       * @param password - Senha
       * @example cy.loginViaApi('user', 'pass')
       */
      loginViaApi(username: string, password: string): Chainable<void>;
      
      /**
       * Adiciona produto ao carrinho pelo nome
       * @param productName - Nome do produto
       * @example cy.addToCart('Sauce Labs Backpack')
       */
      addToCart(productName: string): Chainable<void>;
      
      /**
       * Verifica quantidade de itens no carrinho
       * @param count - Quantidade esperada
       * @example cy.verifyCartItemCount(3)
       */
      verifyCartItemCount(count: number): Chainable<void>;
      
      /**
       * Captura screenshot com nome customizado
       * @param name - Nome do screenshot
       * @example cy.takeScreenshot('checkout-step-1')
       */
      takeScreenshot(name: string): Chainable<void>;
      
      /**
       * Seleciona elemento por data-testid
       * @param testId - Valor do data-testid
       * @example cy.getByTestId('submit-button')
       */
      getByTestId(testId: string): Chainable<JQuery<HTMLElement>>;
      
      /**
       * Espera elemento desaparecer
       * @param selector - Seletor CSS do elemento
       * @param timeout - Tempo máximo de espera (ms)
       * @example cy.waitForElementToDisappear('.loading-spinner')
       */
      waitForElementToDisappear(selector: string, timeout?: number): Chainable<void>;
    }
  }
}

// =============================================================================
// COMANDO: login
// =============================================================================
/**
 * Realiza login via interface do usuário.
 * 
 * USO:
 * cy.login('standard_user', 'secret_sauce');
 * 
 * QUANDO USAR:
 * - Quando precisa testar o fluxo de login especificamente
 * - Quando não tem API de login disponível
 * 
 * CONSIDERAÇÕES:
 * - Mais lento que login via API
 * - Testa a interface de login também
 */
Cypress.Commands.add('login', (username: string, password: string) => {
  // Log customizado no Cypress Command Log
  cy.log(`**Logging in as: ${username}**`);
  
  // Navega para a página de login
  cy.visit('/');
  
  // Usa o Page Object para realizar o login
  LoginPage.login(username, password);
  
  // Verifica se o login foi bem-sucedido
  HomePage.verifyPageLoaded();
});

// =============================================================================
// COMANDO: loginAsStandardUser
// =============================================================================
/**
 * Atalho para login com usuário padrão.
 * Credenciais vem das variáveis de ambiente (cypress.config.ts).
 * 
 * USO:
 * cy.loginAsStandardUser();
 * 
 * VANTAGEM:
 * - Não precisa lembrar/digitar credenciais nos testes
 * - Centraliza credenciais em um lugar só
 */
Cypress.Commands.add('loginAsStandardUser', () => {
  const username = Cypress.env('STANDARD_USER');
  const password = Cypress.env('PASSWORD');
  
  cy.login(username, password);
});

// =============================================================================
// COMANDO: loginViaApi
// =============================================================================
/**
 * Realiza login via API (bypassa a UI).
 * 
 * VANTAGENS:
 * - Muito mais rápido (não renderiza páginas)
 * - Ideal para setup de testes que não testam login
 * - Reduz flakiness (menos dependência de UI)
 * 
 * NOTA: Este é um exemplo conceitual. O Sauce Demo não tem API real,
 * então usamos localStorage como simulação.
 */
Cypress.Commands.add('loginViaApi', (username: string, password: string) => {
  cy.log('**Login via API (fast)**');
  
  // Simulação: define session no localStorage
  // Em uma aplicação real, faria cy.request() para o endpoint de login
  cy.window().then((win) => {
    // Seta um token de sessão simulado
    win.localStorage.setItem('session-username', username);
  });
  
  // Em uma aplicação real com JWT:
  /*
  cy.request({
    method: 'POST',
    url: '/api/login',
    body: { username, password }
  }).then((response) => {
    // Armazena o token retornado
    window.localStorage.setItem('auth_token', response.body.token);
  });
  */
  
  // Navega para a página após login
  cy.visit('/inventory.html');
});

// =============================================================================
// COMANDO: addToCart
// =============================================================================
/**
 * Adiciona um produto ao carrinho usando o Page Object.
 * 
 * USO:
 * cy.addToCart('Sauce Labs Backpack');
 * 
 * ENCAPSULAMENTO:
 * - Esconde a complexidade de localizar o produto
 * - Testes ficam mais legíveis
 */
Cypress.Commands.add('addToCart', (productName: string) => {
  cy.log(`**Adding to cart: ${productName}**`);
  HomePage.addToCartByName(productName);
});

// =============================================================================
// COMANDO: verifyCartItemCount
// =============================================================================
/**
 * Verifica a quantidade de itens no carrinho.
 * 
 * USO:
 * cy.verifyCartItemCount(2);
 * 
 * COMPORTAMENTO:
 * - Se count = 0, verifica que o badge não existe
 * - Se count > 0, verifica o número no badge
 */
Cypress.Commands.add('verifyCartItemCount', (count: number) => {
  cy.log(`**Verifying cart has ${count} items**`);
  HomePage.verifyCartCount(count);
});

// =============================================================================
// COMANDO: takeScreenshot
// =============================================================================
/**
 * Captura screenshot com nome formatado.
 * 
 * USO:
 * cy.takeScreenshot('login-error-message');
 * 
 * RESULTADO:
 * Salva em: cypress/screenshots/login-error-message.png
 * 
 * UTILIDADE:
 * - Evidências de teste
 * - Debug visual
 * - Documentação
 */
Cypress.Commands.add('takeScreenshot', (name: string) => {
  // Adiciona timestamp para evitar sobrescrita
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filename = `${name}_${timestamp}`;
  
  cy.screenshot(filename, {
    capture: 'viewport',  // Captura apenas a área visível
    overwrite: false      // Não sobrescreve se existir
  });
});

// =============================================================================
// COMANDO: getByTestId
// =============================================================================
/**
 * Seleciona elemento por atributo data-testid.
 * 
 * USO:
 * cy.getByTestId('submit-button').click();
 * 
 * POR QUE data-testid?
 * - Seletores estáveis (não mudam com CSS/design)
 * - Propósito claro (para testes)
 * - Recomendado pelo Cypress e Testing Library
 */
Cypress.Commands.add('getByTestId', (testId: string) => {
  return cy.get(`[data-testid="${testId}"]`);
});

// =============================================================================
// COMANDO: waitForElementToDisappear
// =============================================================================
/**
 * Espera um elemento desaparecer do DOM.
 * 
 * USO:
 * cy.waitForElementToDisappear('.loading-spinner');
 * cy.waitForElementToDisappear('.modal', 10000); // Com timeout customizado
 * 
 * UTILIDADE:
 * - Aguardar loading spinners
 * - Aguardar modais fecharem
 * - Aguardar animações completarem
 */
Cypress.Commands.add('waitForElementToDisappear', (selector: string, timeout: number = 10000) => {
  cy.log(`**Waiting for element to disappear: ${selector}**`);
  
  cy.get(selector, { timeout })
    .should('not.exist');
});

// Exportação vazia necessária para TypeScript reconhecer como módulo
export {};
