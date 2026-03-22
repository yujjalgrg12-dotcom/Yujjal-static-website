document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    const footer = document.querySelector('footer');

    // Navbar Component
    const navbar = `
        <div class="container">
            <nav>
                <a href="index.html" class="logo">Yujjal<span>.</span></a>
                <ul class="nav-links">
                    <li><a href="index.html">Home</a></li>
                    <li><a href="about.html">About</a></li>
                    <li><a href="skills.html">Skills</a></li>
                    <li><a href="contact.html">Contact</a></li>
                </ul>
                <div class="mobile-toggle" id="mobile-toggle">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </nav>
        </div>
    `;

    // Footer Component
    const footerContent = `
        <div class="container grid footer-content">
            <div class="footer-brand">
                <a href="index.html" class="logo">Yujjal<span>.</span></a>
                <p>IT Student | System Admin | Linux Enthusiast</p>
            </div>
            <div class="footer-links">
                <h4>Quick Links</h4>
                <ul>
                    <li><a href="about.html">About Me</a></li>
                    <li><a href="skills.html">Skills</a></li>
                    <li><a href="projects.html">Projects</a></li>
                </ul>
            </div>
            <div class="footer-contact">
                <h4>Contact</h4>
                <p>Email: contact@yujjal.com</p>
                <p>Location: Kathmandu, Nepal</p>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; ${new Date().getFullYear()} Yujjal. All rights reserved.</p>
        </div>
    `;

    if (header) header.innerHTML = navbar;
    if (footer) footer.innerHTML = footerContent;

    // Mobile Menu Toggle
    const toggle = document.getElementById('mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (toggle) {
        toggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            toggle.classList.toggle('active');
        });
    }
});
