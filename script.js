// ===============================
// BIRTHDAY SURPRISE
// Part 1
// ===============================

// Typing Effect
const typingText = "I made this little surprise just for you ❤️";

let index = 0;

function typeText() {

    if (index < typingText.length) {

        document.getElementById("typing").innerHTML += typingText.charAt(index);

        index++;

        setTimeout(typeText, 45);

    }

}

// Loading Screen
window.onload = () => {

    setTimeout(() => {

        document.getElementById("loading").style.display = "none";

        typeText();

    }, 3000);

};

// ===============================
// Welcome -> Gift
// ===============================

document.getElementById("continue").onclick = () => {

    document.getElementById("welcomeScreen").style.display = "none";

    document.getElementById("giftScreen").style.display = "block";

};

// ===============================
// Photo List
// ===============================

const photos = [

"photos/pic1.jpeg",
"photos/pic2.jpeg",
"photos/pic3.jpeg",
"photos/pic4.jpeg",
"photos/pic5.jpeg",
"photos/pic6.jpeg",
"photos/pic7.jpeg",
"photos/pic8.jpeg",
"photos/pic9.jpeg",
"photos/pic10.jpeg",
"photos/pic11.jpeg",
"photos/pic12.jpeg",
"photos/pic13.jpeg",
"photos/pic14.jpeg",
"photos/pic15.jpeg",
"photos/pic16.jpeg",
"photos/pic17.jpeg",
"photos/pic18.jpeg",
"photos/pic19.jpeg",
"photos/pic20.jpeg",
"photos/pic21.jpeg",
"photos/pic22.jpeg",
"photos/pic23.jpeg",
"photos/pic24.jpeg",
"photos/pic25.jpeg",
"photos/pic26.jpeg",
"photos/pic27.jpeg",
"photos/pic28.jpeg"

];

let current = 0;

let galleryInterval;
let galleryTransitionTimeout;
let galleryPulseTimeout;

function stopGallery() {
    clearInterval(galleryInterval);
    clearTimeout(galleryTransitionTimeout);
    clearTimeout(galleryPulseTimeout);
}

// Mobile letter scroll hint
const letterScrollHint = document.getElementById("letterScrollHint");
const letterCard = document.querySelector(".glass");

function updateLetterScrollHint() {
    const letterIsVisible = document.getElementById("letterScreen").style.display !== "none";
    const isMobile = window.innerWidth <= 768;
    const hasMoreContent = letterCard.scrollHeight - letterCard.scrollTop > letterCard.clientHeight + 12;

    letterScrollHint.hidden = !(isMobile && letterIsVisible && hasMoreContent);
}

letterScrollHint.onclick = () => {
    letterCard.scrollBy({ top: Math.max(160, letterCard.clientHeight * 0.7), behavior: "smooth" });
};

letterCard.addEventListener("scroll", updateLetterScrollHint);
window.addEventListener("resize", updateLetterScrollHint);

// ===============================
// Start Gallery
// ===============================

function startGallery() {

    stopGallery();

    const img = document.getElementById("slideImage");
    const frame = document.querySelector(".photo-frame");

    // Show first image
    img.src = photos[current];

    img.classList.add("active");
    frame.classList.add("active");

    galleryInterval = setInterval(() => {

        // Fade out
        img.style.opacity = "0";

        img.classList.remove("active");
        frame.classList.remove("active");

        galleryTransitionTimeout = setTimeout(() => {

            current++;

            if(current >= photos.length){
                current = 0;
            }

            // Change image
            img.src = photos[current];

            // Fade in
            img.style.opacity = "1";

            // Zoom + Glow
            img.classList.add("active");
            frame.classList.add("active");

            // Remove zoom after 1.5 sec
            galleryPulseTimeout = setTimeout(() => {

                img.classList.remove("active");
                frame.classList.remove("active");

            },1500);

        },500);

    },3000);

}

// ===============================
// Gift Click
// ===============================

