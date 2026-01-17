*** Comments ***
# ============================================================================
# LOGIN TESTS - ROBOT FRAMEWORK
# ============================================================================
#
# Suite de testes de login usando Robot Framework com SeleniumLibrary.
#
# ESTRUTURA DO ROBOT FRAMEWORK:
# - *** Settings ***: Importações e configurações
# - *** Variables ***: Variáveis globais
# - *** Test Cases ***: Casos de teste
# - *** Keywords ***: Keywords customizadas
#
# SINTAXE:
# - Separação por 2+ espaços ou tab
# - Keywords são case-insensitive
# - Comentários com #
#
# @author Isaac Meneguini Albuquerque
# @version 1.0.0
# ============================================================================

*** Settings ***
# ============================================================================
# SETTINGS - Configurações da Suite
# ============================================================================

# Documentação da suite
Documentation    Suite de testes para funcionalidade de login
...              Usa SeleniumLibrary para automação web

# Importa bibliotecas
Library          SeleniumLibrary    # Biblioteca para automação web
Library          Collections        # Manipulação de listas/dicionários
Library          String             # Manipulação de strings

# Importa resources (keywords reutilizáveis)
# Resource         ../resources/common.resource
# Resource         ../resources/pages/login_page.resource

# Setup e Teardown da suite
Suite Setup      Open Browser And Navigate To Login
Suite Teardown   Close All Browsers

# Setup e Teardown de cada teste
Test Setup       Navigate To Login Page
Test Teardown    Capture Screenshot On Failure

# Tags para categorização
Default Tags     login    regression


*** Variables ***
# ============================================================================
# VARIABLES - Variáveis Globais
# ============================================================================

# URL da aplicação
${BASE_URL}              https://www.saucedemo.com
${BROWSER}               chrome

# Credenciais de teste
${VALID_USERNAME}        standard_user
${VALID_PASSWORD}        secret_sauce
${LOCKED_USERNAME}       locked_out_user
${INVALID_USERNAME}      invalid_user
${INVALID_PASSWORD}      wrong_password

# Seletores (locators)
# Formato: strategy:value (id, name, xpath, css, etc)
${USERNAME_FIELD}        css:[data-test="username"]
${PASSWORD_FIELD}        css:[data-test="password"]
${LOGIN_BUTTON}          css:[data-test="login-button"]
${ERROR_MESSAGE}         css:[data-test="error"]
${PRODUCTS_TITLE}        css:.title
${MENU_BUTTON}           id:react-burger-menu-btn
${LOGOUT_LINK}           id:logout_sidebar_link

# Timeouts
${TIMEOUT}               10s


*** Test Cases ***
# ============================================================================
# TEST CASES - Casos de Teste
# ============================================================================

# ------------------------------------------------------------------------------
# TESTES DE LOGIN COM SUCESSO
# ------------------------------------------------------------------------------

Login With Valid Credentials Should Redirect To Products
    [Documentation]    Verifica que login com credenciais válidas
    ...                redireciona para a página de produtos.
    [Tags]    smoke    positive
    
    # GIVEN - Pré-condição
    Page Should Contain Element    ${USERNAME_FIELD}
    
    # WHEN - Ação
    Input Text        ${USERNAME_FIELD}    ${VALID_USERNAME}
    Input Password    ${PASSWORD_FIELD}    ${VALID_PASSWORD}
    Click Button      ${LOGIN_BUTTON}
    
    # THEN - Verificação
    Wait Until Page Contains Element    ${PRODUCTS_TITLE}    ${TIMEOUT}
    Element Text Should Be    ${PRODUCTS_TITLE}    Products
    Location Should Contain    inventory


Login With Valid Credentials Using Keywords
    [Documentation]    Mesmo teste usando keywords customizadas.
    [Tags]    smoke    positive
    
    Perform Login    ${VALID_USERNAME}    ${VALID_PASSWORD}
    Verify Products Page Is Displayed


# ------------------------------------------------------------------------------
# TESTES DE LOGIN COM FALHA
# ------------------------------------------------------------------------------

Login With Invalid Credentials Should Show Error
    [Documentation]    Verifica mensagem de erro para credenciais inválidas.
    [Tags]    negative
    
    Perform Login    ${INVALID_USERNAME}    ${INVALID_PASSWORD}
    
    Wait Until Element Is Visible    ${ERROR_MESSAGE}    ${TIMEOUT}
    Element Should Contain    ${ERROR_MESSAGE}    Username and password do not match


Login With Locked User Should Show Locked Message
    [Documentation]    Verifica mensagem para usuário bloqueado.
    [Tags]    negative
    
    Perform Login    ${LOCKED_USERNAME}    ${VALID_PASSWORD}
    
    Wait Until Element Is Visible    ${ERROR_MESSAGE}    ${TIMEOUT}
    Element Should Contain    ${ERROR_MESSAGE}    Sorry, this user has been locked out


# ------------------------------------------------------------------------------
# TESTES DE VALIDAÇÃO DE CAMPOS
# ------------------------------------------------------------------------------

