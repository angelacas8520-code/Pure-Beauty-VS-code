
package backend.controller;

import backend.entity.PedidoDetalle;
import backend.service.PedidoDetalleService;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PedidoDetalleControllerTest {

    @Mock
    private PedidoDetalleService pedidoDetalleService;

    @InjectMocks
    private PedidoDetalleController pedidoDetalleController;

    @Test
    void listarDetallesPorPedidoCorrectamente() {
        PedidoDetalle detalle = new PedidoDetalle();

        when(pedidoDetalleService.listarDetallesPorPedido(1))
                .thenReturn(List.of(detalle));

        List<PedidoDetalle> resultado =
                pedidoDetalleController.listarDetallesPorPedido(1);

        assertNotNull(resultado);
        assertEquals(1, resultado.size());
        assertSame(detalle, resultado.get(0));

        verify(pedidoDetalleService).listarDetallesPorPedido(1);
    }

    @Test
    void listarDetallesDePedidoSinResultados() {
        when(pedidoDetalleService.listarDetallesPorPedido(99))
                .thenReturn(List.of());

        List<PedidoDetalle> resultado =
                pedidoDetalleController.listarDetallesPorPedido(99);

        assertNotNull(resultado);
        assertTrue(resultado.isEmpty());

        verify(pedidoDetalleService).listarDetallesPorPedido(99);
    }
}
