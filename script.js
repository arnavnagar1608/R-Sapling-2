document.addEventListener('DOMContentLoaded', () => {
    // Navbar mobile toggle
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav-links');
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });
    }

    // Testimonial Slider Logic
    const cards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    let currentIndex = 0;

    function showSlide(index) {
        // Handle bounds
        if (index >= cards.length) currentIndex = 0;
        if (index < 0) currentIndex = cards.length - 1;

        // Hide all cards and remove active from all dots
        cards.forEach(card => card.style.display = 'none');
        dots.forEach(dot => dot.classList.remove('active'));

        // Show current
        cards[currentIndex].style.display = 'block';
        dots[currentIndex].classList.add('active');
    }

    // Event Listeners for buttons
    nextBtn.addEventListener('click', () => {
        currentIndex++;
        showSlide(currentIndex);
    });

    prevBtn.addEventListener('click', () => {
        currentIndex--;
        showSlide(currentIndex);
    });

    // Event Listeners for dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index;
            showSlide(currentIndex);
        });
    });

    // Auto slide every 5 seconds
    setInterval(() => {
        currentIndex++;
        showSlide(currentIndex);
    }, 5000);
});
