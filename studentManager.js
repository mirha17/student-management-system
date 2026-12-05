// Add, display, search and delete students
export class StudentManager {
    constructor() {
        this.students = [];
    }

    addStudent(student) {
        this.students.push(student);
    }

    searchStudent(id) {
        for (let i = 0; i < this.students.length; i++) {
            if (this.students[i].id === id) {
                return this.students[i];
            }
        }
        return null;
    }

    deleteStudent(id) {
        for (let i = 0; i < this.students.length; i++) {
            if (this.students[i].id === id) {
                this.students.splice(i, 1);
                return;
            }
        }
    }

    createRow(student, onDelete) {
        let row = document.createElement("tr");

        let values = [student.id, student.name, student.email, student.marks];
        for (let i = 0; i < values.length; i++) {
            let cell = document.createElement("td");
            cell.textContent = values[i];
            row.appendChild(cell);
        }

        let actionCell = document.createElement("td");
        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", function () {
            onDelete(student.id);
        });
        actionCell.appendChild(deleteBtn);
        row.appendChild(actionCell);

        return row;
    }

    displayStudents(list, tbody, onDelete) {
        tbody.innerHTML = "";
        for (let i = 0; i < list.length; i++) {
            tbody.appendChild(this.createRow(list[i], onDelete));
        }
    }
}
