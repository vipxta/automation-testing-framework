"""
============================================================================
TESTE DE LOGIN - APPIUM MOBILE
============================================================================

Suite de testes para funcionalidade de login em aplicação mobile.
Demonstra automação com Appium + Python + Pytest.

CONCEITOS DEMONSTRADOS:
- Conexão com servidor Appium
- Desired Capabilities para Android/iOS
- Localização de elementos mobile
- Gestos (tap, swipe)
- Waits para elementos mobile

@author Isaac Meneguini Albuquerque
@version 1.0.0
"""

import pytest
from appium import webdriver
from appium.options.android import UiAutomator2Options
from appium.options.ios import XCUITestOptions
from appium.webdriver.common.appiumby import AppiumBy
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from typing import Generator
import time


# =============================================================================
# CONFIGURAÇÕES (DESIRED CAPABILITIES)
# =============================================================================
"""
Desired Capabilities definem as configurações do dispositivo/emulador.

PRINCIPAIS CAPABILITIES:
- platformName: Sistema operacional (Android/iOS)
- platformVersion: Versão do SO
- deviceName: Nome do dispositivo/emulador
- app: Caminho para o APK/IPA ou bundleId/appPackage
- automationName: Driver de automação (UiAutomator2/XCUITest)
- noReset: Mantém dados do app entre sessões
- fullReset: Reinstala o app a cada sessão
"""

# Configurações para Android
ANDROID_CAPS = {
    'platformName': 'Android',
    'platformVersion': '13.0',
    'deviceName': 'Android Emulator',
    'automationName': 'UiAutomator2',
    
    # Opção 1: Usar APK local
    # 'app': '/path/to/app.apk',
    
    # Opção 2: Usar app já instalado
    'appPackage': 'com.saucelabs.mydemoapp.rn',
    'appActivity': 'com.saucelabs.mydemoapp.rn.MainActivity',
    
    # Configurações adicionais
    'noReset': True,          # Não limpa dados do app
    'newCommandTimeout': 300,  # Timeout para comandos (segundos)
    'autoGrantPermissions': True,  # Concede permissões automaticamente
}

# Configurações para iOS
IOS_CAPS = {
    'platformName': 'iOS',
    'platformVersion': '17.0',
    'deviceName': 'iPhone 15',
    'automationName': 'XCUITest',
    'bundleId': 'com.saucelabs.mydemoapp.rn',
    'noReset': True,
    'newCommandTimeout': 300,
}

# URL do servidor Appium
APPIUM_SERVER = 'http://localhost:4723'


# =============================================================================
# FIXTURES PYTEST
# =============================================================================

@pytest.fixture(scope='function')
def android_driver() -> Generator[webdriver.Remote, None, None]:
    """
    Fixture que cria e gerencia o driver Android.
    
    scope='function': Cria novo driver para cada teste.
    scope='class': Compartilha driver entre testes da classe.
    scope='session': Compartilha driver entre todos os testes.
    
    Yields:
        WebDriver: Instância do driver Appium.
    """
    # Cria opções usando a nova API do Appium 2.x
    options = UiAutomator2Options().load_capabilities(ANDROID_CAPS)
    
    # Inicializa o driver conectando ao servidor Appium
    driver = webdriver.Remote(
        command_executor=APPIUM_SERVER,
        options=options
    )
    
    # Define timeout implícito
    driver.implicitly_wait(10)
    
    # Yield permite que o teste execute e depois continua para cleanup
    yield driver
    
    # Cleanup: fecha o driver após o teste
    driver.quit()


@pytest.fixture(scope='function')
def ios_driver() -> Generator[webdriver.Remote, None, None]:
    """
    Fixture que cria e gerencia o driver iOS.
    """
    options = XCUITestOptions().load_capabilities(IOS_CAPS)
    
    driver = webdriver.Remote(
        command_executor=APPIUM_SERVER,
        options=options
    )
    
    driver.implicitly_wait(10)
    
    yield driver
    
    driver.quit()


# =============================================================================
# CLASSE PAGE OBJECT - LOGIN PAGE
# =============================================================================

