// Set active nav link based on current page
document. querySelectorAll('.nav-links a').forEach(link => {
    if (link.href === window.location.href) {
        link.classList.add('active');
    }
    
    link.addEventListener('click', function() {
        document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// Projects Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('. project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        
        // Add active class to clicked button
        btn. classList.add('active');
        
        // Get filter value
        const filterValue = btn.getAttribute('data-filter');
        
        // Filter projects
        projectCards.forEach(card => {
            if (filterValue === 'all') {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                }, 0);
            } else if (card.getAttribute('data-category') === filterValue) {
                card.style. display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                }, 0);
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document. getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document. getElementById('message').value;
        
        // Simple validation
        if (name && email && subject && message) {
            // Simulate sending
            alert('Terima kasih!  Pesan Anda telah dikirim.  Saya akan menghubungi Anda segera.');
            
            // Reset form
            contactForm.reset();
        } else {
            alert('Mohon isi semua field yang diperlukan.');
        }
    });
}

// Smooth scroll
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

// Add scroll animation for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry. target);
        }
    });
}, observerOptions);

// Observe skill bars on about page
document.querySelectorAll('.skill-progress').forEach(el => {
    el.style.opacity = '0';
    el.style.transition = 'width 1s ease-out';
    observer.observe(el);
});

console.log('Portofolio dimuat dengan sukses!');