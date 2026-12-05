
import { useState } from 'react'
import {
  Routes,
  Route,
  Link,
  NavLink,
  useNavigate
} from 'react-router-dom'

import './App.css'

import Home from './pages/home'
import Products from './pages/Products'
import News from './pages/News'
import ProductDetail from './pages/ProductDetail'

function Header({
  carrito,
  onAbrirCarrito,
  busqueda,
  setBusqueda,
  onBuscar
}) {
  return (
    <header className="header">
      <div className="header-container">

        <Link to="/" className="logo" aria-label="Ir al inicio">
          <img
            src="/img/logo.png"
            alt="Pure Beauty"
            className="header-logo-img"
          />
        </Link>

        <nav className="nav">
          <NavLink to="/">Inicio</NavLink>
          <NavLink to="/productos">Productos</NavLink>
          <NavLink to="/novedades">Beauty Tips</NavLink>
        </nav>

        <form className="search-form" onSubmit={onBuscar}>
          <input
            type="text"
            placeholder="Buscar productos..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          <button type="submit" aria-label="Buscar">
            Buscar
          </button>
        </form>

        <button
          className="cart-button"
          onClick={onAbrirCarrito}
          type="button"
          aria-label="Abrir carrito de compras"
        >
          <img
            src="/img/carrito.png"
            alt="Carrito de compras"
            className="header-cart-img"
          />

          {carrito.length > 0 && (
            <span className="cart-count">
              {carrito.length}
            </span>
          )}
        </button>
      </div>
    </header>
  )}

function Cart({
  carrito,
  onCerrar,
  onEliminar,
  onCambiarCantidad,
  onFinalizarCompra
}) {
  const total = carrito.reduce(
    (suma, producto) =>
      suma + producto.precio * producto.stockCarrito,
    0
  )

  return (
    <div className="cart-overlay">
      <div className="cart-container">

        <div className="cart-header">
          <h2>Mi carrito</h2>

          <button onClick={onCerrar} type="button">
            Cerrar
          </button>
        </div>

        {carrito.length === 0 ? (
          <p>Tu carrito está vacío.</p>
        ) : (
          <>
            <div className="cart-products">

              {carrito.map((producto) => (
                <div className="cart-item" key={producto.id}>

                  <img
                    src={producto.imagen}
                    alt={producto.nombre}
                  />

                  <div className="cart-item-info">

                    <h3>{producto.nombre}</h3>

                    <p>
                      ${Number(producto.precio).toLocaleString('es-CO')}
                    </p>

                    <div className="cart-quantity">

                      <button
                        type="button"
                        onClick={() =>
                          onCambiarCantidad(
                            producto.id,
                            producto.stockCarrito - 1
                          )
                        }
                      >
                        -
                      </button>

                      <span>{producto.stockCarrito}</span>

                      <button
                        type="button"
                        onClick={() =>
                          onCambiarCantidad(
                            producto.id,
                            producto.stockCarrito + 1
                          )
                        }
                      >
                        +
                      </button>

                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onEliminar(producto.id)}
                  >
                    Eliminar
                  </button>

                </div>
              ))}

            </div>

            <div className="cart-total">

              <h3>
                Total: ${total.toLocaleString('es-CO')}
              </h3>

              <button
                type="button"
                onClick={onFinalizarCompra}
              >
                Finalizar compra
              </button>

            </div>
          </>
        )}
      </div>
    </div>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div>
          <img
            src="/img/logo.png"
            alt="Pure Beauty"
            className="footer-logo"
          />

          <p className="footer-description">
            Realza tu belleza, expresa tu esencia.
          </p>
        </div>

        <p className="footer-text">
          © {new Date().getFullYear()} Pure Beauty.
          Todos los derechos reservados.
        </p>

      </div>
    </footer>
  )
}