document.getElementById("giftBox").onclick = () => {

    // Music
    const music = document.getElementById("music");

    music.volume = 0.4;

    music.play().catch(err => console.log(err));

    // Confetti
    confetti({

        particleCount:250,

        spread:120

    });

    const gift = document.getElementById("giftBox");

// Shake
gift.style.animation = "giftShake .5s ease";

// After shake
setTimeout(() => {

    // Open animation
    gift.style.animation = "giftOpen .8s ease forwards";

    // Golden Confetti
    confetti({

        particleCount:250,

        spread:120,

        origin:{ y:0.6 },

        colors:[
            "#FFD700",
            "#FFE55C",
            "#FFF4B2",
            "#FFFFFF"
        ]

    });

},500);

// Show Gallery
setTimeout(() => {

    document.getElementById("giftScreen").style.display="none";

    document.getElementById("galleryScreen").style.display="block";

    startGallery();

},1400);

};

// ===============================
// Gallery -> Letter
// ===============================

document.getElementById("finalBtn").onclick = () => {

    stopGallery();

    document.getElementById("galleryScreen").style.display = "none";

    document.getElementById("letterScreen").style.display = "block";

    letterCard.scrollTop = 0;
    requestAnimationFrame(updateLetterScrollHint);

};

// ===============================
// Letter -> Final Screen
// ===============================

document.getElementById("finishBtn").onclick = () => {

    // Hide Letter
    document.getElementById("letterScreen").style.display = "none";

    // Hide Main Website
    document.getElementById("main").style.display = "none";

    // Show Final Screen
    document.getElementById("finalScreen").style.display = "flex";

    const countdown = document.getElementById("countdown");
    const overlay = document.querySelector(".final-overlay");

    countdown.style.display = "flex";   // <-- ADD THIS
    countdown.innerHTML = "3";          // <-- ADD THIS
    overlay.style.display = "none";     // <-- ADD THIS

let num = 3;

countdown.innerHTML = num;

let timer = setInterval(() => {

    num--;

    if(num > 0){

        countdown.innerHTML = num;

    }else{

        clearInterval(timer);

        countdown.style.display = "none";

        overlay.style.display = "block";

        startFireworks();

        floatingHearts();

    }

},1000);

};

document.getElementById("backGallery").onclick = () => {

    // Hide Letter
    document.getElementById("letterScreen").style.display = "none";

    // Show Gallery
    document.getElementById("galleryScreen").style.display = "block";

    // Restart slideshow
    stopGallery();

    current = 0;

    startGallery();

};

// ===============================
// Replay Memories
// ===============================

document.getElementById("replayBtn").onclick = () => {

    stopFinalEffects();

    // Hide Final Screen
    document.getElementById("finalScreen").style.display = "none";

    // Show Main Website
    document.getElementById("main").style.display = "flex";

    // Show Gallery
    document.getElementById("galleryScreen").style.display = "block";

    stopGallery();

    current = 0;

    startGallery();

};

// ===============================
// Fireworks
// ===============================

let fireworksInterval;

function startFireworks() {

    clearInterval(fireworksInterval);

    fireworksInterval = setInterval(() => {

        confetti({

            particleCount:8,

            spread:360,

            startVelocity:40,

            ticks:120,

            origin:{
                x:Math.random(),
                y:Math.random()-0.2
            }

        });

    },300);

}

// ===============================
// Floating Hearts
// ===============================

let heartsInterval;

function floatingHearts(){

    clearInterval(heartsInterval);

    heartsInterval = setInterval(()=>{

        const heart = document.createElement("div");

        heart.innerHTML = "❤️";

        heart.className = "heart";

        heart.style.left = Math.random()*100+"vw";

        heart.style.fontSize = (18+Math.random()*20)+"px";

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },7000);

    },500);

}

function stopFinalEffects() {
    clearInterval(fireworksInterval);
    clearInterval(heartsInterval);
    document.querySelectorAll(".heart, canvas").forEach((element) => element.remove());

    if (typeof confetti === "function" && typeof confetti.reset === "function") {
        confetti.reset();
    }
}
