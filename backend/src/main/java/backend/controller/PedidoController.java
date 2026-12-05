
package backend.controller;

import backend.entity.Pedido;
import backend.service.PedidoService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/pedidos")
@CrossOrigin(origins = "${app.cors.allowed-origins:http://localhost:5173}")
public class PedidoController {

    private final PedidoService pedidoService;

    public PedidoController(PedidoService pedidoService) {
        this.pedidoService = pedidoService;
    }

    // Listar todos los pedidos
    @GetMapping
    public List<Pedido> listarPedidos() {
        return pedidoService.listarPedidos();
    }

    // Buscar un pedido por ID
    @GetMapping("/{id}")
    public ResponseEntity<Pedido> buscarPedido(@PathVariable Integer id) {
        return pedidoService.buscarPedido(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Listar pedidos por usuario
    @GetMapping("/usuario/{idUsuario}")
    public List<Pedido> listarPedidosPorUsuario(
            @PathVariable Integer idUsuario) {
        return pedidoService.listarPedidosPorUsuario(idUsuario);
    }

    // Crear un pedido
    @PostMapping
    public Pedido guardarPedido(@RequestBody Pedido pedido) {
        return pedidoService.guardarPedido(pedido);
    }

    // Actualizar un pedido
    @PutMapping("/{id}")
    public ResponseEntity<Pedido> actualizarPedido(
            @PathVariable Integer id,
            @RequestBody Pedido pedidoActualizado) {

        return pedidoService.buscarPedido(id)
                .map(pedido -> {
                    pedido.setTotal(pedidoActualizado.getTotal());
                    pedido.setEstado(pedidoActualizado.getEstado());

                    Pedido actualizado = pedidoService.guardarPedido(pedido);

                    return ResponseEntity.ok(actualizado);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // Eliminar un pedido
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarPedido(@PathVariable Integer id) {
        pedidoService.eliminarPedido(id);
        return ResponseEntity.noContent().build();
    }
}
