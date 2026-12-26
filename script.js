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
    const totalPaid = invoices.reduce(function(sum, invoice) {
    const paid = invoice.amountPaid !== undefined
        ? invoice.amountPaid
        : (invoice.status === "Paid" ? invoice.total : 0);

    return sum + paid;
}, 0);

document.getElementById("totalPaid").textContent =
    "GH₵ " + totalPaid.toFixed(2);
const totalOutstanding = invoices.reduce(function(sum, invoice) {
    const paid = invoice.amountPaid !== undefined
        ? invoice.amountPaid
        : (invoice.status === "Paid" ? invoice.total : 0);

    return sum + (invoice.total - paid);
}, 0);

document.getElementById("totalOutstanding").textContent =
    "GH₵ " + totalOutstanding.toFixed(2);
    if (invoices.length === 0) {
        invoiceList.innerHTML = `
            <tr>
                <td colspan="5">No invoices created yet.</td>
            </tr>
        `;
        return;
    }

const searchTerm = document.getElementById("searchInvoice").value.trim().toLowerCase();
const selectedStatus = document.getElementById("statusFilter").value;

const filteredInvoices = invoices.filter(function(invoice) {
    const matchesSearch =
        String(invoice.number).toLowerCase().includes(searchTerm) ||
        String(invoice.customer).toLowerCase().includes(searchTerm);

    const matchesStatus =
        selectedStatus === "All" ||
        (invoice.status || "Unpaid") === selectedStatus;

    return matchesSearch && matchesStatus;
});

filteredInvoices.forEach(function(invoice) {
        const row = document.createElement("tr");

        const values = [
    invoice.number,
    invoice.customer,
    invoice.date,
    "GH₵ " + invoice.total.toFixed(2),
    invoice.status || "Unpaid"
];

        values.forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const statusButton = document.createElement("button");
statusButton.textContent = invoice.status || "Unpaid";

statusButton.addEventListener("click", function() {
    const newStatus = prompt(
        "Enter payment status: Unpaid, Partially Paid, or Paid",
        invoice.status || "Unpaid"
    );

if (newStatus !== null) {
    const cleanStatus = newStatus.trim().toLowerCase();

if (cleanStatus === "paid") {
    invoice.status = "Paid";
    invoice.amountPaid = invoice.total;

} else if (cleanStatus === "unpaid") {
    invoice.status = "Unpaid";
    invoice.amountPaid = 0;

} else if (cleanStatus === "partially paid") {
    const payment = Number(prompt(
        "Enter the amount the customer has paid:",
        invoice.amountPaid || 0
    ));

    if (!Number.isFinite(payment) || payment <= 0 || payment >= invoice.total) {
        alert("Enter an amount greater than zero and less than the invoice total.");
        return;
    }

    invoice.status = "Partially Paid";
    invoice.amountPaid = payment;

} else {
    alert("Please enter Paid, Partially Paid, or Unpaid.");
    return;
}

    localStorage.setItem("invoices", JSON.stringify(invoices));
    displayInvoices();
}
});

const printButton = document.createElement("button");
printButton.textContent = "Print";

printButton.addEventListener("click", function() {
    const businessSettings = JSON.parse(
    localStorage.getItem("businessSettings")
) || {};

const amountPaid = invoice.amountPaid !== undefined
    ? invoice.amountPaid
    : (invoice.status === "Paid" ? invoice.total : 0);

const balance = invoice.total - amountPaid;

const printContent = `
    <h1>InvoiceHub</h1>
    <h2>${businessSettings.businessName || "Your Business Name"}</h2>
    <p>${businessSettings.businessEmail || ""}</p>
    <p>${businessSettings.businessPhone || ""}</p>
    <hr>

    <h2>INVOICE</h2>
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
    <p>Amount Paid: GH₵ ${amountPaid.toFixed(2)}</p>
    <p>Balance Due: GH₵ ${balance.toFixed(2)}</p>
`;

    const printArea = document.createElement("div");
    printArea.innerHTML = printContent;

    document.body.appendChild(printArea);
alert("Opening print preview...");
    window.print();

    document.body.removeChild(printArea);
});
actionCell.appendChild(printButton);
const pdfButton = document.createElement("button");
pdfButton.textContent = "Download PDF";

pdfButton.addEventListener("click", function() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    const amountPaid = invoice.amountPaid !== undefined
        ? invoice.amountPaid
        : (invoice.status === "Paid" ? invoice.total : 0);

    const balance = invoice.total - amountPaid;

    doc.setFontSize(20);
    doc.text("InvoiceHub", 20, 20);

    doc.setFontSize(16);
    doc.text("INVOICE", 20, 35);

    doc.setFontSize(11);
    doc.text("Invoice Number: " + invoice.number, 20, 50);
    doc.text("Date: " + invoice.date, 20, 60);

    doc.text("Customer Details", 20, 75);
    doc.text("Name: " + invoice.customer, 20, 85);
    doc.text("Email: " + invoice.email, 20, 95);

    doc.text("Product or Service", 20, 110);
    doc.text("Product: " + invoice.product, 20, 120);
    doc.text("Quantity: " + invoice.quantity, 20, 130);
    doc.text("Unit Price: GHS " + invoice.price.toFixed(2), 20, 140);

    doc.text("Total: GHS " + invoice.total.toFixed(2), 20, 155);
    doc.text("Amount Paid: GHS " + amountPaid.toFixed(2), 20, 165);
    doc.text("Balance Due: GHS " + balance.toFixed(2), 20, 175);
    doc.text("Payment Status: " + invoice.status, 20, 185);

    doc.save("Invoice-" + invoice.number + ".pdf");
});

actionCell.appendChild(pdfButton);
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
                "\nTotal: GH₵ " + invoice.total.toFixed(2) +
"\nAmount Paid: GH₵ " + (invoice.amountPaid || 0).toFixed(2) +
"\nBalance Due: GH₵ " + (invoice.total - (invoice.amountPaid || 0)).toFixed(2)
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
const newTotal = newQuantity * newPrice;

const currentPaid = invoice.amountPaid !== undefined
    ? invoice.amountPaid
    : (invoice.status === "Paid" ? invoice.total : 0);

const newAmountPaid = Number(prompt(
    "Enter amount already paid:",
    currentPaid
));

if (!Number.isFinite(newAmountPaid) ||
    newAmountPaid < 0 ||
    newAmountPaid > newTotal) {
    alert("Invalid amount paid.");
    return;
}
    invoice.customer = newCustomer.trim();
    invoice.email = newEmail.trim();
    invoice.number = newNumber.trim();
    invoice.date = newDate;
    invoice.product = newProduct.trim();
    invoice.quantity = newQuantity;
    invoice.price = newPrice;
    invoice.total = newQuantity * newPrice;
invoice.amountPaid = newAmountPaid;

if (newAmountPaid === invoice.total) {
    invoice.status = "Paid";
} else if (newAmountPaid > 0) {
    invoice.status = "Partially Paid";
} else {
    invoice.status = "Unpaid";
}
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
const statusCell = document.createElement("td");
statusCell.appendChild(statusButton);
row.appendChild(statusCell);
        row.appendChild(actionCell);
        invoiceList.appendChild(row);
    });
}
const searchInput = document.getElementById("searchInvoice");

