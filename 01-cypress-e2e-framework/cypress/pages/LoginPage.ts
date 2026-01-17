/**
 * ============================================================================
 * LOGIN PAGE - PAGE OBJECT MODEL
 * ============================================================================
 * 
 * O Page Object Model (POM) é um padrão de design que:
 * - Encapsula os elementos e ações de uma página em uma classe
 * - Melhora a manutenção: se um elemento mudar, só alteramos aqui
 * - Aumenta a legibilidade dos testes
 * - Promove reuso de código
 * 
 * ESTRUTURA:
 * 1. Seletores (elements) - Localização dos elementos na página
 * 2. Ações (actions) - Métodos que interagem com os elementos
 * 3. Validações (assertions) - Métodos que verificam estados
 * 
 * @author Isaac Meneguini Albuquerque
 * @version 1.0.0
 */

export class LoginPage {
  
  // ===========================================================================
  // SELETORES (ELEMENTS)
  // ===========================================================================
  /**
   * Seletores são definidos como propriedades estáticas para:
   * - Fácil acesso sem instanciar a classe
   * - Centralização: se o seletor mudar, alteramos apenas aqui
   * - Tipagem: TypeScript garante consistência
   * 
   * BOAS PRÁTICAS DE SELETORES (prioridade):
   * 1. data-testid ou data-cy (mais estável)
   * 2. ID único
   * 3. Classe específica
   * 4. Atributos como name, placeholder
   * 5. Evitar: XPath, seletores CSS complexos
   */
  
  // Campo de usuário - usando data-test attribute (padrão Sauce Demo)
  static readonly usernameInput = '[data-test="username"]';
  
  // Campo de senha
  static readonly passwordInput = '[data-test="password"]';
  
  // Botão de login
  static readonly loginButton = '[data-test="login-button"]';
  
  // Mensagem de erro (aparece quando login falha)
  static readonly errorMessage = '[data-test="error"]';
  
  // Container do formulário de login
  static readonly loginForm = '#login_button_container';
  
  // Logo da aplicação
  static readonly logo = '.login_logo';
  
  // ===========================================================================
  // AÇÕES (ACTIONS)
  // ===========================================================================
  /**
   * Ações são métodos que executam interações com a página.
   * Cada método deve fazer UMA coisa bem feita (Single Responsibility).
   * 
   * Retornamos 'this' ou a próxima page para permitir chaining:
   * LoginPage.fillUsername('user').fillPassword('pass').submit();
   */
  
  /**
   * Navega para a página de login
   * @returns {LoginPage} Instância da página para method chaining
   */
  static visit(): typeof LoginPage {
    // cy.visit() usa a baseUrl definida em cypress.config.ts
    cy.visit('/');
    return this;
  }
  
  /**
   * Preenche o campo de usuário
   * @param {string} username - Nome do usuário
   * @returns {LoginPage} Instância da página para method chaining
   * 
   * .clear() limpa o campo antes de digitar (evita dados residuais)
   * .type() simula digitação humana
   */
  static fillUsername(username: string): typeof LoginPage {
    cy.get(this.usernameInput)
      .should('be.visible')     // Espera o elemento estar visível
      .clear()                  // Limpa qualquer texto existente
      .type(username);          // Digita o usuário
    return this;
  }
  
  /**
   * Preenche o campo de senha
   * @param {string} password - Senha do usuário
   * @returns {LoginPage} Instância da página para method chaining
   * 
   * { log: false } evita que a senha apareça nos logs do Cypress
   */
  static fillPassword(password: string): typeof LoginPage {
    cy.get(this.passwordInput)
      .should('be.visible')
      .clear()
      .type(password, { log: false }); // Oculta senha dos logs
    return this;
  }
  
  /**
   * Clica no botão de login
   * @returns {void}
   * 
   * Após o clique, a aplicação redireciona para outra página,
   * então não retornamos 'this' (LoginPage não estará mais visível)
   */
  static clickLogin(): void {
    cy.get(this.loginButton)
      .should('be.visible')
      .should('not.be.disabled') // Garante que o botão está habilitado
      .click();
  }
  
  /**
   * Realiza login completo (ação composta)
   * @param {string} username - Nome do usuário
   * @param {string} password - Senha do usuário
   * @returns {void}
   * 
   * Métodos compostos combinam ações comuns para simplificar os testes.
   * Ideal para fluxos que se repetem em vários testes.
   */
  static login(username: string, password: string): void {
    this.fillUsername(username)
        .fillPassword(password)
        .clickLogin();
  }
  
  /**
   * Login usando credenciais do ambiente (cypress.config.ts)
   * @returns {void}
   * 
   * Cypress.env() acessa variáveis definidas em cypress.config.ts
   * Útil para não hardcodar credenciais nos testes
   */
  static loginAsStandardUser(): void {
    const username = Cypress.env('STANDARD_USER');
    const password = Cypress.env('PASSWORD');
    this.login(username, password);
  }
  
  // ===========================================================================
  // VALIDAÇÕES (ASSERTIONS)
  // ===========================================================================
  /**
   * Validações verificam se a página está no estado esperado.
   * São usadas para confirmar pré-condições ou resultados esperados.
   */
  
  /**
   * Verifica se a página de login está carregada
   * @returns {LoginPage} Instância da página para method chaining
   * 
   * Valida elementos essenciais que indicam que a página carregou corretamente
   */
  static verifyPageLoaded(): typeof LoginPage {
    // Verifica se o logo está visível
    cy.get(this.logo).should('be.visible');
    
    // Verifica se o formulário está presente
    cy.get(this.loginForm).should('exist');
    
    // Verifica se os campos estão visíveis
    cy.get(this.usernameInput).should('be.visible');
    cy.get(this.passwordInput).should('be.visible');
    cy.get(this.loginButton).should('be.visible');
    
    return this;
  }
  
  /**
   * Verifica se mensagem de erro está visível
   * @param {string} expectedMessage - Mensagem esperada (parcial)
   * @returns {LoginPage} Instância da página para method chaining
   */
  static verifyErrorMessage(expectedMessage: string): typeof LoginPage {
    cy.get(this.errorMessage)
      .should('be.visible')
      .and('contain.text', expectedMessage);
    return this;
  }
  
  /**
   * Verifica se não há mensagem de erro
   * @returns {LoginPage} Instância da página para method chaining
   */
  static verifyNoError(): typeof LoginPage {
    cy.get(this.errorMessage).should('not.exist');
    return this;
  }
}

// Exportação default para import mais limpo
export default LoginPage;
