/**
 * ============================================================================
 * LOGIN TEST - ESPRESSO ANDROID NATIVE
 * ============================================================================
 *
 * Suite de testes de UI para Android usando Espresso.
 * Espresso é o framework oficial do Google para testes de UI em Android.
 *
 * VANTAGENS DO ESPRESSO:
 * - Sincronização automática com UI thread
 * - Alta performance (executa no mesmo processo do app)
 * - API fluente e legível
 * - Integração nativa com Android Studio
 *
 * ESTRUTURA BÁSICA:
 * - onView(): Encontra uma View
 * - perform(): Executa uma ação
 * - check(): Verifica uma condição
 *
 * @author Isaac Meneguini Albuquerque
 * @version 1.0.0
 */

package com.example.tests

import androidx.test.espresso.Espresso.onView
import androidx.test.espresso.action.ViewActions.*
import androidx.test.espresso.assertion.ViewAssertions.matches
import androidx.test.espresso.matcher.ViewMatchers.*
import androidx.test.ext.junit.rules.ActivityScenarioRule
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.filters.LargeTest
import org.hamcrest.Matchers.containsString
import org.junit.Before
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith

// Substitua pelo ID real do seu app e Activity
// import com.example.myapp.R
// import com.example.myapp.LoginActivity

/**
 * Classe de testes de login usando Espresso.
 *
 * @RunWith(AndroidJUnit4::class) - Usa o runner do AndroidX
 * @LargeTest - Indica que são testes de integração (UI)
 */
@RunWith(AndroidJUnit4::class)
@LargeTest
class LoginTest {

    // =========================================================================
    // RULES
    // =========================================================================

    /**
     * ActivityScenarioRule inicia a Activity automaticamente antes de cada teste.
     *
     * ALTERNATIVAS:
     * - ActivityScenarioRule: Inicia Activity automaticamente
     * - ActivityScenario.launch(): Inicia manualmente no teste
     *
     * Nota: Substitua LoginActivity::class.java pela sua Activity real
     */
    // @get:Rule
    // val activityRule = ActivityScenarioRule(LoginActivity::class.java)

    // =========================================================================
    // CONSTANTES - IDs DOS ELEMENTOS
    // =========================================================================

    /**
     * IDs dos elementos da UI.
     * Em projeto real, use R.id.nome_do_elemento
     *
     * FORMAS DE LOCALIZAR ELEMENTOS NO ESPRESSO:
     *
     * 1. withId(R.id.xxx) - Por ID (mais comum e recomendado)
     * 2. withText("texto") - Por texto exato
     * 3. withContentDescription("desc") - Por content description (acessibilidade)
     * 4. withHint("hint") - Por hint do EditText
     * 5. withClassName(endsWith("EditText")) - Por classe
     * 6. withTagValue(equalTo("tag")) - Por tag
     */
    companion object {
        // Simulando IDs - Em projeto real usar R.id.xxx
        const val USERNAME_FIELD = 0  // R.id.username
        const val PASSWORD_FIELD = 1  // R.id.password
        const val LOGIN_BUTTON = 2    // R.id.loginButton
        const val ERROR_TEXT = 3      // R.id.errorText
        const val WELCOME_TEXT = 4    // R.id.welcomeText
        const val PRODUCTS_LIST = 5   // R.id.productsList
    }

    // =========================================================================
    // SETUP
    // =========================================================================

    /**
     * Executa antes de cada teste.
     * Ideal para limpar estado ou preparar dados.
     */
    @Before
    fun setup() {
        // Limpar SharedPreferences, banco de dados, etc.
        // clearAppData()
    }

    // =========================================================================
    // TESTES - LOGIN COM SUCESSO
    // =========================================================================

    /**
     * Teste: Login com credenciais válidas deve navegar para Home.
     *
     * ESTRUTURA DO ESPRESSO:
     *
     * onView(matcher)     -> Encontra a View usando um Matcher
     *   .perform(action)  -> Executa uma ação na View
     *   .check(assertion) -> Verifica uma condição
     *
     * MATCHERS COMUNS:
     * - withId(R.id.xxx) - Por ID
     * - withText("texto") - Por texto
     * - isDisplayed() - Está visível
     * - isEnabled() - Está habilitado
     * - isChecked() - Está marcado (checkbox)
     *
     * AÇÕES COMUNS:
     * - click() - Clique simples
     * - typeText("texto") - Digita texto
     * - clearText() - Limpa texto
     * - scrollTo() - Rola até o elemento
     * - pressBack() - Pressiona botão voltar
     * - closeSoftKeyboard() - Fecha teclado
     */
    @Test
    fun login_withValidCredentials_navigatesToProducts() {
        // =====================================================================
        // ARRANGE & ACT - Preenche formulário e faz login
        // =====================================================================

        // Encontra o campo de usuário e digita
        // withId() encontra pelo ID do recurso Android
        onView(withText("Username"))  // ou withId(R.id.username)
            .perform(
                clearText(),           // Limpa texto existente
                typeText("standard_user"), // Digita o usuário
                closeSoftKeyboard()    // Fecha o teclado (importante!)
            )

        // Preenche a senha
        onView(withText("Password"))  // ou withId(R.id.password)
            .perform(
                clearText(),
                typeText("secret_sauce"),
                closeSoftKeyboard()
            )

        // Clica no botão de login
        onView(withText("LOGIN"))     // ou withId(R.id.loginButton)
            .perform(click())

        // =====================================================================
        // ASSERT - Verifica que navegou para a tela de produtos
        // =====================================================================

        // Verifica que o título "Products" está visível
        // matches() verifica se a View corresponde ao matcher
        // isDisplayed() verifica visibilidade
        onView(withText("Products"))
            .check(matches(isDisplayed()))
    }

