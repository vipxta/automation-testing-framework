/**
 * ============================================================================
 * HOME PAGE (INVENTORY PAGE) - PAGE OBJECT MODEL
 * ============================================================================
 * 
 * Página principal após login bem-sucedido no Sauce Demo.
 * Contém a lista de produtos, carrinho e menu de navegação.
 * 
 * RESPONSABILIDADES:
 * - Navegação entre seções da loja
 * - Adição/remoção de produtos ao carrinho
 * - Ordenação e filtragem de produtos
 * - Acesso ao menu lateral
 * 
 * @author Isaac Meneguini Albuquerque
 * @version 1.0.0
 */

export class HomePage {
  
  // ===========================================================================
  // SELETORES - Cabeçalho e Navegação
  // ===========================================================================
  
  // Botão do menu hamburger (abre menu lateral)
  static readonly menuButton = '#react-burger-menu-btn';
  
  // Links do menu lateral
  static readonly menuAllItems = '#inventory_sidebar_link';
  static readonly menuAbout = '#about_sidebar_link';
  static readonly menuLogout = '#logout_sidebar_link';
  static readonly menuReset = '#reset_sidebar_link';
  static readonly menuClose = '#react-burger-cross-btn';
  
  // Ícone do carrinho (mostra quantidade de itens)
  static readonly cartIcon = '.shopping_cart_link';
  static readonly cartBadge = '.shopping_cart_badge'; // Número de itens
  
  // Título da página
  static readonly pageTitle = '.title';
  
  // ===========================================================================
  // SELETORES - Lista de Produtos
  // ===========================================================================
  
  // Container de todos os produtos
  static readonly inventoryContainer = '#inventory_container';
  
  // Cada item individual de produto
  static readonly inventoryItem = '.inventory_item';
  
  // Elementos dentro de cada produto
  static readonly itemName = '.inventory_item_name';
  static readonly itemDescription = '.inventory_item_desc';
  static readonly itemPrice = '.inventory_item_price';
  static readonly itemImage = '.inventory_item_img';
  
  // Botão de adicionar ao carrinho (dinâmico por produto)
  static readonly addToCartButton = '[data-test^="add-to-cart"]';
  static readonly removeButton = '[data-test^="remove"]';
  
  // Dropdown de ordenação
  static readonly sortDropdown = '[data-test="product_sort_container"]';
  
  // ===========================================================================
  // AÇÕES - Navegação
  // ===========================================================================
  
  /**
   * Abre o menu lateral (hamburger menu)
   * @returns {HomePage} Para method chaining
   * 
   * O menu usa animação CSS, então precisamos esperar ele aparecer
   */
  static openMenu(): typeof HomePage {
    cy.get(this.menuButton)
      .should('be.visible')
      .click();
    
    // Espera o menu estar visível (animação de slide)
    cy.get(this.menuLogout).should('be.visible');
    return this;
  }
  
  /**
   * Fecha o menu lateral
   * @returns {HomePage} Para method chaining
   */
  static closeMenu(): typeof HomePage {
    cy.get(this.menuClose).click();
    cy.get(this.menuLogout).should('not.be.visible');
    return this;
  }
  
  /**
   * Realiza logout da aplicação
   * @returns {void}
   */
  static logout(): void {
    this.openMenu();
    cy.get(this.menuLogout).click();
    // Aguarda redirecionamento para página de login
    cy.url().should('not.include', '/inventory');
  }
  
  /**
   * Navega para o carrinho
   * @returns {void}
   */
  static goToCart(): void {
    cy.get(this.cartIcon).click();
    cy.url().should('include', '/cart');
  }
  
  // ===========================================================================
  // AÇÕES - Produtos
  // ===========================================================================
  
  /**
   * Adiciona um produto ao carrinho pelo nome
   * @param {string} productName - Nome exato do produto
   * @returns {HomePage} Para method chaining
   * 
   * ESTRATÉGIA:
   * 1. Encontra o item que contém o nome do produto
   * 2. Dentro desse item, clica no botão "Add to cart"
   * 
   * .parents() navega para elementos pais no DOM
   */
  static addToCartByName(productName: string): typeof HomePage {
    cy.contains(this.itemName, productName)   // Encontra pelo texto
      .parents(this.inventoryItem)             // Sobe para o container do item
      .find(this.addToCartButton)              // Encontra o botão dentro
      .click();                                // Clica
    return this;
  }
  
