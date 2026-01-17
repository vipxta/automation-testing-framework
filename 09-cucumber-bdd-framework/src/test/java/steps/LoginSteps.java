/**
 * ============================================================================
 * LOGIN STEPS - CUCUMBER STEP DEFINITIONS
 * ============================================================================
 *
 * Step Definitions mapeiam os passos Gherkin para código Java.
 * Cada método corresponde a um passo no arquivo .feature.
 *
 * ANOTAÇÕES:
 * - @Given: Pré-condição
 * - @When: Ação
 * - @Then: Verificação
 * - @And/@But: Continuação
 *
 * EXPRESSÕES:
 * - {string}: Captura texto entre aspas
 * - {int}: Captura número inteiro
 * - {word}: Captura uma palavra
 * - Regex também é suportado
 *
 * @author Isaac Meneguini Albuquerque
 * @version 1.0.0
 */

package steps;

import io.cucumber.java.pt.Dado;
import io.cucumber.java.pt.Quando;
import io.cucumber.java.pt.Entao;
import io.cucumber.java.pt.E;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.When;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.And;
import io.cucumber.datatable.DataTable;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import static org.junit.Assert.*;

import java.time.Duration;
import java.util.List;
import java.util.Map;

public class LoginSteps {
    
    // =========================================================================
    // ATRIBUTOS
    // =========================================================================
    
    /**
     * WebDriver compartilhado via Hooks (injeção de dependência).
     * Em projeto real, usar PicoContainer ou Spring para DI.
     */
    private WebDriver driver;
    private WebDriverWait wait;
    
    // Seletores
    private static final By USERNAME_FIELD = By.cssSelector("[data-test='username']");
    private static final By PASSWORD_FIELD = By.cssSelector("[data-test='password']");
    private static final By LOGIN_BUTTON = By.cssSelector("[data-test='login-button']");
    private static final By ERROR_MESSAGE = By.cssSelector("[data-test='error']");
    private static final By PRODUCTS_TITLE = By.className("title");
    private static final By PRODUCT_ITEMS = By.className("inventory_item");
    
    private static final String BASE_URL = "https://www.saucedemo.com";
    
    // =========================================================================
    // CONSTRUTOR
    // =========================================================================
    
    /**
     * Construtor para injeção do WebDriver via Hooks.
     */
    public LoginSteps() {
        // Inicialização será feita no Hook @Before
    }
    
    // Setter para injeção do driver
    public void setDriver(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }
    
    // =========================================================================
    // GIVEN STEPS - Pré-condições
    // =========================================================================
    
    /**
     * Navega para a página de login.
     * 
     * Mapeia: "Given eu estou na página de login"
     */
    @Given("eu estou na página de login")
    @Dado("eu estou na página de login")  // Suporte a português
    public void euEstouNaPaginaDeLogin() {
        // Inicializa driver se necessário
        if (driver == null) {
            driver = new ChromeDriver();
            wait = new WebDriverWait(driver, Duration.ofSeconds(10));
        }
        
        driver.get(BASE_URL);
        
        // Verifica que a página carregou
        wait.until(ExpectedConditions.visibilityOfElementLocated(LOGIN_BUTTON));
    }
    
    /**
     * Preenche o campo de username.
     * 
     * {string} captura o texto entre aspas do Gherkin.
     * Mapeia: "Given eu preencho o campo username com \"standard_user\""
     */
    @Given("eu preencho o campo username com {string}")
    @Dado("eu preencho o campo username com {string}")
    public void euPreenchoOCampoUsernameCom(String username) {
        WebElement field = wait.until(
            ExpectedConditions.visibilityOfElementLocated(USERNAME_FIELD)
        );
        field.clear();
        field.sendKeys(username);
    }
    
    /**
     * Preenche o campo de password.
     */
    @And("eu preencho o campo password com {string}")
    @E("eu preencho o campo password com {string}")
    public void euPreenchoOCampoPasswordCom(String password) {
        WebElement field = wait.until(
            ExpectedConditions.visibilityOfElementLocated(PASSWORD_FIELD)
        );
        field.clear();
        field.sendKeys(password);
    }
    
    /**
     * Step com Data Table para usuários.
     * 
     * Data Tables são convertidos para List<Map> ou DataTable.
     */
    @Given("os seguintes usuários existem:")
    public void osSeguintesUsuariosExistem(DataTable dataTable) {
        // Converte para lista de mapas
        List<Map<String, String>> users = dataTable.asMaps();
        
        for (Map<String, String> user : users) {
            String username = user.get("username");
            String password = user.get("password");
            String tipo = user.get("tipo");
            
            System.out.println("Usuário: " + username + " - Tipo: " + tipo);
        }
    }
    
    // =========================================================================
    // WHEN STEPS - Ações
    // =========================================================================
    
    /**
     * Clica no botão de login.
     */
    @When("eu clico no botão de login")
    @Quando("eu clico no botão de login")
    public void euClicoNoBotaoDeLogin() {
        WebElement button = wait.until(
            ExpectedConditions.elementToBeClickable(LOGIN_BUTTON)
        );
        button.click();
    }
    
