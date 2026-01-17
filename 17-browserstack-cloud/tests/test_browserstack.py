"""
============================================================================
BROWSERSTACK CLOUD TESTING
============================================================================

Testes executados em BrowserStack Cloud.
Permite testar em milhares de dispositivos e browsers reais.

CONFIGURAÇÃO:
1. Criar conta em browserstack.com
2. Obter BROWSERSTACK_USERNAME e BROWSERSTACK_ACCESS_KEY
3. Configurar capabilities desejadas

@author Isaac Meneguini Albuquerque
@version 1.0.0
"""

import os
import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

# =============================================================================
# CONFIGURAÇÃO BROWSERSTACK
# =============================================================================

BROWSERSTACK_URL = "https://{username}:{access_key}@hub-cloud.browserstack.com/wd/hub"

# Capabilities para diferentes configurações
CAPABILITIES = {
    "chrome_windows": {
        "bstack:options": {
            "os": "Windows",
            "osVersion": "11",
            "browserVersion": "latest",
            "projectName": "Automation Testing Framework",
            "buildName": "Build 1.0",
            "sessionName": "Chrome Windows Test",
            "local": "false",
            "seleniumVersion": "4.16.0",
        },
        "browserName": "Chrome",
    },
    "firefox_mac": {
        "bstack:options": {
            "os": "OS X",
            "osVersion": "Sonoma",
            "browserVersion": "latest",
            "projectName": "Automation Testing Framework",
            "buildName": "Build 1.0",
            "sessionName": "Firefox Mac Test",
        },
        "browserName": "Firefox",
    },
    "safari_mac": {
        "bstack:options": {
            "os": "OS X",
            "osVersion": "Sonoma",
            "browserVersion": "latest",
            "projectName": "Automation Testing Framework",
            "buildName": "Build 1.0",
            "sessionName": "Safari Mac Test",
        },
        "browserName": "Safari",
    },
    "iphone_14": {
        "bstack:options": {
            "deviceName": "iPhone 14",
            "osVersion": "16",
            "projectName": "Automation Testing Framework",
            "buildName": "Build 1.0",
            "sessionName": "iPhone 14 Test",
        },
        "browserName": "Safari",
    },
    "samsung_s23": {
        "bstack:options": {
            "deviceName": "Samsung Galaxy S23",
            "osVersion": "13.0",
            "projectName": "Automation Testing Framework",
            "buildName": "Build 1.0",
            "sessionName": "Samsung S23 Test",
        },
        "browserName": "Chrome",
    },
}


# =============================================================================
# FIXTURE - DRIVER BROWSERSTACK
# =============================================================================

@pytest.fixture(params=["chrome_windows", "firefox_mac"])
def driver(request):
    """
    Fixture parametrizada para executar testes em múltiplos browsers.
    """
    username = os.environ.get("BROWSERSTACK_USERNAME")
    access_key = os.environ.get("BROWSERSTACK_ACCESS_KEY")
    
    if not username or not access_key:
        pytest.skip("Credenciais BrowserStack não configuradas")
    
    url = BROWSERSTACK_URL.format(username=username, access_key=access_key)
    capabilities = CAPABILITIES[request.param]
    
    # Cria driver remoto
    driver = webdriver.Remote(
        command_executor=url,
        options=webdriver.ChromeOptions()  # Ajustar conforme browser
    )
    
    yield driver
    
    # Marca teste como passed/failed no BrowserStack
    if hasattr(request.node, "rep_call") and request.node.rep_call.failed:
        driver.execute_script(
            'browserstack_executor: {"action": "setSessionStatus", "arguments": {"status":"failed", "reason": "Test failed"}}'
        )
    else:
        driver.execute_script(
            'browserstack_executor: {"action": "setSessionStatus", "arguments": {"status":"passed", "reason": "Test passed"}}'
        )
    
    driver.quit()


# =============================================================================
# TESTES
# =============================================================================

class TestLoginBrowserStack:
    """
    Testes de login executados em BrowserStack.
    """
    
    BASE_URL = "https://www.saucedemo.com"
    
    def test_login_success(self, driver):
        """
        Teste de login em BrowserStack.
        """
        driver.get(self.BASE_URL)
        
        wait = WebDriverWait(driver, 30)
        
        # Preenche credenciais
        username_field = wait.until(
            EC.visibility_of_element_located((By.CSS_SELECTOR, '[data-test="username"]'))
        )
        username_field.send_keys("standard_user")
        
        password_field = driver.find_element(By.CSS_SELECTOR, '[data-test="password"]')
        password_field.send_keys("secret_sauce")
        
        login_button = driver.find_element(By.CSS_SELECTOR, '[data-test="login-button"]')
        login_button.click()
        
        # Verifica navegação
        products_title = wait.until(
            EC.visibility_of_element_located((By.CLASS_NAME, 'title'))
        )
        
        assert products_title.text == "Products"
        assert "inventory" in driver.current_url


    def test_login_invalid_credentials(self, driver):
        """
        Teste de erro de login.
        """
        driver.get(self.BASE_URL)
        
        wait = WebDriverWait(driver, 30)
        
        username_field = wait.until(
            EC.visibility_of_element_located((By.CSS_SELECTOR, '[data-test="username"]'))
        )
        username_field.send_keys("invalid_user")
        
        password_field = driver.find_element(By.CSS_SELECTOR, '[data-test="password"]')
        password_field.send_keys("wrong_password")
        
        login_button = driver.find_element(By.CSS_SELECTOR, '[data-test="login-button"]')
        login_button.click()
        
        # Verifica mensagem de erro
        error_message = wait.until(
            EC.visibility_of_element_located((By.CSS_SELECTOR, '[data-test="error"]'))
        )
        
        assert "Username and password do not match" in error_message.text
