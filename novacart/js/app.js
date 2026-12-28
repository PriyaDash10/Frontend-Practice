const productContainer = document.getElementById("product-container");
//dashboard elements

const visibleProducts = document.getElementById("visibleProducts");
const totalCategories = document.getElementById("totalCategories");
const averagePrice = document.getElementById("averagePrice");

//filter elements

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortOption = document.getElementById("sortOption");
const refreshBtn = document.getElementById("refreshBtn");

//crud elements

const addProductButton = document.getElementById("addProductButton");
const productFormSection = document.getElementById("productFormSection");
const productForm = document.getElementById("productForm");
const formTitle = document.getElementById("formTitle");
const cancelProductButton = document.getElementById("cancelProductButton");

const productBrand = document.getElementById("productBrand");
const productTitle = document.getElementById("productTitle");
const productCategory = document.getElementById("productCategory");
const productPrice = document.getElementById("productPrice");
const productRating = document.getElementById("productRating");
const productImage = document.getElementById("productImage");

const closeProductForm = document.getElementById("closeProductForm");

let editingProductId = null;

function saveProducts() {
  localStorage.setItem("products", JSON.stringify(products));
}

//load categories dynamically

function loadCategories() {
  const selectedCategory = categoryFilter.value;

  //clearing old options to prevent duplicate
  categoryFilter.innerHTML = `<option value="all">All categories</option>`;

  const categories = new Set(
    products.map(function (product) {
      return product.category;
    }),
  );
  categories.forEach(function (category) {
    const option = document.createElement("option");

    option.value = category;
    option.textContent = category;

    categoryFilter.appendChild(option);
  });
  totalCategories.textContent = categories.size;

  //keeping the selected category if it still exists
  categoryFilter.value = categories.has(selectedCategory)
    ? selectedCategory
    : "all";
}

//update dashboard
function updateDashboard(productList) {
  //total visible products
  visibleProducts.textContent = productList.length;

  //calculate total price
  const totalPrice = productList.reduce(function (total, product) {
    return total + product.price;
  }, 0);

  //calculate average price
  const average = productList.length > 0 ? totalPrice / productList.length : 0;
  averagePrice.textContent = average.toFixed(2);
}

//display products

