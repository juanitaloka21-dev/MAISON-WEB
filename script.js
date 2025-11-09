document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main section');

    navLinks.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();

            // Quitar clase active de todos los links
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Mostrar solo la sección correspondiente
            const target = link.getAttribute('data-target');
            sections.forEach(section => {
                section.style.display = section.id === target ? 'flex' : 'none';
            });

            // Opcional: llevar scroll al inicio
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
});