  /**
   * Remove um produto do carrinho pelo nome
   * @param {string} productName - Nome exato do produto
   * @returns {HomePage} Para method chaining
   */
  static removeFromCartByName(productName: string): typeof HomePage {
    cy.contains(this.itemName, productName)
      .parents(this.inventoryItem)
      .find(this.removeButton)
      .click();
    return this;
  }
  
  /**
   * Adiciona o primeiro produto da lista ao carrinho
   * @returns {HomePage} Para method chaining
   * 
   * .first() seleciona o primeiro elemento encontrado
   * Útil para testes genéricos que não dependem de produto específico
   */
  static addFirstProductToCart(): typeof HomePage {
    cy.get(this.addToCartButton)
      .first()
      .click();
    return this;
  }
  
  /**
   * Adiciona múltiplos produtos ao carrinho
   * @param {string[]} productNames - Array com nomes dos produtos
   * @returns {HomePage} Para method chaining
   */
  static addMultipleToCart(productNames: string[]): typeof HomePage {
    productNames.forEach(name => {
      this.addToCartByName(name);
    });
    return this;
  }
  
  /**
   * Clica no nome de um produto para ver detalhes
   * @param {string} productName - Nome do produto
   * @returns {void}
   */
  static viewProductDetails(productName: string): void {
    cy.contains(this.itemName, productName).click();
    cy.url().should('include', '/inventory-item');
  }
  
  // ===========================================================================
  // AÇÕES - Ordenação
  // ===========================================================================
  
  /**
   * Ordena produtos por critério
   * @param {'az' | 'za' | 'lohi' | 'hilo'} sortOption - Opção de ordenação
   * @returns {HomePage} Para method chaining
   * 
   * Opções:
   * - az: A to Z (Nome A-Z)
   * - za: Z to A (Nome Z-A)
   * - lohi: Low to High (Preço menor para maior)
   * - hilo: High to Low (Preço maior para menor)
   */
  static sortProducts(sortOption: 'az' | 'za' | 'lohi' | 'hilo'): typeof HomePage {
    cy.get(this.sortDropdown).select(sortOption);
    return this;
  }
  
  // ===========================================================================
  // VALIDAÇÕES (ASSERTIONS)
  // ===========================================================================
  
  /**
   * Verifica se a Home Page carregou corretamente
   * @returns {HomePage} Para method chaining
   */
  static verifyPageLoaded(): typeof HomePage {
    cy.url().should('include', '/inventory');
    cy.get(this.pageTitle).should('contain.text', 'Products');
    cy.get(this.inventoryContainer).should('be.visible');
    return this;
  }
  
  /**
   * Verifica a quantidade de itens no carrinho
   * @param {number} expectedCount - Quantidade esperada
   * @returns {HomePage} Para method chaining
   */
  static verifyCartCount(expectedCount: number): typeof HomePage {
    if (expectedCount === 0) {
      // Se 0, o badge não deve existir
      cy.get(this.cartBadge).should('not.exist');
    } else {
      cy.get(this.cartBadge)
        .should('be.visible')
        .and('have.text', expectedCount.toString());
    }
    return this;
  }
  
  /**
   * Verifica se um produto está visível na lista
   * @param {string} productName - Nome do produto
   * @returns {HomePage} Para method chaining
   */
  static verifyProductVisible(productName: string): typeof HomePage {
    cy.contains(this.itemName, productName).should('be.visible');
    return this;
  }
  
  /**
   * Verifica a quantidade total de produtos na página
   * @param {number} expectedCount - Quantidade esperada
   * @returns {HomePage} Para method chaining
   */
  static verifyProductCount(expectedCount: number): typeof HomePage {
    cy.get(this.inventoryItem).should('have.length', expectedCount);
    return this;
  }
  
  /**
   * Verifica se os produtos estão ordenados por preço (menor para maior)
   * @returns {HomePage} Para method chaining
   * 
   * ESTRATÉGIA:
   * 1. Coleta todos os preços da página
   * 2. Converte para números
   * 3. Verifica se estão em ordem crescente
   */
  static verifyPricesSortedLowToHigh(): typeof HomePage {
    const prices: number[] = [];
    
    cy.get(this.itemPrice)
      .each(($el) => {
        // Extrai o preço, remove "$" e converte para número
        const priceText = $el.text().replace('$', '');
        prices.push(parseFloat(priceText));
      })
      .then(() => {
        // Verifica se array está ordenado
        const sortedPrices = [...prices].sort((a, b) => a - b);
        expect(prices).to.deep.equal(sortedPrices);
      });
    
    return this;
  }
}

export default HomePage;
