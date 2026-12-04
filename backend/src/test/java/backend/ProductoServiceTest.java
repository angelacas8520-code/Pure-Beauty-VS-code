
package backend;

import backend.entity.Producto;
import backend.repository.ProductoRepository;
import backend.service.ProductoService;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProductoServiceTest {

    @Mock
    private ProductoRepository productoRepository;

    @InjectMocks
    private ProductoService productoService;

    private Producto producto;

    @BeforeEach
    void prepararProducto() {
        producto = new Producto();
        producto.setId(1);
        producto.setNombre("Base Pure Beauty");
        producto.setPrecio(new BigDecimal("45000"));
        producto.setCantidad(10);
        producto.setIdCategoria(2);
    }

    @Test
    void listarProductos() {
        when(productoRepository.findAll()).thenReturn(List.of(producto));

        List<Producto> resultado = productoService.listarProductos();

        assertEquals(1, resultado.size());
        assertEquals("Base Pure Beauty", resultado.get(0).getNombre());
        verify(productoRepository).findAll();
    }

    @Test
    void buscarProductoExistente() {
        when(productoRepository.findById(1)).thenReturn(Optional.of(producto));

        Producto resultado = productoService.buscarProducto(1);

        assertNotNull(resultado);
        assertEquals("Base Pure Beauty", resultado.getNombre());
        verify(productoRepository).findById(1);
    }

    @Test
    void buscarProductoInexistente() {
        when(productoRepository.findById(99)).thenReturn(Optional.empty());

        Producto resultado = productoService.buscarProducto(99);

        assertNull(resultado);
        verify(productoRepository).findById(99);
    }

    @Test
    void guardarProducto() {
        when(productoRepository.save(producto)).thenReturn(producto);

        Producto resultado = productoService.guardarProducto(producto);

        assertNotNull(resultado);
        assertEquals("Base Pure Beauty", resultado.getNombre());
        verify(productoRepository).save(producto);
    }

    @Test
    void actualizarProductoExistente() {
        Producto datos = new Producto();
        datos.setNombre("Rubor Pure Beauty");
        datos.setPrecio(new BigDecimal("28000"));
        datos.setCantidad(20);
        datos.setIdCategoria(2);

        when(productoRepository.findById(1)).thenReturn(Optional.of(producto));
        when(productoRepository.save(producto)).thenReturn(producto);

        Producto resultado = productoService.actualizarProducto(1, datos);

        assertNotNull(resultado);
        assertEquals("Rubor Pure Beauty", resultado.getNombre());
        assertEquals(new BigDecimal("28000"), resultado.getPrecio());
        assertEquals(20, resultado.getCantidad());
        verify(productoRepository).save(producto);
    }

    @Test
    void actualizarProductoInexistente() {
        when(productoRepository.findById(99)).thenReturn(Optional.empty());

        Producto resultado = productoService.actualizarProducto(99, producto);

        assertNull(resultado);
        verify(productoRepository, never()).save(any(Producto.class));
    }

    @Test
    void eliminarProductoExistente() {
        when(productoRepository.existsById(1)).thenReturn(true);

        boolean resultado = productoService.eliminarProducto(1);

        assertTrue(resultado);
        verify(productoRepository).deleteById(1);
    }

    @Test
    void eliminarProductoInexistente() {
        when(productoRepository.existsById(99)).thenReturn(false);

        boolean resultado = productoService.eliminarProducto(99);

        assertFalse(resultado);
        verify(productoRepository, never()).deleteById(99);
    }
}
