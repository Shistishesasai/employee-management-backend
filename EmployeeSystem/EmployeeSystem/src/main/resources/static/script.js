const API_URL = "/emp";

const employeeForm = document.getElementById("employeeForm");
const employeeTable = document.getElementById("employeeTable");
const message = document.getElementById("message");
const idInput = document.getElementById("id");
const formTitle = document.getElementById("formTitle");
const submitButton = document.getElementById("submitButton");
const cancelEditButton = document.getElementById("cancelEdit");

let editingEmployeeId = null;

function showMessage(text, color = "red") {
    message.textContent = text;
    message.style.color = color;
}

function readEmployeeForm() {
    return {
        id: Number(idInput.value),
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        department: {
            id: Number(document.getElementById("department").value)
        },
        salary: Number(document.getElementById("salary").value)
    };
}

function resetFormMode() {
    editingEmployeeId = null;
    employeeForm.reset();
    idInput.readOnly = false;
    formTitle.textContent = "Add Employee";
    submitButton.textContent = "Add Employee";
    cancelEditButton.hidden = true;
}

employeeForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const isEditing = editingEmployeeId !== null;
    const url = isEditing ? `${API_URL}/${editingEmployeeId}` : API_URL;

    try {
        const response = await fetch(url, {
            method: isEditing ? "PUT" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(readEmployeeForm())
        });

        if (!response.ok) {
            const errorDetails = await response.text();
            showMessage(errorDetails || `Could not save employee (HTTP ${response.status}).`);
            return;
        }

        showMessage(isEditing ? "Employee updated successfully!" : "Employee added successfully!", "green");
        resetFormMode();
        await loadEmployees();
    } catch (error) {
        console.error("Error saving employee:", error);
        showMessage("Could not connect to the server.");
    }
});

function startEditing(employee) {
    editingEmployeeId = employee.id;
    idInput.value = employee.id;
    idInput.readOnly = true;
    document.getElementById("name").value = employee.name ?? "";
    document.getElementById("email").value = employee.email ?? "";
    document.getElementById("department").value = employee.department?.id ?? "";
    document.getElementById("salary").value = employee.salary ?? "";
    formTitle.textContent = `Edit Employee ${employee.id}`;
    submitButton.textContent = "Save Changes";
    cancelEditButton.hidden = false;
    showMessage(`Editing employee ${employee.id}.`, "#243b64");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

async function deleteEmployee(id) {
    if (!window.confirm(`Delete employee ${id}? This cannot be undone.`)) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        if (!response.ok) {
            const errorDetails = await response.text();
            showMessage(errorDetails || `Could not delete employee (HTTP ${response.status}).`);
            return;
        }

        if (editingEmployeeId === id) {
            resetFormMode();
        }
        showMessage(`Employee ${id} deleted successfully.`, "green");
        await loadEmployees();
    } catch (error) {
        console.error("Error deleting employee:", error);
        showMessage("Could not connect to the server.");
    }
}

async function loadEmployees() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`Failed to load employees: ${response.status}`);
        }

        const employees = await response.json();
        employeeTable.replaceChildren();

        employees.forEach(function (employee) {
            const row = document.createElement("tr");
            [employee.id, employee.name, employee.email, employee.department?.name, employee.salary]
                .forEach(function (value) {
                    const cell = document.createElement("td");
                    cell.textContent = value ?? "";
                    row.appendChild(cell);
                });

            const actionsCell = document.createElement("td");
            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.textContent = "Edit";
            editButton.addEventListener("click", () => startEditing(employee));

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-button";
            deleteButton.addEventListener("click", () => deleteEmployee(employee.id));

            actionsCell.append(editButton, deleteButton);
            row.appendChild(actionsCell);
            employeeTable.appendChild(row);
        });
    } catch (error) {
        console.error("Error loading employees:", error);
        showMessage("Could not load employees.");
    }
}

cancelEditButton.addEventListener("click", resetFormMode);
document.getElementById("loadEmployees").addEventListener("click", loadEmployees);
loadEmployees();
