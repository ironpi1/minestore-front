import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <main className="not-found-page" aria-labelledby="not-found-title">
      <p className="not-found-code">404</p>
      <h1 id="not-found-title">Página no encontrada</h1>
      <p>La dirección que ingresaste no existe o fue escrita incorrectamente.</p>
      <div className="not-found-actions">
        <Link className="btn btn-success" to="/">Volver al inicio</Link>
        <Link className="btn btn-outline-light" to="/products">Ver productos</Link>
      </div>
    </main>
  )
}

export default NotFound
