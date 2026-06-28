import './style.css';

// DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initScrollAnimations();
  initCounterAnimation();
  initContactForm();
  initBackToTop();
  initSmoothScroll();
  initActiveNavLink();
  initProductFilters();
  initGalleryThumbnails();
  initParallaxEffects();
});

// Navbar scroll effect
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// Scroll animations
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Add staggered animation for children
        const children = entry.target.querySelectorAll('.animate-child');
        children.forEach((child, index) => {
          child.style.animationDelay = `${index * 0.1}s`;
          child.classList.add('animate-in');
        });
      }
    });
  }, observerOptions);

  // Observe all cards and sections
  const animatedElements = document.querySelectorAll(
    '.product-card, .category-card, .service-card, .team-card, .stat-item, .testimonial-card, .contact-method, .section-header'
  );

  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // Add visible class styles
  const style = document.createElement('style');
  style.textContent = `
    .visible {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(style);
}

// Counter animation
function initCounterAnimation() {
  const counters = document.querySelectorAll('.counter');

  const observerOptions = {
    threshold: 0.5
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
  const target = parseInt(element.getAttribute('data-target'));
  const duration = 2500;
  const startTime = performance.now();

  function updateCounter(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Easing function for smoother animation
    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
    const current = Math.floor(target * easeOutQuart);

    element.textContent = formatNumber(current);

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    }
  }

  requestAnimationFrame(updateCounter);
}

function formatNumber(num) {
  return num.toLocaleString();
}

// Contact form handling
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Create success notification
    const notification = document.createElement('div');
    notification.className = 'notification-toast';
    notification.innerHTML = `
      <div class="notification-content">
        <i class="bi bi-check-circle-fill notification-icon"></i>
        <div class="notification-text">
          <strong>Message Sent!</strong>
          <p>We'll get back to you within 24 hours.</p>
        </div>
      </div>
    `;

    // Add styles for notification
    notification.style.cssText = `
      position: fixed;
      bottom: 30px;
      left: 50%;
      transform: translateX(-50%) translateY(100px);
      background: linear-gradient(135deg, #1A2F4A 0%, #0F1D32 100%);
      border: 1px solid rgba(201, 162, 39, 0.3);
      border-radius: 16px;
      padding: 1rem 1.5rem;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
      z-index: 10000;
      opacity: 0;
      transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    `;

    const contentStyle = `
      display: flex;
      align-items: center;
      gap: 1rem;
    `;

    const iconStyle = `
      font-size: 1.5rem;
      color: #C9A227;
    `;

    notification.querySelector('.notification-content').style.cssText = contentStyle;
    notification.querySelector('.notification-icon').style.cssText = iconStyle;
    notification.querySelector('.notification-text').style.cssText = 'color: #F8FAFC;';
    notification.querySelector('strong').style.cssText = 'display: block; font-size: 1rem; margin-bottom: 0.25rem;';
    notification.querySelector('p').style.cssText = 'margin: 0; font-size: 0.85rem; color: #94A3B8;';

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
      notification.style.opacity = '1';
      notification.style.transform = 'translateX(-50%) translateY(0)';
    }, 50);

    // Remove after delay
    setTimeout(() => {
      notification.style.opacity = '0';
      notification.style.transform = 'translateX(-50%) translateY(100px)';
      setTimeout(() => notification.remove(), 500);
    }, 4000);

    form.reset();
  });
}

// Back to top button
function initBackToTop() {
  const backToTop = document.createElement('a');
  backToTop.href = '#hero';
  backToTop.className = 'back-to-top';
  backToTop.innerHTML = '<i class="bi bi-arrow-up"></i>';
  document.body.appendChild(backToTop);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Smooth scroll for anchor links
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();

      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// Active nav link based on scroll position
function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

  window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      const sectionHeight = section.offsetHeight;

      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// Product filters
function initProductFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const products = document.querySelectorAll('[data-category]');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      // Animate products
      products.forEach(product => {
        const category = product.getAttribute('data-category');

        if (filter === 'all' || category === filter) {
          product.style.display = 'block';
          product.style.opacity = '0';
          product.style.transform = 'scale(0.9)';

          setTimeout(() => {
            product.style.opacity = '1';
            product.style.transform = 'scale(1)';
          }, 100);
        } else {
          product.style.opacity = '0';
          product.style.transform = 'scale(0.9)';
          setTimeout(() => {
            product.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

// Gallery thumbnails
function initGalleryThumbnails() {
  const thumbs = document.querySelectorAll('.gallery-thumbs .thumb');
  const mainImg = document.querySelector('.gallery-main img');

  if (!mainImg) return;

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      // Update active state
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');

      // Update main image with animation
      const newSrc = thumb.querySelector('img').src.replace('w=200', 'w=800');
      mainImg.style.opacity = '0';
      mainImg.style.transform = 'scale(0.95)';

      setTimeout(() => {
        mainImg.src = newSrc;
        mainImg.style.opacity = '1';
        mainImg.style.transform = 'scale(1)';
      }, 200);
    });
  });
}

// Parallax effects
function initParallaxEffects() {
  const orbs = document.querySelectorAll('.hero-gradient-orb');
  const heroProduct = document.querySelector('.hero-product-frame');

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;

    // Parallax for orbs
    orbs.forEach((orb, index) => {
      const speed = (index + 1) * 0.1;
      orb.style.transform = `translateY(${scrolled * speed}px)`;
    });

    // Parallax for hero product
    if (heroProduct && scrolled < 800) {
      heroProduct.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
  });
}

// Close mobile menu on link click
document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const navbarToggler = document.querySelector('.navbar-toggler');

    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
      navbarToggler.click();
    }
  });
});

// Product card interactions
document.querySelectorAll('.overlay-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const action = btn.querySelector('i').className;

    if (action.includes('eye')) {
      showNotification('Quick view feature coming soon!', 'info');
    } else if (action.includes('heart')) {
      showNotification('Added to wishlist!', 'success');
      btn.style.background = '#FF6B6B';
    } else if (action.includes('cart')) {
      showNotification('Product added to cart!', 'success');
    }
  });
});

// Newsletter form
document.querySelector('.newsletter-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  showNotification('Thank you for subscribing!', 'success');
  e.target.reset();
});

// Show notification
function showNotification(message, type = 'success') {
  const existing = document.querySelector('.toast-notification');
  if (existing) existing.remove();

  const notification = document.createElement('div');
  notification.className = 'toast-notification';
  notification.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: linear-gradient(135deg, #1A2F4A 0%, #0F1D32 100%);
    border: 1px solid rgba(201, 162, 39, 0.3);
    border-radius: 16px;
    padding: 1rem 1.5rem;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
    z-index: 10000;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    animation: slideInRight 0.5s ease forwards;
  `;

  const iconClass = type === 'success' ? 'bi-check-circle-fill' : 'bi-info-circle-fill';
  notification.innerHTML = `
    <i class="bi ${iconClass}" style="color: #C9A227; font-size: 1.25rem;"></i>
    <span style="color: #F8FAFC; font-size: 0.95rem;">${message}</span>
  `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.5s ease forwards';
    setTimeout(() => notification.remove(), 500);
  }, 3000);
}

