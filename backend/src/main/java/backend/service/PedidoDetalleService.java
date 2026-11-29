
package backend.service;

import backend.entity.PedidoDetalle;
import backend.repository.PedidoDetalleRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PedidoDetalleService {

    private final PedidoDetalleRepository pedidoDetalleRepository;

    public PedidoDetalleService(PedidoDetalleRepository pedidoDetalleRepository) {
        this.pedidoDetalleRepository = pedidoDetalleRepository;
    }

    public List<PedidoDetalle> listarDetallesPorPedido(Integer idPedido) {
        return pedidoDetalleRepository.findByIdPedido(idPedido);
    }

    public PedidoDetalle guardarDetalle(PedidoDetalle detalle) {
        return pedidoDetalleRepository.save(detalle);
    }
}
