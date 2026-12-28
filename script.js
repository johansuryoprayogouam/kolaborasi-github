document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');
    const totalBadge = document.getElementById('totalBadge');
    const searchInput = document.getElementById('searchInput');

    // 1. Hitung otomatis jumlah kartu mahasiswa
    totalBadge.textContent = `Total Kontributor: ${cards.length}`;

    // 2. Fitur pencarian berdasarkan Nama atau NIM
    searchInput.addEventListener('input', (e) => {
        const keyword = e.target.value.toLowerCase();

        cards.forEach((card) => {
            const text = card.textContent.toLowerCase();
            if (text.includes(keyword)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    });

    // 3. Fitur tombol "Suka" pada setiap kartu
    document.querySelectorAll('.like-btn').forEach((button) => {
        button.addEventListener('click', () => {
            let currentLikes = parseInt(button.getAttribute('data-likes'), 10);
            currentLikes += 1;
            button.setAttribute('data-likes', currentLikes);
            button.textContent = `Suka (${currentLikes})`;
        });
    });
});