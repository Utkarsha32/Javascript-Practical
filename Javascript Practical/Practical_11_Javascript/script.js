const schedule = [
    { time: '18:11', class: 'Mathematics' },
    { time: '10:00', class: 'Physics' },
    { time: '11:00', class: 'Chemistry' },
    { time: '12:00', class: 'Break' },
    { time: '13:00', class: 'Computer Science' },
    { time: '14:00', class: 'History' },
  ];
  
  const tableBody = document.querySelector('#schedule-table tbody');
  const countdownEl = document.getElementById('countdown');
  
  // Render schedule table
  function renderSchedule() {
    tableBody.innerHTML = '';
    schedule.forEach(item => {
      const row = document.createElement('tr');
      row.dataset.time = item.time;
      row.innerHTML = `
        <td>${item.time}</td>
        <td>${item.class}</td>
      `;
      tableBody.appendChild(row);
    });
  }
  
  // Get current time in HH:MM format
  function getCurrentTime() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2,'0');
    const minutes = String(now.getMinutes()).padStart(2,'0');
    return `${hours}:${minutes}`;
  }
  
  // Highlight active class
  function updateActiveClass() {
    const currentTime = getCurrentTime();
    let nextClassTime = null;
  
    document.querySelectorAll('#schedule-table tbody tr').forEach(row => {
      if (row.dataset.time === currentTime) {
        row.classList.add('active');
        alert(`Class "${row.cells[1].textContent}" has started!`);
      } else {
        row.classList.remove('active');
      }
  
      // Find next upcoming class
      if (row.dataset.time > currentTime && !nextClassTime) {
        nextClassTime = row.dataset.time;
      }
    });
  
    // Update countdown
    if (nextClassTime) {
      const [h, m] = nextClassTime.split(':').map(Number);
      const now = new Date();
      const next = new Date();
      next.setHours(h, m, 0, 0);
      const diff = next - now;
      const hours = String(Math.floor(diff / 3600000)).padStart(2,'0');
      const minutes = String(Math.floor((diff % 3600000) / 60000)).padStart(2,'0');
      const seconds = String(Math.floor((diff % 60000) / 1000)).padStart(2,'0');
      countdownEl.textContent = `Next class starts in: ${hours}:${minutes}:${seconds}`;
    } else {
      countdownEl.textContent = 'No more classes today!';
    }
  }
  
  // Initialize
  renderSchedule();
  updateActiveClass();
  
  // Update every second
  setInterval(updateActiveClass, 1000);
  