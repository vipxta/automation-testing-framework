/**
 * ============================================================================
 * LOGIN TESTS - TESTCAFE
 * ============================================================================
 *
 * Suite de testes de login usando TestCafe.
 * TestCafe é um framework de automação que não requer WebDriver.
 *
 * CONCEITOS PRINCIPAIS:
 * - fixture: Agrupa testes relacionados (equivalente a describe)
 * - test: Define um caso de teste (equivalente a it)
 * - Selector: Localiza elementos no DOM
 * - t (TestController): Objeto para interações e assertions
 *
 * VANTAGENS DO TESTCAFE:
 * - Não precisa de WebDriver ou Selenium
 * - Auto-wait integrado (não precisa de waits explícitos)
 * - Suporte nativo a TypeScript
 * - Fácil configuração
 *
 * @author Isaac Meneguini Albuquerque
 * @version 1.0.0
 */

import { Selector, ClientFunction } from 'testcafe';

// =============================================================================
// SELETORES
// =============================================================================
/**
 * Selector é a forma do TestCafe de localizar elementos.
 * Suporta CSS selectors, funções customizadas e filtros.
 *
 * FORMAS DE CRIAR SELECTORS:
 * - Selector('css') - Por seletor CSS
 * - Selector('css').withText('text') - Com texto específico
 * - Selector('css').nth(0) - Por índice
 * - Selector('css').filter() - Com filtro customizado
 */
const usernameInput = Selector('[data-test="username"]');
const passwordInput = Selector('[data-test="password"]');
const loginButton = Selector('[data-test="login-button"]');
const errorMessage = Selector('[data-test="error"]');
const productsTitle = Selector('.title');
const inventoryItems = Selector('.inventory_item');
const menuButton = Selector('#react-burger-menu-btn');
const logoutLink = Selector('#logout_sidebar_link');

// =============================================================================
// CLIENT FUNCTIONS
// =============================================================================
/**
 * ClientFunction permite executar código JavaScript no browser.
 * Útil para obter informações que não estão disponíveis via Selector.
 */
const getPageUrl = ClientFunction(() => window.location.href);
const getLocalStorage = ClientFunction((key: string) => localStorage.getItem(key));

// =============================================================================
// CREDENCIAIS DE TESTE
// =============================================================================
const USERS = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  locked: { username: 'locked_out_user', password: 'secret_sauce' },
  invalid: { username: 'invalid_user', password: 'wrong_password' }
};

// =============================================================================
// FIXTURE: Login Tests
// =============================================================================
/**
 * fixture define um grupo de testes relacionados.
 *
 * MÉTODOS DA FIXTURE:
 * - .page(url): Define a página inicial
 * - .beforeEach(): Executa antes de cada teste
 * - .afterEach(): Executa após cada teste
 * - .before(): Executa uma vez antes de todos os testes
 * - .after(): Executa uma vez após todos os testes
 * - .meta(): Adiciona metadados
 */
fixture('Login Tests')
  .page('https://www.saucedemo.com')
  .beforeEach(async t => {
    // Verifica que a página carregou
    await t.expect(loginButton.exists).ok('Página de login não carregou');
  })
  .afterEach(async t => {
    // Captura screenshot em caso de falha
    // TestCafe faz isso automaticamente com --screenshots on-fail
  });

// =============================================================================
// TESTES - LOGIN COM SUCESSO
// =============================================================================

/**
 * test define um caso de teste individual.
 *
 * O parâmetro 't' (TestController) fornece métodos para:
 * - Interações: t.click(), t.typeText(), t.pressKey()
 * - Navegação: t.navigateTo(), t.goBack()
 * - Assertions: t.expect()
 * - Screenshots: t.takeScreenshot()
 * - Debug: t.debug(), t.setTestSpeed()
 */
