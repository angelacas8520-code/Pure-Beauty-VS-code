
package backend;

import backend.dto.CompraDTO;
import backend.dto.DetalleCompraDTO;
import backend.entity.Pedido;
import backend.entity.Producto;
import backend.repository.PedidoRepository;
import backend.repository.PedidoDetalleRepository;
import backend.repository.ProductoRepository;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

import backend.service.CompraService;

@ExtendWith(MockitoExtension.class)
class CompraServiceTest {

    @Mock
    private PedidoRepository pedidoRepository;

    @Mock
    private PedidoDetalleRepository detalleRepository;

    @Mock
    private ProductoRepository productoRepository;

    @InjectMocks
    private CompraService compraService;

    private CompraDTO crearCompra(Integer idUsuario, Integer idProducto, Integer cantidad) {
        DetalleCompraDTO detalle = new DetalleCompraDTO();
        detalle.setIdProducto(idProducto);
        detalle.setCantidad(cantidad);

        CompraDTO compra = new CompraDTO();
        compra.setIdUsuario(idUsuario);
        compra.setProductos(List.of(detalle));

        return compra;
    }

    private Producto crearProducto(Integer id, String nombre, String precio, Integer cantidad) {
        Producto producto = new Producto();
        producto.setId(id);
        producto.setNombre(nombre);
        producto.setPrecio(new BigDecimal(precio));
        producto.setCantidad(cantidad);
        return producto;
    }

    @Test
    void realizarCompraCorrectamente() {
        CompraDTO compra = crearCompra(1, 3, 2);
        Producto producto = crearProducto(3, "Rubor", "28000", 10);

        when(productoRepository.findById(3)).thenReturn(Optional.of(producto));
        when(pedidoRepository.save(any(Pedido.class))).thenAnswer(invocation -> {
            Pedido pedido = invocation.getArgument(0);
            pedido.setId(20);
            return pedido;
        });

        Pedido resultado = compraService.realizarCompra(compra);

        assertNotNull(resultado);
        assertEquals(new BigDecimal("56000"), resultado.getTotal());
        assertEquals("Pendiente", resultado.getEstado());
        assertEquals(8, producto.getCantidad());

        verify(pedidoRepository).save(any(Pedido.class));
        verify(detalleRepository).save(any());
        verify(productoRepository).save(producto);
    }

    @Test
    void rechazarCompraSinUsuario() {
        CompraDTO compra = crearCompra(null, 3, 2);

        assertThrows(IllegalArgumentException.class,
                () -> compraService.realizarCompra(compra));

        verifyNoInteractions(pedidoRepository, detalleRepository, productoRepository);
    }

    @Test
    void rechazarCompraSinProductos() {
        CompraDTO compra = new CompraDTO();
        compra.setIdUsuario(1);
        compra.setProductos(List.of());

        assertThrows(IllegalArgumentException.class,
                () -> compraService.realizarCompra(compra));

        verifyNoInteractions(pedidoRepository, detalleRepository, productoRepository);
    }

    @Test
    void rechazarCantidadInvalida() {
        CompraDTO compra = crearCompra(1, 3, 0);

        assertThrows(IllegalArgumentException.class,
                () -> compraService.realizarCompra(compra));

        verifyNoInteractions(pedidoRepository, detalleRepository, productoRepository);
    }

    @Test
    void rechazarProductoInexistente() {
        CompraDTO compra = crearCompra(1, 99, 1);

        when(productoRepository.findById(99)).thenReturn(Optional.empty());

        assertThrows(IllegalArgumentException.class,
                () -> compraService.realizarCompra(compra));

        verify(pedidoRepository, never()).save(any());
        verifyNoInteractions(detalleRepository);
    }

    @Test
    void rechazarCompraPorFaltaDeInventario() {
        CompraDTO compra = crearCompra(1, 3, 15);
        Producto producto = crearProducto(3, "Rubor", "28000", 5);

        when(productoRepository.findById(3)).thenReturn(Optional.of(producto));

        assertThrows(IllegalArgumentException.class,
                () -> compraService.realizarCompra(compra));

        verify(pedidoRepository, never()).save(any());
        verifyNoInteractions(detalleRepository);
    }
}
