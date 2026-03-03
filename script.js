// =========================================
// NAVIGATION
// =========================================
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('open');
    });
}

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('open');
    });
});

// Active navigation on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// =========================================
// SCROLL TO TOP BUTTON
// =========================================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('active');
    } else {
        scrollTopBtn.classList.remove('active');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// =========================================
// SMOOTH SCROLLING FOR ALL ANCHOR LINKS
// =========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// =========================================
// SCROLL SLIDE ANIMATIONS
// =========================================
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Stagger children of .reveal-stagger containers
document.querySelectorAll('.reveal-stagger').forEach(container => {
    Array.from(container.children).forEach((child, i) => {
        child.classList.add('reveal', 'slide-up');
        child.style.transitionDelay = (i * 0.13) + 's';
        revealObserver.observe(child);
    });
});

// =========================================
// HEADER BACKGROUND ON SCROLL
// =========================================
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = '#fff';
        header.style.backdropFilter = 'none';
    }
});

// =========================================
// LOADING ANIMATION
// =========================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// =========================================
// CARD HOVER EFFECTS
// =========================================
const cards = document.querySelectorAll('.action-card, .program-card, .mv-card, .team-card');
cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// =========================================
// FORM INPUT ANIMATIONS
// =========================================
const inputs = document.querySelectorAll('input, textarea');
inputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.style.transform = 'scale(1.02)';
        this.style.transition = 'transform 0.2s ease';
    });
    
    input.addEventListener('blur', function() {
        this.style.transform = 'scale(1)';
    });
});

// =========================================
// PREVENT FORM RESUBMISSION ON REFRESH
// =========================================
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

// =========================================
// CONSOLE MESSAGE
// =========================================
console.log('%c ClenorX Foundation ', 'background: #2563eb; color: #fff; font-size: 20px; padding: 10px; border-radius: 5px;');
console.log('%c Empowering through Financial Literacy ', 'color: #2563eb; font-size: 14px;');
console.log('Website developed with ❤️ for social impact');

// =========================================
// BOOKMARK BUTTON
// =========================================
const bookmarkBtn = document.getElementById('bookmarkBtn');
if (bookmarkBtn) {
    bookmarkBtn.addEventListener('click', function() {
        const url = window.location.href;
        const title = document.title;
        if (window.sidebar && window.sidebar.addPanel) {
            // Firefox <=22
            window.sidebar.addPanel(title, url, '');
        } else if (window.external && ('AddFavorite' in window.external)) {
            // IE Favorites
            window.external.AddFavorite(url, title);
        } else {
            // Modern browsers
            alert('Press Ctrl+D (Windows) or Cmd+D (Mac) to bookmark this page.');
        }
    });
}
