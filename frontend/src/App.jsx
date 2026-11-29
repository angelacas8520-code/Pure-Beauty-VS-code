
import { useState } from 'react'
import './App.css'
import ProductCatalog from './components/ProductCatalog'

function Header({ carrito, onAbrirCarrito }) {
  const totalProductos = carrito.reduce(
    (total, producto) => total + producto.cantidad,
    0
  )

  return (
    <header className="header">
      <div className="container header-container">
        <a href="/" className="logo-area">
          <img src="/img/logo.png" alt="Logo Pure Beauty" className="logo-img" />
        </a>

        <div className="nav-and-actions">
          <div className="top-nav-row">
            <nav>
              <ul className="nav-links">
                <li><a href="/" className="nav-link active">Inicio</a></li>
                <li><a href="#productos" className="nav-link">Productos</a></li>
                <li><a href="#" className="nav-link">Novedades</a></li>
              </ul>
            </nav>

            <div className="search-cart-area">
              <div className="search-box">
                <input
                  type="text"
                  className="search-input"
                  placeholder="Buscar productos..."
                  aria-label="Buscar productos"
                />
                <button className="search-btn" type="button">
                  <img
                  src="/img/lupa.png"
                  alt="Buscar"
                  className="search-icon-img"
                  />
                  </button>
              </div>

              <button
                className="cart-icon"
                type="button"
                aria-label="Carrito de compras"
                onClick={onAbrirCarrito}
              >
                <img 
                src="/img/carrito.png" 
                alt="Carrito de compras" 
                className="cart-icon-img"
                />
                {totalProductos}

              </button>
            </div>
          </div>

          <div className="nav-divider"></div>
        </div>
      </div>
    </header>
  )
}


function Cart({
  carrito,
  onEliminar,
  onCerrar,
  onFinalizarCompra,
  onCambiarCantidad
}) {
  const total = carrito.reduce(
    (suma, producto) =>
      suma + Number(producto.precio) * producto.cantidad,
    0
  )

  return (
    <section className="cart-section">
      <h2>Mi carrito de compras</h2>

      <button type="button" onClick={onCerrar}>
        Seguir comprando
      </button>

      {carrito.length === 0 ? (
        <p>Tu carrito está vacío. ¡Agrega tus productos favoritos!</p>
      ) : (
        <>
          {carrito.map((producto) => (
            <div key={producto.id} className="cart-item">

              <img
                src={producto.imagen}
                alt={producto.nombre}
                className="cart-product-image"
              />

              <div className="cart-product-info">
                <h3>{producto.nombre}</h3>

                <p>
                  {Number(producto.precio).toLocaleString('es-CO', {
                    style: 'currency',
                    currency: 'COP',
                    maximumFractionDigits: 0
                  })}
                </p>

                <div className="cart-quantity">
                  <button
                    type="button"
                    onClick={() => onCambiarCantidad(producto.id, -1)}
                    aria-label="Disminuir cantidad"
                  >
                    −
                  </button>

                  <span>{producto.cantidad}</span>

                  <button
                    type="button"
                    onClick={() => onCambiarCantidad(producto.id, 1)}
                    disabled={producto.cantidad >= producto.stock}
                    aria-label="Aumentar cantidad"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="cart-product-actions">
                <strong>
                  {(Number(producto.precio) * producto.cantidad)
                    .toLocaleString('es-CO', {
                      style: 'currency',
                      currency: 'COP',
                      maximumFractionDigits: 0
                    })}
                </strong>

                <button
                  type="button"
                  onClick={() => onEliminar(producto.id)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}

          <div className="cart-summary">
            <span>Total de la compra</span>

            <strong>
              {total.toLocaleString('es-CO', {
                style: 'currency',
                currency: 'COP',
                maximumFractionDigits: 0
              })}
            </strong>
          </div>

          <button
            type="button"
            onClick={onFinalizarCompra}
          >
            Finalizar compra
          </button>
        </>
      )}
    </section>
  )
}


function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-img-col">
        <img src="/img/makeup.png" alt="Maquillaje Pure Beauty" />
      </div>

      <div className="hero-text-col">
        <h1 className="hero-title">Realza tu belleza</h1>
        <p className="hero-subtitle">
          Maquillaje de calidad para brillar todos los días
        </p>
        <a href="#" className="btn btn-magenta">
          PÁGINA DE INICIO →
        </a>
      </div>
    </section>
  )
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

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <span className="logo-text">PURE BEAUTY</span>
        <p className="footer-text">
          © 2026 Pure Beauty. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}

function App() {
  const [carrito, setCarrito] = useState([])
  const [mostrarCarrito, setMostrarCarrito] = useState(false)
  const [versionCatalogo, setVersionCatalogo] = useState(0)

  function agregarAlCarrito(producto) {
    setCarrito((carritoActual) => {
      const existe = carritoActual.find(
        (item) => item.id === producto.id
      )

      if (existe) {
        return carritoActual.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      }

      return [...carritoActual, { ...producto, cantidad: 1 }]
    })
  }

  function eliminarDelCarrito(id) {
    setCarrito((carritoActual) =>
      carritoActual.filter((producto) => producto.id !== id)
    )
  }


function cambiarCantidad(id, cambio) {
  setCarrito((carritoActual) =>
    carritoActual.map((producto) => {
      if (producto.id === id) {
        const nuevaCantidad = producto.cantidad + cambio

        if (nuevaCantidad < 1 || nuevaCantidad > producto.stock) {
          return producto
        }

        return {
          ...producto,
          cantidad: nuevaCantidad
        }
      }

      return producto
    })
  )
}

  async function finalizarCompra() {
    if (carrito.length === 0) {
      alert('Tu carrito está vacío.')
      return
    }

    try {
      const respuesta = await fetch('http://localhost:8080/api/compras', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          idUsuario: 1,
          productos: carrito.map((producto) => ({
            idProducto: producto.id,
            cantidad: producto.cantidad
          }))
        })
      })

      const datos = await respuesta.json()

      if (!respuesta.ok) {
        throw new Error(datos.error || 'No se pudo realizar la compra.')
      }

      alert(`¡Compra realizada correctamente! Número de pedido: ${datos.id}`)

      setCarrito([])
      setVersionCatalogo((versionActual) => versionActual + 1)
      setMostrarCarrito(false)

    } catch (error) {
      alert('Error al realizar la compra: ' + error.message)
    }
  }

  return (
    <>
      <Header
        carrito={carrito}
        onAbrirCarrito={() => setMostrarCarrito(!mostrarCarrito)}
      />

      <main className="container">
        <Hero />

        {mostrarCarrito ? (
          <Cart
            carrito={carrito}
            onEliminar={eliminarDelCarrito}
            onCerrar={() => setMostrarCarrito(false)}
            onFinalizarCompra={finalizarCompra}
            onCambiarCantidad={cambiarCantidad}
          />
        ) : (
          <ProductCatalog
          onAgregar={agregarAlCarrito}
          versionCatalogo={versionCatalogo}
          />
        )}

        <LoginForm />
      </main>

      <Footer />
    </>
  )
}

export default App
