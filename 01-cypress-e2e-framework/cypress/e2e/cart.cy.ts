/**
 * ============================================================================
 * CART TESTS - CYPRESS E2E
 * ============================================================================
 * 
 * Suite de testes para a funcionalidade de carrinho de compras.
 * 
 * CENÁRIOS COBERTOS:
 * - Adição de produtos ao carrinho
 * - Remoção de produtos do carrinho
 * - Persistência do carrinho entre páginas
 * - Validação de quantidades e preços
 * 
 * @author Isaac Meneguini Albuquerque
 * @version 1.0.0
 */

import LoginPage from '../pages/LoginPage';
import HomePage from '../pages/HomePage';
import CartPage from '../pages/CartPage';

describe('Shopping Cart Tests', () => {
  
  // ---------------------------------------------------------------------------
  // SETUP
  // ---------------------------------------------------------------------------
  /**
   * Antes de cada teste, fazemos login.
   * Isso é necessário porque o carrinho só é acessível após autenticação.
   */
  beforeEach(() => {
    // Login usando o Page Object
    LoginPage.visit();
    LoginPage.loginAsStandardUser();
    
    // Verifica que chegou na Home Page
    HomePage.verifyPageLoaded();
  });
  
  // ---------------------------------------------------------------------------
  // CONTEXT: Adding Products
  // ---------------------------------------------------------------------------
  context('Adding Products to Cart', () => {
    
    /**
     * TESTE: Adicionar um produto ao carrinho
     * 
     * Verifica que:
     * 1. O botão muda de "Add to cart" para "Remove"
     * 2. O badge do carrinho mostra "1"
     */
    it('should add a single product to cart', () => {
      // Nome do produto a ser adicionado
      const productName = 'Sauce Labs Backpack';
      
      // Verifica estado inicial (carrinho vazio)
      HomePage.verifyCartCount(0);
      
      // Adiciona produto ao carrinho
      HomePage.addToCartByName(productName);
      
      // Verifica que o carrinho agora tem 1 item
      HomePage.verifyCartCount(1);
      
      // Verifica que o botão mudou para "Remove"
      cy.contains('.inventory_item', productName)
        .find('[data-test^="remove"]')
        .should('be.visible');
    });
    
    /**
     * TESTE: Adicionar múltiplos produtos
     * 
     * Verifica que o badge é atualizado corretamente
     * quando vários produtos são adicionados.
     */
    it('should add multiple products to cart', () => {
      // Lista de produtos a adicionar
      const products = [
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
        'Sauce Labs Bolt T-Shirt'
      ];
      
      // Adiciona cada produto
      HomePage.addMultipleToCart(products);
      
      // Verifica que o carrinho tem 3 itens
      HomePage.verifyCartCount(3);
    });
    
    /**
     * TESTE: Produto adicionado aparece no carrinho
     * 
     * Verifica que após adicionar, o produto realmente
     * aparece na página do carrinho.
     */
    it('should show added product in cart page', () => {
      const productName = 'Sauce Labs Backpack';
      
      // Adiciona produto
      HomePage.addToCartByName(productName);
      
      // Navega para o carrinho
      HomePage.goToCart();
      
      // Verifica que o produto está no carrinho
      CartPage.verifyPageLoaded();
      CartPage.verifyItemInCart(productName);
    });
  });
  
  // ---------------------------------------------------------------------------
  // CONTEXT: Removing Products
  // ---------------------------------------------------------------------------
  context('Removing Products from Cart', () => {
    
    /**
     * TESTE: Remover produto da Home Page
     * 
     * Verifica que clicar em "Remove" na lista de produtos
     * remove o item do carrinho.
     */
    it('should remove product from inventory page', () => {
      const productName = 'Sauce Labs Backpack';
      
      // Adiciona e depois remove
      HomePage.addToCartByName(productName);
      HomePage.verifyCartCount(1);
      
      HomePage.removeFromCartByName(productName);
      HomePage.verifyCartCount(0);
    });
    
    /**
     * TESTE: Remover produto da página do carrinho
     */
    it('should remove product from cart page', () => {
      const productName = 'Sauce Labs Backpack';
      
      // Adiciona produto
      HomePage.addToCartByName(productName);
      HomePage.goToCart();
      
      // Remove do carrinho
      CartPage.removeItem(productName);
      
      // Verifica que o carrinho está vazio
      CartPage.verifyCartEmpty();
    });
    
    /**
     * TESTE: Remover todos os produtos
     */
    it('should remove all products from cart', () => {
      // Adiciona vários produtos
      HomePage.addMultipleToCart([
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light'
      ]);
      
      HomePage.goToCart();
      CartPage.verifyItemCount(2);
      
      // Remove todos
      CartPage.removeAllItems();
      CartPage.verifyCartEmpty();
    });
  });
  
  // ---------------------------------------------------------------------------
  // CONTEXT: Cart Persistence
  // ---------------------------------------------------------------------------
  context('Cart Persistence', () => {
    
    /**
     * TESTE: Carrinho persiste entre navegações
     * 
     * Verifica que os itens do carrinho não são perdidos
     * ao navegar entre páginas.
     */
    it('should persist cart items when navigating', () => {
      const productName = 'Sauce Labs Backpack';
      
      // Adiciona produto
      HomePage.addToCartByName(productName);
      
      // Navega para o carrinho
      HomePage.goToCart();
      CartPage.verifyItemInCart(productName);
      
      // Volta para a Home
      CartPage.continueShopping();
      
      // Verifica que o carrinho ainda tem o item
      HomePage.verifyCartCount(1);
    });
    
    /**
     * TESTE: Carrinho persiste após visualizar detalhes do produto
     */
    it('should persist cart after viewing product details', () => {
      // Adiciona um produto
      HomePage.addToCartByName('Sauce Labs Backpack');
      HomePage.verifyCartCount(1);
      
      // Visualiza detalhes de OUTRO produto
      HomePage.viewProductDetails('Sauce Labs Bike Light');
      
      // Volta para a lista
      cy.get('[data-test="back-to-products"]').click();
      
      // Verifica que o carrinho ainda tem o item
      HomePage.verifyCartCount(1);
    });
  });
  
  // ---------------------------------------------------------------------------
  // CONTEXT: Continue Shopping
  // ---------------------------------------------------------------------------
  context('Continue Shopping', () => {
    
    /**
     * TESTE: Botão "Continue Shopping" volta para produtos
     */
    it('should navigate back to products page', () => {
      // Vai para o carrinho
      HomePage.goToCart();
      CartPage.verifyPageLoaded();
      
      // Clica em continuar comprando
      CartPage.continueShopping();
      
      // Verifica que voltou para a lista de produtos
      HomePage.verifyPageLoaded();
    });
  });
});
