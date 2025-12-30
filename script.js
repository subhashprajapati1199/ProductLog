const productName = document.getElementById('input-productName');
const productDescription = document.getElementById('description');
const addProductsButton = document.getElementById('addProducts');
const imageInput = document.getElementById('imageInput');
const preview = document.getElementById('preview');


// window.addEventListener('load', renderProducts);
window.addEventListener('load', () => {
    const productsContainer = document.getElementById('products');
    if (productsContainer) renderProducts();
});



//  <-------------------------------render products   -------------------------->

function renderProducts() {
    const loader = document.getElementById("loader");
    const productsContainer = document.getElementById('products');
    if (!productsContainer) return; // Exit if not on this page
    // const products = JSON.parse(localStorage.getItem('products')) || [];  //local storage se data lana hai
      // Loader ON
    loader.style.display = "block";
    productsContainer.style.display = "none";
    productsContainer.innerHTML = '';

    fetch("https://script.google.com/macros/s/AKfycbx63b0UGZHL7zSf4Za-roYPpqulQdMYTVYxLwnjmU33-yrVn8RRrn5lSvy1SsYn9xwkaQ/exec") //get request to fetch data from google sheet
        .then(res => res.json())
        .then(products => {
               loader.style.display = "none";
            productsContainer.style.display = "grid";
            // console.log("res", products);
            if (products.length === 0) {
                productsContainer.innerHTML = '<p>No products available.</p>';
                return;
            }
            products.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'card';

                const img = document.createElement('img');
                img.src = product.image;
                img.alt = product.name;

                const h3 = document.createElement('h3');
                h3.textContent = product.name;

                const button = document.createElement('button');
                button.textContent = 'Product Details';
                button.addEventListener('click', () => productDetails(product.id));

                productCard.appendChild(img);
                productCard.appendChild(h3);
                productCard.appendChild(button);
                productCard.addEventListener('click', () => {
                    window.location.href = `./productDetails.html?id=${product.id}`
                });
                productsContainer.appendChild(productCard);
            });
        }).catch(err => {
            loader.style.display = "none";
            productsContainer.style.display = "block";
            productsContainer.innerHTML = '<p>Error loading products.</p>';
            console.error("Sheet Error:", err);
        });




}









// <-------------------------------------------add product function -------------------------->
const loader = document.getElementById("loader");
async function addProduct(event) {
    event.preventDefault();

    loader.style.display = "block"; // Loader ON

    const file = imageInput.files[0];
    if (!file || !productName.value || !productDescription.value) {
        const errorMessage = document.getElementById('error-message');
        errorMessage.textContent = "Please fill all the fields and select an image.";
        loader.style.display = "none";
        return;
    }

    const reader = new FileReader();

    reader.onloadend = async function() {
        try {
            const base64Image = reader.result; // image as base64 string

            const newProduct = {
                id: Date.now(),
                name: productName.value,
                description: productDescription.value,
                image: base64Image // store base64 directly
            };

            // POST request to Google Sheet
            const res = await fetch("https://script.google.com/macros/s/AKfycbx63b0UGZHL7zSf4Za-roYPpqulQdMYTVYxLwnjmU33-yrVn8RRrn5lSvy1SsYn9xwkaQ/exec", {
                method: "POST",
                body: JSON.stringify(newProduct)
            });

            const result = await res.json();
            console.log("Sheet response:", result);

            // Save locally in LocalStorage
            // const products = JSON.parse(localStorage.getItem('products')) || [];
            // products.push(newProduct);
            // localStorage.setItem('products', JSON.stringify(products));

            loader.style.display = "none";
            alert("Product Google Sheet me save ho gaya ✅");
            // Clear form
            productName.value = '';
            productDescription.value = '';
            imageInput.value = '';
            preview.src = '';
            window.location.href = "index.html"; // Redirect to home page

        } catch (err) {
            loader.style.display = "none";
            console.error("Error:", err);
            alert("Something went wrong ❌");
        }
    };

    reader.readAsDataURL(file); // Trigger FileReader
}




if (addProductsButton) {
    addProductsButton.addEventListener('click', addProduct);
}






// console.log(productName, imageInput, preview, productDescription);
