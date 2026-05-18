document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    menuToggle.addEventListener('click', () => {
        // Alterna la clase activa en el menú lateral
        const isActive = navMenu.classList.toggle('is-active');
        
        // Modifica el estado del botón para lectores de pantalla (Accesibilidad)
        menuToggle.setAttribute('aria-expanded', isActive);
    });

    // Opcional: Cerrar el menú si se hace clic fuera de él (en móvil)
    document.addEventListener('click', (event) => {
        if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
            navMenu.classList.remove('is-active');
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    });
});