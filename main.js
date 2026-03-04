


const container = document.getElementById("container");
const imageOne = document.querySelector(".image-1");
const imageTwo = document.querySelector(".image-2");
const imageThree = document.querySelector(".image-3");
const btnYes = document.querySelector(".btn-yes");
const btnNo = document.querySelector(".btn-no");
const head = document.getElementById("heading");

let yesClicks = 0;
let noAttempts = 0;

// Funny messages array
const funnyMessages = [

    "Aap toh bohot badmaash ho! 😏 Haan bolo na!",
    "Nahi bhagega button ab, toh haan bol do 💕",
    "Pakka nahi daba paaoge No button 😜",
    "Areyyy, itna kyun bhagne ki koshish kar rahe ho?",
    "Maine bola tha nahi daba paaoge 😎",
    "Please please please ❤️",
    "Haan bolne mein kya jaata hai? 🥺",
    "Chalo maan bhi jao na 😘",
    "Last warning: Haan bolo! 💖"
];

// Yes button click
btnYes.onclick = function() {
    yesClicks++;
    
    if (yesClicks === 1) {
        head.innerHTML = "Yayyyyy! Maine kaha tha 😘💖";
        imageOne.classList.add("hide");
        imageTwo.classList.remove("hide");
        imageThree.classList.add("hide");
    } else {
        head.innerHTML = "I LOVE YOU NAINA! ❤️❤️❤️";
        imageTwo.classList.add("hide");
        // Add heart animation effect
        createHeartExplosion();
    }
}

// No button hover/move functionality
function getRandomPosition() {
    const containerRect = container.getBoundingClientRect();
    const btnRect = btnNo.getBoundingClientRect();
    
    // Calculate safe boundaries
    const maxTop = containerRect.height - btnRect.height - 20;
    const maxLeft = containerRect.width - btnRect.width - 20;
    
    // Ensure button stays within container
    const newTop = Math.max(10, Math.min(maxTop, Math.random() * maxTop));
    const newLeft = Math.max(10, Math.min(maxLeft, Math.random() * maxLeft));
    
    return { top: newTop, left: newLeft };
}

// Function to move No button
function moveNoButton() {
    const { top, left } = getRandomPosition();
    btnNo.style.top = top + "px";
    btnNo.style.left = left + "px";
    btnNo.style.position = "absolute";
    btnNo.style.bottom = "auto"; // Remove bottom positioning
    
    noAttempts++;
    
    // Change heading on multiple attempts
    if (noAttempts % 3 === 0) {
        const randomMsg = funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
        head.innerHTML = randomMsg;
    }
}

// Mouse move event (desktop)
btnNo.addEventListener("mouseover", (e) => {
    moveNoButton();
});

// Touch move event (mobile)
btnNo.addEventListener("touchstart", (e) => {
    e.preventDefault(); // Prevent default touch behavior
    moveNoButton();
});

// Click on No button (should also move)
btnNo.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Show sad image
    imageOne.classList.add("hide");
    imageTwo.classList.add("hide");
    imageThree.classList.remove("hide");
    
    // Update heading
    head.innerHTML = "😏 Sharam-waram aati hai ki nahi? NO bolne chale gaye! Chup chaap se HAAN bolo 😌";
    
    // Move button again
    moveNoButton();
    
    // After 2 seconds, try to cheer up
    setTimeout(() => {
        if (!imageTwo.classList.contains('hide')) return; // If already said yes
        
        head.innerHTML = "Come on baby, say Haan please? 🥺";
        imageThree.classList.add("hide");
        imageOne.classList.remove("hide");
    }, 2000);
});

// Heart explosion effect on multiple yes clicks
function createHeartExplosion() {
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = Math.random() * 100 + '%';
            heart.style.fontSize = (20 + Math.random() * 30) + 'px';
            heart.style.animation = 'popIn 0.5s ease';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '2000';
            document.body.appendChild(heart);
            
            setTimeout(() => heart.remove(), 1000);
        }, i * 100);
    }
}

// Initialize button position
window.addEventListener('load', () => {
    // Set initial absolute positioning
    btnNo.style.position = "absolute";
    btnNo.style.bottom = "50px"; // Match CSS bottom value
    
    // For mobile, ensure button doesn't start too close to edges
    if (window.innerWidth <= 480) {
        btnNo.style.left = "60%";
    }
});

// Handle window resize
window.addEventListener('resize', () => {
    // Reset button position on resize to prevent going out of bounds
    btnNo.style.top = "auto";
    btnNo.style.bottom = "50px";
    
    if (window.innerWidth <= 480) {
        btnNo.style.left = "60%";
    } else {
        btnNo.style.left = "calc(50% + 1rem)";
    }
});