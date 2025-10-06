document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active'); // Optional: Add a class to animate hamburger
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active'); // Optional: Remove class for hamburger animation
        });
    });

    // Smooth Scrolling for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });

            // Update active class for nav links
            navLinks.forEach(link => link.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Product Modal Functionality
    const productCards = document.querySelectorAll('.product-card');
    const productModal = document.getElementById('productModal');
    const closeModal = document.querySelector('.modal .close');
    const modalTitle = productModal.querySelector('.modal-title');
    const modalDescription = productModal.querySelector('.modal-description');
    const modalPrice = productModal.querySelector('.modal-price');
    const flavorNotes = productModal.querySelector('.flavor-notes');
    const roastLevel = productModal.querySelector('.roast-level');
    const grindType = productModal.querySelector('.grind-type');
    const productPackage = productModal.querySelector('.product-package');

    const productData = {
        arabica: {
            title: 'ARABICA GOLD RANGE',
            description: 'Sourced from the highlands, these 100% Arabica beans are handpicked and slow-roasted to preserve natural oils and bring out notes of dark chocolate, caramel, and subtle floral undertones. Perfect for French press, pour-over, or espresso lovers seeking luxury in every cup.',
            price: '$849.00',
            flavor: 'Dark Chocolate, Caramel, Floral',
            roast: 'Medium-Dark',
            grind: 'Whole Bean (can be ground to order)'
        },
        regular: {
            title: 'REGULAR BREW RANGE',
            description: 'Our smooth everyday blend is meticulously crafted from a selection of high-quality beans, offering a balanced and consistent flavor profile. Ideal for daily brewing, it delivers a satisfying coffee experience without overwhelming the palate. Perfect for drip coffee, percolator, or espresso machines for a robust start to your day.',
            price: '$599.00',
            flavor: 'Nutty, Earthy, Mild Citrus',
            roast: 'Medium',
            grind: 'Ground (suitable for all brewing methods)'
        }
    };

    productCards.forEach(card => {
        card.addEventListener('click', () => {
            const productType = card.dataset.product;
            const data = productData[productType];

            if (data) {
                modalTitle.textContent = data.title;
                modalDescription.textContent = data.description;
                modalPrice.textContent = data.price;
                flavorNotes.textContent = data.flavor;
                roastLevel.textContent = data.roast;
                grindType.textContent = data.grind;

                // Update product package visual if needed based on product type
                if (productType === 'arabica') {
                    productPackage.style.background = 'linear-gradient(45deg, var(--light-brown), var(--dark-brown))';
                } else {
                    productPackage.style.background = 'linear-gradient(45deg, #A0522D, #6B4226)'; // A slightly different brown
                }

                productModal.style.display = 'block';
            }
        });
    });

    closeModal.addEventListener('click', () => {
        productModal.style.display = 'none';
    });

    window.addEventListener('click', (event) => {
        if (event.target == productModal) {
            productModal.style.display = 'none';
        }
    });

    // Contact Form Submission (Example)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real application, you would send this data to a server
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }

    // Initialize active nav link on load based on current section if applicable
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - navbar.offsetHeight; // Adjust for fixed navbar
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.href.includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Set initial active link
    const navbar = document.querySelector('.navbar');
    const firstSection = document.getElementById('home');
    if (firstSection && window.pageYOffset < firstSection.offsetHeight - navbar.offsetHeight) {
        document.querySelector('.nav-link[href="#home"]').classList.add('active');
    }
});