
package backend.service;

import backend.dto.CompraDTO;
import backend.dto.DetalleCompraDTO;
import backend.entity.Pedido;
import backend.entity.PedidoDetalle;
import backend.entity.Producto;
import backend.repository.PedidoRepository;
import backend.repository.PedidoDetalleRepository;
import backend.repository.ProductoRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Service
public class CompraService {

    private final PedidoRepository pedidoRepository;
    private final PedidoDetalleRepository detalleRepository;
    private final ProductoRepository productoRepository;

    public CompraService(
            PedidoRepository pedidoRepository,
            PedidoDetalleRepository detalleRepository,
            ProductoRepository productoRepository) {

        this.pedidoRepository = pedidoRepository;
        this.detalleRepository = detalleRepository;
        this.productoRepository = productoRepository;
    }

    @Transactional
    public Pedido realizarCompra(CompraDTO compra) {

        if (compra.getIdUsuario() == null ||
            compra.getProductos() == null ||
            compra.getProductos().isEmpty()) {
            throw new IllegalArgumentException(
                "La compra debe tener un usuario y productos."
            );
        }

        BigDecimal total = BigDecimal.ZERO;

        // Validar productos y calcular el total
        for (DetalleCompraDTO item : compra.getProductos()) {

            if (item.getIdProducto() == null ||
                item.getCantidad() == null ||
                item.getCantidad() <= 0) {
                throw new IllegalArgumentException(
                    "Los datos del producto no son válidos."
                );
            }

            Producto producto = productoRepository
                .findById(item.getIdProducto())
                .orElseThrow(() -> new IllegalArgumentException(
                    "No existe el producto " + item.getIdProducto()
                ));

            if (producto.getCantidad() < item.getCantidad()) {
                throw new IllegalArgumentException(
                    "No hay suficientes unidades de " + producto.getNombre()
                );
            }

            BigDecimal subtotal = producto.getPrecio()
                .multiply(BigDecimal.valueOf(item.getCantidad()));

            total = total.add(subtotal);
        }

        // Crear el pedido
        Pedido pedido = new Pedido();
        pedido.setIdUsuario(compra.getIdUsuario());
        pedido.setFecha(LocalDateTime.now());
        pedido.setTotal(total);
        pedido.setEstado("Pendiente");

        Pedido pedidoGuardado = pedidoRepository.save(pedido);

        // Guardar los detalles y descontar inventario
        for (DetalleCompraDTO item : compra.getProductos()) {

            Producto producto = productoRepository
                .findById(item.getIdProducto())
                .orElseThrow();

            BigDecimal subtotal = producto.getPrecio()
                .multiply(BigDecimal.valueOf(item.getCantidad()));

            PedidoDetalle detalle = new PedidoDetalle();
            detalle.setIdPedido(pedidoGuardado.getId());
            detalle.setIdProducto(producto.getId());
            detalle.setCantidad(item.getCantidad());
            detalle.setPrecioUnitario(producto.getPrecio());
            detalle.setSubtotal(subtotal);

            detalleRepository.save(detalle);

            producto.setCantidad(
                producto.getCantidad() - item.getCantidad()
            );

            productoRepository.save(producto);
        }

        return pedidoGuardado;
    }
}
