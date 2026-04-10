//your code here
const itemInput = document.getElementById("item-name-input");
const priceInput = document.getElementById("item-price-input");
const addBtn = document.getElementById("add");
const tableBody = document.getElementById("table-body");
const totalDisplay = document.getElementById("total");

let total = 0;

addBtn.addEventListener("click", function () {
    const itemName = itemInput.value.trim();
    const itemPrice = parseFloat(priceInput.value);

    // 🚫 Validation
    if (itemName === "" || isNaN(itemPrice) || itemPrice <= 0) {
        alert("Please enter valid item name and price");
        return;
    }

    // ✅ Create table row
    const row = document.createElement("tr");
    row.setAttribute("role", "row");

    const nameCell = document.createElement("td");
    nameCell.textContent = itemName;
    nameCell.setAttribute("role", "cell");

    const priceCell = document.createElement("td");
    priceCell.textContent = itemPrice;
    priceCell.setAttribute("role", "cell");

    row.appendChild(nameCell);
    row.appendChild(priceCell);

    tableBody.appendChild(row);

    // ✅ Update total
    total += itemPrice;
    totalDisplay.textContent = `Grand Total: ${total}`;

    // ✅ Clear inputs
    itemInput.value = "";
    priceInput.value = "";
});