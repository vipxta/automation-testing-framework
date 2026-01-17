# ============================================================================
# LOGIN FEATURE - CUCUMBER BDD
# ============================================================================
#
# Arquivo .feature contém cenários em Gherkin.
# Gherkin usa palavras-chave: Feature, Scenario, Given, When, Then, And, But
#
# ESTRUTURA GHERKIN:
# - Feature: Descrição da funcionalidade
# - Scenario: Caso de teste individual
# - Given: Pré-condição (setup)
# - When: Ação do usuário
# - Then: Resultado esperado
# - And/But: Continuação do passo anterior
#
# @author Isaac Meneguini Albuquerque
# @version 1.0.0
# ============================================================================

@login
Feature: Login Functionality
  Como um usuário do sistema
  Eu quero fazer login na aplicação
  Para acessar as funcionalidades do sistema

  # Background executa antes de CADA cenário
  Background:
    Given eu estou na página de login

  # ==========================================================================
  # CENÁRIOS DE SUCESSO
  # ==========================================================================

  @smoke @positive
  Scenario: Login com credenciais válidas
    Given eu preencho o campo username com "standard_user"
    And eu preencho o campo password com "secret_sauce"
    When eu clico no botão de login
    Then eu devo ser redirecionado para a página de produtos
    And eu devo ver o título "Products"

  @smoke @positive
  Scenario: Login e navegação para produtos
    When eu faço login com "standard_user" e "secret_sauce"
    Then eu devo ver a lista de produtos
    And a lista deve conter 6 produtos

  # ==========================================================================
  # CENÁRIOS DE FALHA
  # ==========================================================================

  @negative
  Scenario: Login com credenciais inválidas
    When eu faço login com "invalid_user" e "wrong_password"
    Then eu devo ver a mensagem de erro "Username and password do not match"
    And eu devo permanecer na página de login

  @negative
  Scenario: Login com usuário bloqueado
    When eu faço login com "locked_out_user" e "secret_sauce"
    Then eu devo ver a mensagem de erro contendo "locked out"

  # ==========================================================================
  # CENÁRIOS DE VALIDAÇÃO
  # ==========================================================================

  @validation
  Scenario: Login com username vazio
    Given eu preencho o campo password com "secret_sauce"
    When eu clico no botão de login
    Then eu devo ver a mensagem de erro "Username is required"

  @validation
  Scenario: Login com password vazio
    Given eu preencho o campo username com "standard_user"
    When eu clico no botão de login
    Then eu devo ver a mensagem de erro "Password is required"

  # ==========================================================================
  # SCENARIO OUTLINE - Testes Parametrizados
  # ==========================================================================
  # 
  # Scenario Outline permite executar o mesmo cenário com diferentes dados.
  # <placeholder> é substituído pelos valores da tabela Examples.
  #
  # ==========================================================================

  @data-driven
  Scenario Outline: Login com diferentes credenciais
    When eu faço login com "<username>" e "<password>"
    Then eu devo ver a mensagem de erro "<error_message>"

    Examples: Credenciais Inválidas
      | username        | password       | error_message                          |
      | invalid_user    | secret_sauce   | Username and password do not match     |
      | standard_user   | wrong_pass     | Username and password do not match     |
      | locked_out_user | secret_sauce   | Sorry, this user has been locked out   |

    Examples: Campos Vazios
      | username      | password     | error_message         |
      |               | secret_sauce | Username is required  |
      | standard_user |              | Password is required  |

  # ==========================================================================
  # CENÁRIO COM DATA TABLE
  # ==========================================================================
  #
  # Data Tables permitem passar dados estruturados para um step.
  #
  # ==========================================================================

  @data-table
  Scenario: Verificar elementos da página de login
    Then os seguintes elementos devem estar visíveis:
      | elemento       |
      | campo username |
      | campo password |
      | botão login    |
      | logo           |

  @data-table
  Scenario: Login com múltiplos usuários válidos
    Given os seguintes usuários existem:
      | username                 | password     | tipo        |
      | standard_user            | secret_sauce | normal      |
      | problem_user             | secret_sauce | com bugs    |
      | performance_glitch_user  | secret_sauce | lento       |
    When eu faço login como "standard_user"
    Then o login deve ser bem sucedido
