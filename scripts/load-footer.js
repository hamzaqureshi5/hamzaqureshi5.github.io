document.addEventListener("DOMContentLoaded", function() {
    const footer = document.getElementById('footer');
    const folder = document.getElementById('root-folder').getAttribute('value');

    const footerContent = `
        <footer class="footer">
        <div class="footer-contacts">
        <a href="https://github.com/hamzaqureshi5" title="GitHub"><img src="[FOLDER]/icons/github.svg" width=40px height=40px alt="GitHub"></a>
        <a href="https://www.linkedin.com/in/hamzaqureshi5/" title="LinkedIn"><img src="[FOLDER]/icons/linkedin.svg" width=40px height=40px alt="LinkedIn"></a>
        <a href="mailto:hamza7771.861@gmail.com" title="Email"><img src="[FOLDER]/icons/gmail.svg" width=40px height=40px alt="Email"></a>
        <a href="#" data-copy="hamzaqureshi5" title="Discord: hamzaqureshi5 (click to copy)"><img src="[FOLDER]/icons/discord.svg" width=40px height=40px alt="Discord"></a>
        </div>
        <div class="footer-note">&copy; ${new Date().getFullYear()} Hamza Qureshi</div>
        </footer>
    `.replaceAll("[FOLDER]",folder);

    footer.innerHTML = footerContent;

    const socialLinks = document.getElementById('social-links');
    if (socialLinks) {
        socialLinks.innerHTML = `<div class="footer-contacts" style="margin-top:0; margin-bottom:0;">` +
            document.querySelector('.footer-contacts').innerHTML +
            `</div>`;
    }

    // Discord has no public profile URL by username, so the icon copies the handle instead.
    document.addEventListener('click', function (e) {
        const link = e.target.closest('[data-copy]');
        if (!link) return;
        e.preventDefault();
        const handle = link.getAttribute('data-copy');
        const done = () => {
            const old = link.title;
            link.title = 'Copied: ' + handle;
            link.classList.add('copied');
            setTimeout(() => { link.title = old; link.classList.remove('copied'); }, 1500);
        };
        if (navigator.clipboard) navigator.clipboard.writeText(handle).then(done, () => prompt('Discord username:', handle));
        else prompt('Discord username:', handle);
    });
});
