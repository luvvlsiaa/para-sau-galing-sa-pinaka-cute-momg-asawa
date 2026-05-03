function moveButton() {
    const btn = document.getElementById('no-btn');
    btn.style.position = 'fixed';
    btn.style.left = Math.random() * (window.innerWidth - 100) + 'px';
    btn.style.top = Math.random() * (window.innerHeight - 50) + 'px';
}

function showLetter() {
    document.getElementById('game-container').style.display = 'none';
    document.getElementById('card-section').style.display = 'block';
}

function toggleCard() {
    const card = document.getElementById('main-card');
    const scrollContainer = document.getElementById('scroll-wrapper');
    
    if (!card.classList.contains('open')) {
        card.classList.add('open');
        
        // Wait for expansion animation, then snap to the middle letter
        setTimeout(() => {
            scrollContainer.scrollTo({
                left: 380,
                behavior: 'smooth'
            });
        }, 400);
    }
}

document.getElementById('photo-trigger-btn').addEventListener('click', function(e) {
    e.stopPropagation(); 
    document.getElementById('photo-list').classList.toggle('show');
});
