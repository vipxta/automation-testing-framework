# Tricentis Tosca - Guia de Integração

## 1. Configuração do Workspace

### 1.1 Criar Workspace
```
1. Abrir Tosca Commander
2. File > New > Workspace
3. Selecionar tipo: SQLite (local) ou SQL Server (enterprise)
4. Configurar conexão e credenciais
```

### 1.2 Configurar Projeto
```
1. Criar estrutura de pastas:
   - Modules/
   - TestCases/
   - TestData/
   - ExecutionLists/
   - Requirements/
```

## 2. Criar Módulos de Automação

### 2.1 Escanear Aplicação
```
1. Modules > Right-click > Scan Application
2. Selecionar tecnologia (HTML, SAP, etc)
3. Navegar pela aplicação escaneando elementos
4. Salvar módulos gerados
```

### 2.2 Estrutura de Módulo
```
Login_Module
├── ModuleAttribute: Username
│   ├── XPath: //input[@data-test='username']
│   └── ActionMode: Input
├── ModuleAttribute: Password
│   ├── XPath: //input[@data-test='password']
│   └── ActionMode: Input
└── ModuleAttribute: LoginButton
    ├── XPath: //input[@data-test='login-button']
    └── ActionMode: Click
```

## 3. Criar Casos de Teste

### 3.1 Test Case - Login Válido
```
TestCase: TC_Login_Valid
├── TestStep 1: Open Browser
│   └── Technical Module: TBox OpenUrl
│       └── Url: {URL}
├── TestStep 2: Enter Credentials
│   └── Business Module: Login_Module
│       ├── Username: {Username}
│       └── Password: {Password}
├── TestStep 3: Click Login
│   └── Business Module: Login_Module
│       └── LoginButton: Click
└── TestStep 4: Verify Products Page
    └── Business Module: Products_Module
        └── Title: Verify = "Products"
```

## 4. Dados de Teste (TDM)

### 4.1 Criar TestData
```
TestData: Login_TestData
├── Instance 1: ValidUser
│   ├── URL: https://www.saucedemo.com
│   ├── Username: standard_user
│   ├── Password: secret_sauce
│   └── ExpectedResult: Success
├── Instance 2: LockedUser
│   ├── URL: https://www.saucedemo.com
│   ├── Username: locked_out_user
│   ├── Password: secret_sauce
│   └── ExpectedResult: Error
└── Instance 3: InvalidUser
    ├── URL: https://www.saucedemo.com
    ├── Username: invalid_user
    ├── Password: wrong_password
    └── ExpectedResult: Error
```

## 5. Execução via CLI

### 5.1 Tosca CI
```bash
# Executar suite de testes
ToscaCIClient.exe \
  -m distributed \
  -c "workspace_connection_string" \
  -t "TestEvents/Regression_Suite" \
  -r "Results/report.xml"
```

### 5.2 Integração Jenkins
```groovy
pipeline {
    agent any
    stages {
        stage('Tosca Tests') {
            steps {
                bat '''
                    ToscaCIClient.exe \
                    -m distributed \
                    -c "%TOSCA_CONNECTION%" \
                    -t "TestEvents/Smoke_Suite"
                '''
            }
        }
    }
}
```

## 6. Boas Práticas

1. **Modularização**: Criar módulos pequenos e reutilizáveis
2. **Nomenclatura**: Usar padrão consistente (TC_Feature_Scenario)
3. **Dados**: Separar dados de teste dos casos de teste
4. **Versionamento**: Usar Tosca Version Control ou Git
5. **Review**: Revisar módulos e casos de teste regularmente
