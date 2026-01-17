/**
 * ============================================================================
 * LOGIN UI TESTS - XCUITEST iOS NATIVE
 * ============================================================================
 *
 * Suite de testes de UI para iOS usando XCUITest.
 * XCUITest é o framework oficial da Apple para testes de UI.
 *
 * COMPONENTES PRINCIPAIS:
 * - XCUIApplication: Representa o app sob teste
 * - XCUIElement: Representa um elemento da UI
 * - XCUIElementQuery: Busca elementos
 * - XCTAssert*: Assertions
 *
 * TIPOS DE ELEMENTOS:
 * - app.buttons["id"] - Botões
 * - app.textFields["id"] - Campos de texto
 * - app.secureTextFields["id"] - Campos de senha
 * - app.staticTexts["id"] - Labels/textos
 * - app.images["id"] - Imagens
 * - app.tables - TableViews
 * - app.collectionViews - CollectionViews
 *
 * @author Isaac Meneguini Albuquerque
 * @version 1.0.0
 */

import XCTest

/// Suite de testes de login.
/// Herda de XCTestCase, que é a classe base para todos os testes.
final class LoginUITests: XCTestCase {
    
    // =========================================================================
    // PROPRIEDADES
    // =========================================================================
    
    /// Referência ao aplicativo sob teste.
    /// XCUIApplication representa a instância do app.
    var app: XCUIApplication!
    
    // =========================================================================
    // SETUP E TEARDOWN
    // =========================================================================
    
    /// Executa antes de CADA teste.
    /// Configura o ambiente de teste.
    override func setUpWithError() throws {
        // Continua após falha é útil para coletar mais informações
        // mas geralmente queremos parar na primeira falha
        continueAfterFailure = false
        
        // Inicializa a aplicação
        app = XCUIApplication()
        
        // Argumentos de lançamento (podem ser lidos no app)
        app.launchArguments = ["--uitesting"]
        
        // Variáveis de ambiente
        app.launchEnvironment = [
            "UITEST_MODE": "true",
            "API_BASE_URL": "https://staging.api.example.com"
        ]
        
        // Inicia o app
        app.launch()
    }
    
    /// Executa após CADA teste.
    /// Limpa recursos.
    override func tearDownWithError() throws {
        // Captura screenshot em caso de falha
        // (Xcode faz isso automaticamente, mas podemos customizar)
        if let testRun = testRun, testRun.totalFailureCount > 0 {
            let screenshot = app.screenshot()
            let attachment = XCTAttachment(screenshot: screenshot)
            attachment.name = "Failure Screenshot"
            attachment.lifetime = .keepAlways
            add(attachment)
        }
        
        // Encerra o app
        app.terminate()
    }
    
    // =========================================================================
    // TESTES - LOGIN COM SUCESSO
    // =========================================================================
    
    /// Teste: Login com credenciais válidas deve navegar para Home.
    ///
    /// LOCALIZAÇÃO DE ELEMENTOS:
    /// - Por accessibilityIdentifier: app.buttons["loginButton"]
    /// - Por accessibilityLabel: app.buttons["Log In"]
    /// - Por índice: app.buttons.element(boundBy: 0)
    /// - Por predicado: app.buttons.matching(NSPredicate(format: "label CONTAINS 'Login'"))
    func testLoginWithValidCredentials_ShouldNavigateToHome() throws {
        // =====================================================================
        // ARRANGE - Encontra os elementos
        // =====================================================================
        
        // Encontra campos por accessibilityIdentifier ou placeholder
        let usernameField = app.textFields["Username"]
        let passwordField = app.secureTextFields["Password"]
        let loginButton = app.buttons["LOGIN"]
        
        // Verifica que os elementos existem antes de interagir
        XCTAssertTrue(usernameField.waitForExistence(timeout: 5),
                      "Campo de usuário não encontrado")
        XCTAssertTrue(passwordField.exists, "Campo de senha não encontrado")
        XCTAssertTrue(loginButton.exists, "Botão de login não encontrado")
        
        // =====================================================================
        // ACT - Executa o login
        // =====================================================================
        
        // Toca no campo e digita
        usernameField.tap()
        usernameField.typeText("standard_user")
        
        passwordField.tap()
        passwordField.typeText("secret_sauce")
        
        // Toca no botão de login
        loginButton.tap()
        
        // =====================================================================
        // ASSERT - Verifica navegação
        // =====================================================================
        
        // Aguarda e verifica elemento da próxima tela
        let productsTitle = app.staticTexts["Products"]
        XCTAssertTrue(productsTitle.waitForExistence(timeout: 10),
                      "Não navegou para tela de produtos")
    }
    
    /// Teste: Login usando Page Object Pattern.
    func testLoginWithPageObject_ShouldNavigateToHome() throws {
        // Usando Page Object (ver classe LoginPage abaixo)
        let loginPage = LoginPage(app: app)
        let homePage = loginPage
            .enterUsername("standard_user")
            .enterPassword("secret_sauce")
            .tapLogin()
        
        XCTAssertTrue(homePage.isProductsDisplayed(),
                      "Tela de produtos não exibida")
    }
    
    // =========================================================================
    // TESTES - LOGIN COM FALHA
    // =========================================================================
    
