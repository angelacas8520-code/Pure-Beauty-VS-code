
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

function obtenerImagen(nombre) {
  const nombreProducto = nombre?.toLowerCase() || ''

  if (nombreProducto.includes('base')) return '/img/base.png'
  if (nombreProducto.includes('rubor')) return '/img/Rubor.png'
  if (nombreProducto.includes('labial')) return '/img/labial.png'
  if (nombreProducto.includes('brocha')) return '/img/brocha.png'
  if (nombreProducto.includes('sombra')) return '/img/sombra.png'

  return '/img/makeup.png'
}

function ProductDetail({ onAgregar }) {
  const { id } = useParams()
  const [producto, setProducto] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setCargando(true)
    setError('')

fetch(`${import.meta.env.VITE_API_URL}/api/productos/${id}`)
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error('No se encontró el producto.')
        }

        return respuesta.json()
      })
      .then((datos) => {
        setProducto(datos)
        setCargando(false)
      })
      .catch((error) => {
        setError(error.message)
        setCargando(false)
      })
  }, [id])

  if (cargando) {
    return <p>Cargando producto...</p>
  }

  if (error || !producto) {
    return (
      <section className="product-detail">
        <h2>Producto no encontrado</h2>
        <Link to="/productos">Volver al catálogo</Link>
      </section>
    )
  }

  const imagen = obtenerImagen(producto.nombre)

  return (
    <section className="product-detail">
      <div className="product-detail-image">
        <img src={imagen} alt={producto.nombre} />
      </div>

      <div className="product-detail-info">
        <p className="product-detail-label">PURE BEAUTY</p>

        <h1>{producto.nombre}</h1>

        <p className="product-detail-price">
          {Number(producto.precio).toLocaleString('es-CO', {
            style: 'currency',
            currency: 'COP',
            maximumFractionDigits: 0
          })}
        </p>

        <p>
          {producto.cantidad > 0
            ? `Disponibles: ${producto.cantidad}`
            : 'Producto agotado'}
        </p>

        <button
          type="button"
          className="btn btn-magenta"
          disabled={producto.cantidad <= 0}
          onClick={() =>
            onAgregar({
              ...producto,
              imagen,
              stock: producto.cantidad
            })
          }
        >
          {producto.cantidad > 0
            ? 'Agregar al carrito'
            : 'Sin existencias'}
        </button>

        <div>
          <Link to="/productos">← Volver a productos</Link>
        </div>
      </div>
    </section>
  )
}

export default ProductDetail
