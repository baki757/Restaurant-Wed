/*==================================================
                ELEMENTS
==================================================*/

const tableNo = document.getElementById("tableNo");
const orderNumber = document.getElementById("orderNumber");
const newOrder = document.getElementById("newOrder");

/*==================================================
                TABLE NUMBER
==================================================*/

const selectedTable =
    localStorage.getItem("selectedTable") || "Table --";

tableNo.textContent = selectedTable;

/*==================================================
            GENERATE ORDER NUMBER
==================================================*/

function generateOrderNumber() {

    const now = new Date();

    const year = now.getFullYear();

    const month = String(now.getMonth() + 1).padStart(2, "0");

    const day = String(now.getDate()).padStart(2, "0");

    const random = Math.floor(Math.random() * 9000) + 1000;

    return `OIZA-${year}${month}${day}-${random}`;

}

const orderId = generateOrderNumber();

orderNumber.textContent = orderId;

/*==================================================
            SAVE ORDER NUMBER
==================================================*/

localStorage.setItem("lastOrderNumber", orderId);

/*==================================================
            CLEAR CART
==================================================*/

localStorage.removeItem("cart");

/*==================================================
            ORDER AGAIN
==================================================*/

newOrder.addEventListener("click", () => {

    window.location.href = "menu.html";

});