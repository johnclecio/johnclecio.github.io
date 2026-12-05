
// Elementos principais
const menuToggle = document.getElementById('menuToggle');
const navbar = document.getElementById('navbar');
const themeToggle = document.getElementById('themeToggle');
const toTop = document.getElementById('toTop');
const root = document.documentElement;

// Menu responsivo
if (menuToggle && navbar) {
    const closeMenu = () => {
        navbar.classList.remove('open');
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
    };

    menuToggle.addEventListener('click', () => {
        const isOpen = navbar.classList.toggle('open');

        menuToggle.classList.toggle('active', isOpen);
        menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Fechar ao clicar nos links
    navbar.addEventListener('click', (event) => {
        if (event.target.closest('a')) {
            closeMenu();
        }
    });

    // Fechar com ESC
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeMenu();
        }
    });
}

// Alternar tema
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const isLight = root.getAttribute('data-theme') === 'light';

        root.setAttribute(
            'data-theme',
            isLight ? 'dark' : 'light'
        );
    });
}

// Voltar ao topo
if (toTop) {
    toTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Scroll spy
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

if ('IntersectionObserver' in window && sections.length && navLinks.length) {

    const linksMap = new Map(
        [...navLinks].map(link => [
            link.getAttribute('href'),
            link
        ])
    );

    const spy = new IntersectionObserver((entries) => {

        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            navLinks.forEach(link => {
                link.classList.remove('active');
            });

            const activeLink = linksMap.get(`#${entry.target.id}`);

            activeLink?.classList.add('active');
        });

    }, {
        rootMargin: '-45% 0px -45% 0px'
    });

    sections.forEach(section => spy.observe(section));
}
