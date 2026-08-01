/*==================================================
                TABLE SELECTION
==================================================*/

const tableBoxes = document.querySelectorAll(".table-box");
const selectedTable = document.getElementById("selectedTable");
const continueBtn = document.getElementById("continueBtn");

let currentTable = "";

/*=========================================
        SELECT TABLE
=========================================*/

tableBoxes.forEach((table) => {

    table.addEventListener("click", () => {

        // Remove previous selection
        tableBoxes.forEach(box => {
            box.classList.remove("active");
        });

        // Highlight selected table
        table.classList.add("active");

        // Get selected table
        currentTable = table.dataset.table;

        // Display selected table
        selectedTable.textContent = currentTable;

        // Enable continue button
        continueBtn.disabled = false;

    });

});

/*=========================================
        CONTINUE BUTTON
=========================================*/

continueBtn.addEventListener("click", () => {

    if(currentTable === ""){

        alert("Please select your table.");

        return;

    }

    // Save selected table
    localStorage.setItem("selectedTable", currentTable);

    // Redirect
    window.location.href = "menu.html";

});