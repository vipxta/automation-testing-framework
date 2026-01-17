# ============================================================================
# USERS API TESTS - KARATE DSL
# ============================================================================
#
# Karate DSL permite escrever testes de API em Gherkin sem Step Definitions.
# Keywords built-in: Given, When, Then, And, But + keywords Karate
#
# KEYWORDS KARATE:
# - url: Define URL base
# - path: Adiciona path à URL
# - request: Define body da request
# - method: Executa método HTTP (get, post, put, delete)
# - status: Valida status code
# - match: Valida response
# - print: Debug/logging
#
# @author Isaac Meneguini Albuquerque
# @version 1.0.0
# ============================================================================

Feature: Users API Tests

  # Background executa antes de cada Scenario
  Background:
    # Define URL base para todos os cenários
    * url 'https://reqres.in/api'
    # Define headers comuns
    * header Accept = 'application/json'

  # ==========================================================================
  # CENÁRIOS DE LISTAGEM
  # ==========================================================================

  @smoke
  Scenario: Listar todos os usuários
    # Define path adicional
    Given path 'users'
    # Adiciona query parameters
    And param page = 1
    And param per_page = 6
    
    # Executa GET
    When method get
    
    # Valida status code
    Then status 200
    
    # Valida estrutura da response
    # match verifica igualdade ou padrões
    And match response.page == 1
    And match response.per_page == 6
    And match response.data == '#[6]'  # Array com 6 elementos
    
    # Valida cada item do array
    And match each response.data contains { id: '#number', email: '#string' }


  @smoke
  Scenario: Buscar usuário por ID
    Given path 'users', 2  # path 'users/2'
    When method get
    Then status 200
    
    # Valida campos específicos
    And match response.data.id == 2
    And match response.data.email == '#regex .+@.+\\..+'
    And match response.data.first_name == '#string'
    And match response.data.last_name == '#string'
    And match response.data.avatar == '#string'


  Scenario: Usuário não encontrado retorna 404
    Given path 'users', 999
    When method get
    Then status 404
    And match response == {}


  # ==========================================================================
  # CENÁRIOS DE CRIAÇÃO
  # ==========================================================================

  Scenario: Criar novo usuário
    Given path 'users'
    # Define body da request como JSON inline
    And request { name: 'Isaac', job: 'QA Engineer' }
    
    When method post
    
    Then status 201
    And match response.name == 'Isaac'
    And match response.job == 'QA Engineer'
    And match response.id == '#string'
    And match response.createdAt == '#string'


  Scenario: Criar usuário com variáveis
    # Define variáveis
    * def userName = 'Test User'
    * def userJob = 'Developer'
    
    Given path 'users'
    And request { name: '#(userName)', job: '#(userJob)' }
    When method post
    Then status 201
    And match response.name == userName
    And match response.job == userJob


  # ==========================================================================
  # CENÁRIOS DE ATUALIZAÇÃO
  # ==========================================================================

  Scenario: Atualizar usuário com PUT
    Given path 'users', 2
    And request { name: 'Updated Name', job: 'SDET' }
    When method put
    Then status 200
    And match response.name == 'Updated Name'
    And match response.job == 'SDET'
    And match response.updatedAt == '#present'


  Scenario: Atualizar parcialmente com PATCH
    Given path 'users', 2
    And request { job: 'Tech Lead' }
    When method patch
    Then status 200
    And match response.job == 'Tech Lead'


  # ==========================================================================
  # CENÁRIOS DE DELEÇÃO
  # ==========================================================================

  Scenario: Deletar usuário
    Given path 'users', 2
    When method delete
    Then status 204


  # ==========================================================================
  # SCENARIO OUTLINE - TESTES PARAMETRIZADOS
  # ==========================================================================

  Scenario Outline: Buscar usuário <userId> deve retornar <expectedStatus>
    Given path 'users', <userId>
    When method get
    Then status <expectedStatus>

    Examples:
      | userId | expectedStatus |
      | 1      | 200           |
      | 2      | 200           |
      | 12     | 200           |
      | 999    | 404           |


  # ==========================================================================
  # VALIDAÇÃO DE SCHEMA JSON
  # ==========================================================================

  Scenario: Validar schema da response de usuário
    Given path 'users', 2
    When method get
    Then status 200
    
    # Define schema esperado
    * def userSchema = 
    """
    {
      data: {
        id: '#number',
        email: '#string',
        first_name: '#string',
        last_name: '#string',
        avatar: '#string'
      },
      support: {
        url: '#string',
        text: '#string'
      }
    }
    """
    
    # Valida que response corresponde ao schema
    And match response == userSchema


  # ==========================================================================
  # AUTENTICAÇÃO
  # ==========================================================================

  Scenario: Login com credenciais válidas
    Given path 'login'
    And request { email: 'eve.holt@reqres.in', password: 'cityslicka' }
    When method post
    Then status 200
    And match response.token == '#string'
    # Salva token para uso em outros cenários
    * def authToken = response.token
    * print 'Token obtido:', authToken


  Scenario: Login sem senha retorna erro
    Given path 'login'
    And request { email: 'test@test.com' }
    When method post
    Then status 400
    And match response.error == 'Missing password'


  # ==========================================================================
  # ENCADEAMENTO DE REQUESTS
  # ==========================================================================

  Scenario: Criar e depois buscar usuário
    # Step 1: Criar usuário
    Given path 'users'
    And request { name: 'Chained Test', job: 'Tester' }
    When method post
    Then status 201
    * def createdId = response.id
    * print 'Usuário criado com ID:', createdId
    
    # Step 2: Buscar usuário criado (simulado - API de teste não persiste)
    Given path 'users', 2  # Usando ID fixo pois API não persiste
    When method get
    Then status 200
