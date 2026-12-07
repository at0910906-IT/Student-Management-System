const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

let students = JSON.parse(localStorage.getItem("students")) || [];

function displayStudents() {
    studentList.innerHTML = "";

    students.forEach(function(student) {
        const row = document.createElement("tr");

        row.innerHTML = `
    <td>${student.name}</td>
    <td>${student.rollNo}</td>
    <td>${student.email}</td>
    <td>${student.course}</td>
    <td>
        <button onclick="deleteStudent('${student.rollNo}')">
            Delete
        </button>
    </td>
`;

        studentList.appendChild(row);
    });
}

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        rollNo: document.getElementById("rollNo").value,
        email: document.getElementById("email").value,
        course: document.getElementById("course").value
    };

    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();

    document.getElementById("message").textContent =
        "Student added successfully!";

    studentForm.reset();
});

displayStudents();
function deleteStudent(rollNo) {
    students = students.filter(function(student) {
        return student.rollNo !== rollNo;
    });

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();
}