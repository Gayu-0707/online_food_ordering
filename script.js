
// ==================================
// FOOD MENU DATA
// ==================================

const foods = [

    {
        id: 1,
        name: "Margherita Pizza",
        category: "Pizza",
        price: 149,
        emoji: "🍕",
        description: "Classic pizza with mozzarella cheese and tomato sauce."
    },

    {
        id: 2,
        name: "Veg Supreme Pizza",
        category: "Pizza",
        price: 199,
        emoji: "🍕",
        description: "Delicious pizza topped with fresh vegetables and cheese."
    },

    {
        id: 3,
        name: "Classic Veg Burger",
        category: "Burgers",
        price: 99,
        emoji: "🍔",
        description: "Crispy vegetable patty with lettuce and creamy sauce."
    },

    {
        id: 4,
        name: "Paneer Burger",
        category: "Burgers",
        price: 129,
        emoji: "🍔",
        description: "Flavourful paneer patty with fresh vegetables."
    },

    {
        id: 5,
        name: "French Fries",
        category: "Snacks",
        price: 79,
        emoji: "🍟",
        description: "Golden and crispy fries served with tomato ketchup."
    },

    {
        id: 6,
        name: "Veg Sandwich",
        category: "Snacks",
        price: 89,
        emoji: "🥪",
        description: "Grilled sandwich filled with fresh vegetables."
    },

    {
        id: 7,
        name: "Chocolate Milkshake",
        category: "Beverages",
        price: 89,
        emoji: "🥤",
        description: "Smooth and creamy chocolate milkshake."
    },

    {
        id: 8,
        name: "Fresh Orange Juice",
        category: "Beverages",
        price: 69,
        emoji: "🍊",
        description: "Refreshing orange juice served chilled."
    }

];


// ==================================
// SELECT HTML ELEMENTS
// ==================================

const foodMenu =
    document.getElementById("food-menu");

const foodTemplate =
    document.getElementById("food-template");

const cartItems =
    document.getElementById("cart-items");

const searchInput =
    document.getElementById("search-food");

const orderButton =
    document.getElementById("order-btn");

const orderDialog =
    document.getElementById("order-dialog");

let selectedCategory = "All";


// ==================================
// LOAD SAVED CART
// ==================================

let cart = [];

try {

    const savedCart = JSON.parse(

        localStorage.getItem("foodieHubCart") || "[]"

    );

    if (Array.isArray(savedCart)) {

        cart = savedCart.filter(item =>

            item &&
            foods.some(food => food.id === item.id) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0

        );

    }

} catch {

    cart = [];

}


// ==================================
// SAVE CART
// ==================================

function saveCart() {

    try {

        localStorage.setItem(

            "foodieHubCart",

            JSON.stringify(cart)

        );

    } catch {

        console.warn("Cart could not be saved in the browser.");

    }

}


// ==================================
// FORMAT PRICE
// ==================================

function formatPrice(price) {

    return "₹" + price.toLocaleString("en-IN");

}


// ==================================
// DISPLAY FOOD MENU
// ==================================

function displayFoods() {

    foodMenu.replaceChildren();

    const searchText =
        searchInput.value.toLowerCase().trim();


    const filteredFoods = foods.filter(food => {

        const categoryMatch =

            selectedCategory === "All" ||

            food.category === selectedCategory;


        const searchMatch =

            food.name.toLowerCase().includes(searchText) ||

            food.description.toLowerCase().includes(searchText);


        return categoryMatch && searchMatch;

    });


    document.getElementById("no-results").hidden =
        filteredFoods.length !== 0;


    filteredFoods.forEach(function(food) {

        const clone =
            foodTemplate.content.cloneNode(true);


        clone.querySelector(".food-emoji")
            .textContent = food.emoji;

        clone.querySelector(".food-image")
            .classList.add(food.category.toLowerCase());

        clone.querySelector(".food-category")
            .textContent = food.category;

        clone.querySelector(".food-name")
            .textContent = food.name;

        clone.querySelector(".food-description")
            .textContent = food.description;

        clone.querySelector(".food-price")
            .textContent = formatPrice(food.price);


        const addButton =
            clone.querySelector(".add-btn");


        addButton.setAttribute(
            "aria-label",
            "Add " + food.name + " to cart"
        );


        addButton.addEventListener("click", function() {

            addToCart(food.id);

            addButton.textContent = "✓ Added";

            setTimeout(() => {

                addButton.textContent = "+ Add";

            }, 800);

        });


        foodMenu.appendChild(clone);

    });

}


// ==================================
// CATEGORY FILTERS
// ==================================

const categoryButtons =
    document.querySelectorAll(".category-btn");


