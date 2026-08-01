/*==================================================
                ELEMENTS
==================================================*/

const cartItems = document.getElementById("cartItems");
const tableNumber = document.getElementById("tableNumber");

const subtotal = document.getElementById("subtotal");
const vat = document.getElementById("vat");
const total = document.getElementById("total");
const totalItems = document.getElementById("totalItems");

const copyBtn = document.getElementById("copyBtn");
const accountNumber = document.getElementById("accountNumber");

const checkoutBtn = document.getElementById("checkoutBtn");

/*==================================================
                DATA
==================================================*/

let cart = JSON.parse(localStorage.getItem("cart")) || [];

tableNumber.textContent =
    localStorage.getItem("selectedTable") || "No Table";

/*==================================================
                RENDER CART
==================================================*/

function renderCart() {

    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <h2>Your cart is empty.</h2>

                <p>Add some delicious meals.</p>

                <a href="menu.html">

                    Continue Ordering

                </a>

            </div>

        `;

        subtotal.textContent = "₦0";
        vat.textContent = "₦0";
        total.textContent = "₦0";
        totalItems.textContent = "0";

        return;
    }

    cartItems.innerHTML = "";

    let sub = 0;
    let items = 0;

    cart.forEach(food => {

        const itemTotal = food.price * food.quantity;

        sub += itemTotal;

        items += food.quantity;

        cartItems.innerHTML += `

        <div class="cart-item">

            <img src="${food.image}" alt="${food.name}">

            <div class="cart-info">

                <h3>${food.name}</h3>

                <p class="cart-price">

                    ₦${food.price.toLocaleString()}

                </p>

                <div class="quantity">

                    <button onclick="decrease(${food.id})">

                        -

                    </button>

                    <span>${food.quantity}</span>

                    <button onclick="increase(${food.id})">

                        +

                    </button>

                </div>

                <p class="item-total">

                    Total:

                    ₦${itemTotal.toLocaleString()}

                </p>

                <button
                    class="remove-btn"
                    onclick="removeItem(${food.id})">

                    Remove

                </button>

            </div>

        </div>

        `;

    });

    const vatAmount = sub * 0.075;

    const serviceFee = 500;

    subtotal.textContent =
        `₦${sub.toLocaleString()}`;

    vat.textContent =
        `₦${vatAmount.toLocaleString()}`;

    total.textContent =
        `₦${(sub + vatAmount + serviceFee).toLocaleString()}`;

    totalItems.textContent = items;

    localStorage.setItem("cart", JSON.stringify(cart));

}

renderCart();

/*==================================================
            INCREASE
==================================================*/

function increase(id) {

    const item = cart.find(food => food.id === id);

    item.quantity++;

    renderCart();

}

/*==================================================
            DECREASE
==================================================*/

function decrease(id) {

    const item = cart.find(food => food.id === id);

    if (item.quantity > 1) {

        item.quantity--;

    }

    renderCart();

}

/*==================================================
            REMOVE
==================================================*/

function removeItem(id) {

    cart = cart.filter(food => food.id !== id);

    renderCart();

}

/*==================================================
            COPY ACCOUNT
==================================================*/

copyBtn.addEventListener("click", () => {

    navigator.clipboard.writeText(accountNumber.textContent);

    copyBtn.textContent = "Copied!";

    setTimeout(() => {

        copyBtn.innerHTML = `
            <i class="fa-regular fa-copy"></i>
            Copy Account Number
        `;

    }, 2000);

});

/*==================================================
            CHECKOUT
==================================================*/

checkoutBtn.addEventListener("click", () => {

    if (cart.length === 0) {

        alert("Your cart is empty.");

        return;

    }

    window.location.href = "checkout.html";

});

