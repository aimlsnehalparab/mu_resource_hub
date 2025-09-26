document.addEventListener('DOMContentLoaded', async () => {
  const token = localStorage.getItem('adminToken');
  if (!token) {
    window.location.href = 'login.html';
    return;
  }

  try {
    const res = await fetch('http://localhost:5000/api/admin/students', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    const students = await res.json();

    const table = document.getElementById('studentsTable');
    students.forEach(student => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.semester}</td>
      `;
      table.appendChild(row);
    });
  } catch (err) {
    console.error(err);
  }
});
