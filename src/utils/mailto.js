const CLUB_EMAIL = 'crchapela@hotmail.com';

/**
 * Construye un enlace mailto al club. Se codifica todo el texto para que
 * caracteres como "&", "#" o "%" no corten el mensaje ni añadan cabeceras.
 */
export const buildMailto = (subject, lines) =>
  `mailto:${CLUB_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\r\n'))}`;

// Abre el cliente de correo del usuario; el envío lo completa el usuario.
export const openMailto = (subject, lines) => {
  window.location.href = buildMailto(subject, lines);
};
