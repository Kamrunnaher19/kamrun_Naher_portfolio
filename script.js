// Smooth scroll for navigation
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Scroll to section function
function scrollToSection(sectionId) {
    const target = document.querySelector(sectionId);
    target.scrollIntoView({ behavior: 'smooth' });
}

// Button click alert
document.querySelectorAll('.cta-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        if (this.textContent.includes('View Details')) {
            alert('Case Study: Organic growth led to 200+ brand mentions and 50% engagement boost!');
        }
    });
});