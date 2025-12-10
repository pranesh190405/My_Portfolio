// Mobile menu toggle
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

if (menuIcon && navbar) {
  menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
  };
}

// Header "Contact Me" button -> open Gmail compose with your email
const contactBtn = document.querySelector('.gradient-btn');

if (contactBtn) {
  contactBtn.addEventListener('click', () => {
    const email = 'praneshcollege1904@gmail.com';
    const subject = encodeURIComponent('Portfolio Contact');
    const body = encodeURIComponent(
      'Hi Pranesh,\n\nI saw your portfolio and would like to connect.\n\nThanks,\n'
    );

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`;
    window.open(gmailUrl, '_blank');
  });
}

// Contact form -> opens default mail client with pre-filled data (JS only, no backend)
const contactForm = document.querySelector('.contact form');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.querySelector('#full-name').value.trim();
    const email = document.querySelector('#email').value.trim();
    const phone = document.querySelector('#phone').value.trim();
    const subjectInput = document.querySelector('#subject').value.trim();
    const message = document.querySelector('#message').value.trim();

    const subject = subjectInput || 'Portfolio Contact';
    const toEmail = 'praneshcollege1904@gmail.com';

    let body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`;

    const mailtoLink = `mailto:${toEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
  });
}

// ===============================
// Typing / Gliding role changer
// ===============================
document.addEventListener('DOMContentLoaded', () => {
  const roleSpan = document.querySelector('.role-text');
  if (!roleSpan) return;

const roles = [
  "Software Developer",
  "Full-Stack Developer",
  "Data Science Practitioner",
  "Tech Explorer",
  "Problem Solver",
  "Long-Ride Enthusiast",
  "Fitness Freak"
];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpeed = 100;     // typing delay per character
  const deletingSpeed = 60;    // deleting delay per character
  const displayDelay = 1300;   // pause after word is complete

  function type() {
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
      // typing forward
      roleSpan.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentRole.length) {
        // full word typed
        setTimeout(() => {
          isDeleting = true;
          type();
        }, displayDelay);
        return;
      }

      setTimeout(type, typingSpeed);
    } else {
      // deleting
      roleSpan.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }

      setTimeout(type, deletingSpeed);
    }
  }

  type();
});
