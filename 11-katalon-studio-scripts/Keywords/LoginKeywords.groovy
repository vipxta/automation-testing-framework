/**
 * ============================================================================
 * LOGIN KEYWORDS - KATALON STUDIO
 * ============================================================================
 *
 * Custom Keywords para funcionalidade de login no Katalon Studio.
 * Keywords são métodos reutilizáveis que podem ser chamados em Test Cases.
 *
 * COMO USAR:
 * - Em Test Cases: CustomKeywords.'com.custom.LoginKeywords.login'(username, password)
 * - Em Scripts: LoginKeywords.login(username, password)
 *
 * ANOTAÇÕES KATALON:
 * - @Keyword: Marca método como keyword disponível no Katalon
 * - @KeywordMethod: Define categoria da keyword
 *
 * @author Isaac Meneguini Albuquerque
 * @version 1.0.0
 */

package com.custom

import static com.kms.katalon.core.checkpoint.CheckpointFactory.findCheckpoint
import static com.kms.katalon.core.testcase.TestCaseFactory.findTestCase
import static com.kms.katalon.core.testdata.TestDataFactory.findTestData
import static com.kms.katalon.core.testobject.TestObjectFactory.findTestObject

import com.kms.katalon.core.annotation.Keyword
import com.kms.katalon.core.checkpoint.Checkpoint
import com.kms.katalon.core.cucumber.keyword.CucumberBuiltinKeywords as CucumberKW
import com.kms.katalon.core.mobile.keyword.MobileBuiltInKeywords as Mobile
import com.kms.katalon.core.model.FailureHandling
import com.kms.katalon.core.testcase.TestCase
import com.kms.katalon.core.testdata.TestData
import com.kms.katalon.core.testobject.TestObject
import com.kms.katalon.core.webservice.keyword.WSBuiltInKeywords as WS
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.util.KeywordUtil

import internal.GlobalVariable

/**
 * Classe de Keywords customizadas para Login.
 * Encapsula ações comuns de login para reuso em múltiplos Test Cases.
 */
public class LoginKeywords {

    // =========================================================================
    // CONSTANTES
    // =========================================================================
    
    /** URL base da aplicação */
    private static final String BASE_URL = 'https://www.saucedemo.com'
    
    /** Timeout padrão para elementos (segundos) */
    private static final int DEFAULT_TIMEOUT = 30
    
    // =========================================================================
    // KEYWORDS DE AÇÃO
    // =========================================================================
    
    /**
     * Navega para a página de login.
     * 
     * @Keyword marca este método como disponível no Katalon Studio.
     * Aparece em: Keywords > com.custom > LoginKeywords > navigateToLogin
     */
    @Keyword
    def navigateToLogin() {
        // Log para debug
        KeywordUtil.logInfo('Navegando para página de login: ' + BASE_URL)
        
        // Abre o browser e navega
        WebUI.openBrowser(BASE_URL)
        WebUI.maximizeWindow()
        
        // Espera o botão de login aparecer
        WebUI.waitForElementVisible(
            findTestObject('Page_Login/btn_Login'),
            DEFAULT_TIMEOUT
        )
        
        KeywordUtil.markPassed('Navegação para login realizada com sucesso')
    }
    
    /**
     * Realiza login com credenciais fornecidas.
     * 
     * @param username Nome do usuário
     * @param password Senha do usuário
     * @return boolean - true se login bem-sucedido
     */
    @Keyword
    def login(String username, String password) {
        KeywordUtil.logInfo('Realizando login com usuário: ' + username)
        
        try {
            // Limpa e preenche campo de usuário
            WebUI.clearText(findTestObject('Page_Login/input_Username'))
            WebUI.setText(findTestObject('Page_Login/input_Username'), username)
            
            // Limpa e preenche campo de senha
            WebUI.clearText(findTestObject('Page_Login/input_Password'))
            WebUI.setEncryptedText(
                findTestObject('Page_Login/input_Password'),
                password  // Em produção, usar senha encriptada
            )
            
            // Clica no botão de login
            WebUI.click(findTestObject('Page_Login/btn_Login'))
            
            // Espera navegação
            WebUI.waitForPageLoad(DEFAULT_TIMEOUT)
            
            KeywordUtil.markPassed('Login realizado com sucesso')
            return true
            
        } catch (Exception e) {
            KeywordUtil.markFailed('Falha no login: ' + e.getMessage())
            return false
        }
    }
    
