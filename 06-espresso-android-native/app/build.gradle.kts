/**
 * ============================================================================
 * BUILD.GRADLE.KTS - ESPRESSO ANDROID NATIVE
 * ============================================================================
 *
 * Arquivo de configuração do Gradle para projeto Android com Espresso.
 * Usa Kotlin DSL (build.gradle.kts) em vez de Groovy.
 *
 * @author Isaac Meneguini Albuquerque
 */

plugins {
    // Plugin Android para aplicações
    id("com.android.application")
    
    // Plugin Kotlin para Android
    id("org.jetbrains.kotlin.android")
}

android {
    // Namespace do app (substitui package no manifest)
    namespace = "com.example.myapp"
    
    // Versão do SDK de compilação
    compileSdk = 34

    defaultConfig {
        applicationId = "com.example.myapp"
        minSdk = 24        // Android 7.0+
        targetSdk = 34     // Android 14
        versionCode = 1
        versionName = "1.0.0"

        // =====================================================================
        // CONFIGURAÇÃO DO TEST RUNNER
        // =====================================================================
        /**
         * testInstrumentationRunner define qual runner executa os testes.
         * AndroidJUnitRunner é o padrão para testes Espresso.
         */
        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
        
        // Argumentos opcionais para o test runner
        testInstrumentationRunnerArguments["clearPackageData"] = "true"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
        
        debug {
            // Habilita cobertura de código para testes
            enableUnitTestCoverage = true
            enableAndroidTestCoverage = true
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }

    // Opções de empacotamento
    packaging {
        resources {
            excludes += "/META-INF/{AL2.0,LGPL2.1}"
        }
    }

    // =========================================================================
    // CONFIGURAÇÕES DE TESTE
    // =========================================================================
    testOptions {
        // Configurações para testes unitários (JVM)
        unitTests {
            isIncludeAndroidResources = true
        }
        
        // Configurações para testes instrumentados (Espresso)
        animationsDisabled = true  // Desabilita animações durante testes
    }
}

// =============================================================================
// DEPENDÊNCIAS
// =============================================================================
dependencies {
    
    // =========================================================================
    // DEPENDÊNCIAS DO APP
    // =========================================================================
    implementation("androidx.core:core-ktx:1.12.0")
    implementation("androidx.appcompat:appcompat:1.6.1")
    implementation("com.google.android.material:material:1.11.0")
    implementation("androidx.constraintlayout:constraintlayout:2.1.4")
    
    // =========================================================================
    // DEPENDÊNCIAS DE TESTE UNITÁRIO (JVM)
    // =========================================================================
    testImplementation("junit:junit:4.13.2")
    
    // =========================================================================
    // DEPENDÊNCIAS DE TESTE INSTRUMENTADO (ESPRESSO)
    // =========================================================================
    
    /**
     * AndroidX Test - Core
     * Fornece classes base para testes Android.
     */
    androidTestImplementation("androidx.test:core:1.5.0")
    androidTestImplementation("androidx.test:core-ktx:1.5.0")
    
    /**
     * AndroidX Test - Runner
     * Executa os testes no dispositivo/emulador.
     */
    androidTestImplementation("androidx.test:runner:1.5.2")
    
    /**
     * AndroidX Test - Rules
     * Fornece Rules do JUnit (ActivityScenarioRule, etc).
     */
    androidTestImplementation("androidx.test:rules:1.5.0")
    
    /**
     * AndroidX Test Ext - JUnit
     * Extensões JUnit para Android (AndroidJUnit4 runner).
     */
    androidTestImplementation("androidx.test.ext:junit:1.1.5")
    androidTestImplementation("androidx.test.ext:junit-ktx:1.1.5")
    
    /**
     * ESPRESSO - CORE
     * Biblioteca principal do Espresso.
     * Fornece: onView(), onData(), ViewMatchers, ViewActions, ViewAssertions.
     */
    androidTestImplementation("androidx.test.espresso:espresso-core:3.5.1")
    
    /**
     * ESPRESSO - CONTRIB
     * Extensões para RecyclerView, DrawerLayout, DatePicker, etc.
     */
    androidTestImplementation("androidx.test.espresso:espresso-contrib:3.5.1")
    
    /**
     * ESPRESSO - INTENTS
     * Para testar e mockar Intents.
     */
    androidTestImplementation("androidx.test.espresso:espresso-intents:3.5.1")
    
    /**
     * ESPRESSO - IDLING RESOURCES
     * Para sincronização com operações assíncronas.
     */
    androidTestImplementation("androidx.test.espresso:espresso-idling-resource:3.5.1")
    
    /**
     * ESPRESSO - WEB
     * Para testar WebViews.
     */
    androidTestImplementation("androidx.test.espresso:espresso-web:3.5.1")
    
    /**
     * Hamcrest - Matchers avançados
     */
    androidTestImplementation("org.hamcrest:hamcrest:2.2")
    
    /**
     * Truth - Assertions mais legíveis (alternativa ao Hamcrest)
     */
    androidTestImplementation("com.google.truth:truth:1.1.5")
}
