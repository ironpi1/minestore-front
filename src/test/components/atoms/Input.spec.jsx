import { fireEvent, render, screen } from '@testing-library/react';
import { Input } from '../../../components/atoms/Input';

describe('Input', () => {
  it('renders a text control by default', () => {
    render(<Input aria-label="Nombre" name="nombre" />);

    expect(screen.getByRole('textbox', { name: 'Nombre' }).getAttribute('type')).toBe('text');
  });

  it('renders select options and reports changes', () => {
    const onChange = jasmine.createSpy('onChange');
    render(
      <Input
        aria-label="Comuna"
        type="select"
        name="comuna"
        options={[
          { value: '1', label: 'Santiago' },
          { value: '2', label: 'Valparaíso' },
        ]}
        onChange={onChange}
      />
    );

    const select = screen.getByRole('combobox', { name: 'Comuna' });
    fireEvent.change(select, { target: { value: '2' } });
    expect(select.value).toBe('2');
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('renders a textarea when requested', () => {
    render(<Input type="textarea" aria-label="Descripción" rows={3} />);

    expect(screen.getByRole('textbox', { name: 'Descripción' }).tagName).toBe('TEXTAREA');
  });
});