categoryButtons.forEach(button => {

    button.setAttribute(

        "aria-pressed",

        String(button.classList.contains("active"))

    );

    button.addEventListener("click", function() {

        categoryButtons.forEach(item => {

            item.classList.remove("active");

            item.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");

        selectedCategory = button.dataset.category;

        displayFoods();

    });

});


// ==================================
// FOOD SEARCH
// ==================================

searchInput.addEventListener("input", displayFoods);


// ==================================
// ADD FOOD TO CART
// ==================================

function addToCart(id) {

    const existingItem = cart.find(

        item => item.id === id

    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            id: id,

            quantity: 1

        });

    }

    saveCart();

    displayCart();

}


// ==================================
// CHANGE FOOD QUANTITY
// ==================================

function changeQuantity(id, change) {

    const item = cart.find(

        food => food.id === id

    );

    if (item) {

        item.quantity += change;

        if (item.quantity <= 0) {

            cart = cart.filter(

                food => food.id !== id

            );

        }

    }

    saveCart();

    displayCart();

}


// ==================================
// REMOVE FOOD FROM CART
// ==================================

function removeItem(id) {

    cart = cart.filter(

        item => item.id !== id

    );

    saveCart();

    displayCart();

}


// ==================================
// CALCULATE TOTAL PRICE
// ==================================

function calculateTotal() {

    return cart.reduce((total, item) => {

        const food = foods.find(

            food => food.id === item.id

        );

        return total + food.price * item.quantity;

    }, 0);

}


// ==================================
// DISPLAY SHOPPING CART
// ==================================

function displayCart() {

    cartItems.replaceChildren();


    document.getElementById("empty-cart").hidden =
        cart.length !== 0;


    cart.forEach(item => {

        const food = foods.find(

            food => food.id === item.id

        );


        // Create Cart Element

        const cartItem =
            document.createElement("article");

        cartItem.className = "cart-item";


        // Food Icon

        const emoji =
            document.createElement("span");

        emoji.className = "cart-emoji";

        emoji.textContent = food.emoji;

        emoji.setAttribute("aria-hidden", "true");


        // Food Information

        const info =
            document.createElement("div");

        info.className = "cart-item-info";


        const name =
            document.createElement("h4");

        name.textContent = food.name;


        const price =
            document.createElement("p");

        price.textContent = formatPrice(

            food.price * item.quantity

        );


        // Quantity Controls

        const controls =
            document.createElement("div");

        controls.className = "quantity-controls";


        const minus =
            document.createElement("button");

        minus.type = "button";

        minus.className = "quantity-btn";

        minus.textContent = "−";

        minus.setAttribute(
            "aria-label",
            "Decrease quantity of " + food.name
        );

        minus.addEventListener("click", () => {

            changeQuantity(item.id, -1);

        });


        const quantity =
            document.createElement("span");

        quantity.textContent = item.quantity;


        const plus =
            document.createElement("button");

        plus.type = "button";

        plus.className = "quantity-btn";

        plus.textContent = "+";

        plus.setAttribute(
            "aria-label",
            "Increase quantity of " + food.name
        );

        plus.addEventListener("click", () => {

            changeQuantity(item.id, 1);

        });


        // Remove Button

        const remove =
            document.createElement("button");

        remove.type = "button";

        remove.className = "remove-btn";

        remove.textContent = "✕";

        remove.setAttribute(
            "aria-label",
            "Remove " + food.name
        );

        remove.addEventListener("click", () => {

            removeItem(item.id);

        });


        // Combine Cart Elements

        controls.append(minus, quantity, plus);

        info.append(name, price, controls);

        cartItem.append(emoji, info, remove);

        cartItems.appendChild(cartItem);

    });


    // Calculate Total Quantity

    const totalQuantity = cart.reduce(

        (total, item) => total + item.quantity,

        0

    );


    // Update Cart Totals

    document.getElementById("cart-count")
        .textContent = totalQuantity;


    const total = calculateTotal();


    document.getElementById("subtotal")
        .textContent = formatPrice(total);

    document.getElementById("total-price")
        .textContent = formatPrice(total);


    orderButton.disabled = cart.length === 0;

}


// ==================================
// PLACE DEMO ORDER
// ==================================

orderButton.addEventListener("click", function() {

    if (cart.length === 0) {

        return;

    }

    const total = calculateTotal();

    const totalQuantity = cart.reduce(

        (sum, item) => sum + item.quantity,

        0

    );


    document.getElementById("order-message")
        .textContent =

        "Your demo order contains " +
        totalQuantity +
        " item(s) with a total amount of " +
        formatPrice(total) + ".";


    orderDialog.showModal();


    // Clear Cart After Confirmation

    cart = [];

    saveCart();

    displayCart();

});


// ==================================
// AUTOMATIC FOOTER YEAR
// ==================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ==================================
// INITIALIZE APPLICATION
// ==================================

displayFoods();

displayCart();
