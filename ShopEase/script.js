
// 1. PRODUCT DATA

let products = [
    {
        id: 1,
        name: "Samsung Smartphone",
        price: 45000,
        originalPrice: 50000,
        discount: 10,
        brand: "Samsung",
        category: "Electronics",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
    },
    {
        id: 2,
        name: "Apple Headphones",
        price: 12000,
        originalPrice: 15000,
        discount: 20,
        brand: "Apple",
        category: "Electronics",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 3,
        name: "Nike Sports Shoes",
        price: 8500,
        originalPrice: 10000,
        discount: 15,
        brand: "Nike",
        category: "Shoes",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 4,
        name: "Adidas T-Shirt",
        price: 3500,
        originalPrice: 3500,
        discount: 0,
        brand: "Adidas",
        category: "Clothing",
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        id: 5,
        name: "Smart Watch",
        price: 15000,
        originalPrice: 18000,
        discount: 17,
        brand: "Samsung",
        category: "Electronics",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 6,
        name: "Ladies Handbag",
        price: 6000,
        originalPrice: 6000,
        discount: 0,
        brand: "Other",
        category: "Accessories",
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },
    {
        id: 7,
        name: "Home Coffee Maker",
        price: 11000,
        originalPrice: 12500,
        discount: 12,
        brand: "Other",
        category: "Home Appliances",
        rating: 4.1,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500"
    },
    {
        id: 8,
        name: "Running Shoes",
        price: 7000,
        originalPrice: 7000,
        discount: 0,
        brand: "Nike",
        category: "Shoes",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    }
];


// 2. CART AND WISHLIST DATA

function loadSavedData(key) {

    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch (error) {
        return [];
    }

}

let cart = loadSavedData("shopeaseCart");
let wishlist = loadSavedData("shopeaseWishlist");


function saveCart() {
    localStorage.setItem("shopeaseCart", JSON.stringify(cart));
}

function saveWishlist() {
    localStorage.setItem("shopeaseWishlist", JSON.stringify(wishlist));
}


// 3. DISPLAY PRODUCTS

function displayProducts(productList) {

    const container = document.getElementById("product-container");

    if (!container) return;

    container.innerHTML = "";

    if (productList.length === 0) {
        container.innerHTML = "<p>No products found.</p>";
        return;
    }

    productList.forEach(product => {
        container.innerHTML += createProductCard(product);
    });

}


// ========================================
// 4. CREATE PRODUCT CARD
// ========================================

function createProductCard(product) {

    let discountHTML = "";

    if (product.discount > 0) {

        discountHTML = `
            <span class="discount-badge">
                ${product.discount}% OFF
            </span>
        `;

    }

    let priceHTML = "";

    if (product.discount > 0) {

        priceHTML = `
            <p class="product-price">
                Rs. ${product.price.toLocaleString()}
            </p>

            <p class="old-price">
                Rs. ${product.originalPrice.toLocaleString()}
            </p>
        `;

    } else {

        priceHTML = `
            <p class="product-price">
                Rs. ${product.price.toLocaleString()}
            </p>
        `;

    }

    return `
        <div class="product-card">

            <div class="product-image-container">

                ${discountHTML}

                <img src="${product.image}" alt="${product.name}">

            </div>

            <h3>${product.name}</h3>

            <p>Brand: ${product.brand}</p>

            <p>Category: ${product.category}</p>

            ${priceHTML}

            <p>⭐ ${product.rating}</p>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>

            <button onclick="addToWishlist(${product.id})">
                Add to Wishlist
            </button>

            <button onclick="showDetails(${product.id})">
                View Details
            </button>

        </div>
    `;

}


// 5. HOMEPAGE PRODUCT SECTIONS

function displaySection(sectionId, productList) {

    const container = document.getElementById(sectionId);

    if (!container) return;

    container.innerHTML = "";

    productList.forEach(product => {
        container.innerHTML += createProductCard(product);
    });

}


function displayHomeSections() {

    // Featured Products
    displaySection("featured-products", products.slice(0, 4));

    // New Arrivals
    displaySection("new-arrivals", products.slice(4, 8));

    // Best Sellers
    displaySection("best-sellers", products.slice(0, 3));

    // Special Offers
    displaySection("special-offers", products.slice(2, 5));

}


// 6. SEARCH AND FILTER PRODUCTS

function filterProducts() {

    const searchInput = document.getElementById("search-input");
    const priceInput = document.getElementById("price-filter");
    const brandInput = document.getElementById("brand-filter");
    const ratingInput = document.getElementById("rating-filter");

    if (!searchInput || !priceInput || !brandInput || !ratingInput) {
        return;
    }

    const searchValue = searchInput.value.toLowerCase();

    const selectedCategories = Array.from(
        document.querySelectorAll(
            'input[name="category-filter"]:checked'
        )
    ).map(input => input.value);

    const maxPrice = Number(priceInput.value);

    const selectedBrand = brandInput.value;

    const minRating = Number(ratingInput.value);

    const priceValue = document.getElementById("price-value");

    if (priceValue) {
        priceValue.textContent = maxPrice.toLocaleString();
    }

    let filteredProducts = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchValue) ||
            product.brand.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategories.length === 0 ||
            selectedCategories.includes(product.category);

        const matchesPrice = product.price <= maxPrice;

        const matchesBrand =
            selectedBrand === "all" ||
            product.brand === selectedBrand;

        const matchesRating = product.rating >= minRating;

        return matchesSearch &&
            matchesCategory &&
            matchesPrice &&
            matchesBrand &&
            matchesRating;

    });

    displayProducts(filteredProducts);

}


