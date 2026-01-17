/**
 * ============================================================================
 * SOAPUI GROOVY SCRIPTS
 * ============================================================================
 *
 * Scripts Groovy para uso em SoapUI.
 * Podem ser usados em Setup Scripts, Teardown Scripts e Groovy Test Steps.
 *
 * OBJETOS DISPONÍVEIS:
 * - context: Contexto de execução (variáveis compartilhadas)
 * - testRunner: Controla execução de testes
 * - log: Logger para debug
 * - messageExchange: Dados da request/response
 *
 * @author Isaac Meneguini Albuquerque
 * @version 1.0.0
 */

// =============================================================================
// SETUP SCRIPT - Executa antes do TestCase
// =============================================================================

// Log de início
log.info("=".multiply(60))
log.info("🚀 Iniciando TestCase: " + testRunner.testCase.name)
log.info("=".multiply(60))

// Define variáveis de ambiente
def baseUrl = "https://reqres.in/api"
context.setProperty("BASE_URL", baseUrl)

// Gera dados dinâmicos
def timestamp = new Date().format("yyyyMMdd_HHmmss")
context.setProperty("TIMESTAMP", timestamp)

// Gera usuário único para teste
def uniqueEmail = "test_${timestamp}@example.com"
context.setProperty("TEST_EMAIL", uniqueEmail)

log.info("Base URL: " + baseUrl)
log.info("Test Email: " + uniqueEmail)


// =============================================================================
// GROOVY SCRIPT - Fazer Login e Salvar Token
// =============================================================================

import groovy.json.JsonSlurper
import groovy.json.JsonOutput

// Obtém response do step anterior
def response = context.expand('${Login#Response}')

// Parse JSON
def jsonSlurper = new JsonSlurper()
def jsonResponse = jsonSlurper.parseText(response)

// Extrai e salva token
if (jsonResponse.token) {
    def token = jsonResponse.token
    context.setProperty("AUTH_TOKEN", token)
    log.info("✅ Token salvo: " + token)
} else {
    log.error("❌ Token não encontrado na response")
    testRunner.fail("Token não encontrado")
}


// =============================================================================
// ASSERTION SCRIPT - Validações Customizadas
// =============================================================================

// Obtém response
def responseContent = messageExchange.response.contentAsString

// Parse JSON
def json = new JsonSlurper().parseText(responseContent)

// Validação 1: Status code
def statusCode = messageExchange.response.statusCode
assert statusCode == 200 : "Status code esperado 200, recebido: ${statusCode}"

// Validação 2: Estrutura da response
assert json.data != null : "Campo 'data' não encontrado"
assert json.data instanceof List : "'data' deveria ser uma lista"

// Validação 3: Conteúdo
assert json.data.size() > 0 : "Lista de dados está vazia"

// Validação 4: Campos obrigatórios
json.data.each { item ->
    assert item.id != null : "Item sem ID"
    assert item.email != null : "Item sem email"
    assert item.email.contains("@") : "Email inválido: ${item.email}"
}

log.info("✅ Todas as validações passaram!")
log.info("Total de itens: " + json.data.size())


// =============================================================================
// DATA-DRIVEN SCRIPT - Ler Dados de Arquivo
// =============================================================================

import com.eviware.soapui.support.GroovyUtils

// Caminho para arquivo de dados
def groovyUtils = new GroovyUtils(context)
def projectPath = groovyUtils.projectPath
def dataFile = new File(projectPath + "/data/test_users.csv")

if (dataFile.exists()) {
    def lines = dataFile.readLines()
    def header = lines[0].split(",")
    
    // Processa cada linha (pula header)
    lines.drop(1).each { line ->
        def values = line.split(",")
        def userData = [:]
        
        header.eachWithIndex { col, idx ->
            userData[col.trim()] = values[idx].trim()
        }
        
        log.info("Dados carregados: " + userData)
    }
} else {
    log.warn("Arquivo de dados não encontrado: " + dataFile.path)
}


// =============================================================================
// TEARDOWN SCRIPT - Limpeza após TestCase
// =============================================================================

log.info("=".multiply(60))
log.info("🏁 Finalizando TestCase: " + testRunner.testCase.name)

// Limpa variáveis temporárias
context.setProperty("AUTH_TOKEN", null)
context.setProperty("TEST_EMAIL", null)

// Calcula duração
def duration = testRunner.testCase.timeTaken
log.info("Duração total: ${duration}ms")

// Conta resultados
def passed = testRunner.results.findAll { it.status.toString() == "OK" }.size()
def failed = testRunner.results.findAll { it.status.toString() == "FAILED" }.size()

log.info("✅ Passed: ${passed}")
log.info("❌ Failed: ${failed}")
log.info("=".multiply(60))
