document.addEventListener('DOMContentLoaded', () => {
const canvas = document.getElementById('starCanvas');

    if (canvas) {
        const ctx = canvas.getContext('2d');
        let stars = [];

        function resizeCanvas() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            stars = Array.from({ length: 160 }, () => ({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                radius: Math.random() * 1.5 + 0.3,
                alpha: Math.random(),
                speed: Math.random() * 0.012 + 0.003
            }));
        }

        function animateStars() {
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

            stars.forEach(star => {
                star.alpha += star.speed;

                if (star.alpha > 1 || star.alpha < 0.15) {
                    star.speed *= -1;
                }

                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);

                ctx.fillStyle = `rgba(255, 225, 240, ${star.alpha})`;
                ctx.shadowBlur = 12;
                ctx.shadowColor = '#ffc4df';
                ctx.fill();
            });

            ctx.shadowBlur = 0;
            requestAnimationFrame(animateStars);
        }

        resizeCanvas();
        animateStars();

        window.addEventListener('resize', resizeCanvas);
    }

    const petalsContainer = document.getElementById('petals');

    if (petalsContainer) {
        for (let i = 0; i < 22; i++) {
            const petal = document.createElement('span');

            petal.className = 'petal';
            petal.textContent = ['✿', '❀', '✧'][i % 3];

            petal.style.left = `${Math.random() * 100}%`;
            petal.style.animationDelay = `${Math.random() * -20}s`;
            petal.style.animationDuration = `${10 + Math.random() * 12}s`;
            petal.style.fontSize = `${12 + Math.random() * 14}px`;

            petalsContainer.appendChild(petal);
        }
    }

    window.goTo = function(screenId) {
        const current = document.querySelector('.screen.active');
        const next = document.getElementById(screenId);

        if (!next || !current || current === next) return;

        current.classList.remove('active');
        next.classList.add('active');

        next.scrollTop = 0;
        window.scrollTo(0, 0);
    };

    document.querySelectorAll('.photo-frame img').forEach(img => {
        const placeholder = img.nextElementSibling;

        function showPlaceholder() {
            img.style.display = 'none';
            if (placeholder) placeholder.style.display = 'flex';
        }

        function showPhoto() {
            img.style.display = 'block';
            if (placeholder) placeholder.style.display = 'none';
        }

        img.addEventListener('error', showPlaceholder);
        img.addEventListener('load', showPhoto);

        if (img.complete) {
            img.naturalWidth > 0 ? showPhoto() : showPlaceholder();
        }
    });

    const openLetter = document.getElementById('openLetter');
    const letterPaper = document.getElementById('letterPaper');
    const envelope = document.getElementById('envelope');

    if (openLetter && letterPaper && envelope) {
        openLetter.addEventListener('click', () => {
            envelope.classList.add('hidden');
            letterPaper.classList.remove('hidden');

            letterPaper.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        });
    }

    const bloomButton = document.getElementById('bloomButton');
    const flowerGarden = document.getElementById('flowerGarden');
    const finalMessage = document.getElementById('finalMessage');

    if (bloomButton && flowerGarden && finalMessage) {
        bloomButton.addEventListener('click', () => {
            flowerGarden.classList.add('bloom');
            bloomButton.classList.add('hidden');

            setTimeout(() => {
                finalMessage.classList.remove('hidden');

                finalMessage.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
            }, 1800);
        });
    }

    console.log('A Little Universe of Us ♡');
    console.log('JavaScript initialized successfully.');

});
