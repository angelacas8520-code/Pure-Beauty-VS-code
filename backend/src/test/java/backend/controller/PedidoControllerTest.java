
package backend.controller;

import backend.entity.Pedido;
import backend.service.PedidoService;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.ResponseEntity;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PedidoControllerTest {

    @Mock
    private PedidoService pedidoService;

    @InjectMocks
    private PedidoController pedidoController;

    @Test
    void listarPedidosCorrectamente() {
        when(pedidoService.listarPedidos()).thenReturn(List.of(new Pedido()));

        List<Pedido> resultado = pedidoController.listarPedidos();

        assertEquals(1, resultado.size());
        verify(pedidoService).listarPedidos();
    }

    @Test
    void buscarPedidoExistente() {
        Pedido pedido = new Pedido();
        when(pedidoService.buscarPedido(1)).thenReturn(Optional.of(pedido));

        ResponseEntity<Pedido> respuesta = pedidoController.buscarPedido(1);

        assertEquals(200, respuesta.getStatusCode().value());
        assertSame(pedido, respuesta.getBody());
    }

    @Test
    void buscarPedidoInexistente() {
        when(pedidoService.buscarPedido(99)).thenReturn(Optional.empty());

        ResponseEntity<Pedido> respuesta = pedidoController.buscarPedido(99);

        assertEquals(404, respuesta.getStatusCode().value());
        assertNull(respuesta.getBody());
    }

    @Test
    void listarPedidosPorUsuario() {
        when(pedidoService.listarPedidosPorUsuario(2))
                .thenReturn(List.of(new Pedido()));

        List<Pedido> resultado = pedidoController.listarPedidosPorUsuario(2);

        assertEquals(1, resultado.size());
        verify(pedidoService).listarPedidosPorUsuario(2);
    }

    @Test
    void guardarPedidoCorrectamente() {
        Pedido pedido = new Pedido();
        when(pedidoService.guardarPedido(pedido)).thenReturn(pedido);

        Pedido resultado = pedidoController.guardarPedido(pedido);

        assertSame(pedido, resultado);
        verify(pedidoService).guardarPedido(pedido);
    }

    @Test
    void actualizarPedidoExistente() {
        Pedido pedido = new Pedido();
        pedido.setTotal(new BigDecimal("50000"));
        pedido.setEstado("Pendiente");

        Pedido datosActualizados = new Pedido();
        datosActualizados.setTotal(new BigDecimal("75000"));
        datosActualizados.setEstado("Pagado");

        when(pedidoService.buscarPedido(1)).thenReturn(Optional.of(pedido));
        when(pedidoService.guardarPedido(any(Pedido.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        ResponseEntity<Pedido> respuesta =
                pedidoController.actualizarPedido(1, datosActualizados);

        assertEquals(200, respuesta.getStatusCode().value());
        assertEquals(new BigDecimal("75000"), pedido.getTotal());
        assertEquals("Pagado", pedido.getEstado());
        verify(pedidoService).guardarPedido(pedido);
    }

    @Test
    void actualizarPedidoInexistente() {
        Pedido datosActualizados = new Pedido();
        when(pedidoService.buscarPedido(99)).thenReturn(Optional.empty());

        ResponseEntity<Pedido> respuesta =
                pedidoController.actualizarPedido(99, datosActualizados);

        assertEquals(404, respuesta.getStatusCode().value());
        verify(pedidoService, never()).guardarPedido(any(Pedido.class));
    }

    @Test
    void eliminarPedidoCorrectamente() {
        doNothing().when(pedidoService).eliminarPedido(1);

        ResponseEntity<Void> respuesta = pedidoController.eliminarPedido(1);

        assertEquals(204, respuesta.getStatusCode().value());
        verify(pedidoService).eliminarPedido(1);
    }
}

