const productContainer = document.getElementById("product-container");
function displayProducts() {
  productContainer.innerHTML = "";
  products.forEach(function (product) {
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

    //add to cart button
    const addButton = document.createElement("button");
    addButton.textContent = "Add to cart";
    addButton.classList.add("add-to-cart");
    addButton.dataset.id = product.id;

    card.appendChild(image);
    card.appendChild(brand);
    card.appendChild(title);
    card.appendChild(price);
    card.appendChild(addButton); //add to cart button appended

    productContainer.appendChild(card);
  });
}
displayProducts();
