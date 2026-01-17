/**
 * ============================================================================
 * LOGIN TESTS - PLAYWRIGHT
 * ============================================================================
 * 
 * Suite de testes de login utilizando Playwright.
 * Demonstra as principais funcionalidades do framework.
 * 
 * CONCEITOS DEMONSTRADOS:
 * - test.describe() para agrupar testes
 * - test.beforeEach() para setup
 * - Locators e assertions do Playwright
 * - Page Object Pattern
 * - Fixtures customizadas
 * 
 * @author Isaac Meneguini Albuquerque
 * @version 1.0.0
 */

import { test, expect } from '@playwright/test';

// =============================================================================
// CONSTANTES DE TESTE
// =============================================================================
/**
 * Credenciais de teste do Sauce Demo.
 * Em projetos reais, usar variáveis de ambiente ou fixtures.
 */
const USERS = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  locked: { username: 'locked_out_user', password: 'secret_sauce' },
  invalid: { username: 'invalid_user', password: 'wrong_password' }
};

// =============================================================================
// SELETORES
// =============================================================================
/**
 * Centralização de seletores para fácil manutenção.
 * Usamos data-test attributes que são mais estáveis.
 */
const SELECTORS = {
  username: '[data-test="username"]',
  password: '[data-test="password"]',
  loginButton: '[data-test="login-button"]',
  errorMessage: '[data-test="error"]',
  pageTitle: '.title'
};

// =============================================================================
// SUITE: Login Tests
// =============================================================================
test.describe('Login Tests', () => {
  
  // ---------------------------------------------------------------------------
  // SETUP: beforeEach
  // ---------------------------------------------------------------------------
  /**
   * Executa antes de cada teste.
   * Navega para a página de login.
   */
  test.beforeEach(async ({ page }) => {
    // page.goto() usa a baseURL definida em playwright.config.ts
    await page.goto('/');
    
    // Verifica que a página carregou
    await expect(page.locator('.login_logo')).toBeVisible();
  });
  
  // ---------------------------------------------------------------------------
  // TESTES: Credenciais Válidas
  // ---------------------------------------------------------------------------
  
  /**
   * TESTE: Login com sucesso
   * 
   * Demonstra:
   * - page.fill() para preencher campos
   * - page.click() para clicar em botões
   * - expect().toHaveURL() para verificar navegação
   */
  test('deve fazer login com credenciais válidas', async ({ page }) => {
    // ARRANGE - Dados de teste
    const { username, password } = USERS.standard;
    
    // ACT - Executa o login
    await page.fill(SELECTORS.username, username);
    await page.fill(SELECTORS.password, password);
    await page.click(SELECTORS.loginButton);
    
    // ASSERT - Verifica resultado
    // toHaveURL aceita string ou regex
    await expect(page).toHaveURL(/inventory/);
    
    // Verifica elemento da página de destino
    await expect(page.locator(SELECTORS.pageTitle)).toHaveText('Products');
  });
  
  /**
   * TESTE: Login usando locator encadeado
   * 
   * Demonstra o uso de locators do Playwright que são
   * mais robustos que seletores CSS simples.
   */
  test('deve navegar para produtos após login', async ({ page }) => {
    const { username, password } = USERS.standard;
    
    // Usa getByPlaceholder - mais semântico
    await page.getByPlaceholder('Username').fill(username);
    await page.getByPlaceholder('Password').fill(password);
    
    // Usa getByRole - encontra por papel de acessibilidade
    await page.getByRole('button', { name: /login/i }).click();
    
    // Verifica que há produtos na página
    const products = page.locator('.inventory_item');
    await expect(products).toHaveCount(6); // Sauce Demo tem 6 produtos
  });
  
  // ---------------------------------------------------------------------------
  // TESTES: Credenciais Inválidas
  // ---------------------------------------------------------------------------
  
  /**
   * TESTE: Erro com usuário inválido
   * 
   * Demonstra:
   * - Verificação de mensagens de erro
   * - toContainText() para texto parcial
   */
  test('deve exibir erro para credenciais inválidas', async ({ page }) => {
    const { username, password } = USERS.invalid;
    
    await page.fill(SELECTORS.username, username);
    await page.fill(SELECTORS.password, password);
    await page.click(SELECTORS.loginButton);
    
    // Verifica mensagem de erro
    const errorMessage = page.locator(SELECTORS.errorMessage);
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Username and password do not match');
    
    // Verifica que NÃO navegou
    await expect(page).not.toHaveURL(/inventory/);
  });
  
  /**
   * TESTE: Erro com usuário bloqueado
   */
  test('deve exibir erro para usuário bloqueado', async ({ page }) => {
    const { username, password } = USERS.locked;
    
    await page.fill(SELECTORS.username, username);
    await page.fill(SELECTORS.password, password);
    await page.click(SELECTORS.loginButton);
    
    await expect(page.locator(SELECTORS.errorMessage))
      .toContainText('Sorry, this user has been locked out');
  });
  
  // ---------------------------------------------------------------------------
  // TESTES: Validação de Campos
  // ---------------------------------------------------------------------------
  
  /**
   * TESTE: Campo username obrigatório
   */
  test('deve exibir erro quando username está vazio', async ({ page }) => {
    await page.fill(SELECTORS.password, 'any_password');
    await page.click(SELECTORS.loginButton);
    
    await expect(page.locator(SELECTORS.errorMessage))
      .toContainText('Username is required');
  });
  
  /**
   * TESTE: Campo password obrigatório
   */
  test('deve exibir erro quando password está vazio', async ({ page }) => {
    await page.fill(SELECTORS.username, 'any_user');
    await page.click(SELECTORS.loginButton);
    
    await expect(page.locator(SELECTORS.errorMessage))
      .toContainText('Password is required');
  });
  
  // ---------------------------------------------------------------------------
  // TESTES: Screenshots e Evidências
  // ---------------------------------------------------------------------------
  
  /**
   * TESTE: Captura screenshot da página de login
   * 
   * Demonstra:
   * - page.screenshot() para captura manual
   * - Comparação visual com toMatchSnapshot()
   */
  test('deve capturar screenshot da página de login', async ({ page }) => {
    // Captura screenshot manual
    await page.screenshot({ 
      path: 'screenshots/login-page.png',
      fullPage: true 
    });
    
    // Comparação visual (snapshot testing)
    // Na primeira execução, cria o snapshot de referência
    // Nas próximas, compara com o snapshot salvo
    await expect(page).toHaveScreenshot('login-page.png', {
      maxDiffPixels: 100 // Tolerância de 100 pixels diferentes
    });
  });
});

// =============================================================================
// SUITE: Logout Tests
// =============================================================================
test.describe('Logout Tests', () => {
  
  /**
   * beforeEach faz login antes de cada teste de logout
   */
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.fill(SELECTORS.username, USERS.standard.username);
    await page.fill(SELECTORS.password, USERS.standard.password);
    await page.click(SELECTORS.loginButton);
    await expect(page).toHaveURL(/inventory/);
  });
  
  /**
   * TESTE: Logout via menu
   */
  test('deve fazer logout com sucesso', async ({ page }) => {
    // Abre o menu hamburger
    await page.click('#react-burger-menu-btn');
    
    // Espera o menu abrir (animação)
    await page.waitForSelector('#logout_sidebar_link', { state: 'visible' });
    
    // Clica em logout
    await page.click('#logout_sidebar_link');
    
    // Verifica redirecionamento para login
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.locator('.login_logo')).toBeVisible();
  });
});