// Add animation keyframes
const animationStyles = document.createElement('style');
animationStyles.textContent = `
  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(100px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes slideOutRight {
    from {
      opacity: 1;
      transform: translateX(0);
    }
    to {
      opacity: 0;
      transform: translateX(100px);
    }
  }
`;
document.head.appendChild(animationStyles);

// Add to cart button animations
document.querySelectorAll('.btn-gold').forEach(btn => {
  btn.addEventListener('click', function(e) {
    if (this.textContent.includes('Add to Cart')) {
      e.preventDefault();
      const originalText = this.innerHTML;
      this.innerHTML = '<i class="bi bi-check-lg me-2"></i>Added!';
      this.style.background = 'linear-gradient(135deg, #10B981 0%, #34D399 100%)';

      setTimeout(() => {
        this.innerHTML = originalText;
        this.style.background = '';
      }, 2000);
    }
  });
});

// Mouse move parallax for hero section
const heroSection = document.querySelector('.hero-section');
if (heroSection) {
  heroSection.addEventListener('mousemove', (e) => {
    const productImage = document.querySelector('.hero-product-image');
    if (!productImage) return;

    const rect = heroSection.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (e.clientY - rect.top - rect.height / 2) / rect.height;

    productImage.style.transform = `
      translateY(${-15 + y * -10}px)
      rotate(${x * 2}deg)
      scale(1.02)
    `;
  });

  heroSection.addEventListener('mouseleave', () => {
    const productImage = document.querySelector('.hero-product-image');
    if (productImage) {
      productImage.style.transform = '';
    }
  });
}
