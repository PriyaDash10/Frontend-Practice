let cart = [];
const cartContainer = document.getElementById("cart-container");
const cartCount = document.getElementById("cartCount");
const cartSubTotal = document.getElementById("cartSubtotal");
const dashboardSubtotal = document.getElementById("dashboardSubtotal");
const cartButton = document.getElementById("cartButton");
const cartSidebar = document.getElementById("cartSidebar");
const closeCart = document.getElementById("closeCart");

function addToCart(productId) {
  const product = products.find(function (item) {
    return item.id === productId;
  });

  if (!product) return;

  const existingItem = cart.find(function (item) {
    return item.id === productId;
  });

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      id: product.id,
      brand: product.brand,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  }
  renderCart();
}

function renderCart() {
  cartContainer.innerHTML = "";

  const totalItems = cart.reduce(function (total, item) {
    return total + item.quantity;
  }, 0);

  cartCount.textContent = totalItems;

  const subtotal = cart.reduce(function (total, item) {
    return total + item.price * item.quantity;
  }, 0);

  cartSubTotal.textContent = subtotal.toFixed(2);

  if (dashboardSubtotal) {
    dashboardSubtotal.textContent = subtotal.toFixed(2);
  }

  if (cart.length === 0) {
    cartContainer.innerHTML = `
    <div class="empty-cart">
      <div class="empty-cart-icon">🛒</div>

      <h3>Your cart is empty!</h3>

      <p>
        Looks like you haven't added anything to your cart yet.
      </p>

      <button id="continueShopping">
        Continue Shopping
      </button>
    </div>
  `;

    return;
  }

  cart.forEach(function (item) {
    const cartItem = document.createElement("div");
    cartItem.classList.add("cart-item");

    const image = document.createElement("img");

    image.src = item.image;
    image.alt = item.title;
    image.classList.add("cart-product-image");

    // Product details container
    const details = document.createElement("div");
    details.classList.add("cart-product-details");

    const title = document.createElement("h3");
    title.textContent = item.title;

    const price = document.createElement("p");
    price.textContent = `$${item.price}`;

    const quantity = document.createElement("p");
    quantity.textContent = `Quantity: ${item.quantity}`;

    const increaseButton = document.createElement("button");
    increaseButton.textContent = "+";

    const decreaseButton = document.createElement("button");
    decreaseButton.textContent = "-";

    const removeButton = document.createElement("button");

    removeButton.textContent = "remove";
    removeButton.classList.add("remove-item");
    removeButton.dataset.id = item.id;

    increaseButton.dataset.id = item.id;
    decreaseButton.dataset.id = item.id;

    increaseButton.addEventListener("click", function () {
      updateQuantity(item.id, 1);
    });

    decreaseButton.addEventListener("click", function () {
      updateQuantity(item.id, -1);
    });

    removeButton.addEventListener("click", function () {
      removeFromCart(item.id);
    });

    details.appendChild(title);
    details.appendChild(price);
    details.appendChild(quantity);
    details.appendChild(increaseButton);
    details.appendChild(decreaseButton);
    details.appendChild(removeButton);
    cartItem.appendChild(image);
    cartItem.appendChild(details);

    cartContainer.appendChild(cartItem);
    console.log(cartContainer.innerHTML);
    console.log("Cart items:", cart.length);
    console.log("Cart HTML:", cartContainer.innerHTML);
  });
}
renderCart();

function updateQuantity(productId, change) {
  const item = cart.find(function (product) {
    return product.id === productId;
  });
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(function (product) {
      return product.id !== productId;
    });
  }

  renderCart();
}
cartButton.addEventListener("click", function () {
  cartSidebar.classList.add("active");
});

closeCart.addEventListener("click", function () {
  cartSidebar.classList.remove("active");
});
function removeFromCart(productId) {
  cart = cart.filter(function (item) {
    return item.id !== productId;
  });
  renderCart();
}

cartContainer.addEventListener("click",function (event){
  if(event.target.id==="continueShopping"){
    cartSidebar.classList.remove("active");
  }
});