Login With Empty Username Should Show Required Error
    [Documentation]    Verifica validação de username obrigatório.
    [Tags]    validation
    
    Input Password    ${PASSWORD_FIELD}    ${VALID_PASSWORD}
    Click Button      ${LOGIN_BUTTON}
    
    Wait Until Element Is Visible    ${ERROR_MESSAGE}    ${TIMEOUT}
    Element Should Contain    ${ERROR_MESSAGE}    Username is required


Login With Empty Password Should Show Required Error
    [Documentation]    Verifica validação de password obrigatório.
    [Tags]    validation
    
    Input Text      ${USERNAME_FIELD}    ${VALID_USERNAME}
    Click Button    ${LOGIN_BUTTON}
    
    Wait Until Element Is Visible    ${ERROR_MESSAGE}    ${TIMEOUT}
    Element Should Contain    ${ERROR_MESSAGE}    Password is required


# ------------------------------------------------------------------------------
# TESTES DATA-DRIVEN (Template)
# ------------------------------------------------------------------------------

Login With Invalid Data Should Show Expected Error
    [Documentation]    Teste parametrizado para vários cenários de erro.
    [Tags]    data-driven
    [Template]    Verify Login Error Message
    
    # Username          Password          Expected Error
    ${EMPTY}            secret_sauce      Username is required
    standard_user       ${EMPTY}          Password is required
    invalid             invalid           Username and password do not match
    locked_out_user     secret_sauce      locked out


*** Keywords ***
# ============================================================================
# KEYWORDS - Keywords Customizadas
# ============================================================================

# ------------------------------------------------------------------------------
# SETUP KEYWORDS
# ------------------------------------------------------------------------------

Open Browser And Navigate To Login
    [Documentation]    Abre o browser e navega para a página de login.
    
    # Opções do Chrome
    ${chrome_options}=    Evaluate    sys.modules['selenium.webdriver'].ChromeOptions()    sys
    Call Method    ${chrome_options}    add_argument    --start-maximized
    Call Method    ${chrome_options}    add_argument    --disable-notifications
    
    # Abre o browser
    Open Browser    ${BASE_URL}    ${BROWSER}    options=${chrome_options}
    
    # Configura timeout implícito
    Set Selenium Implicit Wait    ${TIMEOUT}
    
    # Maximiza a janela
    Maximize Browser Window


Navigate To Login Page
    [Documentation]    Navega para a página de login.
    Go To    ${BASE_URL}
    Wait Until Page Contains Element    ${LOGIN_BUTTON}    ${TIMEOUT}


Capture Screenshot On Failure
    [Documentation]    Captura screenshot se o teste falhar.
    Run Keyword If Test Failed    Capture Page Screenshot


# ------------------------------------------------------------------------------
# ACTION KEYWORDS
# ------------------------------------------------------------------------------

Perform Login
    [Documentation]    Realiza login com as credenciais fornecidas.
    [Arguments]    ${username}    ${password}
    
    # Limpa e preenche campos
    Clear Element Text    ${USERNAME_FIELD}
    Input Text            ${USERNAME_FIELD}    ${username}
    
    Clear Element Text    ${PASSWORD_FIELD}
    Input Password        ${PASSWORD_FIELD}    ${password}
    
    # Clica no botão
    Click Button          ${LOGIN_BUTTON}


Perform Logout
    [Documentation]    Realiza logout da aplicação.
    Click Element                      ${MENU_BUTTON}
    Wait Until Element Is Visible      ${LOGOUT_LINK}    ${TIMEOUT}
    Click Element                      ${LOGOUT_LINK}
    Wait Until Page Contains Element   ${LOGIN_BUTTON}    ${TIMEOUT}


# ------------------------------------------------------------------------------
# VERIFICATION KEYWORDS
# ------------------------------------------------------------------------------

Verify Products Page Is Displayed
    [Documentation]    Verifica que a página de produtos está visível.
    
    Wait Until Page Contains Element    ${PRODUCTS_TITLE}    ${TIMEOUT}
    Element Text Should Be              ${PRODUCTS_TITLE}    Products
    Location Should Contain             inventory


Verify Login Error Message
    [Documentation]    Verifica mensagem de erro após tentativa de login.
    [Arguments]    ${username}    ${password}    ${expected_error}
    
    # Navega para login (reset do estado)
    Navigate To Login Page
    
    # Preenche credenciais (se não vazias)
    Run Keyword If    '${username}' != ''    Input Text       ${USERNAME_FIELD}    ${username}
    Run Keyword If    '${password}' != ''    Input Password   ${PASSWORD_FIELD}    ${password}
    
    # Clica em login
    Click Button    ${LOGIN_BUTTON}
    
    # Verifica erro
    Wait Until Element Is Visible    ${ERROR_MESSAGE}    ${TIMEOUT}
    Element Should Contain           ${ERROR_MESSAGE}    ${expected_error}


Verify Element Is Not Present
    [Documentation]    Verifica que um elemento NÃO está presente.
    [Arguments]    ${locator}
    
    ${status}=    Run Keyword And Return Status    
    ...           Page Should Not Contain Element    ${locator}
    Should Be True    ${status}
