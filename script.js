// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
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

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Menu Category Switching
const categoryButtons = document.querySelectorAll('.category-btn');
const menuCategories = document.querySelectorAll('.menu-category');

categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons and categories
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        menuCategories.forEach(category => category.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Show corresponding menu category
        const targetCategory = button.getAttribute('data-category');
        const targetMenu = document.getElementById(targetCategory);
        if (targetMenu) {
            targetMenu.classList.add('active');
        }
    });
});

// Reservation Form Handling
const reservationForm = document.querySelector('.reservation-form');

reservationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(reservationForm);
    const reservationData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        date: formData.get('date'),
        time: formData.get('time'),
        guests: formData.get('guests'),
        specialRequests: formData.get('special-requests')
    };
    
    // Validate form
    if (validateReservationForm(reservationData)) {
        // Simulate reservation submission
        showReservationConfirmation(reservationData);
        reservationForm.reset();
    }
});

function validateReservationForm(data) {
    const errors = [];
    
    if (!data.name.trim()) {
        errors.push('Name is required');
    }
    
    if (!data.email.trim() || !isValidEmail(data.email)) {
        errors.push('Valid email is required');
    }
    
    if (!data.phone.trim()) {
        errors.push('Phone number is required');
    }
    
    if (!data.date) {
        errors.push('Date is required');
    } else {
        const selectedDate = new Date(data.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            errors.push('Date cannot be in the past');
        }
    }
    
    if (!data.time) {
        errors.push('Time is required');
    }
    
    if (!data.guests) {
        errors.push('Number of guests is required');
    }
    
    if (errors.length > 0) {
        showFormErrors(errors);
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFormErrors(errors) {
    // Remove existing error messages
    const existingErrors = document.querySelectorAll('.form-error');
    existingErrors.forEach(error => error.remove());
    
    // Show new error messages
    errors.forEach(error => {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'form-error';
        errorDiv.style.color = '#d32f2f';
        errorDiv.style.fontSize = '0.9rem';
        errorDiv.style.marginTop = '0.5rem';
        errorDiv.textContent = error;
        
        reservationForm.appendChild(errorDiv);
    });
    
    // Scroll to form
    reservationForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function showReservationConfirmation(data) {
    // Create confirmation modal
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        padding: 2rem;
        border-radius: 15px;
        max-width: 500px;
        width: 90%;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    `;
    
    modalContent.innerHTML = `
        <div style="font-size: 3rem; color: #4caf50; margin-bottom: 1rem;">✓</div>
        <h2 style="color: #333; margin-bottom: 1rem;">Reservation Confirmed!</h2>
        <p style="color: #666; margin-bottom: 1.5rem;">
            Thank you, ${data.name}! Your reservation for ${data.guests} people 
            on ${formatDate(data.date)} at ${formatTime(data.time)} has been confirmed.
        </p>
        <p style="color: #666; margin-bottom: 2rem; font-size: 0.9rem;">
            We'll send a confirmation email to ${data.email} shortly.
        </p>
        <button onclick="this.closest('.modal').remove()" 
                style="background: #d32f2f; color: white; border: none; 
                       padding: 12px 30px; border-radius: 25px; cursor: pointer; 
                       font-size: 1rem; font-weight: 500;">
            Close
        </button>
    `;
    
    modal.className = 'modal';
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function formatTime(timeString) {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
}

// Set minimum date for reservation form to today
document.addEventListener('DOMContentLoaded', () => {
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.menu-item, .feature, .contact-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add loading animation to buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        if (this.type === 'submit') return; // Skip for form submission
        
        const originalText = this.textContent;
        this.textContent = 'Loading...';
        this.style.pointerEvents = 'none';
        
        setTimeout(() => {
            this.textContent = originalText;
            this.style.pointerEvents = 'auto';
        }, 1000);
    });
});

// Add hover effects to menu items
document.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateX(10px)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateX(0)';
    });
});

// Add click animation to category buttons
document.querySelectorAll('.category-btn').forEach(button => {
    button.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Add typing effect to hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 80);
    }
});

// Add smooth reveal animation for sections
const revealElements = document.querySelectorAll('section');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(50px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    revealObserver.observe(el);
});

// Add floating animation to sushi illustration
const sushiIllustration = document.querySelector('.sushi-illustration');
if (sushiIllustration) {
    setInterval(() => {
        sushiIllustration.style.transform = `rotate(${Math.random() * 10 - 5}deg)`;
    }, 3000);
}

// Add particle effect to hero section
function createParticle() {
    const particle = document.createElement('div');
    particle.style.cssText = `
        position: absolute;
        width: 4px;
        height: 4px;
        background: #d32f2f;
        border-radius: 50%;
        pointer-events: none;
        opacity: 0.6;
    `;
    
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = '100%';
    particle.style.animation = `floatUp ${3 + Math.random() * 2}s linear forwards`;
    
    document.querySelector('.hero').appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 5000);
}

// Add CSS for particle animation
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        to {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Create particles periodically
setInterval(createParticle, 2000);

// Add click sound effect (optional)
function playClickSound() {
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmGgU7k9n1unEiBC13yO/eizEIHWq+8+OWT');
    audio.volume = 0.1;
    audio.play().catch(() => {}); // Ignore errors if audio fails
}

// Add click sound to buttons
document.querySelectorAll('.btn, .category-btn').forEach(button => {
    button.addEventListener('click', playClickSound);
});

// Reviews Slider
let currentReview = 0;
const reviews = document.querySelectorAll('.review-item');
const totalReviews = reviews.length;

function showReview(index) {
    reviews.forEach(review => review.classList.remove('active'));
    if (reviews[index]) {
        reviews[index].classList.add('active');
    }
}

function nextReview() {
    currentReview = (currentReview + 1) % totalReviews;
    showReview(currentReview);
}

function prevReview() {
    currentReview = (currentReview - 1 + totalReviews) % totalReviews;
    showReview(currentReview);
}

// Add event listeners for review navigation
document.addEventListener('DOMContentLoaded', () => {
    const nextBtn = document.querySelector('.next-review');
    const prevBtn = document.querySelector('.prev-review');
    
    if (nextBtn) nextBtn.addEventListener('click', nextReview);
    if (prevBtn) prevBtn.addEventListener('click', prevReview);
    
    // Auto-rotate reviews every 5 seconds
    setInterval(nextReview, 5000);
});

// Live Viewer Count Animation
function updateViewerCount() {
    const viewerElement = document.getElementById('viewer-count');
    if (viewerElement) {
        const currentCount = parseInt(viewerElement.textContent);
        const newCount = currentCount + Math.floor(Math.random() * 3) - 1;
        const finalCount = Math.max(100, Math.min(200, newCount));
        viewerElement.textContent = finalCount;
    }
}

// Update viewer count every 3 seconds
setInterval(updateViewerCount, 3000);

// Loyalty Program Points Animation
function animatePoints() {
    const pointsElement = document.querySelector('.points-number');
    if (pointsElement) {
        let currentPoints = 0;
        const targetPoints = 1250; // Example points
        const increment = targetPoints / 100;
        
        const timer = setInterval(() => {
            currentPoints += increment;
            if (currentPoints >= targetPoints) {
                currentPoints = targetPoints;
                clearInterval(timer);
            }
            pointsElement.textContent = Math.floor(currentPoints).toLocaleString();
        }, 20);
    }
}

// Animate points when loyalty section comes into view
const loyaltyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animatePoints();
            loyaltyObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const loyaltySection = document.querySelector('.loyalty-program');
    if (loyaltySection) {
        loyaltyObserver.observe(loyaltySection);
    }
});

// Special Items Hover Effects
document.addEventListener('DOMContentLoaded', () => {
    const specialItems = document.querySelectorAll('.special-item');
    
    specialItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Floating Sushi Animation Enhancement
document.addEventListener('DOMContentLoaded', () => {
    const floatingSushi = document.querySelectorAll('.floating-sushi');
    
    floatingSushi.forEach((sushi, index) => {
        // Add random movement
        setInterval(() => {
            const randomX = Math.random() * 20 - 10;
            const randomY = Math.random() * 20 - 10;
            sushi.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${Math.random() * 360}deg)`;
        }, 2000 + index * 500);
    });
});