    /// Teste: Login com credenciais inválidas deve mostrar erro.
    func testLoginWithInvalidCredentials_ShouldShowError() throws {
        // Preenche com credenciais inválidas
        let usernameField = app.textFields["Username"]
        let passwordField = app.secureTextFields["Password"]
        let loginButton = app.buttons["LOGIN"]
        
        usernameField.tap()
        usernameField.typeText("invalid_user")
        
        passwordField.tap()
        passwordField.typeText("wrong_password")
        
        loginButton.tap()
        
        // Verifica mensagem de erro
        // Usa predicado para busca parcial
        let errorPredicate = NSPredicate(format: "label CONTAINS 'Username and password do not match'")
        let errorMessage = app.staticTexts.matching(errorPredicate).firstMatch
        
        XCTAssertTrue(errorMessage.waitForExistence(timeout: 5),
                      "Mensagem de erro não exibida")
    }
    
    /// Teste: Login com usuário bloqueado.
    func testLoginWithLockedUser_ShouldShowLockedMessage() throws {
        app.textFields["Username"].tap()
        app.textFields["Username"].typeText("locked_out_user")
        
        app.secureTextFields["Password"].tap()
        app.secureTextFields["Password"].typeText("secret_sauce")
        
        app.buttons["LOGIN"].tap()
        
        // Verifica mensagem de bloqueio
        let lockedPredicate = NSPredicate(format: "label CONTAINS[c] 'locked'")
        let lockedMessage = app.staticTexts.matching(lockedPredicate).firstMatch
        
        XCTAssertTrue(lockedMessage.waitForExistence(timeout: 5),
                      "Mensagem de usuário bloqueado não exibida")
    }
    
    // =========================================================================
    // TESTES - VALIDAÇÃO DE CAMPOS
    // =========================================================================
    
    /// Teste: Username vazio deve mostrar erro.
    func testLoginWithEmptyUsername_ShouldShowRequiredError() throws {
        // Preenche apenas senha
        app.secureTextFields["Password"].tap()
        app.secureTextFields["Password"].typeText("secret_sauce")
        
        app.buttons["LOGIN"].tap()
        
        // Verifica erro de campo obrigatório
        let errorPredicate = NSPredicate(format: "label CONTAINS 'Username is required'")
        let errorMessage = app.staticTexts.matching(errorPredicate).firstMatch
        
        XCTAssertTrue(errorMessage.waitForExistence(timeout: 5))
    }
    
    /// Teste: Password vazio deve mostrar erro.
    func testLoginWithEmptyPassword_ShouldShowRequiredError() throws {
        app.textFields["Username"].tap()
        app.textFields["Username"].typeText("standard_user")
        
        app.buttons["LOGIN"].tap()
        
        let errorPredicate = NSPredicate(format: "label CONTAINS 'Password is required'")
        let errorMessage = app.staticTexts.matching(errorPredicate).firstMatch
        
        XCTAssertTrue(errorMessage.waitForExistence(timeout: 5))
    }
    
    // =========================================================================
    // TESTES - PERFORMANCE
    // =========================================================================
    
    /// Teste de performance do fluxo de login.
    /// Mede o tempo de execução.
    func testLoginPerformance() throws {
        measure(metrics: [XCTClockMetric()]) {
            app.textFields["Username"].tap()
            app.textFields["Username"].typeText("standard_user")
            
            app.secureTextFields["Password"].tap()
            app.secureTextFields["Password"].typeText("secret_sauce")
            
            app.buttons["LOGIN"].tap()
            
            // Aguarda navegação
            let products = app.staticTexts["Products"]
            _ = products.waitForExistence(timeout: 10)
            
            // Volta para login (para próxima iteração)
            // app.buttons["Logout"].tap()
        }
    }
}

// =============================================================================
// PAGE OBJECT - LOGIN PAGE
// =============================================================================

/// Page Object para tela de login.
/// Encapsula elementos e ações da tela.
class LoginPage {
    
    private let app: XCUIApplication
    
    // Elementos da tela
    private var usernameField: XCUIElement {
        app.textFields["Username"]
    }
    
    private var passwordField: XCUIElement {
        app.secureTextFields["Password"]
    }
    
    private var loginButton: XCUIElement {
        app.buttons["LOGIN"]
    }
    
    init(app: XCUIApplication) {
        self.app = app
    }
    
    /// Preenche o campo de usuário.
    @discardableResult
    func enterUsername(_ username: String) -> Self {
        usernameField.tap()
        usernameField.typeText(username)
        return self
    }
    
    /// Preenche o campo de senha.
    @discardableResult
    func enterPassword(_ password: String) -> Self {
        passwordField.tap()
        passwordField.typeText(password)
        return self
    }
    
    /// Toca no botão de login.
    /// Retorna HomePage para representação da navegação.
    func tapLogin() -> HomePage {
        loginButton.tap()
        return HomePage(app: app)
    }
}

/// Page Object para Home Page.
class HomePage {
    
    private let app: XCUIApplication
    
    init(app: XCUIApplication) {
        self.app = app
    }
    
    /// Verifica se a tela de produtos está visível.
    func isProductsDisplayed() -> Bool {
        return app.staticTexts["Products"].waitForExistence(timeout: 10)
    }
}
