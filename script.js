document.addEventListener('DOMContentLoaded', () => {
            const menuToggle = document.querySelector('.menu-toggle');
            const navMenu = document.querySelector('.nav-menu');

            if(menuToggle && navMenu) {
                menuToggle.addEventListener('click', () => {
                    const isActive = navMenu.classList.toggle('is-active');
                    menuToggle.setAttribute('aria-expanded', isActive);
                });
            }
        });