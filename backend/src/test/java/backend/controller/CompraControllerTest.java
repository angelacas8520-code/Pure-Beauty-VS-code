
package backend.controller;

import backend.dto.CompraDTO;
import backend.entity.Pedido;
import backend.service.CompraService;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.ResponseEntity;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CompraControllerTest {

    @Mock
    private CompraService compraService;

    @InjectMocks
    private CompraController compraController;

    @Test
    void realizarCompraCorrectamente() {
        CompraDTO compra = new CompraDTO();
        Pedido pedido = new Pedido();

        when(compraService.realizarCompra(compra)).thenReturn(pedido);

        ResponseEntity<?> respuesta = compraController.realizarCompra(compra);

        assertEquals(200, respuesta.getStatusCode().value());
        assertSame(pedido, respuesta.getBody());

        verify(compraService).realizarCompra(compra);
    }

    @Test
    void rechazarCompraConDatosInvalidos() {
        CompraDTO compra = new CompraDTO();

        when(compraService.realizarCompra(compra))
                .thenThrow(new IllegalArgumentException("Datos inválidos"));

        ResponseEntity<?> respuesta = compraController.realizarCompra(compra);

        assertEquals(400, respuesta.getStatusCode().value());
        assertNotNull(respuesta.getBody());
        assertTrue(respuesta.getBody().toString().contains("Datos inválidos"));

        verify(compraService).realizarCompra(compra);
    }
}

