document.addEventListener('DOMContentLoaded', () => {
    // Audio Control
    const audio = document.getElementById('bg-music');
    const musicControl = document.getElementById('music-control');
    const musicIcon = musicControl.querySelector('.music-icon');
    const musicText = musicControl.querySelector('span');
    
    let isPlaying = false;

    musicControl.addEventListener('click', () => {
        if (isPlaying) {
            audio.pause();
            musicIcon.classList.remove('playing');
            musicText.textContent = 'Play Ambience';
        } else {
            audio.play().then(() => {
                musicIcon.classList.add('playing');
                musicText.textContent = 'Pause Ambience';
            }).catch(error => {
                console.log("Audio play failed:", error);
                alert("Please interact with the document first to enable audio.");
            });
        }
        isPlaying = !isPlaying;
    });

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Intersection Observer for Fade-in Animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Animate Theme Cards
    const themeCards = document.querySelectorAll('.theme-card');
    themeCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Animate Summary Text
    const summaryText = document.querySelector('.summary p');
    if (summaryText) {
        summaryText.style.opacity = '0';
        summaryText.style.transform = 'translateY(20px)';
        summaryText.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(summaryText);
    }
});
