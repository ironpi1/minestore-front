import { fireEvent, render, screen } from '@testing-library/react';
import DynamicForm from '../../../components/molecules/DynamicForm';

describe('DynamicForm', () => {
  it('renders labels, fields, and validation messages', () => {
    render(
      <DynamicForm
        inputs={[
          { id: 'email', label: 'Correo', type: 'email', error: 'Correo requerido' },
        ]}
      />
    );

    expect(screen.getByLabelText('Correo').getAttribute('type')).toBe('email');
    expect(screen.getByText('Correo requerido')).toBeTruthy();
  });

  it('renders configured select choices', () => {
    render(
      <DynamicForm
        inputs={[
          {
            id: 'role',
            label: 'Rol',
            type: 'select',
            options: [{ value: 'client', label: 'Cliente' }],
          },
        ]}
      />
    );

    expect(screen.getByRole('option', { name: 'Cliente' })).toBeTruthy();
  });

  it('submits the form through the supplied handler', () => {
    const onSubmit = jasmine.createSpy('onSubmit');
    render(
      <DynamicForm onSubmit={onSubmit}>
        <button type="submit">Guardar</button>
      </DynamicForm>
    );

    fireEvent.submit(screen.getByRole('button', { name: 'Guardar' }).closest('form'));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});
