import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { openMailto } from '../../utils/mailto';
import Merchandising from './Merchandising';

vi.mock('../../utils/mailto', () => ({ openMailto: vi.fn() }));

test('cada línea del pedido conserva su talla y la talla llega al correo', async () => {
  const user = userEvent.setup();
  render(<Merchandising />);
  const card = screen.getByRole('heading', { name: 'Camiseta' }).closest('.product-card');

  const add = async (size, quantity) => {
    await user.selectOptions(within(card).getByLabelText('Talla:'), size);
    await user.selectOptions(within(card).getByLabelText('Cantidad:'), quantity);
    await user.click(within(card).getByRole('button', { name: 'Agregar al carrito' }));
  };
  await add('M', '1');
  expect(within(card).getByLabelText('Talla:')).toHaveValue(''); // hay que volver a elegirla
  await add('L', '2');

  await user.click(screen.getByRole('button', { name: 'Finalizar compra' }));
  expect(screen.getByText(/Camiseta \(talla M\) - 1 x/)).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Confirmar' }));

  const [, lines] = openMailto.mock.calls[0];
  expect(lines).toContain('Producto: Camiseta, Talla: M, Cantidad: 1, Precio: 10.00 €, Total: 10.00 €');
  expect(lines).toContain('Producto: Camiseta, Talla: L, Cantidad: 2, Precio: 10.00 €, Total: 20.00 €');
});
