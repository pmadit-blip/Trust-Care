// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Navbar scroll shadow
window.addEventListener('scroll', () => {
  document.querySelector('.navbar').style.boxShadow =
    window.scrollY > 10 ? '0 2px 20px rgba(244,143,177,0.25)' : '0 2px 15px rgba(244,143,177,0.15)';
});

// Apply form submission
document.getElementById('applyForm').addEventListener('submit', function (e) {
  e.preventDefault();
  this.innerHTML = `
    <div style="padding:40px 20px; text-align:center;">
      <div style="font-size:3rem; margin-bottom:16px;">💗</div>
      <h3 style="color:#e91e8c; margin-bottom:10px;">Application Received!</h3>
      <p style="color:#777;">Thank you for reaching out. Our team will review your application and get back to you as soon as possible.</p>
    </div>
  `;
});

// Scroll reveal animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.step, .card, .stat, .contact-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