    /**
     * Login usando credenciais do GlobalVariable.
     * GlobalVariable contém variáveis globais definidas em Profiles.
     */
    @Keyword
    def loginWithGlobalCredentials() {
        String username = GlobalVariable.G_Username
        String password = GlobalVariable.G_Password
        
        return login(username, password)
    }
    
    /**
     * Realiza logout da aplicação.
     */
    @Keyword
    def logout() {
        KeywordUtil.logInfo('Realizando logout')
        
        // Abre menu hamburger
        WebUI.click(findTestObject('Page_Products/btn_Menu'))
        
        // Espera menu abrir
        WebUI.waitForElementVisible(
            findTestObject('Page_Products/link_Logout'),
            DEFAULT_TIMEOUT
        )
        
        // Clica em logout
        WebUI.click(findTestObject('Page_Products/link_Logout'))
        
        // Verifica retorno para login
        WebUI.waitForElementVisible(
            findTestObject('Page_Login/btn_Login'),
            DEFAULT_TIMEOUT
        )
        
        KeywordUtil.markPassed('Logout realizado com sucesso')
    }
    
    // =========================================================================
    // KEYWORDS DE VERIFICAÇÃO
    // =========================================================================
    
    /**
     * Verifica se o login foi bem-sucedido.
     * 
     * @return boolean - true se na página de produtos
     */
    @Keyword
    def verifyLoginSuccess() {
        boolean isSuccess = false
        
        try {
            // Verifica URL
            String currentUrl = WebUI.getUrl()
            if (currentUrl.contains('inventory')) {
                // Verifica elemento da página de produtos
                isSuccess = WebUI.verifyElementPresent(
                    findTestObject('Page_Products/title_Products'),
                    DEFAULT_TIMEOUT,
                    FailureHandling.OPTIONAL
                )
            }
            
            if (isSuccess) {
                KeywordUtil.markPassed('Login verificado com sucesso')
            } else {
                KeywordUtil.markFailed('Login não foi bem-sucedido')
            }
            
        } catch (Exception e) {
            KeywordUtil.markFailed('Erro na verificação: ' + e.getMessage())
        }
        
        return isSuccess
    }
    
    /**
     * Verifica mensagem de erro após tentativa de login.
     * 
     * @param expectedError Mensagem de erro esperada (parcial)
     * @return boolean - true se mensagem encontrada
     */
    @Keyword
    def verifyLoginError(String expectedError) {
        KeywordUtil.logInfo('Verificando mensagem de erro: ' + expectedError)
        
        try {
            // Espera mensagem de erro
            WebUI.waitForElementVisible(
                findTestObject('Page_Login/msg_Error'),
                DEFAULT_TIMEOUT
            )
            
            // Obtém texto do erro
            String actualError = WebUI.getText(
                findTestObject('Page_Login/msg_Error')
            )
            
            // Verifica se contém a mensagem esperada
            if (actualError.contains(expectedError)) {
                KeywordUtil.markPassed('Mensagem de erro correta: ' + actualError)
                return true
            } else {
                KeywordUtil.markFailed(
                    'Mensagem incorreta. Esperado: ' + expectedError + 
                    ', Encontrado: ' + actualError
                )
                return false
            }
            
        } catch (Exception e) {
            KeywordUtil.markFailed('Erro na verificação: ' + e.getMessage())
            return false
        }
    }
    
    /**
     * Verifica se está na página de login.
     * 
     * @return boolean
     */
    @Keyword
    def verifyOnLoginPage() {
        return WebUI.verifyElementPresent(
            findTestObject('Page_Login/btn_Login'),
            DEFAULT_TIMEOUT,
            FailureHandling.OPTIONAL
        )
    }
    
    // =========================================================================
    // KEYWORDS AUXILIARES
    // =========================================================================
    
    /**
     * Captura screenshot com nome customizado.
     * 
     * @param screenshotName Nome do screenshot
     */
    @Keyword
    def captureScreenshot(String screenshotName) {
        WebUI.takeScreenshot(
            'Screenshots/' + screenshotName + '_' + 
            new Date().format('yyyyMMdd_HHmmss') + '.png'
        )
        KeywordUtil.logInfo('Screenshot capturado: ' + screenshotName)
    }
    
    /**
     * Fecha o browser.
     */
    @Keyword
    def closeBrowser() {
        WebUI.closeBrowser()
        KeywordUtil.logInfo('Browser fechado')
    }
}
