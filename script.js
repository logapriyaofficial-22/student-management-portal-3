

const STORAGE_KEY = "studentRecords";

// Load student records
let students = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// Save student records
function saveStudents() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

// Display students dynamically
function displayStudents() {
    const table = document.getElementById("studentTableBody");
    if (!table) return;

    table.innerHTML = "";

    students.forEach((student, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.rollNo}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.department}</td>
            <td>${student.year}</td>
            <td>
                <button onclick="editStudent(${index})">Edit</button>
                <button onclick="deleteStudent(${index})">Delete</button>
            </td>
        `;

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
            !student.email || !student.department ||
            !student.year) {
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

        alert("Student registered successfully!");
        registrationForm.reset();
        displayStudents();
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

// Edit complete student details
function editStudent(index) {
    const student = students[index];

    const name = prompt("Enter student name:", student.name);
    if (name === null || !name.trim()) return;

    const email = prompt("Enter email:", student.email);
    if (email === null || !email.trim()) return;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        alert("Enter a valid email address!");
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

    alert("Student details updated successfully!");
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

        const table = document.getElementById("studentTableBody");

        if (table) {
            table.innerHTML = "";

            filtered.forEach(student => {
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

                table.appendChild(row);
            });
        }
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

    const gpa = totalPoints / totalCredits;
    const result = document.getElementById("gpaResult");

    if (result) {
        result.textContent = "Your GPA is: " + gpa.toFixed(2);
    }
}

// Dynamic welcome message
const welcome = document.getElementById("welcomeMessage");

if (welcome) {
    welcome.textContent = "Welcome to Student Management Portal!";
}

// Fetch API
async function fetchStudentData() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const data = await response.json();

        console.log("Fetched JSON Data:", data);

        const output = document.getElementById("apiOutput");

        if (output) {
            output.innerHTML = "";

            data.forEach(user => {
                const item = document.createElement("p");
                item.textContent = user.name + " - " + user.email;
                output.appendChild(item);
            });
        }

    } catch (error) {
        console.error("Error:", error);
        alert("Unable to fetch data!");
    }
}

// Display existing student records
displayStudents();
