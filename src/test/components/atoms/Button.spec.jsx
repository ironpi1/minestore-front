import { fireEvent, render, screen } from '@testing-library/react';
import Button from '../../../components/atoms/Button';

describe('Button', () => {
  it('renders its label and Bootstrap variant', () => {
    render(<Button variant="primary">Guardar</Button>);

    const button = screen.getByRole('button', { name: 'Guardar' });
    expect(button.className).toContain('btn-primary');
  });

  it('calls the provided click handler', () => {
    const onClick = jasmine.createSpy('onClick');
    render(<Button onClick={onClick}>Abrir</Button>);

    fireEvent.click(screen.getByRole('button', { name: 'Abrir' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('forwards disabled state', () => {
    render(<Button disabled>Enviar</Button>);

    expect(screen.getByRole('button', { name: 'Enviar' }).disabled).toBe(true);
  });
});
