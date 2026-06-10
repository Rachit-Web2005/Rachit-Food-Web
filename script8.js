// Initial State
let currentOrder = [];
const sidebar = document.getElementById('order-sidebar');
const itemsList = document.getElementById('order-items-list');
const totalDisplay = document.getElementById('order-total');
const countBadge = document.getElementById('item-count');

// Open/Close UI
document.getElementById('view-order').onclick = () => sidebar.classList.add('open');
document.getElementById('close-order').onclick = () => sidebar.classList.remove('open');

// Add to Order Logic
document.querySelectorAll('.view-item-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        const card = e.target.closest('.food-card');
        const item = {
            id: Date.now(), // Unique ID
            name: card.querySelector('h3').innerText,
            price: parseFloat(card.querySelector('.price').innerText.replace('$', '')),
            img: card.querySelector('img').src
        };

        addToOrder(item);
        sidebar.classList.add('open'); // Open sidebar automatically
    });
});

function addToOrder(item) {
    // Check if item already exists to increment quantity
    const existing = currentOrder.find(i => i.name === item.name);
    if (existing) {
        existing.qty = (existing.qty || 1) + 1;
    } else {
        item.qty = 1;
        currentOrder.push(item);
    }
    renderOrder();
}

function renderOrder() {
    itemsList.innerHTML = '';
    let grandTotal = 0;
    let totalItems = 0;

    currentOrder.forEach((item, index) => {
        grandTotal += item.price * item.qty;
        totalItems += item.qty;

        itemsList.innerHTML += `
            <div class="order-item">
                <img src="${item.img}" width="50">
                <div class="item-info">
                    <h4>${item.name}</h4>
                    <p>${item.qty} x $${item.price.toFixed(2)}</p>
                </div>
                <button onclick="removeItem(${index})" class="remove-btn">🗑️</button>
            </div>
        `;
    });

    totalDisplay.innerText = `$${grandTotal.toFixed(2)}`;
    countBadge.innerText = totalItems;

    if(currentOrder.length === 0) {
        itemsList.innerHTML = '<p class="empty-state">Your tray is empty.</p>';
    }
}

function removeItem(index) {
    currentOrder.splice(index, 1);
    renderOrder();
}