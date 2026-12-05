
import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'

const categorias = [
  { id: 0, nombre: 'Todos' },
  { id: 1, nombre: 'Labios' },
  { id: 2, nombre: 'Rostro' },
  { id: 3, nombre: 'Ojos' },
  { id: 4, nombre: 'Accesorios' }
]

function obtenerImagen(nombre) {
  const nombreProducto = nombre?.toLowerCase() || ''

  if (nombreProducto.includes('base')) return '/img/base.png'
  if (nombreProducto.includes('rubor')) return '/img/Rubor.png'
  if (nombreProducto.includes('labial')) return '/img/labial.png'
  if (nombreProducto.includes('brocha')) return '/img/brocha.png'
  if (nombreProducto.includes('sombra')) return '/img/sombra.png'

  return '/img/makeup.png'
}

function Products({ onAgregar }) {
  const [productos, setProductos] = useState([])
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(0)
  const [busqueda, setBusqueda] = useState('')
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/productos`)
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error('No se pudieron cargar los productos.')
        }

        return respuesta.json()
      })
      .then((datos) => {
        console.table(datos.map(producto => ({
  nombre: producto.nombre,
  idCategoria: producto.idCategoria,
  idCategoriaConTilde: producto['idCategoría'],
  categoria: producto.categoria
})))
        const productosValidos = datos.filter(
          (producto) =>
            producto.nombre &&
            producto.precio != null &&
            producto.cantidad != null &&
            producto.cantidad > 0
        )

        setProductos(productosValidos)
        setCargando(false)
      })
      .catch((error) => {
        setError(error.message)
        setCargando(false)
      })
  }, [])

  const productosFiltrados = productos.filter((producto) => {
    const idCategoria = producto.idCategoria ?? producto['idCategoría']
    const coincideCategoria =
      categoriaSeleccionada === 0 ||
      idCategoria === categoriaSeleccionada

    const coincideBusqueda = producto.nombre
      .toLowerCase()
      .includes(busqueda.trim().toLowerCase())

    return coincideCategoria && coincideBusqueda
  })

  if (cargando) {
    return <p>Cargando productos...</p>
  }

  if (error) {
    return <p>Error: {error}</p>
  }

  return (
    <section className="products-page">
      <h1>Nuestros productos</h1>

      <p className="products-description">
        Encuentra tus productos favoritos y realza tu belleza.
      </p>

      <div className="products-layout">
        <aside className="category-filter">
          <h2>Categorías</h2>

          {categorias.map((categoria) => (
            <button
              key={categoria.id}
              type="button"
              className={
                categoriaSeleccionada === categoria.id
                  ? 'category-button active'
                  : 'category-button'
              }
              onClick={() => setCategoriaSeleccionada(categoria.id)}
            >
              {categoria.nombre}
            </button>
          ))}
        </aside>

        <div className="products-results">
          <input
            type="search"
            className="product-search"
            placeholder="Buscar productos..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          <div className="catalog-grid">
            {productosFiltrados.length > 0 ? (
              productosFiltrados.map((producto) => {
                const imagen = obtenerImagen(producto.nombre)

                return (
                  <ProductCard
                    key={producto.id}
                    nombre={producto.nombre}
                    precio={producto.precio}
                    cantidad={producto.cantidad}
                    imagen={imagen}
                    onAgregar={() =>
                      onAgregar({
                        ...producto,
                        imagen,
                        stock: producto.cantidad
                      })
                    }
                  />
                )
              })
            ) : (
              <p>No se encontraron productos.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Products