function displayProducts(productList) {
  productContainer.innerHTML = "";
  updateDashboard(productList);

  if (productList.length === 0) {
    productContainer.textContent = "No products found";
    return;
  }
  productList.forEach(function (product) {
    const card = document.createElement("div");
    card.classList.add("product-card");

    //product image
    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.title;
    image.loading = "lazy";

    //product information container
    const details = document.createElement("div");
    details.classList.add("product-details");

    //product brand
    const brand = document.createElement("p");
    brand.classList.add("product-brand");
    brand.textContent = product.brand;

    //product title
    const title = document.createElement("h3");
    title.textContent = product.title;

    //category
    const category = document.createElement("p");
    category.classList.add("product-category");
    category.textContent = product.category;

    //product price
    const price = document.createElement("h2");
    price.classList.add("product-price");
    price.textContent = `$${product.price.toFixed(2)}`;

    //Rating
    const rating = document.createElement("p");
    rating.classList.add("product-rating");
    rating.textContent = `⭐ ${product.rating}`;

    //buttons container
    const actions = document.createElement("div");
    actions.classList.add("product-actions");

    //cart controls container
    const cartControls = document.createElement("div");
    cartControls.classList.add("cart-controls");

    //checking whether the product already exist in cart
    const cartItem = cart.find(function (item) {
      return item.id == product.id;
    });
    if (cartItem) {
      //minus button
      const minusButton = document.createElement("button");
      minusButton.textContent = "-";
      minusButton.classList.add("decrease-quantity");
      minusButton.dataset.id = product.id;

      //for quantity
      const quantity = document.createElement("span");
      quantity.textContent = cartItem.quantity;

      //plus button
      const plusButton = document.createElement("button");
      plusButton.textContent = "+";
      plusButton.classList.add("increase-quantity");
      plusButton.dataset.id = product.id;

      cartControls.appendChild(minusButton);
      cartControls.appendChild(quantity);
      cartControls.appendChild(plusButton);
    } else {
      //Add to cart button
      const addButton = document.createElement("button");
      addButton.textContent = "Add to cart";
      addButton.classList.add("add-to-cart");
      addButton.dataset.id = product.id;

      cartControls.appendChild(addButton)
    }

    //edit button
    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.classList.add("edit-product");
    editButton.dataset.id = product.id;

    //delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.classList.add("delete-product");
    deleteButton.dataset.id = product.id;

    // Build product details
    details.appendChild(brand);
    details.appendChild(title);
    details.appendChild(category);
    details.appendChild(rating);
    details.appendChild(price);

    // Build buttons
    actions.appendChild(cartControls);
    actions.appendChild(editButton);
    actions.appendChild(deleteButton);

    // Build card
    card.appendChild(image);
    card.appendChild(details);
    card.appendChild(actions);

    productContainer.appendChild(card);
  });
}
function applyFilters() {
  const searchValue = searchInput.value.toLowerCase().trim();
  const selectedCategory = categoryFilter.value;
  const selectedSort = sortOption.value;

  //search and category filtering

  let filteredProducts = products.filter(function (product) {
    const matchesSearch =
      product.title.toLowerCase().includes(searchValue) ||
      product.brand.toLowerCase().includes(searchValue);

    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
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

    case "popular":
      filteredProducts.sort(function (a, b) {
        return b.rating - a.rating;
      });
      break;
    case "newest":
      filteredProducts.sort(function (a, b) {
        return new Date(b.createdAt) - new Date(a.createdAt);
      });
      break;

    case "relevance":
    case "default":
      break;
  }
  displayProducts(filteredProducts);
}

//search event listener

searchInput.addEventListener("input", function () {
  applyFilters();
});

//category filter event listener

categoryFilter.addEventListener("change", function () {
  applyFilters();
});

//sorting event listener

sortOption.addEventListener("change", function () {
  applyFilters();
});

//refresh button
refreshBtn.addEventListener("click", function () {
  searchInput.value = "";
  categoryFilter.value = "all";
  sortOption.value = "default";
  applyFilters();
});

//create
addProductButton.addEventListener("click", function () {
  editingProductId = null;

  productForm.reset();
  formTitle.textContent = "Add New product";

  productFormSection.hidden = false;

  productFormSection.scrollIntoView({
    behavior: "smooth",
  });
});

//close form

cancelProductButton.addEventListener("click", function () {
  productForm.reset();
  productFormSection.hidden = true;
  editingProductId = null;
});
//create and updateproduct
productForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const productData = {
    brand: productBrand.value.trim(),
    title: productTitle.value.trim(),
    category: productCategory.value.trim(),
    price: Number(productPrice.value),
    rating: Number(productRating.value),
    image: productImage.value.trim(),
  };
  //create
  if (editingProductId == null) {
    const newProduct = {
      id:
        Math.max(
          0,
          ...products.map(function (product) {
            return product.id;
          }),
        ) + 1,
      ...productData,
      createdAt: Date.now(),
    };
    products.push(newProduct);

    alert("Product added successfully");
  } else {
    //update

    const product = products.find(function (item) {
      return item.id === editingProductId;
    });

    if (product) {
      Object.assign(product, productData);
    }
    alert("Product updated successfully!");
  }
  saveProducts();
  //reset form after saving
  productForm.reset();
  productFormSection.hidden = true;
  editingProductId = null;

  loadCategories();
  applyFilters();
});

//edit product:open form with existing product details
function editProduct(productId) {
  const product = products.find(function (item) {
    return item.id === productId;
  });

  if (!product) return;

  //store the id of the product being edited
  editingProductId = productId;

  //fill the form with existing product details
  productBrand.value = product.brand;
  productTitle.value = product.title;
  productCategory.value = product.category;
  productPrice.value = product.price;
  productRating.value = product.rating;
  productImage.value = product.image;

  //change form heading
  formTitle.textContent = "update product";

  //show the form
  productFormSection.hidden = false;

  productFormSection.scrollIntoView({
    behavior: "smooth",
  });
}

//Delete product
function deleteProduct(productId) {
  const confirmDelete = confirm(
    "Are you sure you want to delete this product?",
  );
  if (!confirmDelete) return;

  const productIndex = products.findIndex(function (item) {
    return item.id === productId;
  });

  if (productIndex !== -1) {
    products.splice(productIndex, 1);
    saveProducts();
  }

  loadCategories();
  applyFilters();

  alert("Product deleted successfully!");
}

function closeForm() {
  productForm.reset();
  productFormSection.hidden = true;
  editingProductId = null;
}

cancelProductButton.addEventListener("click", closeForm);
closeProductForm.addEventListener("click", closeForm);
//event listeners
//here we applied event delegation
productContainer.addEventListener("click", function (event) {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }
  const productId = Number(button.dataset.id);

  if (button.classList.contains("edit-product")) {
    editProduct(productId);
  }
  if (button.classList.contains("delete-product")) {
    deleteProduct(productId);
  }
  if (button.classList.contains("add-to-cart")) {
    addToCart(productId);
    applyFilters();
  }
  if(button.classList.contains("increase-quantity")){
    updateQuantity(productId,1);
    applyFilters();
  }
  if(button.classList.contains("decrease-quantity")){
    updateQuantity(productId,-1);
    applyFilters();
  }
});

loadCategories();
displayProducts(products);