// 7. CATEGORY SELECTION

function selectCategory(category) {

    const categoryFilters = document.querySelectorAll(
        'input[name="category-filter"]'
    );

    // Check the selected category
    categoryFilters.forEach(input => {
        input.checked = input.value === category;
    });

    const search = document.getElementById("search-input");
    const price = document.getElementById("price-filter");
    const brand = document.getElementById("brand-filter");
    const rating = document.getElementById("rating-filter");

    if (!search || !price || !brand || !rating) return;

    search.value = "";
    price.value = 100000;
    brand.value = "all";
    rating.value = 0;

    filterProducts();

    const productsSection = document.getElementById("products");

    if (productsSection) {
        productsSection.scrollIntoView({
            behavior: "smooth"
        });
    }

}


// 8. RESET FILTERS

function resetFilters() {

    const search = document.getElementById("search-input");
    const price = document.getElementById("price-filter");
    const brand = document.getElementById("brand-filter");
    const rating = document.getElementById("rating-filter");

    if (!search || !price || !brand || !rating) return;

    search.value = "";

    document.querySelectorAll('input[name="category-filter"]')
        .forEach(input => {
            input.checked = false;
        });

    price.value = 100000;
    brand.value = "all";
    rating.value = 0;

    filterProducts();

}


// 9. ADD TO CART

function addToCart(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    saveCart();

    updateCart();

    alert(product.name + " added to cart!");

}


// 10. DISPLAY CART

function updateCart() {

    const container = document.getElementById("cart-items");
    const totalElement = document.getElementById("cart-total");

    if (!container || !totalElement) return;

    container.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        container.innerHTML = "<p>Your cart is empty.</p>";

    }

    cart.forEach(item => {

        total += item.price * item.quantity;

        container.innerHTML += `
            <div class="cart-item">

                <h3>${item.name}</h3>

                <p>Price: Rs. ${item.price.toLocaleString()}</p>

                <p>Quantity: ${item.quantity}</p>

                <button onclick="changeQuantity(${item.id}, -1)">
                    -
                </button>

                <button onclick="changeQuantity(${item.id}, 1)">
                    +
                </button>

                <button onclick="removeFromCart(${item.id})">
                    Remove
                </button>

            </div>
        `;

    });

    totalElement.textContent = total.toLocaleString();

}


// 11. CHANGE CART QUANTITY

function changeQuantity(id, amount) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        cart = cart.filter(product => product.id !== id);

    }

    saveCart();

    updateCart();

}


// 12. REMOVE FROM CART

function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    saveCart();

    updateCart();

}


// ========================================
// 13. ADD TO WISHLIST
// ========================================

function addToWishlist(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    const exists = wishlist.some(item => item.id === id);

    if (exists) {

        alert("This product is already in your wishlist!");

        return;

    }

    wishlist.push(product);

    saveWishlist();

    displayWishlist();

    alert(product.name + " added to wishlist!");

}


// 14. DISPLAY WISHLIST

function displayWishlist() {

    const container = document.getElementById("wishlist-items");

    if (!container) return;

    container.innerHTML = "";

    if (wishlist.length === 0) {

        container.innerHTML = "<p>Your wishlist is empty.</p>";

        return;

    }

    wishlist.forEach(item => {

        container.innerHTML += `
            <div class="wishlist-item">

                <h3>${item.name}</h3>

                <p>Price: Rs. ${item.price.toLocaleString()}</p>

                <button onclick="addToCart(${item.id})">
                    Add to Cart
                </button>

                <button onclick="removeFromWishlist(${item.id})">
                    Remove
                </button>

            </div>
        `;

    });

}


// 15. REMOVE FROM WISHLIST

function removeFromWishlist(id) {

    wishlist = wishlist.filter(item => item.id !== id);

    saveWishlist();

    displayWishlist();

}


// 16. OPEN CART DRAWER

function openCartDrawer() {

    const cartDrawer = document.getElementById("cart-drawer");
    const wishlistDrawer = document.getElementById("wishlist-drawer");
    const overlay = document.getElementById("drawer-overlay");

    if (!cartDrawer || !wishlistDrawer || !overlay) return;

    wishlistDrawer.classList.remove("active");

    cartDrawer.classList.add("active");

    overlay.classList.add("active");

    updateCart();

}


// 17. OPEN WISHLIST DRAWER

