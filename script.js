
// ======================================
// 1. PRODUCT DATA
// ======================================

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        category: "Electronics",
        icon: "🎧",
        description: "Enjoy clear sound and comfortable listening."
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        category: "Electronics",
        icon: "⌚",
        description: "Track your daily activities and fitness."
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 1899,
        category: "Fashion",
        icon: "👟",
        description: "Comfortable shoes for everyday use."
    },
    {
        id: 4,
        name: "Backpack",
        price: 999,
        category: "Fashion",
        icon: "🎒",
        description: "A stylish backpack for daily essentials."
    },
    {
        id: 5,
        name: "Sunglasses",
        price: 799,
        category: "Accessories",
        icon: "🕶️",
        description: "Modern sunglasses for a stylish look."
    },
    {
        id: 6,
        name: "Wrist Watch",
        price: 1299,
        category: "Accessories",
        icon: "⌚",
        description: "An elegant watch for everyday wear."
    },
    {
        id: 7,
        name: "Coffee Mug",
        price: 399,
        category: "Home",
        icon: "☕",
        description: "A simple and stylish coffee mug."
    },
    {
        id: 8,
        name: "Table Lamp",
        price: 899,
        category: "Home",
        icon: "💡",
        description: "A beautiful lamp for your workspace."
    }
];


// ======================================
// 2. GET HTML ELEMENTS
// ======================================

const productContainer =
    document.getElementById("productContainer");

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const subtotalElement =
    document.getElementById("subtotal");

const deliveryElement =
    document.getElementById("delivery");

const totalElement =
    document.getElementById("total");

const cartSidebar =
    document.getElementById("cartSidebar");

const cartOverlay =
    document.getElementById("cartOverlay");

const checkoutModal =
    document.getElementById("checkoutModal");

const categoryFilter =
    document.getElementById("categoryFilter");


// ======================================
// 3. LOAD CART FROM LOCAL STORAGE
// ======================================

function loadCart() {

    try {
        const savedCart = JSON.parse(
            localStorage.getItem("shopEaseCart") || "{}"
        );

        if (
            savedCart === null ||
            typeof savedCart !== "object" ||
            Array.isArray(savedCart)
        ) {
            return {};
        }

        const validCart = {};

        Object.entries(savedCart).forEach(([id, quantity]) => {

            const product = products.find(
                item => item.id === Number(id)
            );

            if (
                product &&
                Number.isSafeInteger(quantity) &&
                quantity > 0
            ) {
                validCart[id] = quantity;
            }

        });

        return validCart;

    } catch (error) {
        return {};
    }
}

let cart = loadCart();


// ======================================
// 4. SAVE CART
// ======================================

function saveCart() {

    localStorage.setItem(
        "shopEaseCart",
        JSON.stringify(cart)
    );

    renderCart();
}


// ======================================
// 5. FORMAT PRICE
// ======================================

function formatPrice(amount) {

    return amount.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    });
}


// ======================================
// 6. DISPLAY PRODUCTS
// ======================================

function displayProducts(category = "All") {

    productContainer.innerHTML = "";

    const filteredProducts = products.filter(product => {

        return category === "All" ||
            product.category === category;

    });

    filteredProducts.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        const image = document.createElement("div");
        image.className = "product-image";
        image.textContent = product.icon;

        const info = document.createElement("div");
        info.className = "product-info";

        const categoryText = document.createElement("p");
        categoryText.className = "product-category";
        categoryText.textContent = product.category;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const description = document.createElement("p");
        description.className = "product-description";
        description.textContent = product.description;

        const bottom = document.createElement("div");
        bottom.className = "product-bottom";

        const price = document.createElement("span");
        price.className = "product-price";
        price.textContent = formatPrice(product.price);

        const button = document.createElement("button");
        button.className = "add-button";
        button.textContent = "Add to Cart";
        button.dataset.id = product.id;

        bottom.appendChild(price);
        bottom.appendChild(button);

        info.appendChild(categoryText);
        info.appendChild(name);
        info.appendChild(description);
        info.appendChild(bottom);

        card.appendChild(image);
        card.appendChild(info);

        productContainer.appendChild(card);

    });

}


// ======================================
// 7. ADD PRODUCT TO CART
// ======================================

function addToCart(id) {

    const product = products.find(
        item => item.id === Number(id)
    );

    if (!product) return;

    cart[id] = (cart[id] || 0) + 1;

    saveCart();

}


// ======================================
// 8. CHANGE PRODUCT QUANTITY
// ======================================

function changeQuantity(id, delta) {

    if (!cart[id]) return;

    cart[id] += delta;

    if (cart[id] <= 0) {
        delete cart[id];
    }

    saveCart();

}


// ======================================
// 9. REMOVE PRODUCT
// ======================================

function removeItem(id) {

    delete cart[id];

    saveCart();

}


// ======================================
// 10. CALCULATE TOTALS
// ======================================

function calculateTotals() {

    const subtotal = Object.keys(cart).reduce(
        (sum, id) => {

            const product = products.find(
                item => item.id === Number(id)
            );

            if (!product) return sum;

            return sum + product.price * cart[id];

        },
        0
    );

    // Free delivery for orders of ₹500 or more
    const delivery =
        subtotal > 0 && subtotal < 500 ? 40 : 0;

    const total = subtotal + delivery;

    return {
        subtotal,
        delivery,
        total
    };

}


// ======================================
// 11. DISPLAY CART ITEMS
// ======================================

