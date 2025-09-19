document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formPresupuesto');
    const nombre = document.getElementById('nombre');
    const apellidos = document.getElementById('apellidos');
    const telefono = document.getElementById('telefono');
    const email = document.getElementById('email');
    const producto = document.getElementById('producto');
    const plazo = document.getElementById('plazo');
    const extras = document.querySelectorAll('.extra');
    const total = document.getElementById('total');
    const aceptar = document.getElementById('aceptar');

    function validarContacto() {
        const nombreValido = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{1,15}$/.test(nombre.value.trim());
        const apellidosValido = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{1,40}$/.test(apellidos.value.trim());
        const telefonoValido = /^\d{9}$/.test(telefono.value.trim());
        const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());

        return nombreValido && apellidosValido && telefonoValido && emailValido;
    }

    function calcularTotal() {
        let precioBase = parseFloat(producto.value);
        let meses = parseInt(plazo.value, 10);
        let subtotal = precioBase;

        extras.forEach(e => {
            if (e.checked) subtotal += parseFloat(e.value);
        });


        let descuento = meses >= 6 ? 0.1 : 0;
        let precioFinal = subtotal - (subtotal * descuento);

        total.textContent = precioFinal.toFixed(2);
    }

    form.addEventListener('input', calcularTotal);

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!validarContacto()) {
            alert('Revisa los datos de contacto.');
            return;
        }

        if (!aceptar.checked) {
            alert('Debes aceptar las condiciones.');
            return;
        }

        alert('Formulario enviado correctamente. Presupuesto: $' + total.textContent);
        form.reset();
        calcularTotal();
    });

    calcularTotal();
});