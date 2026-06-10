document.getElementById('menuSearch').addEventListener('keyup', function() {
    let filter = this.value.toLowerCase();
    let cards = document.querySelectorAll('.food-card');

    cards.forEach(card => {
        let name = card.getAttribute('data-name');
        if (name.includes(filter)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});