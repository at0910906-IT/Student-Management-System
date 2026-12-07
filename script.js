const studentForm = document.getElementById("studentForm");

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const rollNo = document.getElementById("rollNo").value;
    const email = document.getElementById("email").value;
    const course = document.getElementById("course").value;

    const student = {
        name: name,
        rollNo: rollNo,
        email: email,
        course: course
    };

    console.log("Student Added:", student);

    document.getElementById("message").textContent =
        "Student added successfully!";

    studentForm.reset();
});