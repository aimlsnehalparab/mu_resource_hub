document.addEventListener('DOMContentLoaded', async () => {
  const token = localStorage.getItem('adminToken');

  if (!token) {
    window.location.href = 'login.html';
    return;
  }

  try {
    const res = await fetch('http://localhost:5000/api/admin/stats', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!res.ok) {
      console.error('Response not OK:', res.status);
      localStorage.removeItem('adminToken');
      alert('Session expired or unauthorized. Please login again.');
      window.location.href = 'login.html';
      return;
    }

    const data = await res.json();

    if (data && typeof data.studentCount === 'number' && typeof data.paperCount === 'number') {
      document.getElementById('studentCount').textContent = data.studentCount;
      document.getElementById('paperCount').textContent = data.paperCount;
    } else {
      console.error('Unexpected response format:', data);
    }

  } catch (err) {
    console.error('Error fetching stats:', err);
    alert('Something went wrong. Please try again later.');
  }
});
