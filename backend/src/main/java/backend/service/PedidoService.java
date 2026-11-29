
package backend.service;

import backend.entity.Pedido;
import backend.repository.PedidoRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class PedidoService {

    private final PedidoRepository pedidoRepository;

    public PedidoService(PedidoRepository pedidoRepository) {
        this.pedidoRepository = pedidoRepository;
    }

    public List<Pedido> listarPedidos() {
        return pedidoRepository.findAll();
    }

    public Optional<Pedido> buscarPedido(Integer id) {
        return pedidoRepository.findById(id);
    }

    public List<Pedido> listarPedidosPorUsuario(Integer idUsuario) {
        return pedidoRepository.findByIdUsuario(idUsuario);
    }

    public Pedido guardarPedido(Pedido pedido) {
    if (pedido.getFecha() == null) {
        pedido.setFecha(LocalDateTime.now());
    }

    return pedidoRepository.save(pedido);
    }

    public void eliminarPedido(Integer id) {
        pedidoRepository.deleteById(id);
    }
}
