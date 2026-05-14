// js/app.js – advanced ES6 vanilla navbar with luxury interactions

class LuxeNavbar {
  constructor() {
    this.navbar = document.getElementById('navbar');
    this.hamburger = document.getElementById('hamburgerBtn');
    this.mobilePanel = document.getElementById('mobilePanel');
    this.dropdownMenu = document.getElementById('dropdownMenu'); // desktop dropdown
    this.mobileDropdown = document.getElementById('mobileDropdown');
    this.mobileDropdownMenu = document.getElementById('mobileDropdownMenu');
    this.dropdownArrow = document.getElementById('dropdownArrow');
    this.lastScrollY = window.scrollY;
    
    this.init();
  }

  init() {
    this.scrollEffect();
    this.mobileToggle();
    this.dropdownHandlers();
    this.addRippleEffect();
    this.activeLinkIndicator();
    window.addEventListener('scroll', () => this.scrollEffect());
    window.addEventListener('resize', () => this.closeMobilePanelOnResize());
  }

  // --- sticky shrink + glass blur (scroll detection)
  scrollEffect() {
    if (window.scrollY > 20) {
      this.navbar.classList.add('scrolled');
    } else {
      this.navbar.classList.remove('scrolled');
    }
  }

  // --- mobile menu toggle (hamburger morph + panel slide)
  mobileToggle() {
    if (!this.hamburger) return;
    this.hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      const expanded = this.hamburger.classList.contains('active') ? false : true;
      this.hamburger.classList.toggle('active');
      this.mobilePanel.classList.toggle('open');
      this.hamburger.setAttribute('aria-expanded', expanded);

      // close mobile dropdown if panel is closing
      if (!this.mobilePanel.classList.contains('open')) {
        this.mobileDropdown?.classList.remove('open');
      }
    });

    // close mobile panel if link clicked (improve UX)
    document.querySelectorAll('.mobile-link, .mobile-dropdown-link').forEach(link => {
      link.addEventListener('click', () => {
        this.hamburger.classList.remove('active');
        this.mobilePanel.classList.remove('open');
        this.hamburger.setAttribute('aria-expanded', 'false');
        this.mobileDropdown?.classList.remove('open');
      });
    });
  }

  // --- dropdown handlers: desktop hover + mobile accordion
  dropdownHandlers() {
    // Desktop dropdown is pure css hover, but we need to manage
    // any possible touch interference: keep click from closing prematurely.
    const dropdownToggle = document.querySelector('.dropdown-toggle');
    if (dropdownToggle) {
      dropdownToggle.addEventListener('click', (e) => {
        // On desktop: prevent default only if inside touch device (optional)
        // but we keep it accessible – do not toggle via click, let hover work.
        // However we avoid navigation if it's the houses link.
        e.preventDefault();
        // but we can also manually open for touch?
        // Simple approach: allow hover, but on touch we simulate.
        // So we'll keep as is.
      });
    }

    // mobile accordion (dropdown arrow)
    if (this.dropdownArrow && this.mobileDropdown) {
      this.dropdownArrow.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.mobileDropdown.classList.toggle('open');
      });
    }

    // optional: close mobile dropdown when clicking a sub-link
    document.querySelectorAll('.mobile-dropdown-link').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 820) {
          // panel stays open maybe, but keep consistent
        }
      });
    });
  }

  // --- ripple effect on click (micro-interaction)
  addRippleEffect() {
    const elements = document.querySelectorAll('.nav-link, .dropdown-link, .hamburger');
    elements.forEach(el => {
      el.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 0.8;
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        const ripple = document.createElement('span');
        ripple.className = 'ripple-effect';
        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        
        // remove after animation
        ripple.addEventListener('animationend', () => ripple.remove());
        this.appendChild(ripple);
      });
    });
  }

  // --- active menu indicator (just for demo, home active)
  activeLinkIndicator() {
    // optional: update active on click – but for demo we keep home active
    const links = document.querySelectorAll('.nav-link, .mobile-link');
    links.forEach(link => {
      link.addEventListener('click', function(e) {
        // for demo you can set active class manually, but not required
        // just avoid default if it's a dummy link
        if (this.getAttribute('href') === '#') e.preventDefault();
        // remove all active and set on parent
        if (this.closest('.nav-links') || this.closest('.mobile-nav-links')) {
          // we can manage active states if needed (extra polish)
        }
      });
    });
  }

  // --- close mobile panel on window resize (above 820px)
  closeMobilePanelOnResize() {
    if (window.innerWidth > 820 && this.mobilePanel?.classList.contains('open')) {
      this.mobilePanel.classList.remove('open');
      this.hamburger.classList.remove('active');
      this.hamburger.setAttribute('aria-expanded', 'false');
    }
  }
}

// initialize when DOM fully loaded
document.addEventListener('DOMContentLoaded', () => {
  new LuxeNavbar();

  // additional subtle: handle dropdown toggle for mobile inside (clicks on header?)
  // make houses header open dropdown on click in mobile
  const mobileDropdownHeader = document.querySelector('.mobile-dropdown-header');
  if (mobileDropdownHeader) {
    mobileDropdownHeader.addEventListener('click', (e) => {
      // if the target is not the arrow, still toggle? but we let arrow handle. 
      // But for easier tap: you could allow whole header tap except arrow
      if (!e.target.classList.contains('dropdown-arrow')) {
        document.getElementById('mobileDropdown')?.classList.toggle('open');
      }
    });
  }

  // prevent dropdown link from toggling weirdness
  document.querySelectorAll('.mobile-dropdown-link').forEach(l => {
    l.addEventListener('click', (e) => e.stopPropagation());
  });
});