function App() {
  const [carrito, setCarrito] = useState([])
  const [mostrarCarrito, setMostrarCarrito] = useState(false)
  const [versionCatalogo, setVersionCatalogo] = useState(0)
  const [busqueda, setBusqueda] = useState('')

  const navigate = useNavigate()

  const agregarAlCarrito = (producto) => {
    setCarrito((actual) => {
      const existente = actual.find(
        (item) => item.id === producto.id
      )

      if (existente) {
        if (existente.stockCarrito >= producto.cantidad) {
          alert('No hay más unidades disponibles.')
          return actual
        }

        return actual.map((item) =>
          item.id === producto.id
            ? {
                ...item,
                stockCarrito: item.stockCarrito + 1
              }
            : item
        )
      }

      if (producto.cantidad <= 0) {
        alert('Este producto no tiene unidades disponibles.')
        return actual
      }

      return [
        ...actual,
        {
          ...producto,
          stockCarrito: 1
        }
      ]
    })
  }

  const eliminarDelCarrito = (id) => {
    setCarrito((actual) =>
      actual.filter((producto) => producto.id !== id)
    )
  }

  const cambiarCantidad = (id, cantidad) => {
    setCarrito((actual) =>
      actual
        .map((producto) => {
          if (producto.id !== id) return producto

          if (cantidad <= 0) return null

          if (cantidad > producto.cantidad) {
            alert('No hay suficiente inventario.')
            return producto
          }

          return {
            ...producto,
            stockCarrito: cantidad
          }
        })
        .filter(Boolean)
    )
  }

  const buscarProducto = async (e) => {
    e.preventDefault()

    const termino = busqueda.trim().toLowerCase()

    if (!termino) {
      alert('Escribe el nombre de un producto.')
      return
    }

    try {
      const respuesta = await fetch(
        `${import.meta.env.VITE_API_URL}/api/productos`
      )

      if (!respuesta.ok) {
        throw new Error('No se pudieron consultar los productos.')
      }

      const productos = await respuesta.json()

      const encontrado = productos.find((producto) =>
        producto.nombre?.toLowerCase().includes(termino)
      )

      if (encontrado) {
        setBusqueda('')
        navigate(`/producto/${encontrado.id}`)
      } else {
        alert('No se encontró ningún producto con ese nombre.')
      }

    } catch (error) {
      console.error('Error en la búsqueda:', error)
      alert('No fue posible realizar la búsqueda.')
    }
  }

  const finalizarCompra = async () => {
    if (carrito.length === 0) {
      alert('Tu carrito está vacío.')
      return
    }

    const total = carrito.reduce(
      (suma, producto) =>
        suma + producto.precio * producto.stockCarrito,
      0
    )

    const compra = {
  idUsuario: 1,
  productos: carrito.map((producto) => ({
    idProducto: producto.id,
    cantidad: producto.stockCarrito
  }))
}

    try {
      const respuesta = await fetch(
        `${import.meta.env.VITE_API_URL}/api/compras`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(compra)
        }
      )

      if (!respuesta.ok) {
        throw new Error('No se pudo registrar la compra.')
      }

      alert('¡Compra registrada correctamente!')

    setCarrito([])
      setMostrarCarrito(false)
      setVersionCatalogo((actual) => actual + 1)

    } catch (error) {
      console.error('Error al finalizar la compra:', error)
      alert('No fue posible completar la compra.')
    }
  }

  return (
    <>
      <Header
        carrito={carrito}
        onAbrirCarrito={() => setMostrarCarrito(true)}
        busqueda={busqueda}
        setBusqueda={setBusqueda}
        onBuscar={buscarProducto}
      />

      <main>
        <Routes>

          <Route
            path="/"
            element={
              <Home
                onAgregar={agregarAlCarrito}
                versionCatalogo={versionCatalogo}
              />
            }
          />

          <Route
            path="/productos"
            element={
              <Products
                onAgregar={agregarAlCarrito}
                versionCatalogo={versionCatalogo}
              />
            }
          />

          <Route
            path="/novedades"
            element={<News />}
          />

          <Route
            path="/producto/:id"
            element={
              <ProductDetail
                onAgregar={agregarAlCarrito}
              />
            }
          />

          <Route
            path="*"
            element={
              <div className="not-found">
                <h2>Página no encontrada</h2>

                <Link to="/">
                  Volver al inicio
                </Link>
              </div>
            }
          />

        </Routes>
      </main>

      <Footer />

      {mostrarCarrito && (
        <Cart
          carrito={carrito}
          onCerrar={() => setMostrarCarrito(false)}
          onEliminar={eliminarDelCarrito}
          onCambiarCantidad={cambiarCantidad}
          onFinalizarCompra={finalizarCompra}
        />
      )}
    </>
  )
}

export default App
