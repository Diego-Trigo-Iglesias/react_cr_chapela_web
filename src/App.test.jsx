import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

beforeEach(() => window.history.pushState({}, '', '/'));

test('el menú anuncia su estado y navega al calendario', async () => {
  render(<App />);
  const menu = screen.getByRole('button', { name: 'Abrir menú' });
  expect(menu).toHaveAttribute('aria-expanded', 'false');

  await userEvent.click(menu);
  expect(screen.getByRole('button', { name: 'Cerrar menú' })).toHaveAttribute('aria-expanded', 'true');

  await userEvent.click(screen.getByRole('link', { name: 'Calendario' }));
  expect(screen.getByRole('heading', { name: 'Calendario de Competiciones' })).toBeInTheDocument();
});

test('las competiciones son enlaces a su detalle', async () => {
  window.history.pushState({}, '', '/calendar');
  render(<App />);
  await userEvent.click(screen.getByRole('link', { name: /Carrera de Primavera/ }));
  expect(window.location.pathname).toBe('/calendar/1');
  expect(screen.getByRole('heading', { name: 'Detalles de la Competición' })).toBeInTheDocument();
});

test('el logo del club vuelve al inicio en la misma pestaña', () => {
  render(<App />);
  const logo = screen.getByRole('link', { name: 'Escudo del Club Deportivo' });
  expect(logo).toHaveAttribute('href', '/');
  expect(logo).not.toHaveAttribute('target');
});
