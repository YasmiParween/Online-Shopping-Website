 let discount = 0;
function addToCart(name, price, image){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existingProduct =
        cart.find(item => item.name === name);

    if(existingProduct){

        existingProduct.quantity += 1;

    }
    else{

        cart.push({
            name: name,
            price: price,
            image: image,
            quantity: 1
        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));
}

function increaseQuantity(index){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart[index].quantity += 1;

    localStorage.setItem("cart", JSON.stringify(cart));

    loadCart();

}

function decreaseQuantity(index){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if(cart[index].quantity > 1){

        cart[index].quantity -= 1;

    }
    else{

        cart.splice(index, 1);

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    loadCart();

}
function searchProducts(){

    let input =
        document.getElementById("search")
        .value
        .toLowerCase()
        .trim();

    let products =
        document.querySelectorAll(".product");

    products.forEach((product) => {

        let title =
            product.querySelector("h2")
            .innerText
            .toLowerCase();

        let words = title.split(" ");

        if(words.includes(input)){

            product.style.display = "block";

        }
        else{

            product.style.display = "none";

        }

    });

}

function loadCart(){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartItems =
        document.getElementById("cart-items");

    let total = 0;

    if(cartItems){

        cartItems.innerHTML = "";

        if(cart.length === 0){

        cartItems.innerHTML = `
        <h2>Your Cart is Empty 🛒</h2>
    `;

    document.getElementById("total").innerText = "";

    return;

}

        cart.forEach((item, index) => {

            total += item.price * item.quantity;

            cartItems.innerHTML += `

                <div class="product">

                    <img src="${item.image}" width="150">

                    <h2>${item.name}</h2>

                    <p>Price: ₹${item.price}</p>

                    <p>Quantity: ${item.quantity}</p>

                    <button onclick="increaseQuantity(${index})">
                        +
                    </button>

                    <button onclick="decreaseQuantity(${index})">
                        -
                    </button>

                </div>

            `;

        });

        let finalTotal = total - (total * discount / 100); 
        document.getElementById("total").innerText ="Grand Total: ₹" + finalTotal;

    }

}
loadCart();

document.getElementById("buy-btn")
?.addEventListener("click", () =>{

    let payment =
        document.getElementById("payment-method")
        .value;

    alert(

        "🎉 Order Placed Successfully!\n\n" +

        "Payment Method: " + payment

    );

    saveOrder();
    localStorage.removeItem("cart");
    location.reload();

});

function addToWishlist(name, price, image){

    let wishlist =
        JSON.parse(localStorage.getItem("wishlist")) || [];

    wishlist.push({
        name: name,
        image: image,
        price: price
    });

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

}

function loadWishlist(){

    let wishlist =
        JSON.parse(localStorage.getItem("wishlist")) || [];

    let wishlistItems =
        document.getElementById("wishlist-items");

    if(wishlistItems){

        wishlistItems.innerHTML = "";

        if(wishlist.length === 0){

    wishlistItems.innerHTML = `
        <h2>Wishlist is Empty ❤️</h2>
    `;

    return;

}

       wishlist.forEach((item, index) =>{

            wishlistItems.innerHTML += `

                <div class="product">
                
                    <img src="${item.image}" width="150">

                    <h2>${item.name}</h2>

                    <p>₹${item.price}</p>

                    <button onclick="removeWishlist(${index})"> Remove </button>

                </div>

            `;

        });

    }

}

loadWishlist();

function removeWishlist(index){

    let wishlist =
        JSON.parse(localStorage.getItem("wishlist")) || [];

    wishlist.splice(index, 1);

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

    loadWishlist();

}

function filterProducts(category){

    let products =
        document.querySelectorAll(".product");

    products.forEach((product) => {

        if(category === "all"){

            product.style.display = "block";

        }
        else if(
            product.dataset.category === category
        ){

            product.style.display = "block";

        }
        else{

            product.style.display = "none";

        }

    });

}

function toggleDarkMode(){

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        localStorage.setItem("theme", "dark");

    }
    else{

        localStorage.setItem("theme", "light");

    }

}

if(localStorage.getItem("theme") === "dark"){

    document.body.classList.add("dark-mode");
}

function sortProducts(order){

    let container =
        document.querySelector(".product-container");

    let products =
        Array.from(
            document.querySelectorAll(".product")
        );

    products.sort((a, b) => {

        let priceA =
            Number(a.dataset.price);

        let priceB =
            Number(b.dataset.price);

        if(order === "low"){

            return priceA - priceB;

        }
        else{

            return priceB - priceA;

        }

    });

    container.innerHTML = "";

    products.forEach((product) => {

        container.appendChild(product);

    });

}

function applyCoupon(){

    let code =
        document.getElementById("coupon")
        .value;

    if(code === "Save 10"){

        discount = 10;

        alert("🎉 10% Discount Applied");

    }
    else if(code === "Shope 20"){

        discount = 20;

        alert("🎉 20% Discount Applied");

    }
    else{

        discount = 0;

        alert("❌ Invalid Coupon Code");

    }

    loadCart();

}

function saveOrder(){

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    let orders =
        JSON.parse(localStorage.getItem("orders")) || [];

    orders.push(...cart);

    localStorage.setItem(

        "orders",

        JSON.stringify(orders)

    );

}

function loadOrders(){

    let orders =
        JSON.parse(localStorage.getItem("orders")) || [];

    let ordersDiv =
        document.getElementById("orders");

    if(ordersDiv){

        if(orders.length === 0){

            ordersDiv.innerHTML =

                "<h2>No Orders Yet 📦</h2>";

            return;

        }

        orders.forEach((item) => {

            ordersDiv.innerHTML += `

                <div class="product">

                    <img src="${item.image}" width="150">

                    <h2>${item.name}</h2>

                    <p>₹${item.price}</p>

                    <p>Quantity: ${item.quantity}</p>

                </div>

            `;

        });

    }

}
loadOrders();