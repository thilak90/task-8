//Task 20
let products = [];
let filteredProducts = [];

const productContainer = document.getElementById("products");
const count = document.getElementById("count");

// Fetch Products
async function fetchProducts() {

    try {

        const response = await fetch("https://fakestoreapi.com/products");

        if (!response.ok) {
            throw new Error("API Error");
        }

        products = await response.json();
        filteredProducts = products;

        displayProducts(filteredProducts);

    } catch (error) {

        productContainer.innerHTML = `
            <div class="error">
                <h2>Unable to Load Products</h2>
                <p>Please try again later.</p>
            </div>
        `;

        count.innerHTML = "";
        console.log(error);

    }

}

fetchProducts();


// Display Products
function displayProducts(data) {

    productContainer.innerHTML = "";

    count.innerHTML = `Total Products : ${data.length}`;

    data.forEach(product => {

        productContainer.innerHTML += `

        <div class="card">

            <img src="${product.image}" alt="${product.title}">

            <h3>${product.title}</h3>

            <p><b>Category :</b> ${product.category}</p>

            <p><b>Price :</b> $${product.price}</p>

            <p><b>Rating :</b> ⭐ ${product.rating.rate}</p>

            <button onclick="buyNow('${product.title}')">
                Buy Now
            </button>

        </div>

        `;

    });

}


// Search Product
function searchProduct() {

    let value = document
        .getElementById("search")
        .value
        .toLowerCase();

    let result = filteredProducts.filter(product =>
        product.title.toLowerCase().includes(value)
    );

    displayProducts(result);

}


// Filter Category
function filterCategory() {

    let category = document.getElementById("category").value;

    if (category === "all") {

        filteredProducts = products;

    } else {

        filteredProducts = products.filter(product =>
            product.category === category
        );

    }

    displayProducts(filteredProducts);

}


// Buy Now
function buyNow(productName) {

    alert(productName + " added to cart successfully!");

}