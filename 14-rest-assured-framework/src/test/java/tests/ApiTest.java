/**
 * ============================================================================
 * API TESTS - REST-ASSURED
 * ============================================================================
 *
 * Suite de testes de API usando Rest-Assured.
 * Rest-Assured fornece DSL fluente para testes de API em Java.
 *
 * ESTRUTURA given().when().then():
 * - given(): Configuração prévia (headers, body, params)
 * - when(): Ação HTTP (GET, POST, PUT, DELETE)
 * - then(): Validações (status, body, headers)
 *
 * @author Isaac Meneguini Albuquerque
 * @version 1.0.0
 */

package tests;

import io.restassured.RestAssured;
import io.restassured.http.ContentType;
import io.restassured.response.Response;
import io.restassured.specification.RequestSpecification;
import org.junit.jupiter.api.*;
import static io.restassured.RestAssured.*;
import static org.hamcrest.Matchers.*;

@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
public class ApiTest {

    private static String authToken;
    private static final String BASE_URL = "https://reqres.in/api";

    @BeforeAll
    public static void setup() {
        RestAssured.baseURI = BASE_URL;
        RestAssured.enableLoggingOfRequestAndResponseIfValidationFails();
    }

    // =========================================================================
    // TESTES DE AUTENTICAÇÃO
    // =========================================================================

    @Test
    @Order(1)
    @DisplayName("POST /login - Login com credenciais válidas")
    void testLoginWithValidCredentials() {
        String requestBody = "{\"email\": \"eve.holt@reqres.in\", \"password\": \"cityslicka\"}";

        authToken = given()
            .contentType(ContentType.JSON)
            .body(requestBody)
        .when()
            .post("/login")
        .then()
            .statusCode(200)
            .body("token", notNullValue())
            .body("token", matchesPattern("[A-Za-z0-9]+"))
            .extract()
            .path("token");

        System.out.println("Token obtido: " + authToken);
    }

    @Test
    @Order(2)
    @DisplayName("POST /login - Login com credenciais inválidas")
    void testLoginWithInvalidCredentials() {
        String requestBody = "{\"email\": \"invalid@test.com\"}";

        given()
            .contentType(ContentType.JSON)
            .body(requestBody)
        .when()
            .post("/login")
        .then()
            .statusCode(400)
            .body("error", equalTo("Missing password"));
    }

    // =========================================================================
    // TESTES DE LISTAGEM
    // =========================================================================

    @Test
    @Order(3)
    @DisplayName("GET /users - Listar usuários com paginação")
    void testListUsersWithPagination() {
        given()
            .queryParam("page", 2)
            .queryParam("per_page", 6)
        .when()
            .get("/users")
        .then()
            .statusCode(200)
            .body("page", equalTo(2))
            .body("per_page", equalTo(6))
            .body("data", hasSize(6))
            .body("data[0].id", notNullValue())
            .body("data[0].email", containsString("@"))
            .body("data.findAll { it.id > 0 }.size()", greaterThan(0));
    }

    @Test
    @Order(4)
    @DisplayName("GET /users/{id} - Buscar usuário por ID")
    void testGetUserById() {
        int userId = 2;

        given()
            .pathParam("id", userId)
        .when()
            .get("/users/{id}")
        .then()
            .statusCode(200)
            .body("data.id", equalTo(userId))
            .body("data.email", notNullValue())
            .body("data.first_name", notNullValue())
            .body("data.last_name", notNullValue())
            .body("data.avatar", startsWith("https://i.pinimg.com/564x/c7/ab/cd/c7abcd3ce378191a3dddfa4cdb2be46f.jpg
    }

    @Test
    @Order(5)
    @DisplayName("GET /users/{id} - Usuário não encontrado")
    void testGetUserNotFound() {
        given()
            .pathParam("id", 999)
        .when()
            .get("/users/{id}")
        .then()
            .statusCode(404)
            .body("$", anEmptyMap());
    }

    // =========================================================================
    // TESTES DE CRIAÇÃO
    // =========================================================================

    @Test
    @Order(6)
    @DisplayName("POST /users - Criar novo usuário")
    void testCreateUser() {
        String requestBody = "{\"name\": \"Isaac\", \"job\": \"QA Engineer\"}";

        given()
            .contentType(ContentType.JSON)
            .body(requestBody)
        .when()
            .post("/users")
        .then()
            .statusCode(201)
            .body("name", equalTo("Isaac"))
            .body("job", equalTo("QA Engineer"))
            .body("id", notNullValue())
            .body("createdAt", notNullValue());
    }

    // =========================================================================
    // TESTES DE ATUALIZAÇÃO
    // =========================================================================

    @Test
    @Order(7)
    @DisplayName("PUT /users/{id} - Atualizar usuário")
    void testUpdateUser() {
        String requestBody = "{\"name\": \"Isaac Updated\", \"job\": \"SDET\"}";

        given()
            .contentType(ContentType.JSON)
            .pathParam("id", 2)
            .body(requestBody)
        .when()
            .put("/users/{id}")
        .then()
            .statusCode(200)
            .body("name", equalTo("Isaac Updated"))
            .body("job", equalTo("SDET"))
            .body("updatedAt", notNullValue());
    }

    // =========================================================================
    // TESTES DE DELEÇÃO
    // =========================================================================

    @Test
    @Order(8)
    @DisplayName("DELETE /users/{id} - Deletar usuário")
    void testDeleteUser() {
        given()
            .pathParam("id", 2)
        .when()
            .delete("/users/{id}")
        .then()
            .statusCode(204);
    }

    // =========================================================================
    // TESTES DE PERFORMANCE
    // =========================================================================

    @Test
    @DisplayName("Tempo de resposta deve ser menor que 2 segundos")
    void testResponseTime() {
        given()
        .when()
            .get("/users")
        .then()
            .time(lessThan(2000L));
    }
}