    /**
     * Realiza login completo (ação composta).
     * 
     * Múltiplos parâmetros {string} são capturados na ordem.
     */
    @When("eu faço login com {string} e {string}")
    @Quando("eu faço login com {string} e {string}")
    public void euFacoLoginComE(String username, String password) {
        // Garante que estamos na página de login
        if (!driver.getCurrentUrl().equals(BASE_URL + "/")) {
            driver.get(BASE_URL);
        }
        
        // Preenche username se não estiver vazio
        if (!username.isEmpty()) {
            WebElement usernameField = wait.until(
                ExpectedConditions.visibilityOfElementLocated(USERNAME_FIELD)
            );
            usernameField.clear();
            usernameField.sendKeys(username);
        }
        
        // Preenche password se não estiver vazio
        if (!password.isEmpty()) {
            WebElement passwordField = driver.findElement(PASSWORD_FIELD);
            passwordField.clear();
            passwordField.sendKeys(password);
        }
        
        // Clica em login
        driver.findElement(LOGIN_BUTTON).click();
    }
    
    /**
     * Login como usuário específico (busca senha na tabela).
     */
    @When("eu faço login como {string}")
    public void euFacoLoginComo(String username) {
        // Em projeto real, buscaria a senha de uma fonte de dados
        String password = "secret_sauce";
        euFacoLoginComE(username, password);
    }
    
    // =========================================================================
    // THEN STEPS - Verificações
    // =========================================================================
    
    /**
     * Verifica redirecionamento para página de produtos.
     */
    @Then("eu devo ser redirecionado para a página de produtos")
    @Entao("eu devo ser redirecionado para a página de produtos")
    public void euDevoSerRedirecionadoParaAPaginaDeProdutos() {
        wait.until(ExpectedConditions.urlContains("inventory"));
        assertTrue("URL deveria conter 'inventory'", 
                   driver.getCurrentUrl().contains("inventory"));
    }
    
    /**
     * Verifica título da página.
     */
    @And("eu devo ver o título {string}")
    @E("eu devo ver o título {string}")
    public void euDevoVerOTitulo(String expectedTitle) {
        WebElement title = wait.until(
            ExpectedConditions.visibilityOfElementLocated(PRODUCTS_TITLE)
        );
        assertEquals(expectedTitle, title.getText());
    }
    
    /**
     * Verifica mensagem de erro.
     */
    @Then("eu devo ver a mensagem de erro {string}")
    @Entao("eu devo ver a mensagem de erro {string}")
    public void euDevoVerAMensagemDeErro(String expectedError) {
        WebElement error = wait.until(
            ExpectedConditions.visibilityOfElementLocated(ERROR_MESSAGE)
        );
        assertTrue("Erro deveria conter: " + expectedError,
                   error.getText().contains(expectedError));
    }
    
    /**
     * Verifica mensagem de erro (busca parcial).
     */
    @Then("eu devo ver a mensagem de erro contendo {string}")
    public void euDevoVerAMensagemDeErroContendo(String partialError) {
        WebElement error = wait.until(
            ExpectedConditions.visibilityOfElementLocated(ERROR_MESSAGE)
        );
        assertTrue(error.getText().toLowerCase().contains(partialError.toLowerCase()));
    }
    
    /**
     * Verifica que permaneceu na página de login.
     */
    @And("eu devo permanecer na página de login")
    public void euDevoPermanecerNaPaginaDeLogin() {
        assertFalse("Não deveria ter navegado",
                    driver.getCurrentUrl().contains("inventory"));
    }
    
    /**
     * Verifica lista de produtos.
     */
    @Then("eu devo ver a lista de produtos")
    public void euDevoVerAListaDeProdutos() {
        wait.until(ExpectedConditions.visibilityOfElementLocated(PRODUCT_ITEMS));
        assertTrue(driver.findElements(PRODUCT_ITEMS).size() > 0);
    }
    
    /**
     * Verifica quantidade de produtos.
     */
    @And("a lista deve conter {int} produtos")
    public void aListaDeveConterProdutos(int expectedCount) {
        List<WebElement> products = driver.findElements(PRODUCT_ITEMS);
        assertEquals(expectedCount, products.size());
    }
    
    /**
     * Verifica login bem sucedido.
     */
    @Then("o login deve ser bem sucedido")
    public void oLoginDeveSerBemSucedido() {
        wait.until(ExpectedConditions.urlContains("inventory"));
        assertTrue(driver.getCurrentUrl().contains("inventory"));
    }
    
    /**
     * Verifica elementos visíveis usando Data Table.
     */
    @Then("os seguintes elementos devem estar visíveis:")
    public void osSeguintesElementosDevemEstarVisiveis(DataTable dataTable) {
        List<String> elementos = dataTable.asList();
        
        for (String elemento : elementos) {
            By locator = getLocatorForElement(elemento);
            if (locator != null) {
                assertTrue(elemento + " deveria estar visível",
                           driver.findElement(locator).isDisplayed());
            }
        }
    }
    
    // =========================================================================
    // MÉTODOS AUXILIARES
    // =========================================================================
    
    /**
     * Mapeia nome do elemento para locator.
     */
    private By getLocatorForElement(String elementName) {
        switch (elementName.toLowerCase()) {
            case "campo username": return USERNAME_FIELD;
            case "campo password": return PASSWORD_FIELD;
            case "botão login": return LOGIN_BUTTON;
            case "logo": return By.className("login_logo");
            default: return null;
        }
    }
}
