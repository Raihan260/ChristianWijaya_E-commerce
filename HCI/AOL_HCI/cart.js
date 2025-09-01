let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartItemsContainer = document.getElementById("cartItems");
const totalPriceEl = document.getElementById("totalPrice");

function renderCart() {
  cartItemsContainer.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const row = document.createElement("tr");
    row.className = "cart-item";

    const price = item.harga * item.quantity;
    total += price;

    row.innerHTML = `
      <td>
        <div class="product-info">
          <img src="${item.gambar}" alt="${item.nama}" />
          <div>
            <div class="product-name">${item.nama}</div>
            <div class="size">Size: <strong>${item.size}</strong></div>
          </div>
        </div>
      </td>
      <td>
        <div class="quantity-control">
          <button onclick="updateQuantity(${index}, -1)">-</button>
          <span>${item.quantity}</span>
          <button onclick="updateQuantity(${index}, 1)">+</button>
        </div>
      </td>
      <td>$${price.toFixed(2)}</td>
      <td><span class="delete-btn" onclick="deleteItem(${index})">X</span></td>
    `;

    cartItemsContainer.appendChild(row);
  });

  totalPriceEl.textContent = `$${total.toFixed(2)}`;
}

function deleteItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function updateQuantity(index, change) {
  if (cart[index].quantity + change >= 1) {
    cart[index].quantity += change;
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
  }
}

const orderButton = document.querySelector(".order-now button");

orderButton.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Cart still empty");
    return;
  }

  alert("Your order has been received. Thank you for shopping with us!");
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
});

renderCart();
