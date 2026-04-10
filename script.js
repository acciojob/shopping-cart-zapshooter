const itemInput = document.getElementById("item-name-input");
const qtyInput = document.getElementById("item-qty-input");
const priceInput = document.getElementById("item-price-input");
const addBtn = document.getElementById("add");
const tableBody = document.getElementById("table-body");
const totalDisplay = document.getElementById("total");

let total = 0;

addBtn.addEventListener("click", function () {
    const name = itemInput.value.trim();
    const qty = parseInt(qtyInput.value);
    const price = parseFloat(priceInput.value);

    // 🚫 Validation
    if (!name || isNaN(qty) || qty <= 0 || isNaN(price) || price <= 0) {
        return;
    }

    const itemTotal = qty * price;

    // Create row
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = name;

    const qtyCell = document.createElement("td");
    qtyCell.textContent = qty;

    const priceCell = document.createElement("td");
    priceCell.textContent = itemTotal;

    row.appendChild(nameCell);
    row.appendChild(qtyCell);
    row.appendChild(priceCell);

    tableBody.appendChild(row);

    // Update total
    total += itemTotal;
    totalDisplay.textContent = total;

    // Clear inputs
    itemInput.value = "";
    qtyInput.value = "";
    priceInput.value = "";
});