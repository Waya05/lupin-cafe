let cart = [];

document.addEventListener("DOMContentLoaded", () => {
    const preOrderButtons = document.querySelectorAll(".card button");
    const cartBtn = document.getElementById("cart-btn");
    const cartModal = document.getElementById("cart-modal");
    const closeCart = document.getElementById("close-cart");
    const cartCount = document.getElementById("cart-count");
    const cartItemsList = document.getElementById("cart-items");

    // Add item to cart
    preOrderButtons.forEach(button => {
        button.addEventListener("click", () => {
            const card = button.closest(".card");
            const itemName = card.querySelector("h3").textContent;
            const itemPrice = card.querySelector("p").textContent;

            cart.push({ name: itemName, price: itemPrice });

            updateCartCount();
        });
    });

    // Open cart modal
    cartBtn.addEventListener("click", () => {
        updateCartDisplay();
        cartModal.style.display = "block";
    });

    // Close cart modal
    closeCart.addEventListener("click", () => {
        cartModal.style.display = "none";
    });

    // Update number on cart icon
    function updateCartCount() {
        cartCount.textContent = cart.length;

        if (cart.length > 0) {
            cartCount.style.display = "inline-block";
        } else {
            cartCount.style.display = "none";
        }
    }

    // Show items inside cart modal
    function updateCartDisplay() {
        cartItemsList.innerHTML = "";

        cart.forEach(item => {
            const li = document.createElement("li");
            li.textContent = `${item.name} — ${item.price}`;
            cartItemsList.appendChild(li);
        });
    }
});


// NEW: View Orders Button
const viewOrdersBtn = document.getElementById("view-orders-btn");
const ordersList = document.getElementById("orders-list");
const ordersContainer = document.getElementById("orders-container");

viewOrdersBtn.addEventListener("click", () => {
    ordersList.style.display =
        ordersList.style.display === "block" ? "none" : "block";

    updateOrdersList();
});

function updateOrdersList() {
    ordersContainer.innerHTML = "";

    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.name} — ${item.price}`;
        ordersContainer.appendChild(li);
    });
}
