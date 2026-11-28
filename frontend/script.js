
// Food Items
const foodItems = [
    { id: 1, name: "Margherita Pizza", price: 199, emoji: "🍕" },
    { id: 2, name: "Cheese Burger", price: 149, emoji: "🍔" },
    { id: 3, name: "French Fries", price: 99, emoji: "🍟" },
    { id: 4, name: "Pasta", price: 179, emoji: "🍝" },
    { id: 5, name: "Sandwich", price: 119, emoji: "🥪" },
    { id: 6, name: "Cold Coffee", price: 89, emoji: "🥤" }
];

// Shopping Cart
let cart = [];

// Display Food Items
function displayFoodItems() {
    const foodList = document.getElementById("food-list");

    foodList.innerHTML = foodItems.map(item => `
        <div class="food-card">
            <div class="food-emoji">${item.emoji}</div>
            <h3>${item.name}</h3>
            <p>₹${item.price}</p>
            <button onclick="addToCart(${item.id})">
                Add to Cart
            </button>
        </div>
    `).join("");
}

// Add Food to Cart
function addToCart(id) {
    const item = foodItems.find(food => food.id === id);
    const existingItem = cart.find(food => food.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    displayCart();
}

// Change Quantity
function changeQuantity(id, change) {
    const item = cart.find(food => food.id === id);

    if (item) {
        item.quantity += change;

        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            displayCart();
        }
    }
}

// Remove Item from Cart
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    displayCart();
}

// Display Cart and Calculate Total
function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
        totalElement.innerText = "Total: ₹0";
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <span>${item.emoji} ${item.name}</span>
            <span>₹${item.price} × ${item.quantity}</span>

            <button onclick="changeQuantity(${item.id}, -1)">−</button>
            <span>${item.quantity}</span>
            <button onclick="changeQuantity(${item.id}, 1)">+</button>

            <button onclick="removeFromCart(${item.id})">
                Remove
            </button>
        </div>
    `).join("");

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    totalElement.innerText = `Total: ₹${total}`;
}

// Start Website
displayFoodItems();
displayCart();
// Place Order
function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for ordering from CraveBox!");

    cart = [];
    displayCart();
}

// Search Food
function searchFood() {
    const searchValue = document
        .getElementById("search-input")
        .value.toLowerCase();

    const filteredItems = foodItems.filter(item =>
        item.name.toLowerCase().includes(searchValue)
    );

    const foodList = document.getElementById("food-list");

    foodList.innerHTML = filteredItems.map(item => `
        <div class="food-card">
            <div class="food-emoji">${item.emoji}</div>
            <h3>${item.name}</h3>
            <p>₹${item.price}</p>
            <button onclick="addToCart(${item.id})">
                Add to Cart
            </button>
        </div>
    `).join("");

    if (filteredItems.length === 0) {
        foodList.innerHTML = "<p>No food found!</p>";
    }
}
