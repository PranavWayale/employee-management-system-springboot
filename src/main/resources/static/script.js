const API_URL = "http://localhost:9090/employees";

const form = document.getElementById("employeeForm");
const submitBtn = document.getElementById("submitBtn");
const employeeIdField = document.getElementById("employeeId");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const employee = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        department: document.getElementById("department").value,
        salary: document.getElementById("salary").value
    };

    const employeeId = employeeIdField.value;

    // UPDATE
    if (employeeId) {
        fetch(`${API_URL}/${employeeId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(employee)
        }).then(() => {
            resetForm();
            loadEmployees();
        });
    }
    // CREATE
    else {
        fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(employee)
        }).then(() => {
            resetForm();
            loadEmployees();
        });
    }
});

function loadEmployees() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            const table = document.getElementById("employeeTable");
            table.innerHTML = "";

            data.forEach(emp => {
                table.innerHTML += `
                    <tr>
                        <td>${emp.id}</td>
                        <td>${emp.name}</td>
                        <td>${emp.email}</td>
                        <td>${emp.department}</td>
                        <td>${emp.salary}</td>
                        <td>
                            <button onclick="editEmployee(${emp.id}, '${emp.name}', '${emp.email}', '${emp.department}', ${emp.salary})">
                                Edit
                            </button>
                            <button class="delete-btn" onclick="deleteEmployee(${emp.id})">
                                Delete
                            </button>
                        </td>
                    </tr>`;
            });
        });
}

function editEmployee(id, name, email, department, salary) {
    employeeIdField.value = id;
    document.getElementById("name").value = name;
    document.getElementById("email").value = email;
    document.getElementById("department").value = department;
    document.getElementById("salary").value = salary;

    submitBtn.textContent = "Update Employee";
}

function deleteEmployee(id) {
    fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    }).then(() => loadEmployees());
}

function resetForm() {
    form.reset();
    employeeIdField.value = "";
    submitBtn.textContent = "Add Employee";
}

loadEmployees();
