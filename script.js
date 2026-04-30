let products = [
    {id: 1, name: "Shoes", price: 1000},
    {id: 2, name: "T-shirt", price: 500},
    {id: 3, name: "Watch", price: 2000}
];

let cart = [];

function showProducts() {
    let pDiv = document.getElementById("products");

    products.forEach(p => {
        pDiv.innerHTML += `
            <div>
                <h3>${p.name}</h3>
                <p>Price: ₹${p.price}</p>
                <button onclick="addToCart(${p.id})">Add to Cart</button>
            </div>
        `;
    });
}

function addToCart(id) {
    let product = products.find(p => p.id === id);
    cart.push(product);
    updateCart();
}

function updateCart() {
    let cartDiv = document.getElementById("cart");
    let total = 0;

    cartDiv.innerHTML = "";

    cart.forEach((item, index) => {
        total += item.price;

        cartDiv.innerHTML += `
            <li>
                ${item.name} - ₹${item.price}
                <button onclick="removeItem(${index})">Remove</button>
            </li>
        `;
    });

    document.getElementById("total").innerText = total;
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function checkout() {
    document.getElementById("message").innerText = "Order Placed!";
    cart = [];
    updateCart();
}

showProducts();