/*==================================================
                MENU PAGE
==================================================*/

const menuContainer = document.getElementById("menuContainer");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".category-btn");
const tableName = document.getElementById("tableName");
const cartCount = document.getElementById("cartCount");

/*==================================================
                LOAD TABLE
==================================================*/

const selectedTable = localStorage.getItem("selectedTable");

if(selectedTable){

    tableName.textContent = selectedTable;

}else{

    tableName.textContent = "No Table Selected";

}

/*==================================================
                CART
==================================================*/

let cart = JSON.parse(localStorage.getItem("cart")) || [];

/*==================================================
            UPDATE CART BADGE
==================================================*/

function updateCartCount(){

    const totalItems = cart.reduce((total,item)=>{

        return total + item.quantity;

    },0);

    cartCount.textContent = totalItems;

}

updateCartCount();

/*==================================================
            CREATE STAR RATING
==================================================*/

function createStars(rating){

    let stars = "";

    for(let i = 0; i < rating; i++){

        stars += '<i class="fa-solid fa-star"></i>';

    }

    return stars;

}

/*==================================================
            DISPLAY MENU ITEMS
==================================================*/

function displayMenu(items){

    menuContainer.innerHTML = "";

    items.forEach(food =>{

        const card = document.createElement("div");

        card.className = "food-card";

        card.innerHTML = `

            <div class="food-image">

                <img src="${food.image}" alt="${food.name}">

                <span class="food-category">

                    ${food.category}

                </span>

            </div>

            <div class="food-content">

                <div class="food-rating">

                    ${createStars(food.rating)}

                </div>

                <h3 class="food-title">

                    ${food.name}

                </h3>

                <p class="food-description">

                    ${food.description}

                </p>

                <h2 class="food-price">

                    ₦${food.price.toLocaleString()}

                </h2>

                <div class="quantity-box">

                    <button class="qty-btn minus" data-id="${food.id}">

                        -

                    </button>

                    <span class="quantity" id="qty-${food.id}">

                        1

                    </span>

                    <button class="qty-btn plus" data-id="${food.id}">

                        +

                    </button>

                </div>

                <button class="add-cart" data-id="${food.id}">

                    <i class="fa-solid fa-cart-plus"></i>

                    Add To Cart

                </button>

            </div>

        `;

        menuContainer.appendChild(card);

    });

}

displayMenu(menuItems);

/*==================================================
            QUANTITY
==================================================*/

const quantities = {};

// Set default quantity to 1
menuItems.forEach(item => {
    quantities[item.id] = 1;
});

/*==================================================
            BUTTON EVENTS
==================================================*/

menuContainer.addEventListener("click", (e) => {

    const id = Number(e.target.dataset.id);

    if(!id) return;

    /*==============================
            PLUS
    ==============================*/

    if(e.target.classList.contains("plus")){

        quantities[id]++;

        document.getElementById(`qty-${id}`).textContent = quantities[id];

    }

    /*==============================
            MINUS
    ==============================*/

    if(e.target.classList.contains("minus")){

        if(quantities[id] > 1){

            quantities[id]--;

            document.getElementById(`qty-${id}`).textContent = quantities[id];

        }

    }

    /*==============================
            ADD TO CART
    ==============================*/

    if(e.target.classList.contains("add-cart")){

        const food = menuItems.find(item => item.id === id);

        const existing = cart.find(item => item.id === id);

        if(existing){

            existing.quantity += quantities[id];

        }else{

            cart.push({

                ...food,

                quantity: quantities[id]

            });

        }

        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();

        quantities[id] = 1;

        document.getElementById(`qty-${id}`).textContent = 1;

        showToast(`${food.name} added to cart`);

    }

});

/*==================================================
                SEARCH
==================================================*/

searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    const filtered = menuItems.filter(food =>

        food.name.toLowerCase().includes(value)

    );

    displayMenu(filtered);

});

/*==================================================
            CATEGORY FILTER
==================================================*/

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn =>

            btn.classList.remove("active")

        );

        button.classList.add("active");

        const category = button.dataset.category;

        if(category === "All"){

            displayMenu(menuItems);

        }else{

            const filtered = menuItems.filter(food =>

                food.category === category

            );

            displayMenu(filtered);

        }

    });

});

/*==================================================
                TOAST
==================================================*/

const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");

function showToast(message){

    toastMessage.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2000);

}