function openWishlistDrawer() {

    const cartDrawer = document.getElementById("cart-drawer");
    const wishlistDrawer = document.getElementById("wishlist-drawer");
    const overlay = document.getElementById("drawer-overlay");

    if (!cartDrawer || !wishlistDrawer || !overlay) return;

    cartDrawer.classList.remove("active");

    wishlistDrawer.classList.add("active");

    overlay.classList.add("active");

    displayWishlist();

}


// 18. CLOSE SHOPPING DRAWERS

function closeShoppingDrawers() {

    const cartDrawer = document.getElementById("cart-drawer");
    const wishlistDrawer = document.getElementById("wishlist-drawer");
    const overlay = document.getElementById("drawer-overlay");

    if (cartDrawer) {
        cartDrawer.classList.remove("active");
    }

    if (wishlistDrawer) {
        wishlistDrawer.classList.remove("active");
    }

    if (overlay) {
        overlay.classList.remove("active");
    }

}


// 19. PRODUCT DETAILS

function showDetails(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    const popup = document.getElementById("details-popup");
    const details = document.getElementById("product-details");

    if (!popup || !details) return;

    let discountDetails = "";

    if (product.discount > 0) {

        const savings = product.originalPrice - product.price;

        discountDetails = `
            <p class="old-price">
                Original Price: Rs. ${product.originalPrice.toLocaleString()}
            </p>

            <p class="product-price">
                Sale Price: Rs. ${product.price.toLocaleString()}
            </p>

            <p class="discount-badge">
                ${product.discount}% OFF
            </p>

            <p class="saving-text">
                You Save: Rs. ${savings.toLocaleString()}
            </p>
        `;

    } else {

        discountDetails = `
            <p class="product-price">
                Price: Rs. ${product.price.toLocaleString()}
            </p>
        `;

    }

    details.innerHTML = `
        <img
            src="${product.image}"
            alt="${product.name}"
            style="width:100%; height:180px; object-fit:contain;"
        >

        <h2>${product.name}</h2>

        <p>Brand: ${product.brand}</p>

        <p>Category: ${product.category}</p>

        ${discountDetails}

        <p>Rating: ⭐ ${product.rating}</p>

        <button onclick="addToCart(${product.id})">
            Add to Cart
        </button>
    `;

    popup.style.display = "flex";

}


// 20. CLOSE PRODUCT DETAILS

function closeDetails() {

    const popup = document.getElementById("details-popup");

    if (popup) {
        popup.style.display = "none";
    }

}



// 21. NAVIGATION DRAWER

function openDrawer() {

    const drawer = document.getElementById("drawer");

    if (drawer) {
        drawer.classList.add("open");
    }

}


function closeDrawer() {

    const drawer = document.getElementById("drawer");

    if (drawer) {
        drawer.classList.remove("open");
    }

}


// 22. SLIDESHOW

let slideIndex = 0;


function showSlide(index) {

    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");

    if (slides.length === 0) return;

    if (index >= slides.length) {
        slideIndex = 0;
    }

    if (index < 0) {
        slideIndex = slides.length - 1;
    }

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    slides[slideIndex].classList.add("active");

    if (dots[slideIndex]) {
        dots[slideIndex].classList.add("active");
    }

}


function changeSlide(amount) {

    slideIndex += amount;

    showSlide(slideIndex);

}


function currentSlide(index) {

    slideIndex = index;

    showSlide(slideIndex);

}


// 23. LOGIN FORM VALIDATION

const loginForm = document.getElementById("login-form");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const username = document.getElementById("username").value.trim();

        const email = document.getElementById("email").value.trim();

        const password = document.getElementById("password").value;

        const message = document.getElementById("form-message");

        if (username === "" || email === "" || password === "") {

            message.textContent = "Please fill all fields.";

            message.style.color = "red";

            return;

        }

        if (password.length < 6) {

            message.textContent = "Password must contain at least 6 characters.";

            message.style.color = "red";

            return;

        }

        message.textContent =
            "Welcome, " + username + "! Form submitted successfully.";

        message.style.color = "green";

        loginForm.reset();

    });

}



// 24. INITIALIZE WEBSITE


window.onload = function() {

    // Display all products
    displayProducts(products);

    // Display homepage product sections
    displayHomeSections();

    // Display saved cart products
    updateCart();

    // Display saved wishlist products
    displayWishlist();

    // Start slideshow
    showSlide(0);

    // Search input
    const searchInput = document.getElementById("search-input");

    if (searchInput) {
        searchInput.addEventListener("input", filterProducts);
    }

    // Price filter
    const priceFilter = document.getElementById("price-filter");

    if (priceFilter) {
        priceFilter.addEventListener("input", filterProducts);
    }

    // Brand filter
    const brandFilter = document.getElementById("brand-filter");

    if (brandFilter) {
        brandFilter.addEventListener("change", filterProducts);
    }

    // Rating filter
    const ratingFilter = document.getElementById("rating-filter");

    if (ratingFilter) {
        ratingFilter.addEventListener("change", filterProducts);
    }

    // Category filters
    document.querySelectorAll('input[name="category-filter"]')
        .forEach(input => {
            input.addEventListener("change", filterProducts);
        });

};
