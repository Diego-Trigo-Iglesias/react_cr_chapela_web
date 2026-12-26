import { buildMailto } from './mailto';

test('codifica los caracteres reservados y no permite añadir cabeceras', () => {
  const message = 'Remar & competir #1 al 100% ¿sí?\nhola&cc=otra@direccion.com';
  const url = new URL(buildMailto('Mensaje desde el formulario', ['Email: a@b.es', `Mensaje: ${message}`]));

  expect([...url.searchParams.keys()]).toEqual(['subject', 'body']);
  expect(url.searchParams.get('subject')).toBe('Mensaje desde el formulario');
  expect(url.searchParams.get('body')).toBe(`Email: a@b.es\r\nMensaje: ${message}`);
});

test('codifica los espacios como %20, que es lo que entienden los clientes de correo', () => {
  expect(buildMailto('Hola club', ['a b'])).toBe('mailto:crchapela@hotmail.com?subject=Hola%20club&body=a%20b');
});
