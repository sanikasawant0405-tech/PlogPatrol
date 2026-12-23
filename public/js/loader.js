window.addEventListener('load', function() {
    var loader = document.getElementById('loader');
    var content = document.getElementById('content');

    // Add the 'fade-out' class to start the fade-out animation
    setTimeout(function() {
        loader.classList.add('fade-out');
    }, 2000); // Delay before the loader starts fading out

    // Once the loader's fade-out animation ends, hide it and show the content
    loader.addEventListener('animationend', function(event) {
        if (event.animationName === 'fadeOut') {
            loader.style.display = 'none';
            content.style.display = 'block';
        }
    });
});


window.addEventListener('scroll', function() {
    var aboutUsSection = document.querySelector('.about-us');
    var registerBtn = document.querySelector('.register-btn');

    // Reveal the "About Us" section as the user scrolls
    if (window.scrollY > aboutUsSection.offsetTop - window.innerHeight / 2) {
        aboutUsSection.classList.add('visible');
    }

    // Show the register button once the user has scrolled past half of the "About Us" section
    if (window.scrollY > aboutUsSection.offsetTop + aboutUsSection.offsetHeight / 2) {
        registerBtn.classList.add('show');
    } else {
        registerBtn.classList.remove('show');
    }
});


let currentSlide = 0;
const slides = document.querySelectorAll('.slider img');
const thumbnails = document.querySelectorAll('.thumbnails img');
const totalSlides = slides.length;

function showSlide(index) {
    // Ensure index is within bounds
    if (index >= totalSlides) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = totalSlides - 1;
    } else {
        currentSlide = index;
    }

    // Move the slider
    document.querySelector('.slider').style.transform = `translateX(-${currentSlide * 100}%)`;

    // Update thumbnail highlights
    thumbnails.forEach((thumbnail, i) => {
        thumbnail.classList.toggle('active', i === currentSlide);
    });
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

// Initial display
showSlide(currentSlide);

// Optional: Automatic slide change every few seconds
setInterval(nextSlide, 5000); // Change every 5 seconds

window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    const content = document.getElementById('content');
    const footer = document.querySelector('footer'); // Select the footer

    setTimeout(() => {
        loader.classList.add('fade-out');
        setTimeout(() => {
            loader.style.display = 'none';
            content.style.display = 'block';
            footer.style.display = 'block'; // Show the footer after the loader disappears
        }, 2000); // Match the fade-out duration
    }, 1000); // Delay before starting fade-out
});
