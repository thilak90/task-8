let products = [];
const productContainer = document.getElementById("products");
const productCount = document.getElementById("productCount");

// Fetch Products
async function fetchProducts() {

    try {

        const response = await fetch("https://fakestoreapi.com/products");

        products = await response.json();

        displayProducts(products);

    } catch (error) {

        productContainer.innerHTML = `
            <div class="error">
                 Unable to Load Products
                <br><br>
                Please try again later.
            </div>
        `;
    }
}

fetchProducts();


// Display Products
function displayProducts(data) {

    productContainer.innerHTML = "";

    productCount.innerHTML =
        "Total Products : " + data.length;

    data.forEach((product, index) => {

        productContainer.innerHTML += `

        <div class="card">

            <img src="${product.image}">

            <h3>${product.title}</h3>

            <p><b>Category :</b> ${product.category}</p>

            <p><b>Price :</b> $${product.price}</p>

            <p><b>Rating :</b> ⭐ ${product.rating.rate}</p>

            <p>${product.description.length > 100
                ? product.description.substring(0,100)+" Read More..."
                : product.description
            }</p>

        </div>

        `;

    });

}

// Task 1
function showAll(){

    displayProducts(products);

}

// Task 2


function onlyNames(){

    productContainer.innerHTML="";

    productCount.innerHTML=
    "Total Products : "+products.length;

    products.forEach((product,index)=>{

        productContainer.innerHTML+=`

        <div class="card">

        <h3>${product.title}</h3>

        </div>

        `;

    });

}

// Task 3
function below100(){

    let result=products.filter(product=>product.price<100);

    displayProducts(result);

}

// Task 4
// Products Above $100

function above100(){

    let result=products.filter(product=>product.price>100);

    displayProducts(result);

}

// Task 5: Show Category

function showCategory() {

    productContainer.innerHTML = "";

    productCount.innerHTML = "Total Products : " + products.length;

    products.forEach(product => {

        productContainer.innerHTML += `

        <div class="card">

            <img src="${product.image}" alt="${product.title}">

            <h3>${product.title}</h3>

            <p><b>Category :</b> ${product.category}</p>

        </div>

        `;

    });

}

// Task 6: Display Rating


function showRating() {

    productContainer.innerHTML = "";

    productCount.innerHTML = "Total Products : " + products.length;

    products.forEach(product => {

        productContainer.innerHTML += `

        <div class="card">

            <img src="${product.image}" alt="${product.title}">

            <h3>${product.title}</h3>

            <p><b>Rating :</b> ⭐ ${product.rating.rate}</p>

        </div>

        `;

    });

}

// Task 7

function searchProduct() {

    let value = document
        .getElementById("search")
        .value
        .toLowerCase();

    let result = products.filter(product =>
        product.title.toLowerCase().includes(value)
    );

    displayProducts(result);

}

// Task 8

function electronics() {

    let result = products.filter(product =>
        product.category === "electronics"
    );

    displayProducts(result);

}



// Task 9

function mens() {

    let result = products.filter(product =>
        product.category === "men's clothing"
    );

    displayProducts(result);

}

// Task 10

function womens() {

    let result = products.filter(product =>
        product.category === "women's clothing"
    );

    displayProducts(result);

}

// Task 11

function jewelery() {

    let result = products.filter(product =>
        product.category === "jewelery"
    );

    displayProducts(result);

}

// Task 12

function firstFive() {

    let result = products.slice(0, 5);

    displayProducts(result);

}

// Task 13

function lastFive() {

    let result = products.slice(-5);

    displayProducts(result);

}

// Task 14


function serialNumber() {

    productContainer.innerHTML = "";

    productCount.innerHTML =
        "Total Products : " + products.length;

    products.forEach((product, index) => {

        productContainer.innerHTML += `

        <div class="card">

            <h3>Product ${index + 1}</h3>

            <img src="${product.image}">

            <h4>${product.title}</h4>

            <p><b>Category :</b> ${product.category}</p>

            <p><b>Price :</b> $${product.price}</p>

            <p><b>Rating :</b> ⭐ ${product.rating.rate}</p>

        </div>

        `;

    });

}

// Task 15: Long Description


function longDescription() {

    productContainer.innerHTML = "";

    productCount.innerHTML = "Total Products : " + products.length;

    products.forEach(product => {

        let description =
            product.description.length > 100
            ? product.description.substring(0, 100) + " Read More..."
            : product.description;

        productContainer.innerHTML += `

        <div class="card">

            <img src="${product.image}" alt="${product.title}">

            <h3>${product.title}</h3>

            <p><b>Price :</b> $${product.price}</p>

            <p>${description}</p>

        </div>

        `;

    });

}

// Task 16


function highestRated() {

    let highest = products.reduce((a, b) =>

        a.rating.rate > b.rating.rate ? a : b

    );

    displayProducts([highest]);

}

// Task 17


function cheapestProduct() {

    let cheapest = products.reduce((a, b) =>

        a.price < b.price ? a : b

    );

    displayProducts([cheapest]);

}


// Task 18


function costliestProduct() {

    let costliest = products.reduce((a, b) =>

        a.price > b.price ? a : b

    );

    displayProducts([costliest]);

}

// Task 19: Error Page


async function fetchProducts() {

    try {

        const response = await fetch("https://fakestoreapi.com/products");

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        products = await response.json();

        displayProducts(products);

    } catch (error) {

        productContainer.innerHTML = `

        <div class="error">

            <h2>Unable to Load Products</h2>

            <p>Please try again later.</p>

        </div>

        `;

        productCount.innerHTML = "";

        console.log(error);

    }
}

fetchProducts();


