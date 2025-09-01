let allProducts = [];

document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("searchInput");
  const searchButton = document.getElementById("searchButton");
  const productGrid = document.querySelector(".product-grid");

  function tampilkanProduk(produkList) {
    productGrid.innerHTML = '';
    if (produkList.length === 0) {
      productGrid.innerHTML = '<p>Product not found.</p>';
      return;
    }

    produkList.forEach(product => {
      const item = document.createElement("div");
      item.className = "product-item";
      item.innerHTML = `
        <div class="product-card">
          <img src="${product.gambar}" alt="${product.nama}">
        </div>
        <p class="product-name">${product.nama}</p>
        <p class="product-price">$${product.harga.toFixed(2)}</p>
      `;
      item.addEventListener("click", () => {
        window.location.href = `product_detail.html?id=${product.id}`;
      });
      productGrid.appendChild(item);
    });
  }

  fetch('produk.json')
    .then(response => response.json())
    .then(data => {
      allProducts = data;

      const isHomePage = window.location.pathname.includes("home.html");

      if (isHomePage) {
        tampilkanProduk(allProducts.slice(0, 4)); 
      } else {
        tampilkanProduk(allProducts); 
      }
    })
    .catch(error => {
      console.error("failed to load the product:", error);
    });

  if (searchInput && searchButton) {
    searchButton.addEventListener("click", function () {
      const keyword = searchInput.value.toLowerCase();
      const hasilFilter = allProducts.filter(product =>
        product.nama.toLowerCase().includes(keyword)
      );
      tampilkanProduk(hasilFilter);
    });

    searchInput.addEventListener("keyup", function (event) {
      if (event.key === "Enter") {
        searchButton.click();
      }
    });
  }
});