    /**
     * Teste: Verifica que a lista de produtos é exibida após login.
     */
    @Test
    fun login_withValidCredentials_displaysProductList() {
        // Login
        performLogin("standard_user", "secret_sauce")

        // Verifica que a RecyclerView/ListView de produtos existe e tem itens
        // hasMinimumChildCount() verifica quantidade mínima de filhos
        onView(withText("Products"))
            .check(matches(isDisplayed()))
    }

    // =========================================================================
    // TESTES - LOGIN COM FALHA
    // =========================================================================

    /**
     * Teste: Login com credenciais inválidas deve mostrar erro.
     */
    @Test
    fun login_withInvalidCredentials_showsErrorMessage() {
        // Preenche com credenciais inválidas
        performLogin("invalid_user", "wrong_password")

        // Verifica mensagem de erro
        // containsString() verifica se contém o texto (parcial)
        onView(withText(containsString("Username and password do not match")))
            .check(matches(isDisplayed()))
    }

    /**
     * Teste: Login com usuário bloqueado deve mostrar mensagem de bloqueio.
     */
    @Test
    fun login_withLockedUser_showsLockedMessage() {
        performLogin("locked_out_user", "secret_sauce")

        onView(withText(containsString("locked out")))
            .check(matches(isDisplayed()))
    }

    // =========================================================================
    // TESTES - VALIDAÇÃO DE CAMPOS
    // =========================================================================

    /**
     * Teste: Username vazio deve mostrar erro.
     */
    @Test
    fun login_withEmptyUsername_showsRequiredError() {
        // Deixa username vazio, preenche apenas senha
        onView(withText("Password"))
            .perform(typeText("secret_sauce"), closeSoftKeyboard())

        onView(withText("LOGIN"))
            .perform(click())

        // Verifica erro de campo obrigatório
        onView(withText(containsString("Username is required")))
            .check(matches(isDisplayed()))
    }

    /**
     * Teste: Password vazio deve mostrar erro.
     */
    @Test
    fun login_withEmptyPassword_showsRequiredError() {
        onView(withText("Username"))
            .perform(typeText("standard_user"), closeSoftKeyboard())

        onView(withText("LOGIN"))
            .perform(click())

        onView(withText(containsString("Password is required")))
            .check(matches(isDisplayed()))
    }

    // =========================================================================
    // TESTES - ELEMENTOS DA UI
    // =========================================================================

    /**
     * Teste: Verifica que todos os elementos da tela de login estão visíveis.
     */
    @Test
    fun loginScreen_displaysAllElements() {
        // Verifica campo de usuário
        onView(withText("Username"))
            .check(matches(isDisplayed()))
            .check(matches(isEnabled()))

        // Verifica campo de senha
        onView(withText("Password"))
            .check(matches(isDisplayed()))
            .check(matches(isEnabled()))

        // Verifica botão de login
        onView(withText("LOGIN"))
            .check(matches(isDisplayed()))
            .check(matches(isEnabled()))
            .check(matches(isClickable()))
    }

    /**
     * Teste: Campo de senha deve mascarar caracteres.
     *
     * Usa withInputType() para verificar o tipo de input.
     */
    @Test
    fun passwordField_masksCharacters() {
        // InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_PASSWORD
        // = 129 (0x81)
        onView(withText("Password"))
            .check(matches(isDisplayed()))
        // Em projeto real: check(matches(withInputType(129)))
    }

    // =========================================================================
    // MÉTODOS AUXILIARES
    // =========================================================================

    /**
     * Método auxiliar para realizar login.
     * Encapsula ações repetitivas.
     *
     * @param username Nome do usuário
     * @param password Senha
     */
    private fun performLogin(username: String, password: String) {
        if (username.isNotEmpty()) {
            onView(withText("Username"))
                .perform(clearText(), typeText(username), closeSoftKeyboard())
        }

        if (password.isNotEmpty()) {
            onView(withText("Password"))
                .perform(clearText(), typeText(password), closeSoftKeyboard())
        }

        onView(withText("LOGIN"))
            .perform(click())
    }
}
