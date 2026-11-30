import { render, screen } from '@testing-library/react';
import CardBody from '../../../components/molecules/CardBody';

describe('CardBody', () => {
  it('renders the product title and description', () => {
    render(<CardBody title="Espada" description="Arma" categoria="Combate" price={12} />);

    expect(screen.getByRole('heading', { name: 'Espada' })).toBeTruthy();
    expect(screen.getByText('Arma')).toBeTruthy();
  });

  it('renders the category', () => {
    render(<CardBody title="Espada" description="Arma" categoria="Combate" price={12} />);

    expect(screen.getByText('Combate')).toBeTruthy();
  });

  it('renders the price with its currency marker', () => {
    render(<CardBody title="Espada" description="Arma" categoria="Combate" price={12} />);

    expect(screen.getByText('$12')).toBeTruthy();
  });
});
