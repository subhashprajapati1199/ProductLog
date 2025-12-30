document.addEventListener("DOMContentLoaded", () => {

    const loader = document.getElementById("loader");
    const productDetailsEl = document.getElementById("product-details");

    // Loader ON
    loader.style.display = "block";
    productDetailsEl.style.display = "none";
    productDetailsEl.innerHTML = "";

    // URL se ID nikalo
    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");

    if (!productId) {
        loader.style.display = "none";
        productDetailsEl.style.display = "flex ";
        productDetailsEl.innerHTML = "<p>Invalid Product ID</p>";
        return;
    }

    const API_URL = "https://script.google.com/macros/s/AKfycbwAMCc42LIN9-42acqvoi5i_2QO5JE3iEsiBiKdl2Y75u7KXS4Yh4G45gB5ZY1o80NMyw/exec";

    fetch(API_URL)
        .then(res => res.json())
        .then(products => {

            const product = products.find(p => String(p.id) === String(productId));

            // Loader OFF
            loader.style.display = "none";
            productDetailsEl.style.display = "block";

            if (!product) {
                productDetailsEl.innerHTML = "<p>Product not found</p>";
                return;
            }

            // Image
            const imgDiv = document.createElement("div");
            imgDiv.className = "product-image";
            imgDiv.innerHTML = `<img src="${product.image}" alt="${product.name}">`;

            // Info
            const infoDiv = document.createElement("div");
            infoDiv.className = "product-info";
            infoDiv.innerHTML = `
                <h1>${product.name}</h1>
                <p class="desc">${product.description}</p>
                <div class="actions">
                    <button class="cart-btn">Edit Product</button>
                    <button class="buy-btn">Delete Product</button>
                </div>
            `;

            productDetailsEl.appendChild(imgDiv);
            productDetailsEl.appendChild(infoDiv);
        })
        .catch(error => {
            loader.style.display = "none";
            productDetailsEl.style.display = "block";
            productDetailsEl.innerHTML = "<p>Error loading product</p>";
            console.error("Fetch Error:", error);
        });
});
