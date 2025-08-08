const studentForm = document.getElementById('studentForm');
const studentTableBody = document.querySelector('#studentTable tbody');
let students = JSON.parse(localStorage.getItem('students')) || [];
let editIndex = -1;

function renderStudents() {
  studentTableBody.innerHTML = '';
  students.forEach((student, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td data-label="Name">${student.name}</td>
      <td data-label="Student ID">${student.studentId}</td>
      <td data-label="Email">${student.email}</td>
      <td data-label="Contact">${student.contact}</td>
      <td data-label="Actions">
        <button onclick="editStudent(${index})">Edit</button>
        <button onclick="deleteStudent(${index})">Delete</button>
      </td>
    `;
    studentTableBody.appendChild(row);
  });
}

function validateInputs(name, studentId, email, contact) {
  const nameRegex = /^[A-Za-z\s]+$/;
  const idRegex = /^[0-9]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const contactRegex = /^[0-9]{10,}$/;

  return (
    nameRegex.test(name) &&
    idRegex.test(studentId) &&
    emailRegex.test(email) &&
    contactRegex.test(contact)
  );
}

studentForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const studentId = document.getElementById('studentId').value.trim();
  const email = document.getElementById('email').value.trim();
  const contact = document.getElementById('contact').value.trim();

  if (!validateInputs(name, studentId, email, contact)) {
    alert('Please enter valid details!');
    return;
  }

  const student = { name, studentId, email, contact };

  if (editIndex === -1) {
    students.push(student);
  } else {
    students[editIndex] = student;
    editIndex = -1;
  }

  localStorage.setItem('students', JSON.stringify(students));
  studentForm.reset();
  renderStudents();
});

function editStudent(index) {
  const student = students[index];
  document.getElementById('name').value = student.name;
  document.getElementById('studentId').value = student.studentId;
  document.getElementById('email').value = student.email;
  document.getElementById('contact').value = student.contact;
  editIndex = index;
}

function deleteStudent(index) {
  if (confirm('Are you sure you want to delete this record?')) {
    students.splice(index, 1);
    localStorage.setItem('students', JSON.stringify(students));
    renderStudents();
  }
}

// Initial render
renderStudents();
