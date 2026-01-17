/**
 * ============================================================================
 * LOGIN TESTS - CYPRESS E2E
 * ============================================================================
 * 
 * Suite de testes para a funcionalidade de login do Sauce Demo.
 * 
 * ESTRUTURA DO ARQUIVO:
 * - describe(): Agrupa testes relacionados
 * - beforeEach(): Executa antes de cada teste
 * - it(): Define um caso de teste individual
 * - context(): Sub-agrupa testes (alias para describe)
 * 
 * BOAS PRÁTICAS:
 * 1. Cada teste deve ser independente (pode rodar sozinho)
 * 2. Nomes descritivos que explicam o comportamento esperado
 * 3. Um assert principal por teste (Single Assertion Principle)
 * 4. Arrange-Act-Assert pattern
 * 
 * @author Isaac Meneguini Albuquerque
 * @version 1.0.0
 */

import LoginPage from '../pages/LoginPage';
import HomePage from '../pages/HomePage';

// =============================================================================
// SUITE: Login Tests
// =============================================================================
/**
 * describe() agrupa testes relacionados.
 * O primeiro parâmetro é o nome da suite (aparece no reporter).
 * O segundo é uma função contendo os testes.
 */
describe('Login Tests', () => {
  
  // ---------------------------------------------------------------------------
  // SETUP: beforeEach
  // ---------------------------------------------------------------------------
  /**
   * beforeEach() executa antes de CADA teste nesta suite.
   * 
   * Aqui fazemos:
   * 1. Navegação para a página de login
   * 2. Verificação de que a página carregou
   * 
   * Isso garante que todo teste comece no mesmo estado.
   */
  beforeEach(() => {
    // Navega para a página inicial (login)
    LoginPage.visit();
    
    // Verifica que a página carregou corretamente
    LoginPage.verifyPageLoaded();
  });
  
  // ---------------------------------------------------------------------------
  // CONTEXT: Valid Credentials
  // ---------------------------------------------------------------------------
  /**
   * context() é um alias para describe().
   * Usado para criar sub-grupos lógicos dentro de uma suite.
   * Melhora a organização e legibilidade do reporter.
   */
  context('Valid Credentials', () => {
    
    /**
     * TESTE: Login com credenciais válidas
     * 
     * ARRANGE: beforeEach já navegou para a página
     * ACT: Preenche credenciais e clica em login
     * ASSERT: Verifica redirecionamento e elementos da home
     */
    it('should login successfully with valid credentials', () => {
      // -----------------------------------------------------------------------
      // ARRANGE (Preparação)
      // -----------------------------------------------------------------------
      // Credenciais válidas do Sauce Demo
      const username = Cypress.env('STANDARD_USER');
      const password = Cypress.env('PASSWORD');
      
      // -----------------------------------------------------------------------
      // ACT (Execução)
      // -----------------------------------------------------------------------
      // Preenche o formulário de login
      LoginPage.fillUsername(username);
      LoginPage.fillPassword(password);
      LoginPage.clickLogin();
      
      // -----------------------------------------------------------------------
      // ASSERT (Verificação)
      // -----------------------------------------------------------------------
      // Verifica que foi redirecionado para a página de produtos
      cy.url().should('include', '/inventory.html');
      
      // Verifica que a página de produtos carregou
      HomePage.verifyPageLoaded();
      
      // Verifica que o título "Products" está visível
      cy.contains('Products').should('be.visible');
    });
    
    /**
     * TESTE: Login usando método composto do Page Object
     * 
     * Demonstra o uso do método login() que combina todas as ações.
     * Resulta em código mais limpo e legível.
     */
    it('should login using combined login method', () => {
      // Usa o método composto que faz tudo de uma vez
      LoginPage.login('standard_user', 'secret_sauce');
      
      // Verifica sucesso
      HomePage.verifyPageLoaded();
    });
    
    /**
     * TESTE: Login usando Custom Command
     * 
     * Demonstra o uso do comando customizado cy.loginAsStandardUser()
     * definido em commands.ts.
     */
    it('should login using custom command', () => {
      // Fecha o beforeEach e começa do zero
      // (o comando cy.login já faz visit)
      cy.loginAsStandardUser();
      
      // Verifica que está logado
      cy.url().should('include', '/inventory');
    });
  });
  
  // ---------------------------------------------------------------------------
  // CONTEXT: Invalid Credentials
  // ---------------------------------------------------------------------------
  context('Invalid Credentials', () => {
    
    /**
     * TESTE: Login com usuário inválido
     * 
     * Verifica que o sistema exibe mensagem de erro apropriada
     * quando o usuário não existe.
     */
    it('should display error for invalid username', () => {
      // Tenta login com usuário inexistente
      LoginPage.login('invalid_user', 'secret_sauce');
      
      // Verifica mensagem de erro
      LoginPage.verifyErrorMessage('Username and password do not match');
      
      // Verifica que permaneceu na página de login
      cy.url().should('not.include', '/inventory');
    });
    
    /**
     * TESTE: Login com senha incorreta
     */
    it('should display error for wrong password', () => {
      LoginPage.login('standard_user', 'wrong_password');
      
      LoginPage.verifyErrorMessage('Username and password do not match');
    });
    
    /**
     * TESTE: Login com usuário bloqueado
     * 
     * O Sauce Demo tem um usuário especial que está bloqueado.
     * Verifica que o sistema exibe mensagem apropriada.
     */
    it('should display error for locked out user', () => {
      // locked_out_user é um usuário especial do Sauce Demo
      LoginPage.login('locked_out_user', 'secret_sauce');
      
      // Verifica mensagem específica de bloqueio
      LoginPage.verifyErrorMessage('Sorry, this user has been locked out');
    });
  });
  
  // ---------------------------------------------------------------------------
  // CONTEXT: Empty Fields Validation
  // ---------------------------------------------------------------------------
  context('Empty Fields Validation', () => {
    
    /**
     * TESTE: Submit com campos vazios
     * 
     * Verifica validação de campos obrigatórios.
     */
    it('should display error when username is empty', () => {
      // Preenche apenas a senha
      LoginPage.fillPassword('secret_sauce');
      LoginPage.clickLogin();
      
      // Verifica erro de usuário obrigatório
      LoginPage.verifyErrorMessage('Username is required');
    });
    
    /**
     * TESTE: Submit sem senha
     */
    it('should display error when password is empty', () => {
      // Preenche apenas o usuário
      LoginPage.fillUsername('standard_user');
      LoginPage.clickLogin();
      
      // Verifica erro de senha obrigatória
      LoginPage.verifyErrorMessage('Password is required');
    });
    
    /**
     * TESTE: Submit com ambos campos vazios
     */
    it('should display error when both fields are empty', () => {
      // Clica em login sem preencher nada
      LoginPage.clickLogin();
      
      // Verifica erro (primeiro campo vazio - username)
      LoginPage.verifyErrorMessage('Username is required');
    });
  });
  
  // ---------------------------------------------------------------------------
  // CONTEXT: UI Validation
  // ---------------------------------------------------------------------------
  context('UI Validation', () => {
    
    /**
     * TESTE: Elementos visuais da página de login
     * 
     * Verifica que todos os elementos necessários estão presentes.
     */
    it('should display all login page elements', () => {
      // Verifica logo
      cy.get('.login_logo')
        .should('be.visible')
        .and('contain.text', 'Swag Labs');
      
      // Verifica campos de input
      cy.get(LoginPage.usernameInput)
        .should('be.visible')
        .and('have.attr', 'placeholder', 'Username');
      
      cy.get(LoginPage.passwordInput)
        .should('be.visible')
        .and('have.attr', 'placeholder', 'Password');
      
      // Verifica botão de login
      cy.get(LoginPage.loginButton)
        .should('be.visible')
        .and('have.value', 'Login');
    });
    
    /**
     * TESTE: Campo de senha deve mascarar caracteres
     * 
     * Verifica que o campo de senha usa type="password".
     */
    it('should mask password characters', () => {
      cy.get(LoginPage.passwordInput)
        .should('have.attr', 'type', 'password');
    });
  });
  
  // ---------------------------------------------------------------------------
  // CONTEXT: Logout
  // ---------------------------------------------------------------------------
  context('Logout', () => {
    
    /**
     * TESTE: Logout após login bem-sucedido
     */
    it('should logout successfully', () => {
      // Primeiro faz login
      LoginPage.loginAsStandardUser();
      HomePage.verifyPageLoaded();
      
      // Faz logout
      HomePage.logout();
      
      // Verifica que voltou para a página de login
      cy.url().should('eq', Cypress.config('baseUrl') + '/');
      LoginPage.verifyPageLoaded();
    });
  });
});