class LoginPage:
    """
    Page Object para a tela de login.
    Encapsula elementos e ações da tela.
    
    LOCALIZAÇÃO DE ELEMENTOS MOBILE:
    - AppiumBy.ID: resource-id (Android) ou accessibilityIdentifier (iOS)
    - AppiumBy.XPATH: XPath (universal, mas lento)
    - AppiumBy.ACCESSIBILITY_ID: content-desc (Android) ou label (iOS)
    - AppiumBy.CLASS_NAME: Classe do elemento
    - AppiumBy.ANDROID_UIAUTOMATOR: UiSelector (Android only)
    - AppiumBy.IOS_PREDICATE: NSPredicate (iOS only)
    """
    
    # Seletores - Usando Accessibility ID (mais estável cross-platform)
    USERNAME_FIELD = (AppiumBy.ACCESSIBILITY_ID, 'Username input field')
    PASSWORD_FIELD = (AppiumBy.ACCESSIBILITY_ID, 'Password input field')
    LOGIN_BUTTON = (AppiumBy.ACCESSIBILITY_ID, 'Login button')
    ERROR_MESSAGE = (AppiumBy.ACCESSIBILITY_ID, 'generic-error-message')
    
    # Seletores alternativos usando XPath
    PRODUCTS_TITLE_XPATH = (AppiumBy.XPATH, '//android.widget.TextView[@text="Products"]')
    
    def __init__(self, driver: webdriver.Remote):
        """
        Inicializa o Page Object com o driver.
        
        Args:
            driver: Instância do WebDriver Appium.
        """
        self.driver = driver
        self.wait = WebDriverWait(driver, 20)
    
    def enter_username(self, username: str) -> 'LoginPage':
        """
        Preenche o campo de usuário.
        
        Args:
            username: Nome do usuário.
            
        Returns:
            Self para method chaining.
        """
        # Espera explícita pelo elemento estar visível
        element = self.wait.until(
            EC.visibility_of_element_located(self.USERNAME_FIELD)
        )
        
        # Limpa e preenche o campo
        element.clear()
        element.send_keys(username)
        
        return self
    
    def enter_password(self, password: str) -> 'LoginPage':
        """
        Preenche o campo de senha.
        
        Args:
            password: Senha do usuário.
        """
        element = self.wait.until(
            EC.visibility_of_element_located(self.PASSWORD_FIELD)
        )
        element.clear()
        element.send_keys(password)
        
        # Esconde o teclado após digitar (importante em mobile)
        self.driver.hide_keyboard()
        
        return self
    
    def tap_login(self) -> None:
        """
        Toca no botão de login.
        """
        element = self.wait.until(
            EC.element_to_be_clickable(self.LOGIN_BUTTON)
        )
        element.click()
    
    def login(self, username: str, password: str) -> None:
        """
        Realiza login completo.
        
        Args:
            username: Nome do usuário.
            password: Senha.
        """
        self.enter_username(username)
        self.enter_password(password)
        self.tap_login()
    
    def get_error_message(self) -> str:
        """
        Obtém a mensagem de erro exibida.
        
        Returns:
            Texto da mensagem de erro.
        """
        element = self.wait.until(
            EC.visibility_of_element_located(self.ERROR_MESSAGE)
        )
        return element.text
    
    def is_products_displayed(self) -> bool:
        """
        Verifica se a tela de produtos está visível.
        
        Returns:
            True se produtos estão visíveis.
        """
        try:
            self.wait.until(
                EC.visibility_of_element_located(self.PRODUCTS_TITLE_XPATH)
            )
            return True
        except:
            return False


# =============================================================================
# TESTES
# =============================================================================

class TestLoginAndroid:
    """
    Suite de testes de login para Android.
    """
    
    @pytest.mark.android
    @pytest.mark.smoke
    def test_login_with_valid_credentials(self, android_driver):
        """
        Teste: Login com credenciais válidas deve redirecionar para produtos.
        """
        # Arrange
        login_page = LoginPage(android_driver)
        
        # Act
        login_page.login('standard_user', 'secret_sauce')
        
        # Assert
        assert login_page.is_products_displayed(), \
            'Tela de produtos deveria estar visível após login'
    
    @pytest.mark.android
    def test_login_with_invalid_credentials(self, android_driver):
        """
        Teste: Login com credenciais inválidas deve mostrar erro.
        """
        login_page = LoginPage(android_driver)
        
        login_page.login('invalid_user', 'wrong_password')
        
        error = login_page.get_error_message()
        assert 'Username and Password do not match' in error
    
    @pytest.mark.android
    def test_login_with_locked_user(self, android_driver):
        """
        Teste: Login com usuário bloqueado deve mostrar mensagem de bloqueio.
        """
        login_page = LoginPage(android_driver)
        
        login_page.login('locked_out_user', 'secret_sauce')
        
        error = login_page.get_error_message()
        assert 'locked out' in error.lower()
    
    @pytest.mark.android
    @pytest.mark.parametrize('username,password,expected_error', [
        ('', 'secret_sauce', 'Username is required'),
        ('standard_user', '', 'Password is required'),
    ])
    def test_login_validation(self, android_driver, username, password, expected_error):
        """
        Teste parametrizado: Validação de campos obrigatórios.
        """
        login_page = LoginPage(android_driver)
        
        if username:
            login_page.enter_username(username)
        if password:
            login_page.enter_password(password)
        
        login_page.tap_login()
        
        error = login_page.get_error_message()
        assert expected_error in error


# =============================================================================
# EXEMPLOS DE GESTOS MOBILE
# =============================================================================

class TestMobileGestures:
    """
    Demonstra gestos mobile com Appium.
    """
    
    @pytest.mark.android
    @pytest.mark.skip(reason="Exemplo demonstrativo")
    def test_swipe_gesture(self, android_driver):
        """
        Demonstra gesto de swipe.
        """
        # Obtém tamanho da tela
        size = android_driver.get_window_size()
        
        # Calcula coordenadas para swipe vertical
        start_x = size['width'] // 2
        start_y = size['height'] * 0.8  # 80% da altura (parte inferior)
        end_y = size['height'] * 0.2    # 20% da altura (parte superior)
        
        # Executa swipe usando a nova Action API
        from appium.webdriver.common.touch_action import TouchAction
        
        TouchAction(android_driver) \
            .press(x=start_x, y=start_y) \
            .wait(500) \
            .move_to(x=start_x, y=end_y) \
            .release() \
            .perform()
    
    @pytest.mark.android
    @pytest.mark.skip(reason="Exemplo demonstrativo")
    def test_long_press(self, android_driver):
        """
        Demonstra gesto de long press.
        """
        from appium.webdriver.common.touch_action import TouchAction
        
        element = android_driver.find_element(AppiumBy.ID, 'some_element')
        
        TouchAction(android_driver) \
            .long_press(element) \
            .wait(2000) \
            .release() \
            .perform()
