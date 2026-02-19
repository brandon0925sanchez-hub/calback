function ejecutarCallback(mensaje, callback) {
    console.log("Iniciando proceso...");
    callback(mensaje);
}

function mostrarMensaje(texto) {
    console.log("Mensaje:", texto);
}

ejecutarCallback("stream", mostrarMensaje);
