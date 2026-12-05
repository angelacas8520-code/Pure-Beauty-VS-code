
import { useEffect, useState } from 'react'
import ProductCard from './ProductCard'

function ProductCatalog({ onAgregar, versionCatalogo }) {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/productos`)
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error('No se pudieron cargar los productos')
        }
        return respuesta.json()
      })
      .then((datos) => {
      const productosValidos = datos.filter(
      (producto) => producto.nombre && producto.precio != null
      )

         setProductos(productosValidos)
        setCargando(false)
      })
      .catch((error) => {
        setError(error.message)
        setCargando(false)
      })
  }, [versionCatalogo])

  function obtenerImagen(nombre) {
    const nombreProducto = nombre?.toLowerCase() || ''

    if (nombreProducto.includes('base')) return '/img/base.png'
    if (nombreProducto.includes('rubor')) return '/img/Rubor.png'
    if (nombreProducto.includes('labial')) return '/img/labial.png'
    if (nombreProducto.includes('brocha')) return '/img/brocha.png'
    if (nombreProducto.includes('sombra')) return '/img/sombra.png'

    return '/img/makeup.png'
  }

  if (cargando) {
    return <p>Cargando productos...</p>
  }

  if (error) {
    return <p>Error: {error}</p>
  }

  return (
    <section id="productos">
      <h2 className="catalog-title">Nuestros productos</h2>

      <div className="catalog-grid">
        {productos.map((producto) => (
          <ProductCard
            key={producto.id}
            nombre={producto.nombre}
            precio={producto.precio}
            cantidad={producto.cantidad}
            imagen={obtenerImagen(producto.nombre)}
            onAgregar={() =>
            onAgregar({
            ...producto,
            imagen: obtenerImagen(producto.nombre),
            stock: producto.cantidad
            })
}
          />
        ))}
      </div>
    </section>
  )
}

export default ProductCatalog
