/**
 * ============================================================================
 * LOGIN TEST - SELENIUM + TESTNG
 * ============================================================================
 * 
 * Classe de testes para funcionalidade de login usando Selenium WebDriver
 * com TestNG como framework de testes.
 * 
 * ESTRUTURA DO TESTNG:
 * - @BeforeClass: Executa uma vez antes de todos os testes da classe
 * - @BeforeMethod: Executa antes de cada método de teste
 * - @Test: Define um método de teste
 * - @AfterMethod: Executa após cada método de teste  
 * - @AfterClass: Executa uma vez após todos os testes da classe
 * 
 * @author Isaac Meneguini Albuquerque
 * @version 1.0.0
 */

package tests;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.Assert;
import org.testng.annotations.*;
import io.github.bonigarcia.wdm.WebDriverManager;

import java.time.Duration;

public class LoginTest {
    
    // =========================================================================
    // ATRIBUTOS
    // =========================================================================
    
    /**
     * WebDriver é a interface principal do Selenium.
     * Representa uma instância do browser e permite interagir com ele.
     */
    private WebDriver driver;
    
    /**
     * WebDriverWait permite esperar por condições específicas.
     * Evita flakiness causado por elementos que ainda não carregaram.
     */
    private WebDriverWait wait;
    
    /**
     * URL base da aplicação sob teste.
     */
    private static final String BASE_URL = "https://www.saucedemo.com";
    
    // =========================================================================
    // SELETORES
    // =========================================================================
    /**
     * Centralização de seletores usando By.
     * By é a classe do Selenium para definir estratégias de localização.
     * 
     * ESTRATÉGIAS DISPONÍVEIS:
     * - By.id("id") - Localiza por atributo id
     * - By.name("name") - Localiza por atributo name
     * - By.className("class") - Localiza por classe CSS
     * - By.cssSelector("css") - Localiza por seletor CSS
     * - By.xpath("xpath") - Localiza por XPath
     * - By.linkText("text") - Localiza link pelo texto exato
     * - By.partialLinkText("text") - Localiza link por texto parcial
     */
    private static final By USERNAME_INPUT = By.cssSelector("[data-test='username']");
    private static final By PASSWORD_INPUT = By.cssSelector("[data-test='password']");
    private static final By LOGIN_BUTTON = By.cssSelector("[data-test='login-button']");
    private static final By ERROR_MESSAGE = By.cssSelector("[data-test='error']");
    private static final By PRODUCTS_TITLE = By.className("title");
    
    // =========================================================================
    // SETUP E TEARDOWN
    // =========================================================================
    
    /**
     * @BeforeClass executa UMA VEZ antes de todos os testes.
     * Ideal para configurações que não mudam entre testes.
     */
    @BeforeClass
    public void setupClass() {
        // WebDriverManager baixa e configura o chromedriver automaticamente
        // Detecta a versão do Chrome instalado e baixa o driver compatível
        WebDriverManager.chromedriver().setup();
        
        System.out.println("=" .repeat(60));
        System.out.println("🚀 Iniciando suite de testes de Login");
        System.out.println("=" .repeat(60));
    }
    
    /**
     * @BeforeMethod executa ANTES DE CADA teste.
     * Aqui inicializamos o browser para garantir estado limpo.
     */
    @BeforeMethod
    public void setup() {
        // Configurações do Chrome
        ChromeOptions options = new ChromeOptions();
        
        // --headless: Executa sem interface gráfica (ideal para CI/CD)
        // Comente para ver o browser durante desenvolvimento
        // options.addArguments("--headless");
        
        // Outras opções úteis:
        options.addArguments("--start-maximized");      // Maximiza janela
        options.addArguments("--disable-notifications"); // Desabilita notificações
        options.addArguments("--disable-popup-blocking"); // Desabilita bloqueio de popups
        
        // Inicializa o WebDriver com as opções configuradas
        driver = new ChromeDriver(options);
        
        // Configura timeout implícito (espera até 10s por qualquer elemento)
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
        
        // Configura WebDriverWait para esperas explícitas
        wait = new WebDriverWait(driver, Duration.ofSeconds(10));
        
        // Navega para a URL base
        driver.get(BASE_URL);
    }
    
    /**
     * @AfterMethod executa APÓS CADA teste.
     * Fecha o browser para liberar recursos.
     */
    @AfterMethod
    public void teardown() {
        if (driver != null) {
            driver.quit(); // Fecha todas as janelas e encerra o processo
        }
    }
    
    // =========================================================================
    // TESTES - LOGIN COM SUCESSO
    // =========================================================================
    
    /**
     * Teste de login com credenciais válidas.
     * 
     * @Test marca o método como um teste.
     * 
     * ATRIBUTOS DO @Test:
     * - description: Descrição do teste (aparece no relatório)
     * - priority: Ordem de execução (menor = primeiro)
     * - enabled: true/false para habilitar/desabilitar
     * - groups: Agrupa testes para execução seletiva
     */
    @Test(description = "Verifica login com credenciais válidas", priority = 1, groups = {"smoke", "login"})
    public void testLoginWithValidCredentials() {
        // -----------------------------------------------------------------
        // ARRANGE (Preparação)
        // -----------------------------------------------------------------
        String username = "standard_user";
        String password = "secret_sauce";
        
        // -----------------------------------------------------------------
        // ACT (Execução)
        // -----------------------------------------------------------------
        // Encontra e preenche o campo de usuário
        WebElement usernameField = driver.findElement(USERNAME_INPUT);
        usernameField.clear();           // Limpa campo antes de digitar
        usernameField.sendKeys(username); // Digita o texto
        
        // Encontra e preenche o campo de senha
        WebElement passwordField = driver.findElement(PASSWORD_INPUT);
        passwordField.clear();
        passwordField.sendKeys(password);
        
        // Clica no botão de login
        driver.findElement(LOGIN_BUTTON).click();
        
        // -----------------------------------------------------------------
        // ASSERT (Verificação)
        // -----------------------------------------------------------------
        // Espera explícita pelo título "Products"
        WebElement title = wait.until(
            ExpectedConditions.visibilityOfElementLocated(PRODUCTS_TITLE)
        );
        
        // Verifica o texto do título
        Assert.assertEquals(title.getText(), "Products", 
            "Título da página deveria ser 'Products'");
        
        // Verifica a URL
        Assert.assertTrue(driver.getCurrentUrl().contains("inventory"),
            "URL deveria conter 'inventory'");
        
        System.out.println("✅ Login realizado com sucesso!");
    }
    
