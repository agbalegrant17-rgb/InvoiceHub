const invoiceForm = document.getElementById("invoiceForm");
const invoiceList = document.getElementById("invoiceList");

let invoices = JSON.parse(localStorage.getItem("invoices")) || [];

function displayInvoices() {
    invoiceList.innerHTML = "";

    document.getElementById("totalInvoices").textContent = invoices.length;

    const totalRevenue = invoices.reduce(function(sum, invoice) {
        return sum + invoice.total;
    }, 0);

    document.getElementById("totalRevenue").textContent =
        "GH₵ " + totalRevenue.toFixed(2);

    const totalCustomers = new Set(
        invoices.map(function(invoice) {
            return invoice.customer.trim().toLowerCase();
        })
    ).size;

    document.getElementById("totalCustomers").textContent = totalCustomers;

    if (invoices.length === 0) {
        invoiceList.innerHTML = `
            <tr>
                <td colspan="5">No invoices created yet.</td>
            </tr>
        `;
        return;
    }

    invoices.forEach(function(invoice) {
        const row = document.createElement("tr");

        const values = [
            invoice.number,
            invoice.customer,
            invoice.date,
            "GH₵ " + invoice.total.toFixed(2)
        ];

        values.forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
const printButton = document.createElement("button");
printButton.textContent = "Print";

printButton.addEventListener("click", function() {
    const printContent = `
        <h1>InvoiceHub</h1>
        <h2>INVOICE</h2>
        <hr>
        <p><strong>Invoice Number:</strong> ${invoice.number}</p>
        <p><strong>Date:</strong> ${invoice.date}</p>
        <h3>Customer Details</h3>
        <p>${invoice.customer}</p>
        <p>${invoice.email}</p>
        <h3>Product or Service</h3>
        <p>${invoice.product}</p>
        <p>Quantity: ${invoice.quantity}</p>
        <p>Unit Price: GH₵ ${invoice.price.toFixed(2)}</p>
        <h2>Total: GH₵ ${invoice.total.toFixed(2)}</h2>
    `;

    const printArea = document.createElement("div");
    printArea.innerHTML = printContent;

    document.body.appendChild(printArea);
alert("Opening print preview...");
    window.print();

    document.body.removeChild(printArea);
});
actionCell.appendChild(printButton);
        const viewButton = document.createElement("button");
        viewButton.textContent = "View";

        viewButton.addEventListener("click", function() {
            alert(
                "INVOICE DETAILS\n\n" +
                "Invoice Number: " + invoice.number +
                "\nCustomer: " + invoice.customer +
                "\nEmail: " + invoice.email +
                "\nDate: " + invoice.date +
                "\nProduct: " + invoice.product +
                "\nQuantity: " + invoice.quantity +
                "\nUnit Price: GH₵ " + invoice.price.toFixed(2) +
                "\nTotal: GH₵ " + invoice.total.toFixed(2)
            );
        });
const editButton = document.createElement("button");
editButton.textContent = "Edit";

editButton.addEventListener("click", function() {
    const newCustomer = prompt("Enter customer name:", invoice.customer);
    if (newCustomer === null || newCustomer.trim() === "") return;

    const newEmail = prompt("Enter customer email:", invoice.email);
    if (newEmail === null || newEmail.trim() === "") return;

    const newNumber = prompt("Enter invoice number:", invoice.number);
    if (newNumber === null || newNumber.trim() === "") return;

    const newDate = prompt("Enter invoice date (YYYY-MM-DD):", invoice.date);
    if (newDate === null || newDate.trim() === "") return;

    const newProduct = prompt("Enter product or service:", invoice.product);
    if (newProduct === null || newProduct.trim() === "") return;

    const newQuantity = Number(prompt("Enter quantity:", invoice.quantity));
    if (!Number.isFinite(newQuantity) || newQuantity < 1) return;

    const newPrice = Number(prompt("Enter unit price:", invoice.price));
    if (!Number.isFinite(newPrice) || newPrice < 0) return;

    invoice.customer = newCustomer.trim();
    invoice.email = newEmail.trim();
    invoice.number = newNumber.trim();
    invoice.date = newDate;
    invoice.product = newProduct.trim();
    invoice.quantity = newQuantity;
    invoice.price = newPrice;
    invoice.total = newQuantity * newPrice;

    localStorage.setItem("invoices", JSON.stringify(invoices));

    displayInvoices();

    alert("Invoice updated successfully!");
});

actionCell.appendChild(editButton);
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            if (confirm("Are you sure you want to delete this invoice?")) {
                invoices.splice(invoices.indexOf(invoice), 1);

                localStorage.setItem("invoices", JSON.stringify(invoices));
                displayInvoices();
            }
        });

        actionCell.appendChild(viewButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        invoiceList.appendChild(row);
    });
}

invoiceForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const customer = document.getElementById("customerName").value;
    const email = document.getElementById("customerEmail").value;
    const number = document.getElementById("invoiceNumber").value;
    const date = document.getElementById("invoiceDate").value;
    const product = document.getElementById("product").value;
    const quantity = Number(document.getElementById("quantity").value);
    const price = Number(document.getElementById("price").value);

    const total = quantity * price;

    const invoice = {
        customer: customer,
        email: email,
        number: number,
        date: date,
        product: product,
        quantity: quantity,
        price: price,
        total: total
    };

    invoices.push(invoice);

    localStorage.setItem("invoices", JSON.stringify(invoices));

    displayInvoices();

    alert("Invoice Created Successfully!\nTotal: GH₵ " + total.toFixed(2));

    invoiceForm.reset();
});

displayInvoices();