// Chef Cam Interactive Elements
document.addEventListener('DOMContentLoaded', () => {
    const chefCam = document.querySelector('.chef-cam');
    
    if (chefCam) {
        chefCam.addEventListener('click', function() {
            // Add click effect
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // Show "Live" indicator animation
            const liveIndicator = document.querySelector('.live-indicator');
            if (liveIndicator) {
                liveIndicator.style.animation = 'none';
                setTimeout(() => {
                    liveIndicator.style.animation = 'blink 1.5s infinite';
                }, 10);
            }
        });
    }
});

// Enhanced Menu Item Interactions
document.addEventListener('DOMContentLoaded', () => {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const image = this.querySelector('.item-image img');
            if (image) {
                image.style.transform = 'scale(1.1) rotate(2deg)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            const image = this.querySelector('.item-image img');
            if (image) {
                image.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
});

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const floatingSushi = document.querySelectorAll('.floating-sushi');
    
    if (hero) {
        const rate = scrolled * -0.3;
        hero.style.transform = `translateY(${rate}px)`;
    }
    
    floatingSushi.forEach((sushi, index) => {
        const rate = scrolled * (0.1 + index * 0.05);
        sushi.style.transform = `translateY(${rate}px)`;
    });
});

// Add Loading Animation for Images
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
            this.style.transform = 'scale(1)';
        });
        
        // Set initial state
        img.style.opacity = '0';
        img.style.transform = 'scale(0.8)';
        img.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
});