function renderCart() {

    cartItems.innerHTML = "";

    const productIds = Object.keys(cart);

    if (productIds.length === 0) {

        const empty = document.createElement("p");
        empty.className = "empty-cart";
        empty.textContent =
            "Your cart is empty. Start shopping!";

        cartItems.appendChild(empty);

    }

    productIds.forEach(id => {

        const product = products.find(
            item => item.id === Number(id)
        );

        if (!product) return;

        const quantity = cart[id];

        const item = document.createElement("div");
        item.className = "cart-item";

        const icon = document.createElement("div");
        icon.className = "cart-item-icon";
        icon.textContent = product.icon;

        const details = document.createElement("div");
        details.className = "cart-item-details";

        const name = document.createElement("h4");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = formatPrice(
            product.price * quantity
        );

        const controls = document.createElement("div");
        controls.className = "quantity-controls";

        const decrease = document.createElement("button");
        decrease.textContent = "-";
        decrease.dataset.action = "decrease";
        decrease.dataset.id = id;
        decrease.setAttribute("aria-label", "Decrease quantity");

        const count = document.createElement("span");
        count.textContent = quantity;

        const increase = document.createElement("button");
        increase.textContent = "+";
        increase.dataset.action = "increase";
        increase.dataset.id = id;
        increase.setAttribute("aria-label", "Increase quantity");

        controls.appendChild(decrease);
        controls.appendChild(count);
        controls.appendChild(increase);

        const remove = document.createElement("button");
        remove.className = "remove-button";
        remove.textContent = "Remove";
        remove.dataset.action = "remove";
        remove.dataset.id = id;

        details.appendChild(name);
        details.appendChild(price);
        details.appendChild(controls);
        details.appendChild(remove);

        item.appendChild(icon);
        item.appendChild(details);

        cartItems.appendChild(item);

    });

    // Update cart count
    const itemCount = Object.values(cart).reduce(
        (sum, quantity) => sum + quantity,
        0
    );

    cartCount.textContent = itemCount;

    // Update price summary
    const totals = calculateTotals();

    subtotalElement.textContent =
        formatPrice(totals.subtotal);

    deliveryElement.textContent =
        formatPrice(totals.delivery);

    totalElement.textContent =
        formatPrice(totals.total);

    document.getElementById("checkoutBtn").disabled =
        itemCount === 0;

}


// ======================================
// 12. CART BUTTON EVENTS
// ======================================

function openCart() {

    cartSidebar.classList.add("active");
    cartOverlay.classList.add("active");

}

function closeCart() {

    cartSidebar.classList.remove("active");
    cartOverlay.classList.remove("active");

}

document.getElementById("cartToggle").addEventListener(
    "click",
    openCart
);

document.getElementById("closeCart").addEventListener(
    "click",
    closeCart
);

cartOverlay.addEventListener(
    "click",
    closeCart
);


// ======================================
// 13. PRODUCT BUTTON EVENTS
// ======================================

productContainer.addEventListener("click", function(event) {

    const button = event.target.closest(".add-button");

    if (!button) return;

    addToCart(button.dataset.id);

});


// ======================================
// 14. CART QUANTITY EVENTS
// ======================================

cartItems.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const id = button.dataset.id;
    const action = button.dataset.action;

    if (action === "increase") {
        changeQuantity(id, 1);
    }

    else if (action === "decrease") {
        changeQuantity(id, -1);
    }

    else if (action === "remove") {
        removeItem(id);
    }

});


// ======================================
// 15. CATEGORY FILTER
// ======================================

categoryFilter.addEventListener("change", function() {

    displayProducts(categoryFilter.value);

});


// ======================================
// 16. CHECKOUT PREVIEW
// ======================================

function showCheckout() {

    if (Object.keys(cart).length === 0) return;

    const summary =
        document.getElementById("orderSummary");

    summary.innerHTML = "";

    Object.keys(cart).forEach(id => {

        const product = products.find(
            item => item.id === Number(id)
        );

        if (!product) return;

        const row = document.createElement("div");
        row.className = "order-row";

        const name = document.createElement("span");
        name.textContent =
            product.name + " × " + cart[id];

        const price = document.createElement("strong");
        price.textContent =
            formatPrice(product.price * cart[id]);

        row.appendChild(name);
        row.appendChild(price);

        summary.appendChild(row);

    });

    const totals = calculateTotals();

    const deliveryRow = document.createElement("div");
    deliveryRow.className = "order-row";

    const deliveryName = document.createElement("span");
    deliveryName.textContent = "Delivery Fee";

    const deliveryPrice = document.createElement("strong");
    deliveryPrice.textContent =
        formatPrice(totals.delivery);

    deliveryRow.appendChild(deliveryName);
    deliveryRow.appendChild(deliveryPrice);

    summary.appendChild(deliveryRow);

    document.getElementById("checkoutTotal").textContent =
        formatPrice(totals.total);

    closeCart();

    checkoutModal.showModal();

}

document.getElementById("checkoutBtn").addEventListener(
    "click",
    showCheckout
);


// ======================================
// 17. CLOSE CHECKOUT MODAL
// ======================================

document.getElementById("closeModal").addEventListener(
    "click",
    function() {
        checkoutModal.close();
    }
);


// ======================================
// 18. FINISH DEMONSTRATION CHECKOUT
// ======================================

document.getElementById("confirmDemo").addEventListener(
    "click",
    function() {

        checkoutModal.close();

        cart = {};

        saveCart();

        alert(
            "Thank you for trying ShopEase! " +
            "This was a demonstration checkout. " +
            "No payment was processed."
        );

    }
);


// ======================================
// 19. INITIALIZE APPLICATION
// ======================================

displayProducts();

renderCart();
