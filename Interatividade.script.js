const filterButtons = document.querySelectorAll('[data-filter]');
const truckCards = document.querySelectorAll('.truck-card');

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const selected = button.dataset.filter;

        filterButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');

        truckCards.forEach((card) => {
            const matches = selected === 'todos' || card.dataset.filter === selected;
            card.style.display = matches ? 'block' : 'none';
        });
    });
});

const emergencyButton = document.querySelector('.emergency-btn');
if (emergencyButton) {
    emergencyButton.addEventListener('click', () => {
        window.location.href = 'tel:+551130000000';
    });
}

const mapSearch = document.querySelector('.search-box input');
if (mapSearch) {
    mapSearch.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            const query = mapSearch.value.trim();
            if (!query) {
                alert('Digite um destino ou endereço para localizar a rota.');
                return;
            }

            window.open(`https://www.openstreetmap.org/search?query=${encodeURIComponent(query)}`, '_blank');
        }
    });
}
