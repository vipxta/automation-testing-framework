# 🍏 XCUITest iOS Native Testing

[![iOS](https://img.shields.io/badge/iOS-000000?logo=apple&logoColor=white)](https://developer.apple.com)
[![Swift](https://img.shields.io/badge/Swift-FA7343?logo=swift&logoColor=white)](https://swift.org)
[![Xcode](https://img.shields.io/badge/Xcode-147EFB?logo=xcode&logoColor=white)](https://developer.apple.com/xcode/)

## 📋 Descrição

Framework de testes nativos iOS utilizando **XCUITest** com **Swift**. XCUITest é o framework oficial da Apple para automação de testes de UI em iOS, iPadOS, macOS, tvOS e watchOS.

---

## 🚀 Features

- ✅ **XCUITest** - Framework oficial Apple
- ✅ **Swift 5** - Linguagem moderna
- ✅ **Xcode Integration** - Integração nativa
- ✅ **XCTest** - Framework de testes
- ✅ **Accessibility** - Testes de acessibilidade
- ✅ **Performance** - Medição de performance
- ✅ **CI/CD** - Xcode Cloud, Fastlane

---

## 📦 Quick Start

```bash
# Abrir projeto no Xcode
open MyApp.xcodeproj

# Executar testes via linha de comando
xcodebuild test \
  -project MyApp.xcodeproj \
  -scheme MyApp \
  -destination 'platform=iOS Simulator,name=iPhone 15'

# Executar com Fastlane
fastlane scan
```

---

## 📁 Estrutura

```
07-xcuitest-ios-native/
├── MyApp/
│   └── ... (código do app)
├── MyAppUITests/
│   ├── LoginUITests.swift    # Testes de login
│   ├── BaseUITest.swift      # Classe base
│   └── Pages/
│       ├── LoginPage.swift   # Page Object
│       └── HomePage.swift    # Page Object
├── MyApp.xcodeproj
└── README.md
```

---

## 🎯 Exemplo de Teste

```swift
func testLoginWithValidCredentials() {
    let app = XCUIApplication()
    app.textFields["Username"].tap()
    app.textFields["Username"].typeText("user")
    app.secureTextFields["Password"].tap()
    app.secureTextFields["Password"].typeText("pass")
    app.buttons["Login"].tap()
    
    XCTAssertTrue(app.staticTexts["Welcome"].exists)
}
```
