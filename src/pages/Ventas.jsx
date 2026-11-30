import { Fragment, useEffect, useState } from 'react';
import { Alert, Button, Container, Table } from 'react-bootstrap';
import Text from '../components/atoms/Text';
import api from '../services/api';
import { SALES_ENDPOINT } from '../services/endpoints';
import { getApiErrorMessage } from '../utils/errors';

function Ventas() {
  const [ventas, setVentas] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [expandedVentaId, setExpandedVentaId] = useState(null);

  useEffect(() => {
    api.get(SALES_ENDPOINT)
      .then(({ data }) => setVentas(Array.isArray(data) ? data : []))
      .catch((error) => setErrorMessage(
        getApiErrorMessage(error, 'No se pudieron cargar las ventas.')
      ))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <Container className="my-4">
      <Text variant="h1">Ventas</Text>

      {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
      {isLoading && <Text variant="p">Cargando ventas...</Text>}
      {!isLoading && !errorMessage && ventas.length === 0 && (
        <Text variant="p">Aun no hay ventas registradas.</Text>
      )}

      {ventas.length > 0 && (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>N°</th>
              <th>Fecha</th>
              <th>Cliente</th>
              <th>Total</th>
              <th>Detalle</th>
            </tr>
          </thead>
          <tbody>
            {ventas.map((venta) => (
              <Fragment key={venta.id_venta}>
                <tr>
                  <td>{venta.id_venta}</td>
                  <td>{venta.fechaVenta}</td>
                  <td>{venta.nombreUsuario}</td>
                  <td>{venta.totalVenta}</td>
                  <td>
                    <Button
                      size="sm"
                      variant="outline-light"
                      aria-expanded={expandedVentaId === venta.id_venta}
                      aria-controls={`venta-detalle-${venta.id_venta}`}
                      onClick={() => setExpandedVentaId(
                        expandedVentaId === venta.id_venta ? null : venta.id_venta
                      )}
                    >
                      {expandedVentaId === venta.id_venta ? 'Ocultar' : 'Ver productos'}
                    </Button>
                  </td>
                </tr>
                {expandedVentaId === venta.id_venta && (
                  <tr id={`venta-detalle-${venta.id_venta}`}>
                    <td colSpan={5}>
                      {Array.isArray(venta.detalles) && venta.detalles.length > 0 ? (
                        <Table size="sm" bordered className="mb-0">
                          <thead>
                            <tr>
                              <th>Producto</th>
                              <th>Cantidad</th>
                            </tr>
                          </thead>
                          <tbody>
                            {venta.detalles.map((detalle) => (
                              <tr key={detalle.id_detalle}>
                                <td>{detalle.nombreProducto}</td>
                                <td>{detalle.cantidad}</td>
                              </tr>
                            ))}
                          </tbody>
                        </Table>
                      ) : (
                        <Alert variant="info" className="mb-0">
                          Esta venta no tiene productos detallados.
                        </Alert>
                      )}
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
}

export default Ventas;
