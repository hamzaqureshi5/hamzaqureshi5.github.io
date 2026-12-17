document.addEventListener("DOMContentLoaded", function() {
    const header = document.getElementById('header');
    const folder = document.getElementById('root-folder').getAttribute('value');

    const headerContent = `
        <header class="header">
            <div class="header-brand">
                <button class="theme-button" onclick="toggleTheme()">
                    <img id="theme-icon" src="[FOLDER]/icons/moon.svg"/>
                </button>
                <div class="title">
                    <a href="[FOLDER]/index.html" title="Home" style="text-decoration: none; color:var(--header-color)">
                        <span class="active">Hamza Qureshi</span>
                    </a>
                </div>
            </div>

            <button class="header-toggle" aria-label="Open navigation menu">☰</button>

            <nav class="header-nav">
                <a href="[FOLDER]/index.html#experience" title="Experience" style="text-decoration: none; color:var(--header-color)">Experience</a>
                <a href="[FOLDER]/index.html#projects" title="Projects" style="text-decoration: none; color:var(--header-color)">Projects</a>
                <a href="[FOLDER]/opensource.html" title="Open Source" style="text-decoration: none; color:var(--header-color)">Open Source</a>
                <a href="[FOLDER]/education.html" title="Education" style="text-decoration: none; color:var(--header-color)">Education</a>
                <a href="[FOLDER]/cv.pdf" title="CV" style="text-decoration: none; color:var(--header-color)">CV</a>
            </nav>
        </header>
    `.replaceAll("[FOLDER]",folder);

    header.innerHTML = headerContent;

    if (localStorage.getItem('theme') === 'dark') {
        const icon = header.querySelector('#theme-icon');
        if (icon) icon.src = folder + '/icons/sun.svg';
    }

    const toggle = header.querySelector('.header-toggle');
    const nav = header.querySelector('.header-nav');
    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            const isOpen = nav.classList.toggle('open');
            toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });

        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
            });
        });
    }
});
