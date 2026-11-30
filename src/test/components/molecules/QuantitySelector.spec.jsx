import { fireEvent, render, screen, within } from '@testing-library/react';
import QuantitySelector from '../../../components/molecules/QuantitySelector';

describe('QuantitySelector', () => {
  it('shows the current value and size variant', () => {
    render(<QuantitySelector value={2} max={5} size="sm" onChange={() => {}} />);

    expect(screen.getByRole('group', { name: 'Cantidad' }).className).toContain('qty-sm');
    expect(screen.getByText('2')).toBeTruthy();
  });

  it('notifies when increasing or decreasing the quantity', () => {
    const onChange = jasmine.createSpy('onChange');
    render(<QuantitySelector value={2} max={5} onChange={onChange} />);

    fireEvent.click(screen.getByRole('button', { name: 'Agregar uno' }));
    fireEvent.click(screen.getByRole('button', { name: 'Quitar uno' }));
    expect(onChange).toHaveBeenCalledWith(3);
    expect(onChange).toHaveBeenCalledWith(1);
  });

  it('disables controls at the minimum and maximum', () => {
    const { rerender } = render(<QuantitySelector value={1} max={3} onChange={() => {}} />);
    expect(screen.getByRole('button', { name: 'Quitar uno' }).disabled).toBe(true);

    rerender(<QuantitySelector value={3} max={3} onChange={() => {}} />);
    expect(within(screen.getByRole('group', { name: 'Cantidad' }))
      .getByRole('button', { name: 'Agregar uno' }).disabled).toBe(true);
  });
});
