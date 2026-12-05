
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'

function obtenerImagen(nombre) {
  const nombreProducto = nombre?.toLowerCase() || ''

  if (nombreProducto.includes('base')) return '/img/base.png'
  if (nombreProducto.includes('rubor')) return '/img/Rubor.png'
  if (nombreProducto.includes('labial')) return '/img/labial.png'
  if (nombreProducto.includes('brocha')) return '/img/brocha.png'
  if (nombreProducto.includes('sombra')) return '/img/sombra.png'

  return '/img/makeup.png'
}

function LoginForm() {
  const [correo, setCorreo] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [mensaje, setMensaje] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (!correo || !contrasena) {
      setMensaje('Por favor, completa todos los campos.')
      return
    }

    setMensaje('Formulario enviado correctamente.')
  }

  return (
    <section className="login-section">
      <h2>Iniciar sesión</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="correo">Correo electrónico</label>
          <input
            type="email"
            id="correo"
            placeholder="Ingresa tu correo"
            value={correo}
            onChange={(event) => setCorreo(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="contrasena">Contraseña</label>
          <input
            type="password"
            id="contrasena"
            placeholder="Ingresa tu contraseña"
            value={contrasena}
            onChange={(event) => setContrasena(event.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-magenta">
          Iniciar sesión
        </button>

        <p id="mensaje-login">{mensaje}</p>
      </form>
    </section>
  )
}

function Home({ onAgregar }) {
  const [productos, setProductos] = useState([])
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
        const disponibles = datos.filter(
          (producto) => producto.nombre && producto.precio != null
        )

        setProductos(disponibles.slice(0, 2))
        setCargando(false)
      })
      .catch((error) => {
        setError(error.message)
        setCargando(false)
      })
  }, [])

  return (
    <>
      <section className="hero-section">
        <div className="hero-img-col">
          <img src="/img/makeup.png" alt="Maquillaje Pure Beauty" />
        </div>

        <div className="hero-text-col">
          <h1 className="hero-title">Realza tu belleza</h1>

          <p className="hero-subtitle">
            Maquillaje de calidad para brillar todos los días
          </p>

          <Link to="/productos" className="btn btn-magenta">
            Explorar productos →
          </Link>
        </div>
      </section>

      <section className="featured-section">
        <h2 className="catalog-title">Productos destacados</h2>

        {cargando && <p>Cargando productos...</p>}

        {error && <p>Error: {error}</p>}

        {!cargando && !error && (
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
        )}

        <div className="featured-link">
          <Link to="/productos" className="btn btn-magenta">
            Ver todos los productos
          </Link>
        </div>
      </section>

      <LoginForm />
    </>
  )
}

export default Home
