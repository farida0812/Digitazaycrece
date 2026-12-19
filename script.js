// PROYECTO: DIGITALIZA Y CRECE
// FUNCION PARA CAMBIAR EL COLOR DE FONDO

function cambiarColor(color) {

    document.body.style.backgroundColor = color;

}


// FUNCION PARA CAMBIAR EL MENSAJE

function cambiarMensaje() {

    document.getElementById("mensaje").textContent =
        "¡Gracias por visitar Digitaliza y Crece!";

}

function irASeccion() {

    let opcion = document.getElementById("opciones").value;

    if (opcion !== "") {
        window.location.href = opcion;
    }

}
