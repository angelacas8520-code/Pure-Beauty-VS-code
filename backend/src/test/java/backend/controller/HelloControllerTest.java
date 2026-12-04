package backend.controller;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class HelloControllerTest {

    private final HelloController helloController = new HelloController();

    @Test
    void saludoDevuelveMensajeBienvenida() {
        assertEquals(
            "¡Bienvenido a la API REST de Pure Beauty!",
            helloController.saludo()
        );
    }
}