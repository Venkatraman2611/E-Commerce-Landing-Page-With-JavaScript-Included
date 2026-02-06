/* ===================================
   ELYSARA E-COMMERCE - JAVASCRIPT
   =================================== */

// Wait for DOM to be fully loaded before executing scripts
document.addEventListener('DOMContentLoaded', function() {
    
    /* ===================================
       1. MOBILE MENU TOGGLE
       =================================== */
    
    const menuToggle = document.querySelector('.header__menu-toggle');
    const nav = document.querySelector('.header__nav');
    const body = document.body;
    
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function() {
            // Toggle the menu open/closed
            const isOpen = nav.style.left === '0px';
            
            if (isOpen) {
                nav.style.left = '-100%';
            } else {
                nav.style.left = '0';
            }
            
            // Animate hamburger icon
            const spans = menuToggle.querySelectorAll('span');
            spans.forEach((span, index) => {
                if (!isOpen) {
                    if (index === 0) span.style.transform = 'rotate(45deg) translateY(8px)';
                    if (index === 1) span.style.opacity = '0';
                    if (index === 2) span.style.transform = 'rotate(-45deg) translateY(-8px)';
                } else {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                }
            });
        });
        
        // Close menu when clicking on nav links
        const navLinks = document.querySelectorAll('.nav__link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    nav.style.left = '-100%';
                    const spans = menuToggle.querySelectorAll('span');
                    spans.forEach(span => {
                        span.style.transform = 'none';
                        span.style.opacity = '1';
                    });
                }
            });
        });
    }
    
    
    /* ===================================
       2. CATEGORIES SLIDER
       =================================== */
    
    const categoriesWrapper = document.querySelector('.categories__wrapper');
    const categoryPrevBtn = document.querySelector('.categories__nav .nav-btn--prev');
    const categoryNextBtn = document.querySelector('.categories__nav .nav-btn--next');
    
    if (categoriesWrapper && categoryPrevBtn && categoryNextBtn) {
        let categoryScrollAmount = 0;
        const categoryCardWidth = 280 + 24; // card width + gap (adjust based on your design)
        
        // Next Button
        categoryNextBtn.addEventListener('click', function() {
            const maxScroll = categoriesWrapper.scrollWidth - categoriesWrapper.clientWidth;
            categoryScrollAmount += categoryCardWidth;
            
            if (categoryScrollAmount > maxScroll) {
                categoryScrollAmount = maxScroll;
            }
            
            categoriesWrapper.scrollTo({
                left: categoryScrollAmount,
                behavior: 'smooth'
            });
        });
        
        // Previous Button
        categoryPrevBtn.addEventListener('click', function() {
            categoryScrollAmount -= categoryCardWidth;
            
            if (categoryScrollAmount < 0) {
                categoryScrollAmount = 0;
            }
            
            categoriesWrapper.scrollTo({
                left: categoryScrollAmount,
                behavior: 'smooth'
            });
        });
        
        // Update scroll amount on manual scroll
        categoriesWrapper.addEventListener('scroll', function() {
            categoryScrollAmount = categoriesWrapper.scrollLeft;
        });
    }
    
    
    /* ===================================
       3. BESTSELLERS - ADD TO CART & WISHLIST
       =================================== */
    
    // Initialize cart and wishlist arrays
    let cart = [];
    let wishlist = [];
    
    // Get cart badge element
    const cartBadge = document.querySelector('.cart-badge');
    
    // Function to update cart badge
    function updateCartBadge() {
        if (cartBadge) {
            cartBadge.textContent = cart.length;
        }
    }
    
    // Add to Cart functionality
    const cartButtons = document.querySelectorAll('.product-card__cart');
    
    cartButtons.forEach((button, index) => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productBrand = productCard.querySelector('.product-card__brand').textContent;
            const productName = productCard.querySelector('.product-card__name').textContent;
            const productPrice = productCard.querySelector('.product-card__price').textContent;
            
            // Create product object
            const product = {
                id: index,
                brand: productBrand,
                name: productName,
                price: productPrice
            };
            
            // Check if product already in cart
            const existingProduct = cart.find(item => item.id === product.id);
            
            if (!existingProduct) {
                cart.push(product);
                updateCartBadge();
                
                // Visual feedback
                this.style.backgroundColor = '#00b36f';
                setTimeout(() => {
                    this.style.backgroundColor = '#00d084';
                }, 300);
                
                // Show alert (in production, you'd use a toast notification)
                alert(`${productName} added to cart!`);
                
                console.log('Cart:', cart);
            } else {
                alert(`${productName} is already in your cart!`);
            }
        });
    });
    
    // Add to Wishlist functionality
    const wishlistButtons = document.querySelectorAll('.product-card__wishlist');
    
    wishlistButtons.forEach((button, index) => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productBrand = productCard.querySelector('.product-card__brand').textContent;
            const productName = productCard.querySelector('.product-card__name').textContent;
            const productPrice = productCard.querySelector('.product-card__price').textContent;
            const icon = this.querySelector('i');
            
            // Create product object
            const product = {
                id: index,
                brand: productBrand,
                name: productName,
                price: productPrice
            };
            
            // Check if product already in wishlist
            const existingIndex = wishlist.findIndex(item => item.id === product.id);
            
            if (existingIndex === -1) {
                // Add to wishlist
                wishlist.push(product);
                icon.classList.remove('far');
                icon.classList.add('fas');
                this.style.backgroundColor = '#ff6b6b';
                this.style.color = '#fff';
                
                alert(`${productName} added to wishlist!`);
            } else {
                // Remove from wishlist
                wishlist.splice(existingIndex, 1);
                icon.classList.remove('fas');
                icon.classList.add('far');
                this.style.backgroundColor = '#fff';
                this.style.color = '';
                
                alert(`${productName} removed from wishlist!`);
            }
            
            console.log('Wishlist:', wishlist);
        });
    });
    
    
    /* ===================================
       4. EXCLUSIVE OFFER - COUNTDOWN TIMER
       =================================== */
    
    const daysElement = document.getElementById('days');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    
    if (daysElement && hoursElement && minutesElement && secondsElement) {
        // Set the countdown end date (7 days from now)
        const countdownDate = new Date().getTime() + (7 * 24 * 60 * 60 * 1000);
        
        // Update countdown every second
        const countdownInterval = setInterval(function() {
            // Get current time
            const now = new Date().getTime();
            
            // Calculate time remaining
            const distance = countdownDate - now;
            
            // Calculate days, hours, minutes, seconds
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            // Format numbers to always show 2 digits
            const formatNumber = (num) => num.toString().padStart(2, '0');
            
            // Update DOM elements
            daysElement.textContent = formatNumber(days);
            hoursElement.textContent = formatNumber(hours);
            minutesElement.textContent = formatNumber(minutes);
            secondsElement.textContent = formatNumber(seconds);
            
            // If countdown is finished
            if (distance < 0) {
                clearInterval(countdownInterval);
                daysElement.textContent = '00';
                hoursElement.textContent = '00';
                minutesElement.textContent = '00';
                secondsElement.textContent = '00';
            }
        }, 1000);
    }
    
    
    /* ===================================
       5. TESTIMONIALS SLIDER
       =================================== */
    
    const testimonialsWrapper = document.querySelector('.testimonials__wrapper');
    const testimonialPrevBtn = document.querySelector('.testimonials__nav .nav-btn--prev');
    const testimonialNextBtn = document.querySelector('.testimonials__nav .nav-btn--next');
    
    if (testimonialsWrapper && testimonialPrevBtn && testimonialNextBtn) {
        let currentTestimonialIndex = 0;
        const testimonialCards = document.querySelectorAll('.testimonial-card');
        const totalTestimonials = testimonialCards.length;
        
        // Calculate how many cards to show based on screen width
        function getCardsToShow() {
            if (window.innerWidth <= 480) return 1;
            if (window.innerWidth <= 768) return 2;
            return 3;
        }
        
        // Function to update slider position
        function updateTestimonialSlider() {
            const cardsToShow = getCardsToShow();
            const cardWidth = testimonialCards[0].offsetWidth;
            const gap = 32; // Gap between cards (adjust based on your CSS)
            const moveAmount = (cardWidth + gap) * currentTestimonialIndex;
            
            testimonialsWrapper.style.transform = `translateX(-${moveAmount}px)`;
        }
        
        // Next Button
        testimonialNextBtn.addEventListener('click', function() {
            const cardsToShow = getCardsToShow();
            const maxIndex = totalTestimonials - cardsToShow;
            
            if (currentTestimonialIndex < maxIndex) {
                currentTestimonialIndex++;
                updateTestimonialSlider();
            }
        });
        
        // Previous Button
        testimonialPrevBtn.addEventListener('click', function() {
            if (currentTestimonialIndex > 0) {
                currentTestimonialIndex--;
                updateTestimonialSlider();
            }
        });
        
        // Reset slider on window resize
        window.addEventListener('resize', function() {
            currentTestimonialIndex = 0;
            updateTestimonialSlider();
        });
    }
    
    
    /* ===================================
       6. SIGNUP FORM VALIDATION
       =================================== */
    
    const signupForm = document.querySelector('.signup-card__form form');
    
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent default form submission
            
            // Get form fields
            const firstName = document.getElementById('first-name');
            const lastName = document.getElementById('last-name');
            const email = document.getElementById('email');
            const password = document.getElementById('password');
            const terms = document.getElementById('terms');
            
            // Reset any previous error states
            const inputs = [firstName, lastName, email, password];
            inputs.forEach(input => {
                input.style.borderColor = '#d0d0d0';
            });
            
            let isValid = true;
            let errorMessage = '';
            
            // Validate First Name
            if (firstName.value.trim() === '') {
                firstName.style.borderColor = '#ff6b6b';
                errorMessage += 'First name is required.\n';
                isValid = false;
            }
            
            // Validate Last Name
            if (lastName.value.trim() === '') {
                lastName.style.borderColor = '#ff6b6b';
                errorMessage += 'Last name is required.\n';
                isValid = false;
            }
            
            // Validate Email
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email.value.trim() === '') {
                email.style.borderColor = '#ff6b6b';
                errorMessage += 'Email is required.\n';
                isValid = false;
            } else if (!emailPattern.test(email.value)) {
                email.style.borderColor = '#ff6b6b';
                errorMessage += 'Please enter a valid email address.\n';
                isValid = false;
            }
            
            // Validate Password
            if (password.value.trim() === '') {
                password.style.borderColor = '#ff6b6b';
                errorMessage += 'Password is required.\n';
                isValid = false;
            } else if (password.value.length < 6) {
                password.style.borderColor = '#ff6b6b';
                errorMessage += 'Password must be at least 6 characters long.\n';
                isValid = false;
            }
            
            // Validate Terms and Conditions
            if (!terms.checked) {
                errorMessage += 'You must agree to the Terms & Conditions.\n';
                isValid = false;
            }
            
            // If form is valid
            if (isValid) {
                // Create user object
                const user = {
                    firstName: firstName.value.trim(),
                    lastName: lastName.value.trim(),
                    email: email.value.trim(),
                    password: password.value
                };
                
                console.log('User registered:', user);
                
                // Show success message
                alert('Registration successful! Welcome to Elysara.');
                
                // Reset form
                signupForm.reset();
                
                // In a real application, you would send this data to a server
                // Example: fetch('/api/register', { method: 'POST', body: JSON.stringify(user) })
            } else {
                // Show error message
                alert(errorMessage);
            }
        });
        
        // Real-time validation on input
        const formInputs = signupForm.querySelectorAll('.form-input');
        formInputs.forEach(input => {
            input.addEventListener('input', function() {
                if (this.value.trim() !== '') {
                    this.style.borderColor = '#d0d0d0';
                }
            });
        });
    }
    
    
  
    
    
    
    
    /* ===================================
       7. NEWSLETTER FORM SUBMISSION
       =================================== */
    
    const newsletterForm = document.querySelector('.footer__newsletter');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('.footer__newsletter-input');
            const email = emailInput.value.trim();
            
            // Simple email validation
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (email === '') {
                alert('Please enter your email address.');
                return;
            }
            
            if (!emailPattern.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // Success
            alert('Thank you for subscribing to our newsletter!');
            console.log('Newsletter subscription:', email);
            
            // Reset form
            emailInput.value = '';
            
            // In a real application, you would send this to a server
            // Example: fetch('/api/newsletter', { method: 'POST', body: JSON.stringify({ email }) })
        });
    }
    
}); // End of DOMContentLoaded