test('Login com credenciais válidas deve redirecionar para produtos', async t => {
  // ==========================================================================
  // ACT - Executa o login
  // ==========================================================================
  
  /**
   * typeText() digita texto em um campo.
   * TestCafe automaticamente espera o elemento estar visível e habilitado.
   *
   * Opções:
   * - { replace: true } - Substitui texto existente
   * - { paste: true } - Cola ao invés de digitar
   * - { speed: 0.5 } - Velocidade de digitação
   */
  await t
    .typeText(usernameInput, USERS.standard.username, { replace: true })
    .typeText(passwordInput, USERS.standard.password, { replace: true })
    .click(loginButton);
  
  // ==========================================================================
  // ASSERT - Verificações
  // ==========================================================================
  
  /**
   * expect() cria uma assertion.
   * Métodos de assertion:
   * - .eql(value) - Igual a
   * - .notEql(value) - Diferente de
   * - .ok() - Truthy
   * - .notOk() - Falsy
   * - .contains(value) - Contém
   * - .match(regex) - Corresponde a regex
   * - .gt(value), .gte(value) - Maior que
   * - .lt(value), .lte(value) - Menor que
   */
  
  // Verifica URL
  const url = await getPageUrl();
  await t.expect(url).contains('inventory', 'Deveria navegar para inventory');
  
  // Verifica título
  await t.expect(productsTitle.innerText).eql('Products');
  
  // Verifica que existem produtos
  await t.expect(inventoryItems.count).eql(6);
})
.meta({ priority: 'high', type: 'smoke' }); // Metadados para filtragem

/**
 * Teste usando Page Object Pattern.
 */
test('Login com Page Object deve funcionar', async t => {
  // Usando função auxiliar
  await performLogin(t, USERS.standard.username, USERS.standard.password);
  
  await t.expect(productsTitle.exists).ok();
});

// =============================================================================
// TESTES - LOGIN COM FALHA
// =============================================================================

test('Login com credenciais inválidas deve mostrar erro', async t => {
  await t
    .typeText(usernameInput, USERS.invalid.username)
    .typeText(passwordInput, USERS.invalid.password)
    .click(loginButton);
  
  // Verifica mensagem de erro
  await t
    .expect(errorMessage.exists).ok('Mensagem de erro deveria existir')
    .expect(errorMessage.innerText).contains('Username and password do not match');
})
.meta({ type: 'negative' });

test('Login com usuário bloqueado deve mostrar mensagem de bloqueio', async t => {
  await t
    .typeText(usernameInput, USERS.locked.username)
    .typeText(passwordInput, USERS.locked.password)
    .click(loginButton);
  
  await t
    .expect(errorMessage.innerText).contains('Sorry, this user has been locked out');
});

// =============================================================================
// TESTES - VALIDAÇÃO DE CAMPOS
// =============================================================================

test('Login sem username deve mostrar erro de campo obrigatório', async t => {
  await t
    .typeText(passwordInput, USERS.standard.password)
    .click(loginButton);
  
  await t.expect(errorMessage.innerText).contains('Username is required');
});

test('Login sem password deve mostrar erro de campo obrigatório', async t => {
  await t
    .typeText(usernameInput, USERS.standard.username)
    .click(loginButton);
  
  await t.expect(errorMessage.innerText).contains('Password is required');
});

// =============================================================================
// FIXTURE: Logout Tests
// =============================================================================

fixture('Logout Tests')
  .page('https://www.saucedemo.com')
  .beforeEach(async t => {
    // Faz login antes de cada teste de logout
    await performLogin(t, USERS.standard.username, USERS.standard.password);
    await t.expect(productsTitle.exists).ok();
  });

test('Logout deve redirecionar para página de login', async t => {
  // Abre menu
  await t.click(menuButton);
  
  // Espera menu abrir e clica em logout
  await t
    .expect(logoutLink.visible).ok({ timeout: 5000 })
    .click(logoutLink);
  
  // Verifica redirecionamento
  await t.expect(loginButton.exists).ok();
  
  const url = await getPageUrl();
  await t.expect(url).eql('https://www.saucedemo.com/');
});

// =============================================================================
// FUNÇÕES AUXILIARES
// =============================================================================

/**
 * Função auxiliar para realizar login.
 * Encapsula a lógica de login para reuso.
 *
 * @param t - TestController
 * @param username - Nome do usuário
 * @param password - Senha
 */
async function performLogin(t: TestController, username: string, password: string): Promise<void> {
  await t
    .typeText(usernameInput, username, { replace: true })
    .typeText(passwordInput, password, { replace: true })
    .click(loginButton);
}
