"""
============================================================================
LOGIN TESTS - PYTEST + SELENIUM
============================================================================

Suite de testes usando Pytest com Selenium.
Demonstra fixtures, markers, parametrize e Page Object Pattern.

@author Isaac Meneguini Albuquerque
@version 1.0.0
"""

import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.chrome.options import Options
import allure

# =============================================================================
# CONFIGURAÇÕES
# =============================================================================

BASE_URL = "https://www.saucedemo.com"

# Seletores
SELECTORS = {
    "username": '[data-test="username"]',
    "password": '[data-test="password"]',
    "login_button": '[data-test="login-button"]',
    "error_message": '[data-test="error"]',
    "products_title": ".title",
}


# =============================================================================
# FIXTURES
# =============================================================================

@pytest.fixture(scope="function")
def driver():
    """
    Fixture que cria e gerencia o WebDriver.
    scope="function" = novo driver para cada teste.
    """
    options = Options()
    options.add_argument("--start-maximized")
    options.add_argument("--disable-notifications")
    # options.add_argument("--headless")  # Descomente para CI/CD
    
    driver = webdriver.Chrome(options=options)
    driver.implicitly_wait(10)
    
    yield driver
    
    driver.quit()


@pytest.fixture(scope="function")
def login_page(driver):
    """Fixture que navega para a página de login."""
    driver.get(BASE_URL)
    return driver


# =============================================================================
# PAGE OBJECT
# =============================================================================

class LoginPage:
    """Page Object para página de login."""
    
    def __init__(self, driver):
        self.driver = driver
        self.wait = WebDriverWait(driver, 10)
    
    def enter_username(self, username: str):
        field = self.wait.until(
            EC.visibility_of_element_located((By.CSS_SELECTOR, SELECTORS["username"]))
        )
        field.clear()
        field.send_keys(username)
        return self
    
    def enter_password(self, password: str):
        field = self.driver.find_element(By.CSS_SELECTOR, SELECTORS["password"])
        field.clear()
        field.send_keys(password)
        return self
    
    def click_login(self):
        self.driver.find_element(By.CSS_SELECTOR, SELECTORS["login_button"]).click()
    
    def login(self, username: str, password: str):
        self.enter_username(username).enter_password(password).click_login()
    
    def get_error_message(self) -> str:
        error = self.wait.until(
            EC.visibility_of_element_located((By.CSS_SELECTOR, SELECTORS["error_message"]))
        )
        return error.text
    
    def is_products_displayed(self) -> bool:
        try:
            title = self.wait.until(
                EC.visibility_of_element_located((By.CSS_SELECTOR, SELECTORS["products_title"]))
            )
            return title.text == "Products"
        except:
            return False


# =============================================================================
# TESTES - LOGIN COM SUCESSO
# =============================================================================

@allure.feature("Login")
@allure.story("Login com credenciais válidas")
@pytest.mark.smoke
def test_login_with_valid_credentials(login_page):
    """Testa login com credenciais válidas."""
    page = LoginPage(login_page)
    
    with allure.step("Preencher credenciais"):
        page.login("standard_user", "secret_sauce")
    
    with allure.step("Verificar navegação para produtos"):
        assert page.is_products_displayed(), "Deveria exibir página de produtos"
        assert "inventory" in login_page.current_url


# =============================================================================
# TESTES - LOGIN COM FALHA
# =============================================================================

@allure.feature("Login")
@allure.story("Login com credenciais inválidas")
@pytest.mark.negative
def test_login_with_invalid_credentials(login_page):
    """Testa erro com credenciais inválidas."""
    page = LoginPage(login_page)
    page.login("invalid_user", "wrong_password")
    
    error = page.get_error_message()
    assert "Username and password do not match" in error


@pytest.mark.negative
def test_login_with_locked_user(login_page):
    """Testa erro com usuário bloqueado."""
    page = LoginPage(login_page)
    page.login("locked_out_user", "secret_sauce")
    
    error = page.get_error_message()
    assert "locked out" in error.lower()


# =============================================================================
# TESTES PARAMETRIZADOS
# =============================================================================

@pytest.mark.parametrize("username,password,expected_error", [
    ("", "secret_sauce", "Username is required"),
    ("standard_user", "", "Password is required"),
    ("invalid", "invalid", "Username and password do not match"),
    ("locked_out_user", "secret_sauce", "locked out"),
])
def test_login_validation(login_page, username, password, expected_error):
    """Testa vários cenários de validação."""
    page = LoginPage(login_page)
    
    if username:
        page.enter_username(username)
    if password:
        page.enter_password(password)
    
    page.click_login()
    
    error = page.get_error_message()
    assert expected_error.lower() in error.lower()
