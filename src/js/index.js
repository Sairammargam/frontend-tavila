document.addEventListener("DOMContentLoaded", () => {
  console.log("Travila site loaded successfully 🚀");
  

  initTabs();
  initCarousels();
  initSmoothScroll();
  initMobileMenu();
});

// Tab functionality for search widget
function initTabs() {
  const tabs = document.querySelectorAll('[class*="tab"]');
  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      // Remove active class from all tabs
      tabs.forEach(t => {
        t.classList.remove('bg-black', 'text-white');
        t.classList.add('text-gray-600');
      });
      // Add active class to clicked tab
      this.classList.add('bg-black', 'text-white');
      this.classList.remove('text-gray-600');
    });
  });
}

// Carousel functionality for tours, testimonials, and flight deals
function initCarousels() {

  const tourCarousel = document.querySelector('.tour-carousel');
  if (tourCarousel) {
    let currentIndex = 0;
    const items = tourCarousel.querySelectorAll('.tour-card');
    const prevBtn = tourCarousel.querySelector('.carousel-prev');
    const nextBtn = tourCarousel.querySelector('.carousel-next');
    
    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + items.length) % items.length;
        updateCarousel(items, currentIndex);
      });
      
      nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % items.length;
        updateCarousel(items, currentIndex);
      });
    }
  }
}

function updateCarousel(items, index) {
  items.forEach((item, i) => {
    item.style.display = i === index ? 'block' : 'none';
  });
}

// Smooth scroll 
function initSmoothScroll() {
  document.querySelectorAll("a[href^='#']").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

// Mobile menu toggle
function initMobileMenu() {
  const menuButton = document.querySelector('.mobile-menu-button');
  const menu = document.querySelector('.mobile-menu');
  
  if (menuButton && menu) {
    menuButton.addEventListener('click', () => {
      menu.classList.toggle('hidden');
    });
  }
}

// Add fade-in animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
  observer.observe(section);
});