searchInput.addEventListener("input", function() {
    displayInvoices();
});
const statusFilter = document.getElementById("statusFilter");

statusFilter.addEventListener("change", function() {
    displayInvoices();
});
invoiceForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const customer = document.getElementById("customerName").value;
    const email = document.getElementById("customerEmail").value;
    const number = document.getElementById("invoiceNumber").value;
    const date = document.getElementById("invoiceDate").value;
    const product = document.getElementById("product").value;
    const quantity = Number(document.getElementById("quantity").value);
    const price = Number(document.getElementById("price").value);
const amountPaid = Number(document.getElementById("amountPaid").value);
    const total = quantity * price;
if (amountPaid > total || amountPaid < 0) {
    alert("Amount paid cannot be greater than the invoice total or less than zero.");
    return;
}
    const invoice = {
    customer: customer,
    email: email,
    number: number,
    date: date,
    product: product,
    quantity: quantity,
    price: price,
    total: total,
    amountPaid: amountPaid,
    status: amountPaid >= total ? "Paid" :
            amountPaid > 0 ? "Partially Paid" : "Unpaid"
};

    invoices.push(invoice);

    localStorage.setItem("invoices", JSON.stringify(invoices));

    displayInvoices();

    alert("Invoice Created Successfully!\nTotal: GH₵ " + total.toFixed(2));

    invoiceForm.reset();
});

displayInvoices();
// BUSINESS SETTINGS
// LOAD SAVED BUSINESS SETTINGS

const savedSettings = JSON.parse(
    localStorage.getItem("businessSettings")
) || {};

document.getElementById("businessName").value =
    savedSettings.businessName || "";

document.getElementById("businessEmail").value =
    savedSettings.businessEmail || "";

document.getElementById("businessPhone").value =
    savedSettings.businessPhone || "";
const settingsForm = document.getElementById("settingsForm");

settingsForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const businessName = document.getElementById("businessName").value.trim();
    const businessEmail = document.getElementById("businessEmail").value.trim();
    const businessPhone = document.getElementById("businessPhone").value.trim();

    const settings = {
        businessName: businessName,
        businessEmail: businessEmail,
        businessPhone: businessPhone
    };

    localStorage.setItem("businessSettings", JSON.stringify(settings));

    alert("Business Settings Saved Successfully!");
});