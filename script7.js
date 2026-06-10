let cart = [];
const cartSidebar = document.getElementById('cart-sidebar');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartCount = document.getElementById('cart-count');
const cartTotalAmount = document.getElementById('cart-total-amount');

// Open/Close Cart
document.getElementById('open-cart').onclick = () => cartSidebar.classList.add('active');
document.getElementById('close-cart').onclick = () => cartSidebar.classList.remove('active');

// Function to Add Item
document.querySelectorAll('.view-item-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        const card = e.target.closest('.food-card');
        const name = card.querySelector('h3').innerText;
        const price = parseFloat(card.querySelector('.price').innerText.replace('$', ''));

        addToCart(name, price);
        cartSidebar.classList.add('active'); // Auto-open cart when adding
    });
});

function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, quantity: 1 });
    }
    updateCartUI();
}

function updateCartUI() {
    cartItemsContainer.innerHTML = '';
    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItemsContainer.innerHTML += `
            <div class="cart-item-row">
                <div>
                    <h4>${item.name}</h4>
                    <span>${item.quantity} x $${item.price}</span>
                </div>
                <button onclick="removeFromCart(${index})">🗑️</button>
            </div>
        `;
    });

    cartCount.innerText = count;
    cartTotalAmount.innerText = `$${total.toFixed(2)}`;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Your cart is empty 🍔</p>';
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}