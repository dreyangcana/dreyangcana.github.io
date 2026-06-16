document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Navbar scroll effect ---------- */
  var navbar = document.getElementById('mainNav');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  /* ---------- Active nav link on scroll ---------- */
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.navbar-nav .nav-link');

  window.addEventListener('scroll', function () {
    var current = '';
    sections.forEach(function (sec) {
      if (window.scrollY >= sec.offsetTop - 100) {
        current = sec.getAttribute('id');
      }
    });
    navLinks.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });

  /* ---------- Skill bar animation on scroll ---------- */
  var skillAnimated = false;
  var skillList = document.querySelector('.skill-list');

  function animateSkills() {
    if (skillAnimated || !skillList) return;
    var rect = skillList.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      skillList.querySelectorAll('.skill-fill').forEach(function (bar) {
        bar.style.width = bar.getAttribute('data-width') + '%';
      });
      skillAnimated = true;
    }
  }

  window.addEventListener('scroll', animateSkills);
  animateSkills();

  /* ---------- Contact form ---------- */
  var form = document.getElementById('contactForm');
  var successMsg = document.getElementById('formSuccess');
  var submitBtn = document.getElementById('submitBtn');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.classList.add('was-validated');
      if (!form.checkValidity()) return;

      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending... <span class="spinner-border spinner-border-sm ms-1"></span>';

      setTimeout(function () {
        form.reset();
        form.classList.remove('was-validated');
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Send Message <i class="bi bi-send ms-1"></i>';
        if (successMsg) {
          successMsg.style.display = 'block';
          setTimeout(function () {
            successMsg.style.display = 'none';
          }, 5000);
        }
      }, 1500);
    });
  }

  /* ---------- Scroll-to-top button ---------- */
  var scrollBtn = document.getElementById('scrollTop');
  if (scrollBtn) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 350) {
        scrollBtn.classList.add('visible');
      } else {
        scrollBtn.classList.remove('visible');
      }
    });

    scrollBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('footerYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

});
