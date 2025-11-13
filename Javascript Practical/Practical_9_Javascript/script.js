
const body = document.body;
const themeToggleBtn = document.getElementById('theme-toggle');

// Load theme from localStorage if available
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  body.classList.add(savedTheme);
}

// Toggle theme and save preference
themeToggleBtn.addEventListener('click', () => {
  body.classList.toggle('dark');
  const currentTheme = body.classList.contains('dark') ? 'dark' : '';
  localStorage.setItem('theme', currentTheme);
});

const sessionMessage = document.getElementById('session-message');
const changeMessageBtn = document.getElementById('change-message');


if (!sessionStorage.getItem('message')) {
  sessionStorage.setItem('message', 'This is your session message!');
}


sessionMessage.textContent = sessionStorage.getItem('message');

// Change session message (resets when browser closes)
changeMessageBtn.addEventListener('click', () => {
  const newMessage = prompt('Enter a new session message:');
  if (newMessage) {
    sessionStorage.setItem('message', newMessage);
    sessionMessage.textContent = newMessage;
  }
});
