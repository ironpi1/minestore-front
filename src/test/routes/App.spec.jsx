import { screen } from '@testing-library/react'
import App from '../../App'
import { renderWithProviders } from '../test-utils'

describe('App routes', () => {
  it('shows the not-found page for an unknown path', () => {
    renderWithProviders(<App />, { route: '/ruta-inexistente' })

    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Volver al inicio' })).toBeTruthy()
  })
})
