// 1. LÓGICA DEL MENÚ DESPLEGABLE (ACCORDION DE PROGRAMAS)
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
  header.addEventListener('click', () => {
    const content = header.nextElementSibling;
    const span = header.querySelector('span');

    if (content.classList.contains('open')) {
      content.classList.remove('open');
      span.textContent = '+';
    } else {
      document.querySelectorAll('.accordion-content').forEach(c => c.classList.remove('open'));
      document.querySelectorAll('.accordion-header span').forEach(s => s.textContent = '+');

      content.classList.add('open');
      span.textContent = '-';
    }
  });
});

// 2. AGREGAR NUEVO TESTIMONIO EN TIEMPO REAL (INTERACTIVO)
const formTestimonio = document.getElementById('form-nuevo-testimonio');
const testimoniosGrid = document.getElementById('testimonios-grid');

formTestimonio.addEventListener('submit', (event) => {
  event.preventDefault();

  const nombre = document.getElementById('nombre-padre').value;
  const mensaje = document.getElementById('texto-comentario').value;

  const nuevaTarjeta = document.createElement('div');
  nuevaTarjeta.classList.add('testimonio-card');
  nuevaTarjeta.innerHTML = `
    <p>"${mensaje}"</p>
    <strong>- ${nombre}</strong>
  `;

  testimoniosGrid.appendChild(nuevaTarjeta);
  formTestimonio.reset();

  alert('✨ ¡Gracias por tu comentario! Se ha publicado en pantalla en vivo.');
});

// 3. SIMULACIÓN DE ENVÍO DEL FORMULARIO PRINCIPAL DE CONTACTO
const form = document.getElementById('formulario-contacto');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  alert('📩 ¡Mensaje enviado en la simulación! Cuando conectemos Formspree en el proyecto real, esta consulta llegará directo al correo de tu hermana.');
  form.reset();
});