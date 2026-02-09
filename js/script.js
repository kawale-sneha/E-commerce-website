/* ===============================
   UPDATE CART COUNT (NAVBAR)
================================ */

/* ===============================
   CART DATA (localStorage)
================================ */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* ===============================
   ADD TO CART
================================ */
function addToCart(name, price) {
  let product = cart.find(item => item.name === name);

  if (product) {
    product.qty += 1;
  } else {
    cart.push({ name: name, price: price, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert("Product added to cart");
}

/* ===============================
   UPDATE CART COUNT (NAVBAR)
================================ */
function updateCartCount() {
  let count = cart.reduce((total, item) => total + item.qty, 0);
  let cartCount = document.getElementById("cart-count");
  if (cartCount) {
    cartCount.innerText = count;
  }
}

/* ===============================
   DISPLAY CART ITEMS (cart.html)
================================ */
function displayCart() {
  let cartTable = document.getElementById("cart-items");
  let totalAmount = document.getElementById("total-amount");

  if (!cartTable || !totalAmount) return;

  cartTable.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    let itemTotal = item.price * item.qty;
    total += itemTotal;

    cartTable.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>₹${item.price}</td>
        <td>${item.qty}</td>
        <td>₹${itemTotal}</td>
        <td>
          <button class="btn btn-sm btn-danger" onclick="removeItem(${index})">
            Remove
          </button>
        </td>
      </tr>
    `;
  });

  totalAmount.innerText = "₹" + total;
  document.getElementById("cart-total").innerText = total;
}

/* ===============================
   REMOVE ITEM FROM CART
================================ */
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
  updateCartCount();
}

/* ===============================
   CLEAR CART (AFTER CHECKOUT)
================================ */
function clearCart() {
  localStorage.removeItem("cart");
  cart = [];
  updateCartCount();
  alert("Order placed successfully!");
}
function loadCheckout() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let list = document.getElementById("checkout-items");
  let total = 0;

  if (!list) return;

  list.innerHTML = "";

  cart.forEach(item => {
    total += item.price * item.qty;
    list.innerHTML += `
      <li class="list-group-item d-flex justify-content-between">
        ${item.name} × ${item.qty}
        <span>₹${item.price * item.qty}</span>
      </li>
    `;
  });

  document.getElementById("checkout-total").innerText = total;
}

function placeOrder() {
  alert("Order placed successfully!");
  localStorage.removeItem("cart");
  window.location.href = "../index.html";
}

document.addEventListener("DOMContentLoaded", function() {
  updateCartCount();
  displayCart();
  loadCheckout();
});
