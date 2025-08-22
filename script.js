// Food data
const foodItems = [
    {
        id: 1,
        name: "Truffle Pizza",
        description: "Wood-fired pizza with black truffle, mozzarella, and wild mushrooms",
        price: 18.99,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGl6emF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=600&q=60",
        fullDescription: "Our signature wood-fired pizza features a thin, crispy crust topped with luxurious black truffle paste, fresh mozzarella di bufala, wild mushrooms, and a drizzle of truffle oil. Finished with fresh arugula and shaved parmesan.",
        ingredients: "Flour, water, yeast, salt, black truffle paste, fresh mozzarella, wild mushrooms (porcini, shiitake), truffle oil, arugula, parmesan cheese.",
        nutrition: {
            calories: 850,
            protein: "38g",
            carbs: "45g",
            fat: "32g"
        }
    },
    {
        id: 2,
        name: "Gourmet Burger",
        description: "Angus beef patty with aged cheddar, caramelized onions, and special sauce",
        price: 16.99,
        image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGJ1cmdlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=600&q=60",
        fullDescription: "Our signature burger features a juicy Angus beef patty grilled to perfection, topped with aged cheddar cheese, caramelized onions, crispy bacon, fresh lettuce, tomato, and our special sauce. Served on a brioche bun with a side of hand-cut fries.",
        ingredients: "Angus beef, brioche bun, cheddar cheese, bacon, onion, lettuce, tomato, special sauce (mayonnaise, ketchup, pickles, spices).",
        nutrition: {
            calories: 980,
            protein: "45g",
            carbs: "52g",
            fat: "55g"
        }
    },
    {
        id: 3,
        name: "Truffle Pasta",
        description: "Fresh fettuccine with black truffle, parmesan, and cream sauce",
        price: 22.99,
        image: "https://images.unsplash.com/photo-1619894991209-42e777c7b1f2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHBhc3RhfGVufDB8fDB8fHww&auto=format&fit=crop&w=600&q=60",
        fullDescription: "Handmade fettuccine pasta tossed in a luxurious cream sauce infused with black truffle and parmesan cheese. Topped with additional shaved truffle and fresh parsley for an exquisite dining experience.",
        ingredients: "Fresh fettuccine, black truffle, heavy cream, parmesan cheese, butter, garlic, parsley, black pepper.",
        nutrition: {
            calories: 720,
            protein: "25g",
            carbs: "65g",
            fat: "42g"
        }
    },
    {
        id: 4,
        name: "Mediterranean Salad",
        description: "Fresh greens with feta, olives, tomatoes, and our signature dressing",
        price: 14.99,
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2FsYWR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=600&q=60",
        fullDescription: "A refreshing blend of crisp mixed greens, juicy cherry tomatoes, cucumber, red onion, Kalamata olives, and creamy feta cheese. Tossed with our signature lemon-herb vinaigrette and topped with toasted pine nuts.",
        ingredients: "Mixed greens, cherry tomatoes, cucumber, red onion, Kalamata olives, feta cheese, pine nuts, lemon-herb vinaigrette.",
        nutrition: {
            calories: 420,
            protein: "12g",
            carbs: "22g",
            fat: "32g"
        }
    },
    {
        id: 5,
        name: "Ribeye Steak",
        description: "Prime ribeye cooked to perfection with herb butter and roasted vegetables",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c3RlYWt8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=600&q=60",
        fullDescription: "A perfectly grilled 12oz prime ribeye steak, cooked to your preference and topped with homemade herb butter. Served with roasted seasonal vegetables and garlic mashed potatoes.",
        ingredients: "Prime ribeye steak, butter, fresh herbs (rosemary, thyme), garlic, seasonal vegetables, potatoes.",
        nutrition: {
            calories: 890,
            protein: "55g",
            carbs: "35g",
            fat: "62g"
        }
    },
    {
        id: 6,
        name: "Chocolate Fondant",
        description: "Warm chocolate cake with a molten center, served with vanilla ice cream",
        price: 9.99,
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGRlc3NlcnR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=600&q=60",
        fullDescription: "A decadent chocolate cake with a warm, molten chocolate center. Served with a scoop of premium vanilla bean ice cream, fresh berries, and a dusting of powdered sugar.",
        ingredients: "Dark chocolate, butter, eggs, sugar, flour, vanilla ice cream, fresh berries, powdered sugar.",
        nutrition: {
            calories: 650,
            protein: "8g",
            carbs: "75g",
            fat: "35g"
        }
    }
];

// DOM Elements
const foodGrid = document.querySelector('.food-grid');
const modalsContainer = document.querySelector('.modals-container');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const newsletterForm = document.getElementById('newsletter-form');
const reservationForm = document.querySelector('.reservation-form');

// Initialize the application
function init() {
    generateFoodCards();
    generateModals();
    setupEventListeners();
    setupScrollAnimations();
}

// Generate food cards
function generateFoodCards() {
    foodItems.forEach(item => {
        const foodCard = document.createElement('div');
        foodCard.className = 'food-card';
        foodCard.setAttribute('data-id', item.id);
        foodCard.innerHTML = `
            <div class="food-card-img">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="food-card-content">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="price">$${item.price.toFixed(2)}</div>
            </div>
        `;
        foodGrid.appendChild(foodCard);
    });
}

// Generate modals
function generateModals() {
    foodItems.forEach(item => {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.id = `modal-${item.id}`;
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${item.name}</h2>
                    <span class="close-modal">&times;</span>
                </div>
                <div class="modal-body">
                    <div class="modal-img">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="modal-details">
                        <h3>Description</h3>
                        <p>${item.fullDescription}</p>
                        
                        <h3>Ingredients</h3>
                        <p>${item.ingredients}</p>
                        
                        <div class="nutrition-info">
                            <div class="nutrition-item">
                                <span>${item.nutrition.calories}</span>
                                Calories
                            </div>
                            <div class="nutrition-item">
                                <span>${item.nutrition.protein}</span>
                                Protein
                            </div>
                            <div class="nutrition-item">
                                <span>${item.nutrition.carbs}</span>
                                Carbs
                            </div>
                            <div class="nutrition-item">
                                <span>${item.nutrition.fat}</span>
                                Fat
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        modalsContainer.appendChild(modal);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Food card click events
    document.querySelectorAll('.food-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = card.getAttribute('data-id');
            openModal(id);
        });
    });

    // Close modal events
    document.querySelectorAll('.close-modal').forEach(closeBtn => {
        closeBtn.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            closeModal(modal.id.split('-')[1]);
        });
    });

    // Hamburger menu toggle
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Newsletter form submission
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        alert(`Thank you for subscribing with ${email}! You'll receive our updates soon.`);
        newsletterForm.reset();
    });

    // Reservation form submission
    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        alert(`Thank you, ${name}! Your reservation has been received. We'll confirm shortly.`);
        reservationForm.reset();
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            const id = e.target.id.split('-')[1];
            closeModal(id);
        }
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            // Close mobile menu if open
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Setup scroll animations
function setupScrollAnimations() {
    const cards = document.querySelectorAll('.food-card');
    const features = document.querySelectorAll('.feature');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => {
        card.style.opacity = 0;
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
    
    features.forEach(feature => {
        feature.style.opacity = 0;
        feature.style.transform = 'translateY(20px)';
        feature.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(feature);
    });
}

// Open modal function
function openModal(id) {
    const modal = document.getElementById(`modal-${id}`);
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close modal function
function closeModal(id) {
    const modal = document.getElementById(`modal-${id}`);
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);