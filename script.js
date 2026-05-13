function cocinar() {
    let harina = Number(document.getElementById("harina").value);
    let azucar = Number(document.getElementById("azucar").value);
    let jengibre = Number(document.getElementById("jengibre").value);
    let mantequilla = Number(document.getElementById("mantequilla").value);
    let huevo = Number(document.getElementById("huevo").value);
    let polvo = Number(document.getElementById("polvo").value);
    let tiempo = Number(document.getElementById("tiempo").value);

    let chocolate = document.getElementById("chocolate").checked;
    let aji = document.getElementById("aji").checked;
    let pegamento = document.getElementById("pegamento").checked;

    let mensaje = document.getElementById("mensaje");
    let imagen = document.getElementById("imagen");

    mensaje.className = "";

    if (pegamento) {
        imagen.textContent = "☠️";
        mensaje.textContent = "¡Resultado peligroso! Usaste pegamento. La receta es tóxica y no se puede comer.";
        mensaje.classList.add("peligro");
    }
    else if (aji && jengibre > 30) {
        imagen.textContent = "🌋";
        mensaje.textContent = "¡Galletas volcánicas! Son tan picantes que parecen lanzar fuego.";
        mensaje.classList.add("gracioso");
    }
    else if (tiempo < 8) {
        imagen.textContent = "🥣";
        mensaje.textContent = "Las galletas quedaron crudas. Les faltó más tiempo en el horno.";
        mensaje.classList.add("regular");
    }
    else if (tiempo > 25) {
        imagen.textContent = "🔥";
        mensaje.textContent = "¡Se quemaron las galletas! El horno estuvo demasiado tiempo encendido.";
        mensaje.classList.add("peligro");
    }
    else if (harina < 100) {
        imagen.textContent = "💧";
        mensaje.textContent = "La masa quedó muy líquida. Falta harina para formar las galletas.";
        mensaje.classList.add("regular");
    }
    else if (azucar > 150) {
        imagen.textContent = "🍭";
        mensaje.textContent = "Las galletas salieron demasiado dulces. Parecen caramelos de jengibre.";
        mensaje.classList.add("gracioso");
    }
    else if (mantequilla > 180) {
        imagen.textContent = "🧈";
        mensaje.textContent = "Las galletas se derritieron por exceso de mantequilla.";
        mensaje.classList.add("gracioso");
    }
    else if (huevo == 0) {
        imagen.textContent = "🥚";
        mensaje.textContent = "La masa no se unió bien porque olvidaste agregar huevo.";
        mensaje.classList.add("regular");
    }
    else if (
        harina >= 180 && harina <= 250 &&
        azucar >= 60 && azucar <= 120 &&
        jengibre >= 10 && jengibre <= 30 &&
        mantequilla >= 80 && mantequilla <= 130 &&
        huevo == 1 &&
        polvo >= 3 && polvo <= 8 &&
        tiempo >= 12 && tiempo <= 18
    ) {
        if (chocolate) {
            imagen.textContent = "🍪🍫";
            mensaje.textContent = "¡Excelente! Preparaste galletas de jengibre con chocolate. Deliciosas y crujientes.";
        } else {
            imagen.textContent = "🍪";
            mensaje.textContent = "¡Galletas perfectas! Crujientes, dulces y con buen sabor a jengibre.";
        }

        mensaje.classList.add("exito");
    }
    else {
        imagen.textContent = "🤔";
        mensaje.textContent = "Resultado inesperado: las galletas salieron raras, pero quizá alguien se atreva a probarlas.";
        mensaje.classList.add("regular");
    }
}

function reiniciar() {
    document.getElementById("harina").value = 200;
    document.getElementById("azucar").value = 80;
    document.getElementById("jengibre").value = 20;
    document.getElementById("mantequilla").value = 100;
    document.getElementById("huevo").value = 1;
    document.getElementById("polvo").value = 5;
    document.getElementById("tiempo").value = 15;

    document.getElementById("chocolate").checked = false;
    document.getElementById("aji").checked = false;
    document.getElementById("pegamento").checked = false;

    document.getElementById("imagen").textContent = "🍪";
    document.getElementById("mensaje").textContent = "Agrega ingredientes y presiona cocinar.";
    document.getElementById("mensaje").className = "";
}