// Add Ripple Effect to Buttons
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.btn, .btn-add-order');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Add CSS for ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Real-time Social Features
let activityFeed = [];
let chatMessages = [];
let socialPosts = [];

// Live Activity Feed
function addActivity(icon, text, time = 'just now') {
    const activity = {
        icon,
        text,
        time,
        id: Date.now()
    };
    
    activityFeed.unshift(activity);
    
    // Keep only last 10 activities
    if (activityFeed.length > 10) {
        activityFeed = activityFeed.slice(0, 10);
    }
    
    updateActivityFeed();
}

function updateActivityFeed() {
    const feed = document.querySelector('.live-activity-feed');
    if (!feed) return;
    
    feed.innerHTML = activityFeed.map(activity => `
        <div class="activity-item" data-id="${activity.id}">
            <span class="activity-icon">${activity.icon}</span>
            <span class="activity-text">${activity.text}</span>
            <span class="activity-time">${activity.time}</span>
        </div>
    `).join('');
}

// Live Chat System
function addChatMessage(author, text, isChef = false) {
    const message = {
        author,
        text,
        isChef,
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
        id: Date.now()
    };
    
    chatMessages.push(message);
    updateChatMessages();
}

function updateChatMessages() {
    const chatContainer = document.getElementById('chat-messages');
    if (!chatContainer) return;
    
    chatContainer.innerHTML = chatMessages.map(message => `
        <div class="message ${message.isChef ? 'chef-message' : 'user-message'}" data-id="${message.id}">
            <div class="message-avatar">${message.isChef ? '👨‍🍳' : '👤'}</div>
            <div class="message-content">
                <div class="message-text">${message.text}</div>
                <div class="message-time">${message.time}</div>
            </div>
        </div>
    `).join('');
    
    // Scroll to bottom
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Chef Auto-Responses
const chefResponses = [
    "That's one of our most popular dishes! Great choice! 🍣",
    "I recommend trying it with extra wasabi for the full experience! 🌶️",
    "That dish pairs perfectly with our house sake! 🍶",
    "I'll make sure to prepare it with extra care for you! 👨‍🍳",
    "Our chef's special technique makes this dish truly unique! ✨",
    "Would you like me to suggest any customizations? 🎨",
    "That's a customer favorite! You have excellent taste! 👌",
    "I can prepare it exactly how you like it! Just let me know! 😊"
];

function getRandomChefResponse() {
    return chefResponses[Math.floor(Math.random() * chefResponses.length)];
}

// Social Media Features
function addSocialPost(author, content, image = null) {
    const post = {
        author,
        content,
        image,
        time: getTimeAgo(),
        likes: Math.floor(Math.random() * 50) + 10,
        comments: Math.floor(Math.random() * 20) + 5,
        id: Date.now()
    };
    
    socialPosts.unshift(post);
    updateSocialPosts();
}

function updateSocialPosts() {
    const postsContainer = document.querySelector('.social-posts');
    if (!postsContainer) return;
    
    postsContainer.innerHTML = socialPosts.map(post => `
        <div class="social-post" data-id="${post.id}">
            <div class="post-header">
                <img src="https://images.unsplash.com/photo-${Math.random().toString(36).substr(2, 9)}?w=40&h=40&fit=crop&crop=face" alt="User" class="post-avatar">
                <div class="post-info">
                    <span class="post-author">${post.author}</span>
                    <span class="post-time">${post.time}</span>
                </div>
            </div>
            <div class="post-content">
                <p>${post.content}</p>
                ${post.image ? `<img src="${post.image}" alt="Food" class="post-image">` : ''}
            </div>
            <div class="post-actions">
                <button class="post-like" onclick="likePost(${post.id})">❤️ ${post.likes}</button>
                <button class="post-comment" onclick="commentPost(${post.id})">💬 ${post.comments}</button>
                <button class="post-share" onclick="sharePost(${post.id})">📤 Share</button>
            </div>
        </div>
    `).join('');
}

function likePost(postId) {
    const post = socialPosts.find(p => p.id === postId);
    if (post) {
        post.likes++;
        updateSocialPosts();
    }
}

function commentPost(postId) {
    const comment = prompt('Add a comment:');
    if (comment) {
        const post = socialPosts.find(p => p.id === postId);
        if (post) {
            post.comments++;
            updateSocialPosts();
            addActivity('💬', `Someone commented on ${post.author}'s post`);
        }
    }
}

function sharePost(postId) {
    const post = socialPosts.find(p => p.id === postId);
    if (post) {
        addActivity('📤', `Someone shared ${post.author}'s post`);
        alert('Post shared! Thank you for spreading the word about Umai! 🍣');
    }
}

// Item Social Interactions
function likeItem(itemName) {
    addActivity('❤️', `Someone liked ${itemName}`);
    
    // Update like count (simulate)
    const likeBtn = document.querySelector(`[data-item="${itemName}"]`);
    if (likeBtn) {
        likeBtn.style.background = '#ff6b6b';
        likeBtn.style.color = 'white';
        likeBtn.textContent = '❤️ Liked!';
        
        setTimeout(() => {
            likeBtn.style.background = '';
            likeBtn.style.color = '';
            likeBtn.textContent = '❤️';
        }, 2000);
    }
}

function shareItem(itemName) {
    addActivity('📤', `Someone shared ${itemName}`);
    
    // Simulate sharing
    if (navigator.share) {
        navigator.share({
            title: `Check out ${itemName} at Umai Restaurant!`,
            text: `I found this amazing dish at Umai Restaurant!`,
            url: window.location.href
        });
    } else {
        // Fallback for browsers that don't support Web Share API
        const shareText = `Check out ${itemName} at Umai Restaurant! ${window.location.href}`;
        navigator.clipboard.writeText(shareText).then(() => {
            alert('Link copied to clipboard! Share it with your friends! 🍣');
        });
    }
}

// Time Helper
function getTimeAgo() {
    const times = ['2 hours ago', '4 hours ago', '6 hours ago', '1 day ago', '2 days ago'];
    return times[Math.floor(Math.random() * times.length)];
}

// Initialize Real-time Features
document.addEventListener('DOMContentLoaded', () => {
    // Initialize activity feed with sample data
    addActivity('🍣', 'Sarah just ordered Omakase Sushi Set', '2 min ago');
    addActivity('⭐', 'Michael rated us 5 stars', '5 min ago');
    addActivity('🍜', 'David customized Tonkotsu Ramen', '8 min ago');
    addActivity('📸', 'Lisa shared her meal on Instagram', '12 min ago');
    
    // Initialize chat with welcome message
    addChatMessage('Chef Tanaka', 'Welcome to Umai! Ask me anything about our dishes!', true);
    
    // Initialize social posts
    addSocialPost('Sarah Chen', 'Just had the most amazing Omakase experience at Umai! The chef\'s skills are incredible 🍣✨', 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300&h=200&fit=crop');
    addSocialPost('Michael Rodriguez', 'The customization feature is amazing! Got my ramen exactly how I wanted it 🌶️🍜');
    
    // Chat functionality
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-message');
    
    if (chatInput && sendBtn) {
        function sendMessage() {
            const message = chatInput.value.trim();
            if (message) {
                addChatMessage('You', message);
                chatInput.value = '';
                
                // Simulate chef response after 2 seconds
                setTimeout(() => {
                    addChatMessage('Chef Tanaka', getRandomChefResponse(), true);
                }, 2000);
            }
        }
        
        sendBtn.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    // Item social interactions
    document.querySelectorAll('.btn-like').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const itemName = e.target.getAttribute('data-item');
            likeItem(itemName);
        });
    });
    
    document.querySelectorAll('.btn-share').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const itemName = e.target.getAttribute('data-item');
            shareItem(itemName);
        });
    });
    
    // Simulate real-time activity
    setInterval(() => {
        const activities = [
            { icon: '🍣', text: 'Someone just ordered Omakase Sushi Set' },
            { icon: '🍜', text: 'New ramen order placed' },
            { icon: '⭐', text: '5-star review received' },
            { icon: '📸', text: 'Customer shared their meal' },
            { icon: '🎉', text: 'New customer joined our community' },
            { icon: '🍱', text: 'Custom order completed' }
        ];
        
        const randomActivity = activities[Math.floor(Math.random() * activities.length)];
        addActivity(randomActivity.icon, randomActivity.text, 'just now');
    }, 15000); // Add new activity every 15 seconds
    
    // Simulate new social posts
    setInterval(() => {
        const posts = [
            { author: 'Emma Wilson', content: 'The live chef cam is so cool! Watching my food being prepared 🎥👨‍🍳' },
            { author: 'James Lee', content: 'Best Japanese restaurant in the city! The quality is unmatched 🏆' },
            { author: 'Maria Garcia', content: 'Love the customization options! Got my sushi exactly how I wanted it 🍣✨' },
            { author: 'Alex Chen', content: 'The loyalty program is amazing! Already earned enough points for a free dessert 🎁' }
        ];
        
        const randomPost = posts[Math.floor(Math.random() * posts.length)];
        addSocialPost(randomPost.author, randomPost.content);
    }, 30000); // Add new post every 30 seconds
});

