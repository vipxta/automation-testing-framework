# 🤖 Espresso Android Native Testing

[![Android](https://img.shields.io/badge/Android-3DDC84?logo=android&logoColor=white)](https://developer.android.com)
[![Kotlin](https://img.shields.io/badge/Kotlin-7F52FF?logo=kotlin&logoColor=white)](https://kotlinlang.org)
[![Espresso](https://img.shields.io/badge/Espresso-FF6F00?logo=android&logoColor=white)](https://developer.android.com/training/testing/espresso)

## 📋 Descrição

Framework de testes nativos Android utilizando **Espresso** com **Kotlin**. Espresso é a ferramenta oficial do Google para testes de UI em Android, oferecendo sincronização automática e alta performance.

---

## 🚀 Features

- ✅ **Espresso** - Framework oficial Google
- ✅ **Kotlin** - Linguagem moderna
- ✅ **Auto-Sync** - Sincronização automática
- ✅ **Fast Execution** - Execução rápida
- ✅ **JUnit 4/5** - Framework de testes
- ✅ **Allure Reports** - Relatórios detalhados
- ✅ **CI/CD Ready** - Integração contínua

---

## 📦 Quick Start

```bash
# Executar testes no emulador/dispositivo conectado
./gradlew connectedAndroidTest

# Executar teste específico
./gradlew connectedAndroidTest -Pandroid.testInstrumentationRunnerArguments.class=com.example.LoginTest

# Gerar relatório
./gradlew createDebugCoverageReport
```

---

## 📁 Estrutura

```
06-espresso-android-native/
├── app/
│   ├── src/
│   │   ├── main/java/            # Código do app
│   │   └── androidTest/java/     # Testes Espresso
│   │       └── tests/
│   │           ├── LoginTest.kt
│   │           └── BaseTest.kt
│   └── build.gradle.kts
├── build.gradle.kts
└── README.md
```

---

## 🎯 Exemplo de Teste

```kotlin
@Test
fun login_withValidCredentials_navigatesToHome() {
    // Arrange & Act
    onView(withId(R.id.username)).perform(typeText("user"))
    onView(withId(R.id.password)).perform(typeText("pass"))
    onView(withId(R.id.loginButton)).perform(click())
    
    // Assert
    onView(withId(R.id.welcomeText)).check(matches(isDisplayed()))
}
```
