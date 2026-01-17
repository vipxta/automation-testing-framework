/**
 * ============================================================================
 * LOGIN TESTS - SELENIUM + NUNIT (C#)
 * ============================================================================
 * 
 * Classe de testes para funcionalidade de login usando Selenium WebDriver
 * com NUnit como framework de testes em C#.
 * 
 * ESTRUTURA DO NUNIT:
 * - [SetUp]: Executa antes de cada teste
 * - [TearDown]: Executa após cada teste
 * - [OneTimeSetUp]: Executa uma vez antes de todos os testes
 * - [OneTimeTearDown]: Executa uma vez após todos os testes
 * - [Test]: Define um método de teste
 * - [TestCase]: Define dados para teste parametrizado
 * 
 * @author Isaac Meneguini Albuquerque
 * @version 1.0.0
 */

using NUnit.Framework;
using OpenQA.Selenium;
using OpenQA.Selenium.Chrome;
using OpenQA.Selenium.Support.UI;
using WebDriverManager;
using WebDriverManager.DriverConfigs.Impl;
using FluentAssertions;
using System;

namespace SeleniumNUnit.Tests
{
    /// <summary>
    /// Suite de testes para funcionalidade de login.
    /// Herda de BaseTest para reutilizar setup/teardown.
    /// </summary>
    [TestFixture]
    [Category("Login")]
    [Parallelizable(ParallelScope.Self)] // Permite execução paralela
    public class LoginTests
    {
        // =====================================================================
        // ATRIBUTOS
        // =====================================================================
        
        /// <summary>
        /// Instância do WebDriver para controlar o browser.
        /// </summary>
        private IWebDriver _driver = null!;
        
        /// <summary>
        /// WebDriverWait para esperas explícitas.
        /// </summary>
        private WebDriverWait _wait = null!;
        
        /// <summary>
        /// URL base da aplicação.
        /// </summary>
        private const string BaseUrl = "https://www.saucedemo.com";
        
        // =====================================================================
        // SELETORES
        // =====================================================================
        
        /// <summary>
        /// Seletores CSS centralizados para fácil manutenção.
        /// Usando By para definir estratégias de localização.
        /// </summary>
        private static class Selectors
        {
            public static readonly By UsernameInput = By.CssSelector("[data-test='username']");
            public static readonly By PasswordInput = By.CssSelector("[data-test='password']");
            public static readonly By LoginButton = By.CssSelector("[data-test='login-button']");
            public static readonly By ErrorMessage = By.CssSelector("[data-test='error']");
            public static readonly By ProductsTitle = By.ClassName("title");
        }
        
        // =====================================================================
        // SETUP E TEARDOWN
        // =====================================================================
        
        /// <summary>
        /// Executa antes de cada teste.
        /// Inicializa o WebDriver e navega para a URL base.
        /// </summary>
        [SetUp]
        public void Setup()
        {
            // WebDriverManager baixa o chromedriver automaticamente
            new DriverManager().SetUpDriver(new ChromeConfig());
            
            // Configura opções do Chrome
            var options = new ChromeOptions();
            options.AddArgument("--start-maximized");
            options.AddArgument("--disable-notifications");
            // options.AddArgument("--headless"); // Descomente para CI/CD
            
            // Inicializa o driver
            _driver = new ChromeDriver(options);
            
            // Configura timeout implícito
            _driver.Manage().Timeouts().ImplicitWait = TimeSpan.FromSeconds(10);
            
            // Configura espera explícita
            _wait = new WebDriverWait(_driver, TimeSpan.FromSeconds(10));
            
            // Navega para a URL base
            _driver.Navigate().GoToUrl(BaseUrl);
        }
        
        /// <summary>
        /// Executa após cada teste.
        /// Fecha o browser e libera recursos.
        /// </summary>
        [TearDown]
        public void Teardown()
        {
            // Captura screenshot em caso de falha
            if (TestContext.CurrentContext.Result.Outcome.Status == 
                NUnit.Framework.Interfaces.TestStatus.Failed)
            {
                var screenshot = ((ITakesScreenshot)_driver).GetScreenshot();
                var fileName = $"{TestContext.CurrentContext.Test.Name}_{DateTime.Now:yyyyMMdd_HHmmss}.png";
                screenshot.SaveAsFile(fileName);
                TestContext.AddTestAttachment(fileName);
            }
            
            _driver?.Quit();
            _driver?.Dispose();
        }
        
        // =====================================================================
        // TESTES - LOGIN COM SUCESSO
        // =====================================================================
        
