let cart = [];
const cartContainer=document.getElementById("cart-container");
const cartCount=document.getElementById("cartCount");
const cartSubTotal=document.getElementById("cartSubtotal");
const dashboardSubtotal=document.getElementById("dashboardSubtotal");

function addToCart(productId) {
  const product = products.find(function (item) {
    return item.id === productId;
  });

  if(!product) return;

  const existingItem = cart.find(function (item) {
    return item.id === productId;
  });

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      id: product.id,
      brand: product.brand,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  }
  renderCart();
}

function renderCart(){
    cartContainer.innerHTML="";

    const totalItems=cart.reduce(function (total,item){
      return total+item.quantity;

    },0);

    cartCount.textContent=totalItems;

    const subtotal=cart.reduce(function (total,item){
        return total +item.price*item.quantity;
    },0);

    cartSubTotal.textContent=subtotal.toFixed(2);

    if(dashboardSubtotal){
      dashboardSubtotal.textContent=subtotal.toFixed(2);
    }

    if(cart.length==0){
        cartContainer.textContent="Your cart is empty";
        return;
    }
    cart.forEach(function (item){
        const cartItem=document.createElement("div");
        cartItem.classList.add("cart-item");

        const title=document.createElement("h3");
        title.textContent=item.title;

        const price=document.createElement("p");
        price.textContent=`$${item.price}`;

        const quantity=document.createElement("p");
        quantity.textContent=`Quantity: ${item.quantity}`;


        cartItem.appendChild(title);
        cartItem.appendChild(price);
        cartItem.appendChild(quantity);

        cartItem.appendChild(cartItem);
    });

    
}
renderCart();