function mostrarContato() {
    var contato = document.getElementById("contato");

    if (contato.classList.contains("hidden")) {
        contato.classList.remove("hidden");
    } else {
        contato.classList.add("hidden");
    }
}
