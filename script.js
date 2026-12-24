/**
 * Saiyam Rajput - Portfolio Script
 * All links active and verified to open in new tab
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Enforce that all outbound, project, social, resume, and mail links have target="_blank" and rel="noopener noreferrer"
  const allLinks = document.querySelectorAll('a');
  allLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (!href) return;

    // External links, mailto, pdf files, demo links, and github links
    if (
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('mailto:') ||
      href.endsWith('.pdf') ||
      link.classList.contains('external-link')
    ) {
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    }
  });

  // 2. Mobile navigation toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const isExpanded = navLinks.classList.contains('active');
      mobileToggle.setAttribute('aria-expanded', isExpanded);
      mobileToggle.innerHTML = isExpanded ? '✕' : '☰';
    });

    // Close menu when a nav link is clicked
    navLinks.querySelectorAll('a').forEach(anchor => {
      anchor.addEventListener('click', () => {
        navLinks.classList.remove('active');
        if (mobileToggle) mobileToggle.innerHTML = '☰';
      });
    });
  }

  // 3. Dynamic Footer Year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 4. Interactive ATS preview animation on click
  const atsPreview = document.querySelector('.ats-preview-box');
  if (atsPreview) {
    atsPreview.addEventListener('mouseenter', () => {
      const bars = atsPreview.querySelectorAll('.ats-progress-fill');
      bars.forEach(bar => {
        bar.style.filter = 'brightness(1.25)';
      });
    });

    atsPreview.addEventListener('mouseleave', () => {
      const bars = atsPreview.querySelectorAll('.ats-progress-fill');
      bars.forEach(bar => {
        bar.style.filter = 'none';
      });
    });
  }

  // 5. Scroll spy for active navbar state
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === `#${current}`) {
        item.classList.add('active');
      }
    });
  }, { passive: true });
});

