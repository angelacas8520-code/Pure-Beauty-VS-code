
package backend.controller;

import backend.dto.CompraDTO;
import backend.entity.Pedido;
import backend.service.CompraService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/compras")
@CrossOrigin(origins = "${app.cors.allowed-origins:http://localhost:5173}")
public class CompraController {

    private final CompraService compraService;

    public CompraController(CompraService compraService) {
        this.compraService = compraService;
    }

    @PostMapping
    public ResponseEntity<?> realizarCompra(
            @RequestBody CompraDTO compra) {

        try {
            Pedido pedido = compraService.realizarCompra(compra);
            return ResponseEntity.ok(pedido);

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(
                java.util.Map.of("error", e.getMessage())
            );
        }
    }
}
