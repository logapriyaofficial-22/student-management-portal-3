
const STORAGE_KEY = "studentRecords";

let students = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// Save student records
function saveStudents() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

// Display students dynamically
function displayStudents(records = students) {
    const table = document.getElementById("studentTableBody");
    if (!table) return;

    table.innerHTML = "";

    records.forEach(student => {
        const index = students.indexOf(student);
        const row = document.createElement("tr");

        [
            student.rollNo,
            student.name,
            student.email,
            student.department,
            student.year
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actions = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = () => editStudent(index);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteStudent(index);

        actions.append(editButton, deleteButton);
        row.appendChild(actions);

        table.appendChild(row);
    });
}

// Student registration
const registrationForm = document.getElementById("registrationForm");

if (registrationForm) {
    registrationForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const student = {
            rollNo: document.getElementById("rollNo").value.trim(),
            name: document.getElementById("studentName").value.trim(),
            email: document.getElementById("email").value.trim(),
            department: document.getElementById("department").value,
            year: document.getElementById("year").value
        };

        if (!student.rollNo || !student.name ||
            !student.email || !student.department || !student.year) {
            alert("Please fill all fields!");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.email)) {
            alert("Enter a valid email address!");
            return;
        }

        if (students.some(s => s.rollNo === student.rollNo)) {
            alert("Roll number already exists!");
            return;
        }

        students.push(student);
        saveStudents();
        displayStudents();

        alert("Student registered successfully!");
        registrationForm.reset();
    });
}

// Delete student
function deleteStudent(index) {
    if (confirm("Are you sure you want to delete this student?")) {
        students.splice(index, 1);
        saveStudents();
        displayStudents();

        alert("Student deleted successfully!");
    }
}

// Edit student
function editStudent(index) {
    const student = students[index];

    const name = prompt("Enter student name:", student.name);
    if (name === null || !name.trim()) return;

    const email = prompt("Enter email:", student.email);
    if (email === null || !email.trim()) return;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        alert("Enter a valid email!");
        return;
    }

    const department = prompt("Enter department:", student.department);
    if (department === null || !department.trim()) return;

    const year = prompt("Enter year:", student.year);
    if (year === null || !year.trim()) return;

    student.name = name.trim();
    student.email = email.trim();
    student.department = department.trim();
    student.year = year.trim();

    saveStudents();
    displayStudents();

    alert("Student details updated!");
}

// Search student
const searchInput = document.getElementById("searchStudent");

if (searchInput) {
    searchInput.addEventListener("input", function() {
        const keyword = this.value.toLowerCase();

        const filtered = students.filter(student =>
            student.name.toLowerCase().includes(keyword) ||
            student.rollNo.toLowerCase().includes(keyword)
        );

        displayStudents(filtered);
    });
}

// GPA Calculator
function calculateGPA() {
    const grades = document.querySelectorAll(".grade");
    const credits = document.querySelectorAll(".credit");

    let totalPoints = 0;
    let totalCredits = 0;

    for (let i = 0; i < grades.length; i++) {
        const grade = Number(grades[i].value);
        const credit = Number(credits[i].value);

        if (!grades[i].value || !credits[i].value ||
            grade < 0 || grade > 10 || credit <= 0) {
            alert("Enter valid grades and credits!");
            return;
        }

        totalPoints += grade * credit;
        totalCredits += credit;
    }

    const result = document.getElementById("gpaResult");

    if (result) {
        result.textContent =
            "Your GPA is: " + (totalPoints / totalCredits).toFixed(2);
    }
}

// Dynamic welcome message
const welcome = document.getElementById("welcomeMessage");

if (welcome) {
    welcome.textContent = "Welcome to Student Management Portal!";
}

// Fetch JSON data with loading and error handling
async function fetchStudentData() {
    const output = document.getElementById("apiOutput");

    if (!output) return;

    try {
        // Loading message
        output.textContent = "Loading student data... Please wait.";

        const response = await fetch("students.json");

        if (!response.ok) {
            throw new Error("Failed to load student data.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("Invalid JSON data format.");
        }

        // Clear loading message
        output.innerHTML = "";

        if (data.length === 0) {
            output.textContent = "No student records found.";
            return;
        }

        // Display fetched JSON data
        data.forEach(student => {
            const item = document.createElement("p");

            item.textContent =
                student.rollNo + " - " +
                student.name + " - " +
                student.email;

            output.appendChild(item);
        });

    } catch (error) {
        console.error("Fetch Error:", error);

        output.textContent =
            "Error: Unable to load student data. Please try again.";
    }
}

// Display existing records
displayStudents();

