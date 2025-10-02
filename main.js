

document.addEventListener('DOMContentLoaded', function() {
    // Cart functionality
    let cartCount = 0;
    const cartButton = document.querySelector('.btn-primary');
    
    if (cartButton && cartButton.textContent.includes('Cart')) {
        cartButton.addEventListener('click', function() {
            // Basic cart toggle functionality
            alert('Cart clicked! Cart functionality coming soon.');
        });
    }
    
    // Login button functionality
    const loginButton = document.querySelector('.btn-secondary');
    if (loginButton && loginButton.textContent.includes('Log in')) {
        loginButton.addEventListener('click', function() {
            alert('Login functionality coming soon!');
        });
    }
    
    // Shop Now button functionality
    const shopButton = document.querySelector('.btn-large');
    if (shopButton) {
        shopButton.addEventListener('click', function() {
            // Redirect to catalog page
            window.location.href = 'catalog.html';
        });
    }
    
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Mobile menu toggle (if needed in future)
    const mobileMenuToggle = () => {
        // Mobile menu functionality can be added here
        console.log('Mobile menu toggle ready');
    };
    
    // Add to cart animation
    const addToCart = (itemName) => {
        cartCount++;
        if (cartButton) {
            cartButton.textContent = `Cart (${cartCount})`;
        }
        
        // Simple animation feedback
        const feedback = document.createElement('div');
        feedback.textContent = `${itemName} added to cart!`;
        feedback.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #ffffff;
            color: #000000;
            padding: 1rem;
            border-radius: 4px;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(feedback);
        
        setTimeout(() => {
            feedback.remove();
        }, 3000);
    };
    
    // Search functionality placeholder
    const searchProducts = (query) => {
        console.log(`Searching for: ${query}`);
        // Search functionality can be implemented here
    };
    
    // Initialize any additional features
    console.log( 'Website Initialized Successfully!');
});
