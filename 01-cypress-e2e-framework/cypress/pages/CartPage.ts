/**
 * ============================================================================
 * CART PAGE - PAGE OBJECT MODEL
 * ============================================================================
 * 
 * Página do carrinho de compras.
 * Permite visualizar itens adicionados, remover produtos e prosseguir para checkout.
 * 
 * @author Isaac Meneguini Albuquerque
 * @version 1.0.0
 */

export class CartPage {
  
  // ===========================================================================
  // SELETORES
  // ===========================================================================
  
  // Título da página
  static readonly pageTitle = '.title';
  
  // Lista de itens no carrinho
  static readonly cartList = '.cart_list';
  static readonly cartItem = '.cart_item';
  
  // Elementos de cada item
  static readonly itemName = '.inventory_item_name';
  static readonly itemDescription = '.inventory_item_desc';
  static readonly itemPrice = '.cart_item .inventory_item_price';
  static readonly itemQuantity = '.cart_quantity';
  static readonly removeButton = '[data-test^="remove"]';
  
  // Botões de navegação
  static readonly continueShoppingButton = '[data-test="continue-shopping"]';
  static readonly checkoutButton = '[data-test="checkout"]';
  
  // ===========================================================================
  // AÇÕES
  // ===========================================================================
  
  /**
   * Remove um item do carrinho pelo nome
   * @param {string} productName - Nome do produto a remover
   * @returns {CartPage} Para method chaining
   */
  static removeItem(productName: string): typeof CartPage {
    cy.contains(this.cartItem, productName)
      .find(this.removeButton)
      .click();
    return this;
  }
  
  /**
   * Remove todos os itens do carrinho
   * @returns {CartPage} Para method chaining
   * 
   * .each() itera sobre cada elemento encontrado
   */
  static removeAllItems(): typeof CartPage {
    cy.get(this.removeButton).each(($btn) => {
      cy.wrap($btn).click();
    });
    return this;
  }
  
  /**
   * Continua comprando (volta para lista de produtos)
   * @returns {void}
   */
  static continueShopping(): void {
    cy.get(this.continueShoppingButton).click();
    cy.url().should('include', '/inventory');
  }
  
  /**
   * Prossegue para o checkout
   * @returns {void}
   */
  static proceedToCheckout(): void {
    cy.get(this.checkoutButton).click();
    cy.url().should('include', '/checkout-step-one');
  }
  
  // ===========================================================================
  // VALIDAÇÕES
  // ===========================================================================
  
  /**
   * Verifica se a página do carrinho carregou
   * @returns {CartPage} Para method chaining
   */
  static verifyPageLoaded(): typeof CartPage {
    cy.url().should('include', '/cart');
    cy.get(this.pageTitle).should('contain.text', 'Your Cart');
    cy.get(this.cartList).should('be.visible');
    return this;
  }
  
  /**
   * Verifica se um produto está no carrinho
   * @param {string} productName - Nome do produto
   * @returns {CartPage} Para method chaining
   */
  static verifyItemInCart(productName: string): typeof CartPage {
    cy.get(this.cartItem)
      .should('contain.text', productName);
    return this;
  }
  
  /**
   * Verifica se o carrinho está vazio
   * @returns {CartPage} Para method chaining
   */
  static verifyCartEmpty(): typeof CartPage {
    cy.get(this.cartItem).should('not.exist');
    return this;
  }
  
  /**
   * Verifica a quantidade de itens no carrinho
   * @param {number} expectedCount - Quantidade esperada
   * @returns {CartPage} Para method chaining
   */
  static verifyItemCount(expectedCount: number): typeof CartPage {
    cy.get(this.cartItem).should('have.length', expectedCount);
    return this;
  }
  
  /**
   * Verifica o preço total dos itens no carrinho
   * @param {number} expectedTotal - Total esperado
   * @returns {CartPage} Para method chaining
   */
  static verifyTotalPrice(expectedTotal: number): typeof CartPage {
    let total = 0;
    
    cy.get(this.itemPrice)
      .each(($el) => {
        const price = parseFloat($el.text().replace('$', ''));
        total += price;
      })
      .then(() => {
        expect(total).to.equal(expectedTotal);
      });
    
    return this;
  }
}

export default CartPage;