// Order System
let orderItems = [];
let orderTotal = 0;

// Customization System
let currentCustomizingItem = null;
let currentCustomizingPrice = 0;

// Customization Modal Functions
function openCustomizationModal(itemName, basePrice) {
    currentCustomizingItem = itemName;
    currentCustomizingPrice = basePrice;
    
    const modal = document.getElementById('customization-modal');
    const title = document.getElementById('customization-title');
    const basePriceElement = document.getElementById('base-price');
    
    title.textContent = `Customize ${itemName}`;
    basePriceElement.textContent = `¥${basePrice.toLocaleString()}`;
    
    // Reset form
    resetCustomizationForm();
    updateCustomizationPrice();
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCustomizationModal() {
    const modal = document.getElementById('customization-modal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    currentCustomizingItem = null;
    currentCustomizingPrice = 0;
}

function resetCustomizationForm() {
    // Reset all form elements
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        if (radio.name === 'spice-level' && radio.value === 'mild') radio.checked = true;
        if (radio.name === 'cooking-style' && radio.value === 'traditional') radio.checked = true;
    });
    
    document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = false;
    });
    
    document.getElementById('custom-instructions').value = '';
}

function updateCustomizationPrice() {
    const basePrice = currentCustomizingPrice;
    let extraPrice = 0;
    
    // Calculate extra ingredients price
    document.querySelectorAll('input[name="extra-ingredients"]:checked').forEach(checkbox => {
        const price = parseInt(checkbox.getAttribute('data-price'));
        extraPrice += price;
    });
    
    const totalPrice = basePrice + extraPrice;
    
    // Update price display
    document.getElementById('base-price').textContent = `¥${basePrice.toLocaleString()}`;
    document.getElementById('extra-price').textContent = `¥${extraPrice.toLocaleString()}`;
    document.getElementById('total-custom-price').textContent = `¥${totalPrice.toLocaleString()}`;
}

