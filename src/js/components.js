// Smooth scroll
document.querySelectorAll("a[href^='#']").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Heart icon toggle 
document.addEventListener('DOMContentLoaded', () => {
  const heartButtons = document.querySelectorAll('button');
  
  heartButtons.forEach(button => {
    if (button.textContent.includes('❤️') || button.textContent.includes('🤍')) {
      button.addEventListener('click', function(e) {
        e.stopPropagation();
        const isActive = this.textContent.includes('❤️');
        this.textContent = isActive ? '🤍' : '❤️';
        this.classList.toggle('active');
      });
    }
  });
});

// Newsletter form submission
const newsletterForms = document.querySelectorAll('form, input[type="email"]');
newsletterForms.forEach(form => {
  if (form.tagName === 'INPUT') {
    form.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleNewsletterSubmit(this.value);
      }
    });
  } else {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const emailInput = this.querySelector('input[type="email"]');
      if (emailInput) {
        handleNewsletterSubmit(emailInput.value);
      }
    });
  }
});

function handleNewsletterSubmit(email) {
  if (email && email.includes('@')) {
    alert('Thank you for subscribing! You will receive our best deals soon.');
    // Here you would typically send the email to your backend
    console.log('Newsletter subscription:', email);
  } else {
    alert('Please enter a valid email address.');
  }
}

// Add loading state to buttons
document.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', function() {
    if (this.classList.contains('btn-primary') || this.textContent.includes('Book Now') || this.textContent.includes('Subscribe')) {
      const originalText = this.textContent;
      this.textContent = 'Loading...';
      this.disabled = true;
      
      setTimeout(() => {
        this.textContent = originalText;
        this.disabled = false;
      }, 1000);
    }
  });
});

// scroll to top functionality
window.addEventListener('scroll', () => {
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollTopButton = document.querySelector('.scroll-to-top');
  
  if (scrollTopButton) {
    if (scrollTop > 300) {
      scrollTopButton.classList.remove('hidden');
    } else {
      scrollTopButton.classList.add('hidden');
    }
  }
});

