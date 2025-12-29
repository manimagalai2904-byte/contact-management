let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

// Page load aagumbodhu already saved contacts show pannum
window.onload = function () {
    contacts.forEach((contact) => {
        addContactToTable(contact.name, contact.phone, contact.email);
    });
};

document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let email = document.getElementById("email").value;

    if (name === "" || phone === "" || email === "") {
        alert("Please fill all fields");
        return;
    }

    let contact = { name, phone, email };
    contacts.push(contact);

    localStorage.setItem("contacts", JSON.stringify(contacts));

    addContactToTable(name, phone, email);
    document.getElementById("contactForm").reset();
});

function addContactToTable(name, phone, email) {
    let table = document.getElementById("contactTable");
    let row = document.createElement("tr");

    row.innerHTML = `
        <td>${name}</td>
        <td>${phone}</td>
        <td>${email}</td>
        <td>
            <button onclick="deleteContact(this, '${phone}')">Delete</button>
        </td>
    `;

    table.appendChild(row);
}

function deleteContact(button, phone) {
    let row = button.parentElement.parentElement;
    row.remove();

    contacts = contacts.filter(contact => contact.phone !== phone);
    localStorage.setItem("contacts", JSON.stringify(contacts));
}
