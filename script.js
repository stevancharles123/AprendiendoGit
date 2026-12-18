// Seleccionar los botones de "Consultar" y el campo de mensaje
const botonesConsultar = document.querySelectorAll('.btn-consultar');
const campoMensaje = document.getElementById('mensaje');
const seccionContacto = document.getElementById('contacto');

// Al hacer clic en cualquier botón "Consultar"
botonesConsultar.forEach((boton) => {
    boton.addEventListener('click', () => {
        const nombreProducto = boton.getAttribute('data-producto');
        campoMensaje.value = `Hola, me gustaría recibir más información sobre la máquina: ${nombreProducto}.`;

        // Desplazar suavemente hacia el formulario y enfocar el campo
        seccionContacto.scrollIntoView({ behavior: 'smooth' });
        campoMensaje.focus();
    });
});

// Manejar el envío del formulario de contacto
const formulario = document.getElementById('formulario-contacto');

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault(); // Evita que la página se recargue

    const nombreCliente = document.getElementById('nombre').value;
    alert(`¡Gracias por escribirnos, ${nombreCliente}! Pronto nos pondremos en contacto contigo.`);

    formulario.reset(); // Limpia los campos del formulario
});
