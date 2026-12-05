import { Student } from "./student.js";
import { StudentManager } from "./studentManager.js";
import { calculateResult } from "./result.js";

let manager = new StudentManager();

let idInput = document.getElementById("studentId");
let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let marksInput = document.getElementById("marks");
let searchInput = document.getElementById("searchId");
let message = document.getElementById("message");
let tbody = document.getElementById("studentTable");
let averageSpan = document.getElementById("average");
let statusSpan = document.getElementById("status");

function setMessage(text, ok) {
    message.textContent = text;
    message.className = ok ? "success" : "";
}

function updateResult() {
    let result = calculateResult(manager.students);
    averageSpan.textContent = result.average.toFixed(2);
    statusSpan.textContent = result.status;
}

function showAll() {
    manager.displayStudents(manager.students, tbody, handleDelete);
    updateResult();
}

function handleDelete(id) {
    manager.deleteStudent(id);
    setMessage("Student deleted.", true);
    showAll();
}

document.getElementById("addBtn").addEventListener("click", function () {
    let id = idInput.value.trim();
    let name = nameInput.value.trim();
    let email = emailInput.value.trim();
    let marks = Number(marksInput.value);

    if (id === "" || name === "" || email === "" || marksInput.value === "") {
        setMessage("Please fill in all fields.", false);
        return;
    }
    if (email.indexOf("@") === -1) {
        setMessage("Please enter a valid email.", false);
        return;
    }
    if (isNaN(marks) || marks < 0 || marks > 100) {
        setMessage("Marks must be between 0 and 100.", false);
        return;
    }

    if (manager.searchStudent(id) !== null) {
        setMessage("A student with this ID already exists.", false);
        return;
    }

    let student = new Student(id, name, email, marks);
    manager.addStudent(student);

    idInput.value = "";
    nameInput.value = "";
    emailInput.value = "";
    marksInput.value = "";
    setMessage("Student added.", true);
    showAll();
});

document.getElementById("searchBtn").addEventListener("click", function () {
    let id = searchInput.value.trim();
    if (id === "") {
        setMessage("Please enter a Student ID to search.", false);
        return;
    }
    let student = manager.searchStudent(id);

    if (student === null) {
        setMessage("No student found with this ID.", false);
        manager.displayStudents([], tbody, handleDelete);
    } else {
        setMessage("Student found.", true);
        manager.displayStudents([student], tbody, handleDelete);
    }
});

document.getElementById("showAllBtn").addEventListener("click", function () {
    searchInput.value = "";
    setMessage("", true);
    showAll();
});

showAll();
