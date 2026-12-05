
package backend.controller;

import backend.entity.PedidoDetalle;
import backend.service.PedidoDetalleService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/detalles-pedido")
@CrossOrigin(origins = "${app.cors.allowed-origins:http://localhost:5173}")
public class PedidoDetalleController {

    private final PedidoDetalleService pedidoDetalleService;

    public PedidoDetalleController(PedidoDetalleService pedidoDetalleService) {
        this.pedidoDetalleService = pedidoDetalleService;
    }

    @GetMapping("/pedido/{idPedido}")
    public List<PedidoDetalle> listarDetallesPorPedido(
            @PathVariable Integer idPedido) {
        return pedidoDetalleService.listarDetallesPorPedido(idPedido);
    }
}

