
const productContainer = document.getElementById("product-container");

// Dashboard elements
const visibleProducts = document.getElementById("visibleProducts");
const totalCategories = document.getElementById("totalCategories");
const averagePrice = document.getElementById("averagePrice");

// Filter elements
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortOption = document.getElementById("sortOption");
const refreshBtn = document.getElementById("refreshBtn");


// 1. Load categories dynamically
function loadCategories() {

    const categories = new Set(
        products.map(function (product) {
            return product.category;
        })
    );

    categories.forEach(function (category) {

        const option = document.createElement("option");

        option.value = category;
        option.textContent = category;

        categoryFilter.appendChild(option);
    });

    totalCategories.textContent = categories.size;
}


// 2. Update dashboard
function updateDashboard(productList) {

    visibleProducts.textContent = productList.length;

    const totalPrice = products.reduce(function (total, product) {
        return total + product.price;
    }, 0);

    const average = products.length > 0
        ? totalPrice / products.length
        : 0;

    averagePrice.textContent = average.toFixed(2);
}


// 3. Display products
function displayProducts(productList) {

    productContainer.innerHTML = "";

    updateDashboard(productList);

    if (productList.length === 0) {
        productContainer.textContent = "No products found.";
        return;
    }

    productList.forEach(function (product) {

        const card = document.createElement("div");
        card.classList.add("product-card");

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.title;

        const brand = document.createElement("p");
        brand.textContent = product.brand;

        const title = document.createElement("h3");
        title.textContent = product.title;

        const price = document.createElement("h2");
        price.textContent = `$${product.price}`;

        const addButton = document.createElement("button");
        addButton.textContent = "Add to cart";
        addButton.classList.add("add-to-cart");
        addButton.dataset.id = product.id;

        card.appendChild(image);
        card.appendChild(brand);
        card.appendChild(title);
        card.appendChild(price);
        card.appendChild(addButton);

        productContainer.appendChild(card);
    });
}


// 4. Search, category filter and sorting
function applyFilters() {

    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;
    const selectedSort = sortOption.value;

    let filteredProducts = products.filter(function (product) {

        const matchesSearch =
            product.title.toLowerCase().includes(searchValue) ||
            product.brand.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });


    // Sort products
    switch (selectedSort) {

        case "low-high":
            filteredProducts.sort(function (a, b) {
                return a.price - b.price;
            });
            break;

        case "high-low":
            filteredProducts.sort(function (a, b) {
                return b.price - a.price;
            });
            break;

        case "name":
            filteredProducts.sort(function (a, b) {
                return a.title.localeCompare(b.title);
            });
            break;
    }

    displayProducts(filteredProducts);
}


// 5. Search event
searchInput.addEventListener("input", function () {
    applyFilters();
});


// 6. Category event
categoryFilter.addEventListener("change", function () {
    applyFilters();
});


// 7. Sorting event
sortOption.addEventListener("change", function () {
    applyFilters();
});


// 8. Refresh event
refreshBtn.addEventListener("click", function () {

    searchInput.value = "";
    categoryFilter.value = "all";
    sortOption.value = "default";

    applyFilters();
});


// 9. Add to cart event delegation
productContainer.addEventListener("click", function (event) {

    if (event.target.classList.contains("add-to-cart")) {

        const productId = Number(event.target.dataset.id);

        addToCart(productId);
    }
});


// Initial setup
loadCategories();
displayProducts(products);
