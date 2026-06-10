document.querySelectorAll('.filter-btn').forEach(button => {
    button.addEventListener('click', () => {
        // 1. Remove active class from all buttons and add to the clicked one
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        // 2. Get the category to filter by
        const target = button.getAttribute('data-target');
        
        // 3. Show/Hide items based on category
        document.querySelectorAll('.menu-item').forEach(item => {
            const category = item.getAttribute('data-category');
            if (target === 'all' || target === category) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});