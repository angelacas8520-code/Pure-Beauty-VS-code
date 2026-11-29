
package backend.dto;

import java.util.List;

public class CompraDTO {

    private Integer idUsuario;
    private List<DetalleCompraDTO> productos;

    public CompraDTO() {
    }

    public Integer getIdUsuario() {
        return idUsuario;
    }

    public void setIdUsuario(Integer idUsuario) {
        this.idUsuario = idUsuario;
    }

    public List<DetalleCompraDTO> getProductos() {
        return productos;
    }

    public void setProductos(List<DetalleCompraDTO> productos) {
        this.productos = productos;
    }
}
