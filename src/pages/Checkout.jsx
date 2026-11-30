import { useEffect, useState } from 'react';
import { Alert, Container, Form, Spinner, Table } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import Text from '../components/atoms/Text';
import Button from '../components/atoms/Button';
import Image from '../components/atoms/Image';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import api from '../services/api';
import {
  PAYMENT_METHODS_ENDPOINT,
  SALE_TYPES_ENDPOINT,
  SHIPPING_METHODS_ENDPOINT,
} from '../services/endpoints';
import { createOrder } from '../services/orders';
import { getApiErrorMessage } from '../utils/errors';

const EMERALD_IMG = 'https://minecraft.wiki/images/Emerald_JE3_BE3.png';

const normalizeOptionName = (value) =>
  String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

const findOptionId = (options, nameKey, idKey, matchesName) => {
  const option = options.find((item) =>
    matchesName(normalizeOptionName(item[nameKey]))
  );
  return option?.[idKey] ?? '';
};

function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const { userId } = useAuth();
  const navigate = useNavigate();
  const [options, setOptions] = useState({ pagos: [], envios: [] });
  const [selected, setSelected] = useState({
    tipoId: '',
    metodoPagoId: '',
    metodoEnvioId: '',
  });
  const [status, setStatus] = useState('idle');
  const [isLoadingOptions, setIsLoadingOptions] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [order, setOrder] = useState(null);

  useEffect(() => {
    Promise.all([
      api.get(SALE_TYPES_ENDPOINT),
      api.get(PAYMENT_METHODS_ENDPOINT),
      api.get(SHIPPING_METHODS_ENDPOINT),
    ])
      .then(([tipos, pagos, envios]) => {
        const tipoId = findOptionId(
          tipos.data,
          'nombreTipo',
          'id_tipo',
          (name) => name === 'venta en linea'
        );
        setOptions({ pagos: pagos.data, envios: envios.data });
        setSelected((current) => ({ ...current, tipoId }));

        const missingOptions = [
          !tipoId && 'tipo de venta «Venta en linea»',
          pagos.data.length === 0 && 'métodos de pago',
          envios.data.length === 0 && 'métodos de envío',
        ].filter(Boolean);

        if (missingOptions.length > 0) {
          setStatus('error');
          setErrorMessage(
            `No se puede confirmar la compra: faltan en la configuración ${missingOptions.join(', ')}.`
          );
        }
      })
      .catch((error) => {
        setStatus('error');
        setErrorMessage(
          getApiErrorMessage(error, 'No se pudieron cargar las opciones de compra.')
        );
      })
      .finally(() => setIsLoadingOptions(false));
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    const payload = {
      userId,
      ...selected,
      items: items.map((item) => ({
        productId: item.id,
        nombre: item.nombre,
        cantidad: item.quantity,
        precioUnitario: item.precio_esmeraldas,
      })),
      total: totalPrice,
    };

    try {
      const created = await createOrder(payload);
      setOrder(created);
      clearCart();
      setStatus('success');
    } catch (error) {
      setStatus('error');
      setErrorMessage(
        getApiErrorMessage(
          error,
          'No pudimos procesar la compra. Intentalo nuevamente.'
        )
      );
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setSelected((current) => ({ ...current, [name]: value }));
    setErrorMessage('');
    if (status === 'error') setStatus('idle');
  };

  if (status === 'success' && order) {
    return (
      <Container className="my-5 mine-home text-center">
        <Text variant="h1">Compra realizada!</Text>
        <Text variant="p">N° de venta: {order.id}</Text>
        <Text variant="h4">
          Total: {order.total}{' '}
          <Image src={EMERALD_IMG} alt="Esmeralda" width="25" height="25" />
        </Text>
        <Button variant="primary" className="mt-3" onClick={() => navigate('/products')}>
          Seguir comprando
        </Button>
      </Container>
    );
  }

  if (items.length === 0) {
    return (
      <Container className="my-5 mine-home text-center">
        <Text variant="h1">Tu carrito esta vacio</Text>
        <Button variant="primary" className="mt-3" onClick={() => navigate('/products')}>
          Ver productos
        </Button>
      </Container>
    );
  }

  return (
    <Container className="my-5 mine-home">
      <Text variant="h1">Finalizar compra</Text>

      <Table bordered responsive className="mt-3">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.nombre}</td>
              <td>{item.quantity}</td>
              <td>
                {item.precio_esmeraldas * item.quantity}{' '}
                <Image src={EMERALD_IMG} alt="Esmeralda" width="20" height="20" />
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Text variant="h4" className="text-end">
        Total: {totalPrice}{' '}
        <Image src={EMERALD_IMG} alt="Esmeralda" width="25" height="25" />
      </Text>

      <Form onSubmit={handleSubmit} className="mt-4">
        <Form.Group className="mb-3" controlId="checkout-pago">
          <Form.Label>Método de pago</Form.Label>
          <Form.Select
            name="metodoPagoId"
            value={selected.metodoPagoId}
            onChange={handleChange}
            required
          >
            <option value="">Selecciona un método de pago</option>
            {options.pagos.map((metodo) => (
              <option key={metodo.id_metodo_pago} value={metodo.id_metodo_pago}>
                {metodo.nombreMetodoPago}
              </option>
            ))}
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3" controlId="checkout-envio">
          <Form.Label>Método de envío</Form.Label>
          <Form.Select
            name="metodoEnvioId"
            value={selected.metodoEnvioId}
            onChange={handleChange}
            required
          >
            <option value="">Selecciona un método de envío</option>
            {options.envios.map((metodo) => (
              <option key={metodo.id_metodo_envio} value={metodo.id_metodo_envio}>
                {metodo.nombreMetodoEnvio}
              </option>
            ))}
          </Form.Select>
        </Form.Group>

        {status === 'error' && <Alert variant="danger">{errorMessage}</Alert>}

        <Button
          type="submit"
          variant="primary"
          disabled={
            status === 'loading' ||
            isLoadingOptions ||
            !userId ||
            !selected.tipoId ||
            !selected.metodoPagoId ||
            !selected.metodoEnvioId
          }
        >
          {status === 'loading' ? (
            <>
              <Spinner size="sm" className="me-2" /> Procesando...
            </>
          ) : (
            'Confirmar compra'
          )}
        </Button>
      </Form>
    </Container>
  );
}

export default Checkout;
