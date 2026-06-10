document.getElementById('food-order-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Simulate an API call
    const btn = document.querySelector('.place-order-btn');
    btn.innerText = "Processing...";
    btn.disabled = true;

    setTimeout(() => {
        alert("🎉 Order Placed Successfully! Your food will arrive in 30 minutes.");
        btn.innerText = "Confirm Order";
        btn.disabled = false;
        this.reset();
    }, 2000);
});