function mostrar(id) {
    const grupos = document.querySelectorAll(".grupo");

    // 1. Ocultamos todos los grupos primero
    grupos.forEach(g => {
        g.style.display = "none";
    });

    // 2. Buscamos el elemento específico
    const seccion = document.getElementById(id);

    if (seccion) {
        // 3. Lo hacemos visible
        seccion.style.display = "block";

        // Redirige la vista hacia abajo
        seccion.scrollIntoView({ behavior: 'smooth' });
    }
}