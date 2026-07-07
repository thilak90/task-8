//Challenge (Without Using Advanced Concepts)

let products = [];
let displayData = [];

let productContainer = document.getElementById("products");
let count = document.getElementById("count");

// Load Products
fetch("https://fakestoreapi.com/products")

.then(function(response){
    return response.json();
})

.then(function(data){

    products = data;
    displayData = data;

    showProducts(displayData);

})

.catch(function(){

    productContainer.innerHTML = `

    <div class="error">

        <h2>Unable to Load Products</h2>

        <p>Please try again later.</p>

    </div>

    `;

});


// Display Products
function showProducts(data){

    productContainer.innerHTML = "";

    count.innerHTML = "Total Products : " + data.length;

    if(data.length == 0){

        productContainer.innerHTML = `

        <div class="noProduct">

        No Products Found

        </div>

        `;

        return;

    }

    data.forEach(function(product){

        productContainer.innerHTML += `

        <div class="card">

            <img src="${product.image}">

            <h3>${product.title}</h3>

            <p><b>Category :</b> ${product.category}</p>

            <p><b>Price :</b> $${product.price}</p>

            <p><b>Rating :</b> ⭐ ${product.rating.rate}</p>

        </div>

        `;

    });

}


// Search Product
function searchProduct(){

    let searchValue =
    document.getElementById("search")
    .value
    .toLowerCase();

    let result = [];

    products.forEach(function(product){

        if(product.title.toLowerCase().includes(searchValue)){

            result.push(product);

        }

    });

    displayData = result;

    showProducts(displayData);

}


// Filter Category
function filterCategory(){

    let category =
    document.getElementById("category").value;

    let result = [];

    if(category == "all"){

        result = products;

    }

    else{

        products.forEach(function(product){

            if(product.category == category){

                result.push(product);

            }

        });

    }

    displayData = result;

    showProducts(displayData);

}


// Filter Price
function filterPrice(){

    let price =
    document.getElementById("price").value;

    let result = [];

    if(price == "all"){

        result = products;

    }

    else{

        products.forEach(function(product){

            if(product.price < Number(price)){

                result.push(product);

            }

        });

    }

    displayData = result;

    showProducts(displayData);

}