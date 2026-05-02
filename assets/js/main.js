/* =========================================
   StutorAcademy.mu - Main JavaScript
   ========================================= */

// ── Theme Management ──
const themeToggle = document.querySelectorAll('.theme-toggle');
const savedTheme = localStorage.getItem('stutor-theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
updateThemeIcons(savedTheme);

function updateThemeIcons(theme) {
  themeToggle.forEach(btn => {
    btn.textContent = theme === 'dark' ? '☀️' : '🌙';
    btn.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  });
}

themeToggle.forEach(btn => {
  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('stutor-theme', next);
    updateThemeIcons(next);
  });
});

// ── Navbar Scroll Effect ──
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });
}

// ── Mobile Menu ──
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    }
  });
}

// ── Active Nav Link ──
const currentPath = window.location.pathname.split('/').pop();
document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
  const href = link.getAttribute('href');
  if (href && href === currentPath) link.classList.add('active');
  if ((currentPath === '' || currentPath === 'index.html') && href === 'index.html') link.classList.add('active');
});

// ── Pricing Tabs ──
document.querySelectorAll('.pricing-tabs').forEach(tabGroup => {
  const tabs = tabGroup.querySelectorAll('.pricing-tab');
  const card = tabGroup.closest('.pricing-card');
  const prices = card.dataset;
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const duration = tab.dataset.duration;
      const priceEl = card.querySelector('.pricing-price');
      if (priceEl && prices[duration]) priceEl.textContent = prices[duration];
    });
  });
});

// ── Filter Tabs (Courses page) ──
const filterTabs = document.querySelectorAll('.filter-tab');
filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    filterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const filter = tab.dataset.filter;
    document.querySelectorAll('.course-card').forEach(card => {
      if (filter === 'all' || card.dataset.grade === filter) {
        card.style.display = 'block';
        card.style.animation = 'none';
        requestAnimationFrame(() => { card.style.animation = ''; });
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ── Lesson Tabs ──
const lessonTabs = document.querySelectorAll('.lesson-tab');
const lessonPanels = document.querySelectorAll('.lesson-panel');
lessonTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    lessonTabs.forEach(t => t.classList.remove('active'));
    lessonPanels.forEach(p => p.style.display = 'none');
    tab.classList.add('active');
    const target = document.getElementById(tab.dataset.panel);
    if (target) target.style.display = 'block';
  });
});

// ── Animate Progress Bars on scroll ──
const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.width;
      progressObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.progress-fill[data-width]').forEach(el => {
  el.style.width = '0%';
  progressObserver.observe(el);
});

// ── Animate counters ──
function animateCounter(el) {
  const target = parseInt(el.dataset.count);
  const duration = 1500;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current).toLocaleString() + (el.dataset.suffix || '');
    if (current >= target) clearInterval(timer);
  }, 16);
}
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

// ── Toast Notifications ──
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  toast.innerHTML = `<span>${icons[type] || '✅'}</span> ${message}`;
  toast.className = `toast ${type} show`;
  setTimeout(() => { toast.classList.remove('show'); }, 3500);
}

// ── Form Submissions ──
document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('[type="submit"]');
    const originalText = btn ? btn.innerHTML : '';
    if (btn) { btn.innerHTML = '<span class="spinner">⏳</span> Processing...'; btn.disabled = true; }
    setTimeout(() => {
      if (btn) { btn.innerHTML = originalText; btn.disabled = false; }
      const formId = form.id;
      if (formId === 'contact-form') showToast('Message sent! We\'ll get back to you within 24 hours.', 'success');
      else if (formId === 'login-form') {
        showToast('Logged in successfully! Redirecting...', 'success');
        setTimeout(() => { window.location.href = 'dashboard.html'; }, 1000);
      }
      else if (formId === 'register-form') {
        showToast('Account created! Please check your email.', 'success');
        setTimeout(() => { window.location.href = 'login.html'; }, 1500);
      }
      else showToast('Form submitted successfully!', 'success');
    }, 1200);
  });
});

// ── Smooth Reveal on Scroll ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.05 });
document.querySelectorAll('.grade-card, .subject-card, .feature-card, .pricing-card, .testimonial-card, .course-card, .announcement-card, .team-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  revealObserver.observe(el);
});

// ── Payment Method Selector ──
document.querySelectorAll('.payment-option').forEach(option => {
  option.addEventListener('click', () => {
    document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('selected'));
    document.querySelectorAll('.payment-detail').forEach(d => d.style.display = 'none');
    option.classList.add('selected');
    const detail = document.getElementById(`detail-${option.dataset.method}`);
    if (detail) detail.style.display = 'block';
  });
});

// ── Sidebar Navigation on Dashboard ──
document.querySelectorAll('.sidebar-session').forEach(item => {
  item.addEventListener('click', () => {
    if (item.classList.contains('locked')) {
      showToast('Subscribe to access this session.', 'error');
      return;
    }
    document.querySelectorAll('.sidebar-session').forEach(s => s.classList.remove('active'));
    item.classList.add('active');
  });
});

// ── Video Player (simulated) ──
const videoPlay = document.querySelector('.video-play-btn');
const videoContainer = document.querySelector('.video-container');
if (videoPlay && videoContainer) {
  videoPlay.addEventListener('click', () => {
    videoContainer.innerHTML = `
      <iframe
        src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0&modestbranding=1"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
        style="width:100%;height:100%;border-radius:var(--radius);">
      </iframe>`;
  });
}

// ── Announcement read more ──
document.querySelectorAll('.announcement-card').forEach(card => {
  card.addEventListener('click', () => {
    const title = card.querySelector('.announcement-title');
    if (title) showToast(`Opening: "${title.textContent}"`, 'info');
  });
});

// ── Copy to Clipboard for Bank Details ──
document.querySelectorAll('[data-copy]').forEach(el => {
  el.style.cursor = 'pointer';
  el.title = 'Click to copy';
  el.addEventListener('click', () => {
    navigator.clipboard.writeText(el.dataset.copy).then(() => {
      showToast('Copied to clipboard!', 'success');
    });
  });
});

// ── Current Date on Dashboard ──
const dateEl = document.getElementById('current-date');
if (dateEl) {
  dateEl.textContent = new Date().toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}
