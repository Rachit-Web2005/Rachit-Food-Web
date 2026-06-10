// 1. Scroll-Reveal Animation
const revealSteps = () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.2 });

    const cards = document.querySelectorAll('.step-card');
    cards.forEach(card => observer.observe(card));
};

// 2. Expandable "Learn More" Detail
const initLearnMoreDetails = () => {
    const cards = document.querySelectorAll('.step-card');
    
    cards.forEach(card => {
        card.addEventListener('click', () => {
            // Toggle a 'selected' state
            const isExpanded = card.classList.contains('active-step');
            
            // Remove active state from others
            cards.forEach(c => c.classList.remove('active-step'));
            
            // If it wasn't expanded, expand it now
            if (!isExpanded) {
                card.classList.add('active-step');
                console.log(`User is viewing details for: ${card.querySelector('h3').innerText}`);
            }
        });
    });
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    revealSteps();
    initLearnMoreDetails();
});