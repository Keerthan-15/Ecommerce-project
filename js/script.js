document.addEventListener('DOMContentLoaded', () => {
    
    // --- State Management ---
    let currentCategory = 'all';
    let currentMaxPrice = 3000;
    
    // --- DOM Elements ---
    const productListContainer = document.getElementById('product-list');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const priceRangeInput = document.getElementById('price-range');
    const priceValueDisplay = document.getElementById('price-value');
    const categoryTitle = document.getElementById('category-title');
    const productCountDisplay = document.getElementById('product-count');

    // Only run this logic if we are on the products.html page
    if (!productListContainer) return;

    // --- Initialization ---
    // Check URL for category parameter (e.g., from index.html links)
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    if (categoryParam) {
        currentCategory = categoryParam;
    }

    initFilters();
    renderProducts();

    // --- Core Functions ---
    
    function renderProducts() {
        // Filter logic
        const filteredProducts = products.filter(product => {
            const matchesCategory = currentCategory === 'all' || product.category === currentCategory;
            const matchesPrice = product.price <= currentMaxPrice;
            return matchesCategory && matchesPrice;
        });

        // Update UI counters and titles
        categoryTitle.textContent = currentCategory === 'all' ? 'All Products' : currentCategory;
        productCountDisplay.textContent = `${filteredProducts.length} Results`;

        // Render HTML
        productListContainer.innerHTML = '';
        
        if (filteredProducts.length === 0) {
            productListContainer.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 4rem; color: var(--text-muted);">
                    <h3>No products found under $${currentMaxPrice}</h3>
                    <p>Try adjusting your price filter.</p>
                </div>
            `;
            return;
        }

        filteredProducts.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
                <div class="product-info">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-price">$${product.price}</p>
                    <a href="product-details.html?id=${product.id}" class="view-btn">View Details</a>
                </div>
            `;
            productListContainer.appendChild(card);
        });
    }

    function initFilters() {
        // Setup Category Buttons
        filterButtons.forEach(btn => {
            // Set active state based on URL param
            if (btn.dataset.category === currentCategory) {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            }

            btn.addEventListener('click', (e) => {
                // Update active class
                filterButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                
                // Update state and re-render
                currentCategory = e.target.dataset.category;
                
                // Update URL without reloading page
                const newUrl = currentCategory === 'all' ? 
                    window.location.pathname : 
                    `${window.location.pathname}?category=${currentCategory}`;
                window.history.pushState({}, '', newUrl);
                
                renderProducts();
            });
        });

        // Setup Price Slider
        if (priceRangeInput && priceValueDisplay) {
            priceRangeInput.addEventListener('input', (e) => {
                const value = e.target.value;
                priceValueDisplay.textContent = `$${value}`;
                currentMaxPrice = parseInt(value, 10);
                renderProducts();
            });
        }
    }
});