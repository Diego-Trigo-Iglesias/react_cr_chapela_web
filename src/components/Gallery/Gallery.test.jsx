import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, vi } from 'vitest';
import { getDownloadURL } from 'firebase/storage';
import Gallery from './Gallery';

vi.mock('../../firebaseConfig', () => ({ storage: {} }));
vi.mock('firebase/storage', () => ({
  ref: (_storage, path) => path,
  getDownloadURL: vi.fn(),
}));

const thumbnails = () => screen.queryAllByRole('img', { name: /^Imagen/ }).map((img) => img.getAttribute('src'));

beforeEach(() => {
  getDownloadURL.mockReset().mockImplementation(async (path) => `https://img.test${path}`);
});

test('carga las imágenes por páginas, a petición del usuario', async () => {
  render(<Gallery />);
  await waitFor(() => expect(thumbnails()).toHaveLength(5));
  expect(getDownloadURL).toHaveBeenCalledTimes(5);

  await userEvent.click(screen.getByRole('button', { name: 'Ver más' }));
  await waitFor(() => expect(thumbnails()).toHaveLength(10));
});

test('descarta la respuesta de la liga anterior si llega tarde', async () => {
  const pending = [];
  getDownloadURL.mockImplementation((path) =>
    path.startsWith('/femenina')
      ? new Promise((resolve) => pending.push(() => resolve(`https://img.test${path}`)))
      : Promise.resolve(`https://img.test${path}`)
  );
  render(<Gallery />);
  await userEvent.selectOptions(screen.getByLabelText(/Selecciona una liga/), 'ligaa');
  await waitFor(() => expect(thumbnails()).toHaveLength(5));

  pending.forEach((resolve) => resolve());
  await new Promise((resolve) => setTimeout(resolve));
  expect(thumbnails().every((src) => src.includes('/ligaa/'))).toBe(true);
});

test('si falla la carga no deja fotos de otra liga y permite reintentar', async () => {
  render(<Gallery />);
  await waitFor(() => expect(thumbnails()).toHaveLength(5));

  vi.spyOn(console, 'error').mockImplementationOnce(() => {});
  getDownloadURL.mockRejectedValueOnce(new Error('404'));
  await userEvent.selectOptions(screen.getByLabelText(/Selecciona una liga/), 'ligab');
  expect(await screen.findByRole('alert')).toHaveTextContent('Error al cargar las imágenes.');
  expect(thumbnails()).toHaveLength(0);

  await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
  await waitFor(() => expect(thumbnails()).toHaveLength(5));
});

test('la imagen ampliada se abre desde un botón y se puede cerrar', async () => {
  render(<Gallery />);
  await userEvent.click(await screen.findByRole('button', { name: 'Imagen 1' }));
  expect(screen.getByRole('dialog', { name: 'Imagen 1' })).toBeInTheDocument();

  await userEvent.click(screen.getByRole('button', { name: 'Cerrar imagen' }));
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
});