function addCustomizedItemToOrder() {
    if (!currentCustomizingItem || !currentCustomizingPrice) return;
    
    // Collect customization data
    const spiceLevel = document.querySelector('input[name="spice-level"]:checked').value;
    const cookingStyle = document.querySelector('input[name="cooking-style"]:checked').value;
    const customInstructions = document.getElementById('custom-instructions').value;
    
    const extraIngredients = [];
    const removedIngredients = [];
    
    document.querySelectorAll('input[name="extra-ingredients"]:checked').forEach(checkbox => {
        extraIngredients.push(checkbox.value);
    });
    
    document.querySelectorAll('input[name="remove-ingredients"]:checked').forEach(checkbox => {
        removedIngredients.push(checkbox.value);
    });
    
    // Calculate final price
    let finalPrice = currentCustomizingPrice;
    document.querySelectorAll('input[name="extra-ingredients"]:checked').forEach(checkbox => {
        const price = parseInt(checkbox.getAttribute('data-price'));
        finalPrice += price;
    });
    
    // Create customized item name
    let customizedItemName = currentCustomizingItem;
    if (spiceLevel !== 'mild') {
        customizedItemName += ` (${spiceLevel.charAt(0).toUpperCase() + spiceLevel.slice(1)} Spice)`;
    }
    if (cookingStyle !== 'traditional') {
        customizedItemName += ` (${cookingStyle.charAt(0).toUpperCase() + cookingStyle.slice(1)})`;
    }
    if (extraIngredients.length > 0) {
        customizedItemName += ` + ${extraIngredients.length} extras`;
    }
    if (removedIngredients.length > 0) {
        customizedItemName += ` - ${removedIngredients.length} removed`;
    }
    
    // Add to order
    addToOrder(customizedItemName, finalPrice);
    updateOrderSummary();
    
    // Show success message
    showCustomizationSuccess();
    
    // Close modal
    closeCustomizationModal();
}

