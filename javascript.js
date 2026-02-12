let estado = false;

function cambiarTexto() {
    const boton = document.getElementById("boton");
    if (estado) {
        boton.textContent = "Presionado";
        estado = false;
    } else {
        boton.textContent = "Sin presionar";
        estado = true;
    }
}

