// Language switching functionality
let currentLang = 'en';

const translations = {
  en: {
    'CarePharm': 'CarePharm',
    'صيدلية العناية': 'CarePharm',
    'Home': 'Home',
    'الرئيسية': 'Home',
    'About': 'About',
    'من نحن': 'About',
    'Services': 'Services',
    'خدماتنا': 'Services',
    'Contact': 'Contact',
    'اتصل بنا': 'Contact',
    'Your Health, Our Priority': 'Your Health, Our Priority',
    'صحتك أولويتنا': 'Your Health, Our Priority'
  },
  ar: {
    'CarePharm': 'صيدلية العناية',
    'صيدلية العناية': 'صيدلية العناية',
    'Home': 'الرئيسية',
    'الرئيسية': 'الرئيسية',
    'About': 'من نحن',
    'من نحن': 'من نحن',
    'Services': 'خدماتنا',
    'خدماتنا': 'خدماتنا',
    'Contact': 'اتصل بنا',
    'اتصل بنا': 'اتصل بنا',
    'Your Health, Our Priority': 'صحتك أولويتنا',
    'صحتك أولويتنا': 'صحتك أولويتنا'
  }
};

// DOM elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const langEnBtn = document.getElementById('lang-en');
const langArBtn = document.getElementById('lang-ar');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
  initializeLanguage();
  initializeNavigation();
  initializeSmoothScrolling();
  initializeFormHandling();
  initializeScrollEffects();
});

// Language switching
function initializeLanguage() {
  // Load saved language or default to English
  const savedLang = localStorage.getItem('preferredLanguage') || 'en';
  switchLanguage(savedLang);
  
  langEnBtn.addEventListener('click', () => switchLanguage('en'));
  langArBtn.addEventListener('click', () => switchLanguage('ar'));
}

function switchLanguage(lang) {
  currentLang = lang;
  const html = document.documentElement;
  
  // Update HTML attributes
  html.setAttribute('lang', lang);
  html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  
  // Update body class for styling
  document.body.classList.toggle('rtl', lang === 'ar');
  
  // Update all elements with data attributes
  const elements = document.querySelectorAll('[data-en][data-ar]');
  elements.forEach(element => {
    const text = element.getAttribute(`data-${lang}`);
    if (text) {
      if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
        element.placeholder = text;
      } else {
        element.textContent = text;
      }
    }
  });
  
  // Update language button states
  langEnBtn.classList.toggle('active', lang === 'en');
  langArBtn.classList.toggle('active', lang === 'ar');
  
  // Save preference
  localStorage.setItem('preferredLanguage', lang);
  
  // Update form labels
  updateFormLabels();
}

function updateFormLabels() {
  const labels = document.querySelectorAll('form label');
  labels.forEach(label => {
    const text = label.getAttribute(`data-${currentLang}`);
    if (text) {
      label.textContent = text;
    }
  });
}

// Navigation functionality
function initializeNavigation() {
  // Mobile menu toggle
  hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });
  
  // Close mobile menu when clicking on a link
  const navLinks = document.querySelectorAll('.nav-menu a');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
  
  // Close mobile menu when clicking outside
  document.addEventListener('click', function(e) {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
  
  // Update navigation on scroll
  window.addEventListener('scroll', updateNavigationOnScroll);
}

function updateNavigationOnScroll() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
  } else {
    navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
  }
}

// Smooth scrolling
function initializeSmoothScrolling() {
  const navLinks = document.querySelectorAll('a[href^="#"]');
  const heroButtons = document.querySelectorAll('.hero-buttons button');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // Hero button actions
  heroButtons.forEach(button => {
    button.addEventListener('click', function() {
      const buttonText = this.textContent.trim();
      if (buttonText.includes('Services') || buttonText.includes('خدماتنا')) {
        document.querySelector('#services').scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      } else if (buttonText.includes('Contact') || buttonText.includes('اتصل بنا')) {
        document.querySelector('#contact').scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Form handling
function initializeFormHandling() {
  const form = document.querySelector('.contact-form form');
  
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      handleFormSubmission(this);
    });
    
    // Add floating label effect
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.addEventListener('blur', function() {
        if (this.value.trim() !== '') {
          this.classList.add('has-value');
        } else {
          this.classList.remove('has-value');
        }
      });
    });
  }
}

function handleFormSubmission(form) {
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);
  
  // Show success message
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  
  submitBtn.textContent = currentLang === 'en' ? 'Sending...' : 'جاري الإرسال...';
  submitBtn.disabled = true;
  
  // Simulate form submission
  setTimeout(() => {
    alert(currentLang === 'en' 
      ? 'Thank you for your message! We will get back to you soon.' 
      : 'شكراً لرسالتك! سنتواصل معك قريباً.');
    
    form.reset();
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
    
    // Remove has-value class from inputs
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => input.classList.remove('has-value'));
  }, 2000);
}

// Scroll effects and animations
function initializeScrollEffects() {
  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observe animated elements
  const animatedElements = document.querySelectorAll(
    '.hero-content, .service-card, .feature, .contact-item'
  );
  
  animatedElements.forEach(el => {
    el.style.animationPlayState = 'paused';
    observer.observe(el);
  });
  
  // Parallax effect for hero image
  window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero-image');
    
    if (parallax && scrolled < window.innerHeight) {
      const speed = scrolled * 0.3;
      parallax.style.transform = `translateY(${speed}px)`;
    }
  });
}

// Utility functions
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Handle window resize
window.addEventListener('resize', debounce(function() {
  // Close mobile menu on resize to desktop
  if (window.innerWidth > 768) {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
  }
}, 250));

// Keyboard navigation
document.addEventListener('keydown', function(e) {
  // ESC key closes mobile menu
  if (e.key === 'Escape') {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// Preload images for better performance
function preloadImages() {
  const images = [
    'https://images.pexels.com/photos/3786126/pexels-photo-3786126.jpeg',
    'https://images.pexels.com/photos/3683107/pexels-photo-3683107.jpeg',
    'https://images.pexels.com/photos/4047146/pexels-photo-4047146.jpeg',
    'https://images.pexels.com/photos/6823567/pexels-photo-6823567.jpeg',
    'https://images.pexels.com/photos/3402700/pexels-photo-3402700.jpeg'
  ];
  
  images.forEach(src => {
    const img = new Image();
    img.src = src;
  });
}

// Initialize image preloading
preloadImages();