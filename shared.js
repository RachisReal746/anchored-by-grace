// Shared nav and footer for all pages
document.addEventListener('DOMContentLoaded', function() {
  // Insert nav
  const navHTML = `
  <div class="banner">
    Welcome! Stay Tuned — Gracie is Launching Soon! <a href="chat.html">Read more</a>
  </div>
  <nav>
    <a href="index.html" class="nav-logo">
      <img src="images/logo.png" alt="Anchored by Grace logo" class="nav-logo-img">
      <span class="nav-logo-text">Anchored by Grace</span>
    </a>
    <button class="nav-toggle" onclick="document.querySelector('.nav-links').classList.toggle('open')">☰</button>
    <ul class="nav-links">
      <li><a href="index.html">Home</a></li>
      <li><a href="about.html">About</a></li>
      <li><a href="info-hub.html">Information Hub</a></li>
      <li><a href="chat.html">Chat with Gracie</a></li>
      <li><a href="tools.html">Tools & Worksheets</a></li>
      <li><a href="training.html">Training</a></li>
      <li><a href="store.html">Resources</a></li>
      <li><a href="faq.html">FAQ</a></li>
      <li><a href="privacy.html">Privacy</a></li>
    </ul>
    <div class="nav-social">
      <a href="https://www.linkedin.com/in/rachaelsheers" target="_blank" aria-label="LinkedIn"><i class="fab fa-linkedin"></i></a>
      <a href="https://www.instagram.com/anch_oredbygrace" target="_blank" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
    </div>
  </nav>`;

  const footerHTML = `
  <footer>
    <div class="footer-compact">
      <span class="footer-brand-name">Anchored by Grace</span>
      <nav class="footer-links">
        <a href="index.html">Home</a>
        <a href="about.html">About</a>
        <a href="info-hub.html">Info Hub</a>
        <a href="chat.html">Chat with Gracie</a>
        <a href="tools.html">Tools</a>
        <a href="training.html">Training</a>
        <a href="store.html">Resources</a>
        <a href="services.html">Services</a>
        <a href="faq.html">FAQ</a>
        <a href="privacy.html">Privacy</a>
      </nav>
      <div class="footer-social">
        <a href="https://www.linkedin.com/in/rachaelsheers" target="_blank" aria-label="LinkedIn"><i class="fab fa-linkedin"></i></a>
        <a href="https://www.instagram.com/anch_oredbygrace" target="_blank" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 Anchored by Grace. All rights reserved.</span>
      <span><a href="mailto:rachael@anchoredbygrace.online">rachael@anchoredbygrace.online</a></span>
    </div>
  </footer>`;

  document.body.insertAdjacentHTML('afterbegin', navHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML);
});
