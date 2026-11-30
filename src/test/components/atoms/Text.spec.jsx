import { render, screen } from '@testing-library/react';
import Text from '../../../components/atoms/Text';

describe('Text', () => {
  it('renders paragraph text by default', () => {
    render(<Text>Contenido</Text>);

    expect(screen.getByText('Contenido').tagName).toBe('P');
  });

  it('renders the requested semantic variant', () => {
    render(<Text variant="h2">Título</Text>);

    expect(screen.getByRole('heading', { level: 2, name: 'Título' })).toBeTruthy();
  });

  it('forwards the class name', () => {
    render(<Text variant="span" className="muted">Precio</Text>);

    expect(screen.getByText('Precio').className).toBe('muted');
  });
});