function showCustomizationSuccess() {
    // Create success notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4caf50;
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(76, 175, 80, 0.3);
        z-index: 10001;
        animation: slideInRight 0.3s ease-out;
    `;
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.5rem;">
            <span style="font-size: 1.2rem;">✅</span>
            <span>Customized item added to order!</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Add CSS for animation
    if (!document.querySelector('#customization-success-style')) {
        const style = document.createElement('style');
        style.id = 'customization-success-style';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add to order functionality
document.addEventListener('DOMContentLoaded', () => {
    const addOrderButtons = document.querySelectorAll('.btn-add-order');
    const customizeButtons = document.querySelectorAll('.btn-customize');
    
    addOrderButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const itemName = e.target.getAttribute('data-item');
            const itemPrice = parseInt(e.target.getAttribute('data-price'));
            
            addToOrder(itemName, itemPrice);
            updateOrderSummary();
            
            // Visual feedback
            e.target.textContent = 'Added!';
            e.target.style.background = '#4caf50';
            setTimeout(() => {
                e.target.textContent = 'Add to Order';
                e.target.style.background = '#4caf50';
            }, 1000);
        });
    });
    
    customizeButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const itemName = e.target.getAttribute('data-item');
            const itemPrice = parseInt(e.target.getAttribute('data-price'));
            
            openCustomizationModal(itemName, itemPrice);
        });
    });
    
    // Modal event listeners
    const modal = document.getElementById('customization-modal');
    const closeModal = document.querySelector('.close-modal');
    const cancelBtn = document.getElementById('cancel-customization');
    const addCustomizedBtn = document.getElementById('add-customized-item');
    
    if (closeModal) {
        closeModal.addEventListener('click', closeCustomizationModal);
    }
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', closeCustomizationModal);
    }
    
    if (addCustomizedBtn) {
        addCustomizedBtn.addEventListener('click', addCustomizedItemToOrder);
    }
    
    // Close modal when clicking outside
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeCustomizationModal();
            }
        });
    }
    
    // Update price when ingredients change
    document.addEventListener('change', (e) => {
        if (e.target.name === 'extra-ingredients' || e.target.name === 'remove-ingredients') {
            updateCustomizationPrice();
        }
    });
});

function addToOrder(itemName, price) {
    const existingItem = orderItems.find(item => item.name === itemName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        orderItems.push({
            name: itemName,
            price: price,
            quantity: 1
        });
    }
    
    orderTotal = orderItems.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function updateOrderSummary() {
    const orderItemsContainer = document.querySelector('.order-items');
    const orderTotalElement = document.querySelector('.order-total strong');
    
    if (orderItems.length === 0) {
        orderItemsContainer.innerHTML = '<p>Select items from the menu above to add to your order</p>';
        orderTotalElement.textContent = 'Total: ¥0';
        return;
    }
    
    let itemsHTML = '';
    orderItems.forEach(item => {
        const itemTotal = item.price * item.quantity;
        itemsHTML += `
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; padding: 0.5rem; background: #f8f8f8; border-radius: 5px;">
                <div>
                    <span style="font-weight: 500;">${item.name}</span>
                    <span style="color: #666; font-size: 0.9rem;"> x${item.quantity}</span>
                </div>
                <div style="color: #d32f2f; font-weight: 500;">¥${itemTotal.toLocaleString()}</div>
            </div>
        `;
    });
    
    orderItemsContainer.innerHTML = itemsHTML;
    orderTotalElement.textContent = `Total: ¥${orderTotal.toLocaleString()}`;
}

// Order Form Handling
const orderForm = document.querySelector('.order-form');

if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (orderItems.length === 0) {
            showOrderError('Please add at least one item to your order.');
            return;
        }
        
        // Get form data
        const formData = new FormData(orderForm);
        const orderData = {
            name: formData.get('order-name'),
            phone: formData.get('order-phone'),
            address: formData.get('order-address'),
            orderType: formData.get('order-type'),
            orderTime: formData.get('order-time'),
            paymentMethod: formData.get('payment-method'),
            specialInstructions: formData.get('special-instructions'),
            items: orderItems,
            total: orderTotal
        };
        
        // Validate form
        if (validateOrderForm(orderData)) {
            showOrderConfirmation(orderData);
            orderForm.reset();
            orderItems = [];
            orderTotal = 0;
            updateOrderSummary();
        }
    });
}

function validateOrderForm(data) {
    const errors = [];
    
    if (!data.name.trim()) {
        errors.push('Name is required');
    }
    
    if (!data.phone.trim()) {
        errors.push('Phone number is required');
    }
    
    if (!data.address.trim()) {
        errors.push('Delivery address is required');
    }
    
    if (!data.orderType) {
        errors.push('Please select order type (Delivery or Pickup)');
    }
    
    if (!data.paymentMethod) {
        errors.push('Please select payment method');
    }
    
    if (errors.length > 0) {
        showOrderError(errors.join('<br>'));
        return false;
    }
    
    return true;
}

function showOrderError(message) {
    // Remove existing error messages
    const existingErrors = document.querySelectorAll('.order-error');
    existingErrors.forEach(error => error.remove());
    
    // Show new error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'order-error';
    errorDiv.style.cssText = `
        color: #d32f2f;
        font-size: 0.9rem;
        margin-top: 1rem;
        padding: 1rem;
        background: #ffebee;
        border-radius: 5px;
        border-left: 4px solid #d32f2f;
    `;
    errorDiv.innerHTML = message;
    
    orderForm.appendChild(errorDiv);
    
    // Scroll to form
    orderForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Remove error after 5 seconds
    setTimeout(() => {
        errorDiv.remove();
    }, 5000);
}

function showOrderConfirmation(data) {
    // Create confirmation modal
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        padding: 2rem;
        border-radius: 15px;
        max-width: 600px;
        width: 90%;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        max-height: 80vh;
        overflow-y: auto;
    `;
    
    let itemsList = '';
    data.items.forEach(item => {
        const itemTotal = item.price * item.quantity;
        itemsList += `
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; padding: 0.5rem; background: #f8f8f8; border-radius: 5px;">
                <div>
                    <span style="font-weight: 500;">${item.name}</span>
                    <span style="color: #666; font-size: 0.9rem;"> x${item.quantity}</span>
                </div>
                <div style="color: #d32f2f; font-weight: 500;">¥${itemTotal.toLocaleString()}</div>
            </div>
        `;
    });
    
    modalContent.innerHTML = `
        <div style="font-size: 3rem; color: #4caf50; margin-bottom: 1rem;">🍱</div>
        <h2 style="color: #333; margin-bottom: 1rem;">Order Confirmed!</h2>
        <p style="color: #666; margin-bottom: 1.5rem;">
            Thank you, ${data.name}! Your order has been received.
        </p>
        
        <div style="text-align: left; margin-bottom: 1.5rem;">
            <h4 style="color: #333; margin-bottom: 0.5rem;">Order Details:</h4>
            <p style="color: #666; margin: 0.25rem 0;"><strong>Type:</strong> ${data.orderType.charAt(0).toUpperCase() + data.orderType.slice(1)}</p>
            <p style="color: #666; margin: 0.25rem 0;"><strong>Payment:</strong> ${data.paymentMethod}</p>
            <p style="color: #666; margin: 0.25rem 0;"><strong>Phone:</strong> ${data.phone}</p>
            ${data.orderType === 'delivery' ? `<p style="color: #666; margin: 0.25rem 0;"><strong>Address:</strong> ${data.address}</p>` : ''}
        </div>
        
        <div style="margin-bottom: 1.5rem;">
            <h4 style="color: #333; margin-bottom: 0.5rem;">Items:</h4>
            ${itemsList}
            <div style="display: flex; justify-content: space-between; margin-top: 1rem; padding-top: 1rem; border-top: 2px solid #ddd; font-weight: bold; font-size: 1.1rem;">
                <span>Total:</span>
                <span style="color: #d32f2f;">¥${data.total.toLocaleString()}</span>
            </div>
        </div>
        
        <p style="color: #666; margin-bottom: 2rem; font-size: 0.9rem;">
            ${data.orderType === 'delivery' ? 'Your order will be delivered within 30-45 minutes.' : 'Your order will be ready for pickup in 20-30 minutes.'}
        </p>
        
        <button onclick="this.closest('.modal').remove()" 
                style="background: #d32f2f; color: white; border: none; 
                       padding: 12px 30px; border-radius: 25px; cursor: pointer; 
                       font-size: 1rem; font-weight: 500;">
            Close
        </button>
    `;
    
    modal.className = 'modal';
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}