        /// <summary>
        /// Testa login com credenciais válidas.
        /// </summary>
        [Test]
        [Category("Smoke")]
        [Description("Verifica que usuário pode fazer login com credenciais válidas")]
        public void Login_WithValidCredentials_ShouldRedirectToProducts()
        {
            // Arrange
            const string username = "standard_user";
            const string password = "secret_sauce";
            
            // Act
            _driver.FindElement(Selectors.UsernameInput).SendKeys(username);
            _driver.FindElement(Selectors.PasswordInput).SendKeys(password);
            _driver.FindElement(Selectors.LoginButton).Click();
            
            // Assert - Usando NUnit Assert
            var title = _wait.Until(d => d.FindElement(Selectors.ProductsTitle));
            Assert.That(title.Text, Is.EqualTo("Products"));
            Assert.That(_driver.Url, Does.Contain("inventory"));
        }
        
        /// <summary>
        /// Testa login usando Fluent Assertions (mais legível).
        /// </summary>
        [Test]
        [Category("Smoke")]
        [Description("Demonstra uso de Fluent Assertions")]
        public void Login_WithValidCredentials_ShouldDisplayProducts_FluentStyle()
        {
            // Act
            _driver.FindElement(Selectors.UsernameInput).SendKeys("standard_user");
            _driver.FindElement(Selectors.PasswordInput).SendKeys("secret_sauce");
            _driver.FindElement(Selectors.LoginButton).Click();
            
            // Assert - Fluent Assertions style
            var title = _wait.Until(d => d.FindElement(Selectors.ProductsTitle));
            
            // Sintaxe fluente e expressiva
            title.Text.Should().Be("Products");
            _driver.Url.Should().Contain("inventory");
            
            // Verifica quantidade de produtos
            var products = _driver.FindElements(By.ClassName("inventory_item"));
            products.Should().HaveCount(6, "because Sauce Demo has 6 products");
        }
        
        // =====================================================================
        // TESTES - LOGIN COM FALHA
        // =====================================================================
        
        /// <summary>
        /// Testa erro com credenciais inválidas.
        /// </summary>
        [Test]
        [Category("Negative")]
        [Description("Verifica mensagem de erro para credenciais inválidas")]
        public void Login_WithInvalidCredentials_ShouldShowError()
        {
            // Act
            _driver.FindElement(Selectors.UsernameInput).SendKeys("invalid_user");
            _driver.FindElement(Selectors.PasswordInput).SendKeys("wrong_password");
            _driver.FindElement(Selectors.LoginButton).Click();
            
            // Assert
            var error = _wait.Until(d => d.FindElement(Selectors.ErrorMessage));
            error.Text.Should().Contain("Username and password do not match");
        }
        
        /// <summary>
        /// Testa erro com usuário bloqueado.
        /// </summary>
        [Test]
        [Category("Negative")]
        public void Login_WithLockedUser_ShouldShowLockedMessage()
        {
            // Act
            _driver.FindElement(Selectors.UsernameInput).SendKeys("locked_out_user");
            _driver.FindElement(Selectors.PasswordInput).SendKeys("secret_sauce");
            _driver.FindElement(Selectors.LoginButton).Click();
            
            // Assert
            var error = _wait.Until(d => d.FindElement(Selectors.ErrorMessage));
            error.Text.Should().Contain("Sorry, this user has been locked out");
        }
        
        // =====================================================================
        // TESTES PARAMETRIZADOS
        // =====================================================================
        
        /// <summary>
        /// Teste parametrizado para vários cenários de erro.
        /// [TestCase] define os parâmetros para cada execução.
        /// </summary>
        [TestCase("", "secret_sauce", "Username is required")]
        [TestCase("standard_user", "", "Password is required")]
        [TestCase("invalid", "invalid", "Username and password do not match")]
        [TestCase("locked_out_user", "secret_sauce", "locked out")]
        [Category("Validation")]
        public void Login_WithInvalidData_ShouldShowExpectedError(
            string username, string password, string expectedError)
        {
            // Act
            if (!string.IsNullOrEmpty(username))
                _driver.FindElement(Selectors.UsernameInput).SendKeys(username);
            
            if (!string.IsNullOrEmpty(password))
                _driver.FindElement(Selectors.PasswordInput).SendKeys(password);
            
            _driver.FindElement(Selectors.LoginButton).Click();
            
            // Assert
            var error = _wait.Until(d => d.FindElement(Selectors.ErrorMessage));
            error.Text.Should().ContainEquivalentOf(expectedError);
        }
    }
}
