const loadBtn = document.getElementById('load-btn');
const message = document.getElementById('message');
const tableBody = document.querySelector('#student-table tbody');

// Function to render student data
function renderStudents(students) {
  tableBody.innerHTML = ''; // Clear existing rows
  students.forEach(student => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td>${student.course}</td>
      <td>${student.grade}</td>
    `;
    tableBody.appendChild(row);
  });
}

// Mock API using fetch() (local file) or setTimeout()
loadBtn.addEventListener('click', () => {
  message.textContent = 'Loading student data...';
  tableBody.innerHTML = '';

  // Simulate delay (like API)
  setTimeout(() => {
    // Fetch from local JSON file
    fetch('students.json')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to load data');
        }
        return response.json();
      })
      .then(data => {
        renderStudents(data);
        message.textContent = 'Data loaded successfully!';
      })
      .catch(error => {
        console.error(error);
        message.textContent = 'Error loading student data.';
      });
  }, 1000); // Simulate 1s delay
});
