// Mobile menu
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
}

// Close mobile menu on outside click
document.addEventListener('click', (e) => {
  const menu = document.getElementById('mobileMenu');
  const hamburger = document.querySelector('.hamburger');
  if (menu && !menu.contains(e.target) && hamburger && !hamburger.contains(e.target)) {
    menu.classList.remove('open');
  }
});

// Scroll fade-in animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children of grids
      const delay = entry.target.classList.contains('why-card') ||
                    entry.target.classList.contains('package-card') ||
                    entry.target.classList.contains('testimonial-card') ||
                    entry.target.classList.contains('step')
        ? Array.from(entry.target.parentElement.children).indexOf(entry.target) * 80
        : 0;

      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);

      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
});

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Smooth nav color on scroll
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (!nav) return;
  if (window.scrollY > 50) {
    nav.style.background = 'rgba(13, 13, 13, 0.98)';
  } else {
    nav.style.background = 'rgba(13, 13, 13, 0.92)';
  }
});

// ─── GALLERY PAGE ──────────────────────────────────────────────────────────

function filterGallery(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  document.querySelectorAll('.gallery-item').forEach(item => {
    if (cat === 'all' || item.dataset.cat === cat) {
      item.style.display = '';
      item.style.opacity = '0';
      item.style.transform = 'scale(0.95)';
      setTimeout(() => {
        item.style.transition = 'opacity 0.3s, transform 0.3s';
        item.style.opacity = '1';
        item.style.transform = 'scale(1)';
      }, 10);
    } else {
      item.style.opacity = '0';
      item.style.transform = 'scale(0.95)';
      setTimeout(() => { item.style.display = 'none'; }, 300);
    }
  });
}

// ─── BOOKING PAGE ──────────────────────────────────────────────────────────

(function initBookingPage() {
  const dateInput = document.getElementById('bookingDate');
  if (!dateInput) return; // Not on booking page

  let selectedVehicle = 'Sedan/Coupe';
  let selectedPackage = 'The Refresh';
  let selectedPrice = 79;
  let selectedTime = '';
  let selectedDuration = '1–1.5 hrs';

  // Set min date to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  dateInput.min = tomorrow.toISOString().split('T')[0];

  window.selectVehicle = function(el, type) {
    document.querySelectorAll('.vehicle-type').forEach(v => v.classList.remove('selected'));
    el.classList.add('selected');
    selectedVehicle = type;
  };

  window.selectPackage = function(el, name, price, duration) {
    document.querySelectorAll('.package-option').forEach(p => p.classList.remove('selected'));
    el.classList.add('selected');
    selectedPackage = name;
    selectedPrice = price;
    selectedDuration = duration;

    document.getElementById('sumPackageName').textContent = name;
    document.getElementById('sumPackageTime').textContent = '⏱ ' + duration;
    document.getElementById('sumPrice').textContent = '$' + price;
    document.getElementById('sumTotal').textContent = '$' + price;

    document.getElementById('ind2').classList.add('active');
  };

  window.selectTime = function(el) {
    if (el.classList.contains('unavailable')) return;
    document.querySelectorAll('.time-slot').forEach(t => t.classList.remove('selected'));
    el.classList.add('selected');
    selectedTime = el.textContent;
    document.getElementById('ind3').classList.add('active');
  };

  window.updateTimes = function() {
    const slots = document.querySelectorAll('.time-slot');
    // Reset all slots, then randomly mark ~3 as unavailable for a dynamic feel
    slots.forEach(slot => {
      slot.classList.remove('unavailable', 'selected');
      slot.onclick = function() { window.selectTime(this); };
    });
    selectedTime = '';
    document.getElementById('ind3').classList.remove('active');

    // Seed unavailability from the chosen date string for consistency
    const seed = dateInput.value.replace(/-/g, '');
    const unavailableCount = 3;
    const used = new Set();
    for (let i = 0; i < unavailableCount; i++) {
      let idx;
      do { idx = (parseInt(seed.slice(i * 2, i * 2 + 2) || '0') + i * 7) % slots.length; }
      while (used.has(idx));
      used.add(idx);
      slots[idx].classList.add('unavailable');
      slots[idx].onclick = null;
    }
  };

  function generateRef() {
    return 'CD-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
  }

  function shakeField(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.style.borderColor = '#e63946';
    el.offsetHeight; // force reflow
    el.style.transition = 'border-color 1.5s';
    setTimeout(() => {
      el.style.borderColor = '';
      el.style.transition = '';
    }, 1500);
    el.focus();
  }

  window.submitBooking = function() {
    const firstName = document.getElementById('firstName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const date = document.getElementById('bookingDate').value;
    const location = document.getElementById('location').value.trim();

    if (!firstName) { shakeField('firstName'); return; }
    if (!phone && !email) { shakeField('phone'); shakeField('email'); return; }
    if (!date) { shakeField('bookingDate'); return; }
    if (!selectedTime) {
      const grid = document.getElementById('timeGrid');
      grid.style.outline = '2px solid var(--gold)';
      grid.style.borderRadius = '8px';
      setTimeout(() => grid.style.outline = '', 2000);
      return;
    }
    if (!location) { shakeField('location'); return; }

    const btn = document.getElementById('submitBtn');
    btn.classList.add('btn-loading');

    setTimeout(() => {
      document.getElementById('formContent').style.display = 'none';
      const success = document.getElementById('successState');
      success.style.display = 'block';
      document.getElementById('refNumber').textContent = generateRef();
    }, 1800);
  };

  // Mark step 1 when fields are touched
  document.querySelectorAll('input, textarea, select').forEach(el => {
    el.addEventListener('input', () => {
      document.getElementById('ind1').classList.add('active');
    });
  });
})();
