const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

let selectedSize = "8";
let quantity = 1;

fetch("produk.json")
  .then(res => res.json())
  .then(data => {
    const product = data.find(p => p.id == productId);
    if (!product) {
      document.body.innerHTML = "<p>Product not found.</p>";
      return;
    }

    document.getElementById("productImage").src = product.gambar;
    document.getElementById("productName").textContent = product.nama;
    document.getElementById("productPrice").textContent = `$${product.harga.toFixed(2)}`;
    document.getElementById("productDescription").textContent = product.deskripsi || "No description.";

    document.getElementById("addToCartBtn").addEventListener("click", () => {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      const item = { ...product, size: selectedSize, quantity: quantity };
      cart.push(item);
      localStorage.setItem("cart", JSON.stringify(cart));
      alert("Product added to cart!");
    });

    document.querySelector(".btn.outline").addEventListener("click", () => {
      alert("Thank you! Your order request has been received.");
    });
  });

document.querySelectorAll(".size-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".size-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedSize = btn.textContent;
  });
});

document.getElementById("increase").addEventListener("click", () => {
  quantity++;
  document.getElementById("quantity").value = quantity;
});

document.getElementById("decrease").addEventListener("click", () => {
  if (quantity > 1) quantity--;
  document.getElementById("quantity").value = quantity;
});