    // =========================================================================
    // TESTES - LOGIN COM FALHA
    // =========================================================================
    
    /**
     * Teste de login com usuário inválido.
     */
    @Test(description = "Verifica erro com usuário inválido", priority = 2, groups = {"login"})
    public void testLoginWithInvalidUsername() {
        // Preenche com usuário inexistente
        driver.findElement(USERNAME_INPUT).sendKeys("invalid_user");
        driver.findElement(PASSWORD_INPUT).sendKeys("secret_sauce");
        driver.findElement(LOGIN_BUTTON).click();
        
        // Espera a mensagem de erro aparecer
        WebElement error = wait.until(
            ExpectedConditions.visibilityOfElementLocated(ERROR_MESSAGE)
        );
        
        // Verifica a mensagem
        Assert.assertTrue(
            error.getText().contains("Username and password do not match"),
            "Mensagem de erro incorreta"
        );
        
        System.out.println("✅ Mensagem de erro exibida corretamente!");
    }
    
    /**
     * Teste de login com usuário bloqueado.
     */
    @Test(description = "Verifica erro com usuário bloqueado", priority = 3, groups = {"login"})
    public void testLoginWithLockedUser() {
        driver.findElement(USERNAME_INPUT).sendKeys("locked_out_user");
        driver.findElement(PASSWORD_INPUT).sendKeys("secret_sauce");
        driver.findElement(LOGIN_BUTTON).click();
        
        WebElement error = wait.until(
            ExpectedConditions.visibilityOfElementLocated(ERROR_MESSAGE)
        );
        
        Assert.assertTrue(
            error.getText().contains("Sorry, this user has been locked out"),
            "Mensagem de bloqueio não encontrada"
        );
        
        System.out.println("✅ Usuário bloqueado tratado corretamente!");
    }
    
    // =========================================================================
    // TESTES - VALIDAÇÃO DE CAMPOS
    // =========================================================================
    
    /**
     * Teste de validação de campo obrigatório (username).
     */
    @Test(description = "Verifica validação de username obrigatório", priority = 4)
    public void testEmptyUsername() {
        // Preenche apenas a senha
        driver.findElement(PASSWORD_INPUT).sendKeys("secret_sauce");
        driver.findElement(LOGIN_BUTTON).click();
        
        WebElement error = wait.until(
            ExpectedConditions.visibilityOfElementLocated(ERROR_MESSAGE)
        );
        
        Assert.assertTrue(
            error.getText().contains("Username is required"),
            "Mensagem de username obrigatório não encontrada"
        );
    }
    
    /**
     * Teste de validação de campo obrigatório (password).
     */
    @Test(description = "Verifica validação de password obrigatório", priority = 5)
    public void testEmptyPassword() {
        driver.findElement(USERNAME_INPUT).sendKeys("standard_user");
        driver.findElement(LOGIN_BUTTON).click();
        
        WebElement error = wait.until(
            ExpectedConditions.visibilityOfElementLocated(ERROR_MESSAGE)
        );
        
        Assert.assertTrue(
            error.getText().contains("Password is required"),
            "Mensagem de password obrigatório não encontrada"
        );
    }
    
    // =========================================================================
    // TESTE COM DATA PROVIDER
    // =========================================================================
    
    /**
     * Data Provider para testes data-driven.
     * 
     * @DataProvider retorna um array 2D de objetos.
     * Cada linha representa um conjunto de parâmetros para o teste.
     * O teste será executado uma vez para cada linha.
     */
    @DataProvider(name = "invalidCredentials")
    public Object[][] invalidCredentialsProvider() {
        return new Object[][] {
            // { username, password, mensagem esperada }
            { "", "secret_sauce", "Username is required" },
            { "standard_user", "", "Password is required" },
            { "invalid", "invalid", "Username and password do not match" },
            { "locked_out_user", "secret_sauce", "Sorry, this user has been locked out" }
        };
    }
    
    /**
     * Teste parametrizado usando Data Provider.
     * Executa 4 vezes, uma para cada linha do provider.
     */
    @Test(dataProvider = "invalidCredentials", description = "Testa vários cenários de erro")
    public void testInvalidLogin(String username, String password, String expectedError) {
        if (!username.isEmpty()) {
            driver.findElement(USERNAME_INPUT).sendKeys(username);
        }
        if (!password.isEmpty()) {
            driver.findElement(PASSWORD_INPUT).sendKeys(password);
        }
        
        driver.findElement(LOGIN_BUTTON).click();
        
        WebElement error = wait.until(
            ExpectedConditions.visibilityOfElementLocated(ERROR_MESSAGE)
        );
        
        Assert.assertTrue(
            error.getText().contains(expectedError),
            String.format("Esperado: '%s', Encontrado: '%s'", expectedError, error.getText())
        );
    }
}
