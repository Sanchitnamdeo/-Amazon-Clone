const backToTopBtn = document.querySelector('.footer-panel1');
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

const searchIcon = document.querySelector('.searchicon');
const searchInput = document.querySelector('.search_input');
searchIcon.addEventListener('click', () => {
    const query = searchInput.value;
    if (query !== "") {
        alert(`You searched for: "${query}"`);
    } else {
        alert("Please type something in the search bar!");
    }
});

const cartBtn = document.querySelector('.nav_cart');
cartBtn.addEventListener('click', () => {
    alert("Your cart is currently empty. Start shopping!");
});

const seeMoreLinks = document.querySelectorAll('.content-box a');
seeMoreLinks.forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        alert("This product page is currently under construction!");
    });
});

const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        navbar.style.position = 'fixed';
        navbar.style.top = '0';
        navbar.style.width = '100%';
        navbar.style.zIndex = '1000';
        navbar.style.boxShadow = '0 2px 5px rgba(0,0,0,0.3)';
    } else {
        navbar.style.position = 'static';
        navbar.style.boxShadow = 'none';
    }
});

const greetingSpan = document.querySelector('.signin span');
if (greetingSpan) {
    const hour = new Date().getHours();
    let greeting = "Hello";
    
    if (hour < 12) {
        greeting = "Good Morning";
    } else if (hour < 18) {
        greeting = "Good Afternoon";
    } else {
        greeting = "Good Evening";
    }
    
    greetingSpan.innerText = `${greeting}, sign in`;
}

const heroSection = document.querySelector('.hero-section');
const heroImages = [
    'url("hero _image2.jpg")',
    'url("https://m.media-amazon.com/images/I/61lwJy4B8PL._SX3000_.jpg")',
    'url("https://m.media-amazon.com/images/I/71Ie3JXGfVL._SX3000_.jpg")'
];
let currentImageIndex = 0;

if (heroSection) {
    heroSection.style.transition = "background-image 0.5s ease-in-out";
    setInterval(() => {
        currentImageIndex = (currentImageIndex + 1) % heroImages.length;
        heroSection.style.backgroundImage = heroImages[currentImageIndex];
    }, 5000);
}