// Menú responsive: se abre y se cierra en pantallas pequeñas.
const botonMenu = document.querySelector('#menu');
const enlaces = document.querySelector('#enlaces');

function cerrarMenu() {
  enlaces.classList.remove('abierto');
  botonMenu.setAttribute('aria-expanded', 'false');
  botonMenu.setAttribute('aria-label', 'Abrir menú');
  botonMenu.textContent = '☰';
}

botonMenu.addEventListener('click', () => {
  const abierto = enlaces.classList.toggle('abierto');
  botonMenu.setAttribute('aria-expanded', String(abierto));
  botonMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
  botonMenu.textContent = abierto ? '✕' : '☰';
});
enlaces.querySelectorAll('a').forEach(enlace => {
  enlace.addEventListener('click', cerrarMenu);
});
document.addEventListener('keydown', evento => {
  if (evento.key === 'Escape' && enlaces.classList.contains('abierto')) {
    cerrarMenu();
    botonMenu.focus();
  }
});

// Actualizamos el año automáticamente.
document.querySelector('#anio').textContent = new Date().getFullYear();
