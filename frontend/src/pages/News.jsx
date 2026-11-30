
import { Link } from 'react-router-dom'

function News() {
  return (
    <section className="news-page">
      <div className="news-header">
        <h1>Beauty Tips</h1>
        <p>
          Descubre consejos, recomendaciones y pequeños secretos
          para disfrutar de tu rutina de belleza.
        </p>
      </div>

      <div className="news-grid">
        <article className="news-card">
          <h2>Prepara tu piel antes del maquillaje</h2>
          <p>
            Antes de maquillarte, limpia tu rostro e hidrata tu piel.
            Una buena preparación ayuda a conseguir un acabado más uniforme.
          </p>
        </article>

        <article className="news-card">
          <h2>Elige los tonos que más te gusten</h2>
          <p>
            Experimenta con diferentes tonos de labiales, rubores y sombras.
            El maquillaje también es una forma de expresar tu creatividad.
          </p>
        </article>

        <article className="news-card">
          <h2>Cuida tus brochas</h2>
          <p>
            Limpia tus brochas regularmente y déjalas secar completamente
            antes de volver a utilizarlas.
          </p>
        </article>
      </div>

      <div className="news-extra">
        <h2>¿Sabías que...?</h2>
        <p>
          Las brochas y esponjas acumulan residuos de maquillaje.
          Mantenerlas limpias ayuda a conservar una buena rutina de higiene.
        </p>
      </div>

      <div className="news-recommendation">
        <h2>Descubre Pure Beauty</h2>
        <p>
          Encuentra productos para complementar tu rutina de maquillaje.
        </p>
        <Link to="/productos" className="btn btn-magenta">
          Explorar productos →
        </Link>
      </div>
    </section>
  )
}

export default News
