const API = "http://localhost:5000/api";
let cart = [];

// LOAD PRODUCTS
async function loadProducts() {
  const res = await fetch(API + "/products");
  const products = await res.json();

  const container = document.getElementById("products");
  container.innerHTML = "";

  products.forEach(p => {
    container.innerHTML += `
      <div class="product">
        <h3>${p.name}</h3>
        <p>${p.price}</p>
        <button onclick='addToCart(${JSON.stringify(p)})'>Add</button>
      </div>
    `;
  });
}

// ADD TO CART
function addToCart(product) {
  cart.push(product);
  renderCart();
}

// SHOW CART
function renderCart() {
  const cartDiv = document.getElementById("cart");
  cartDiv.innerHTML = cart.map(p => `<p>${p.name}</p>`).join("");
}

// CHECKOUT
async function checkout() {
  const total = cart.reduce((sum, p) => sum + p.price, 0);

  await fetch(API + "/orders", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      userId: "demoUser",
      items: cart,
      total
    })
  });

  alert("Order placed!");
  cart = [];
  renderCart();
}

// ADMIN ADD PRODUCT
async function addProduct() {
  await fetch(API + "/products", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      name: name.value,
      price: price.value,
      description: desc.value
    })
  });
  alert("Product added");
}

loadProducts();