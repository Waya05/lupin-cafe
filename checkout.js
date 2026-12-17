
const cart = JSON.parse(localStorage.getItem("cart")) || [];

const checkoutItems = document.getElementById("checkout-items");
const checkoutTotal = document.getElementById("checkout-total");

let total = 0;

cart.forEach(item => {
    const li = document.createElement("li");
    
    li.textContent = `${item.name} - $${item.price.toFixed(2)}`;
    checkoutItems.appendChild(li);
    total += item.price;
});

checkoutTotal.textContent = total.toFixed(2);

document.getElementById("checkout-form").addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const address = document.getElementById("address").value;
    const email = document.getElementById("email").value;

  
    alert(`Order placed! Pls Come Again, Thank you ${name}.`);

    localStorage.removeItem("cart");
    window.location.href = "home.html";
});