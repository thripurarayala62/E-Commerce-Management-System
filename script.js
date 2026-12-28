
const products = [
    { id: 1, name: "Smart Watch", price: 1499, emoji: "⌚" },
    { id: 2, name: "Headphones", price: 999, emoji: "🎧" },
    { id: 3, name: "Shoes", price: 1299, emoji: "👟" },
    { id: 4, name: "Backpack", price: 799, emoji: "🎒" },
    { id: 5, name: "Camera", price: 2499, emoji: "📷" },
    { id: 6, name: "Sunglasses", price: 499, emoji: "🕶️" }
];

let cart = [];

function displayProducts() {
    const search = document.getElementById("search").value.toLowerCase();
    const productList = document.getElementById("productList");

    productList.innerHTML = "";

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(search)
    );

    if (filtered.length === 0) {
        productList.textContent = "No products found.";
        return;
    }

    filtered.forEach(product => {
        const card = document.createElement("div");
        card.className = "product";

        const emoji = document.createElement("div");
        emoji.className = "emoji";
        emoji.textContent = product.emoji;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = "₹" + product.price;

        const button = document.createElement("button");
        button.textContent = "Add to Cart";
        button.onclick = () => addToCart(product.id);

        card.append(emoji, name, price, button);
        productList.appendChild(card);
    });
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    displayCart();
}

function changeQuantity(id, amount) {
    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    displayCart();
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    displayCart();
}

function displayCart() {
    const cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty!";
    }

    cart.forEach(item => {
        total += item.price * item.quantity;

        const row = document.createElement("div");
        row.className = "cart-item";

        const details = document.createElement("span");
        details.textContent =
            `${item.emoji} ${item.name} - ₹${item.price} × ${item.quantity}`;

        const controls = document.createElement("div");

        const minus = document.createElement("button");
        minus.textContent = "-";
        minus.onclick = () => changeQuantity(item.id, -1);

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.onclick = () => changeQuantity(item.id, 1);

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.className = "remove";
        remove.onclick = () => removeItem(item.id);

        controls.append(minus, plus, remove);
        row.append(details, controls);
        cartItems.appendChild(row);
    });

    document.getElementById("total").textContent = total;
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Order placed successfully! Thank you for shopping.");

    cart = [];
    displayCart();
}

displayProducts();
displayCart();
