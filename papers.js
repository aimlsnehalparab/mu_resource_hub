// client/papers.js

// This runs when the page loads
document.addEventListener('DOMContentLoaded', () => {
  fetchPapers();
});

function fetchPapers() {
  fetch('http://localhost:5000/api/papers')
    .then(response => response.json())
    .then(papers => {
      const row = document.querySelector('.row'); // inside .container

      // Clear existing static cards (optional)
      row.innerHTML = '';

      papers.forEach(paper => {
        const fileUrl = `http://localhost:5000/${paper.filePath}`;

        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4';

        col.innerHTML = `
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">Semester ${paper.semester} - ${paper.subject}</h5>
              <p class="card-text">${paper.title} - ${paper.year}</p>
              <a href="${fileUrl}" class="btn btn-primary" target="_blank">View PDF</a>
            </div>
          </div>
        `;

        row.appendChild(col);
      });
    })
    .catch(err => {
      console.error('❌ Error fetching papers:', err);
    });
}
