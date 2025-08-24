const testimonials = [
    {
        text: "These are the most comfortable shoes I've ever worn! I bought a pair for running and ended up getting another for everyday use.",
        author: "Sarah Johnson"
    },
    {
        text: "The quality is exceptional. I've had my boots for over a year now and they still look brand new despite all the hiking I've done.",
        author: "Michael Thompson"
    },
    {
        text: "Fast shipping and perfect fit. I'll definitely be shopping here again for all my footwear needs!",
        author: "Jessica Williams"
    }
];

document.addEventListener('DOMContentLoaded', function() {
    let currentTestimonial = 0;
    const testimonialElement = document.querySelector('.testimonial');
    
    function rotateTestimonials() {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        testimonialElement.innerHTML = `
            <p class="testimonial-text">"${testimonials[currentTestimonial].text}"</p>
            <p class="testimonial-author">- ${testimonials[currentTestimonial].author}</p>
        `;
    }
    setInterval(rotateTestimonials, 5000);
    
    const addToCartButtons = document.querySelectorAll('.product .btn');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const originalText = this.textContent;
            this.textContent = 'Added to Cart!';
            this.style.backgroundColor = '#4CAF50';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = '#ff5a5f';
            }, 1500);
        });
    });
    
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            
            if (!emailInput.value || !isValidEmail(emailInput.value)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            alert('Thank you for subscribing to our newsletter!');
            emailInput.value = '';
        });
    }
});

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}