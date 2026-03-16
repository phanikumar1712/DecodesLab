const API = "/students";

async function addStudent() {

const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const course = document.getElementById("course").value;

await fetch(API, {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({ name, email, course })
});

loadStudents();
}

async function loadStudents() {

const res = await fetch(API);
const data = await res.json();

const list = document.getElementById("studentList");
list.innerHTML = "";

data.forEach(s => {

const li = document.createElement("li");

li.innerHTML = `
${s.name} - ${s.course}
<button onclick="deleteStudent('${s._id}')">Delete</button>
`;

list.appendChild(li);

});

}

async function deleteStudent(id) {

await fetch(API + "/" + id, {
method: "DELETE"
});

loadStudents();

}

loadStudents();



