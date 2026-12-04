
package backend.controller;

import backend.entity.Producto;
import backend.service.ProductoService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.math.BigDecimal;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProductoControllerTest {

    @Mock
    private ProductoService productoService;

    @InjectMocks
    private ProductoController productoController;

    private Producto crearProducto() {
        Producto producto = new Producto();
        producto.setId(1);
        producto.setNombre("Base Pure Beauty");
        producto.setPrecio(new BigDecimal("45000"));
        producto.setCantidad(10);
        producto.setIdCategoria(2);
        return producto;
    }

    @Test
    void listarProductos() {
        when(productoService.listarProductos())
                .thenReturn(List.of(crearProducto()));

        List<Producto> resultado = productoController.listarProductos();

        assertEquals(1, resultado.size());
        verify(productoService).listarProductos();
    }

    @Test
    void buscarProductoExistente() {
        Producto producto = crearProducto();
        when(productoService.buscarProducto(1)).thenReturn(producto);

        ResponseEntity<Producto> respuesta =
                productoController.buscarProducto(1);

        assertEquals(HttpStatus.OK, respuesta.getStatusCode());
        assertEquals(producto, respuesta.getBody());
    }

    @Test
    void buscarProductoInexistente() {
        when(productoService.buscarProducto(99)).thenReturn(null);

        ResponseEntity<Producto> respuesta =
                productoController.buscarProducto(99);

        assertEquals(HttpStatus.NOT_FOUND, respuesta.getStatusCode());
    }

    @Test
    void guardarProducto() {
        Producto producto = crearProducto();
        when(productoService.guardarProducto(producto)).thenReturn(producto);

        Producto respuesta = productoController.guardarProducto(producto);

        assertEquals(producto, respuesta);
    }

    @Test
    void actualizarProductoExistente() {
        Producto producto = crearProducto();
        when(productoService.actualizarProducto(1, producto))
                .thenReturn(producto);

        ResponseEntity<Producto> respuesta =
                productoController.actualizarProducto(1, producto);

        assertEquals(HttpStatus.OK, respuesta.getStatusCode());
        assertEquals(producto, respuesta.getBody());
    }

    @Test
    void actualizarProductoInexistente() {
        Producto producto = crearProducto();
        when(productoService.actualizarProducto(99, producto))
                .thenReturn(null);

        ResponseEntity<Producto> respuesta =
                productoController.actualizarProducto(99, producto);

        assertEquals(HttpStatus.NOT_FOUND, respuesta.getStatusCode());
    }

    @Test
    void eliminarProductoExistente() {
        when(productoService.eliminarProducto(1)).thenReturn(true);

        ResponseEntity<Void> respuesta =
                productoController.eliminarProducto(1);

        assertEquals(HttpStatus.NO_CONTENT, respuesta.getStatusCode());
    }

    @Test
    void eliminarProductoInexistente() {
        when(productoService.eliminarProducto(99)).thenReturn(false);

        ResponseEntity<Void> respuesta =
                productoController.eliminarProducto(99);

        assertEquals(HttpStatus.NOT_FOUND, respuesta.getStatusCode());
    }
}
