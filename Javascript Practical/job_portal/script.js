
const jobs = [
  { title: "Frontend Developer", company: "TechNova", location: "Remote", description: "Work with React and modern web technologies." },
  { title: "Backend Engineer", company: "CodeWorks", location: "New York, USA", description: "Build scalable APIs with Node.js." },
  { title: "UI/UX Designer", company: "PixelCraft", location: "London, UK", description: "Design clean, user-centered interfaces." },
  { title: "Project Manager", company: "InnovateX", location: "Toronto, Canada", description: "Coordinate development teams effectively." },
  { title: "Data Analyst", company: "InsightLab", location: "Berlin, Germany", description: "Analyze data to help drive business growth." },
  { title: "Mobile Developer", company: "Appify", location: "San Francisco, USA", description: "Create mobile apps using Flutter." },
  { title: "DevOps Engineer", company: "CloudNet", location: "Singapore", description: "Automate deployments and CI/CD pipelines." },
  { title: "Digital Marketer", company: "MarketPulse", location: "Sydney, Australia", description: "Develop and manage digital campaigns." },
  { title: "AI Engineer", company: "BrainTech", location: "Bangalore, India", description: "Work on AI models and neural networks." },
  { title: "Cybersecurity Analyst", company: "SecureIT", location: "Dubai, UAE", description: "Protect infrastructure from cyber threats." },
  { title: "Data Science", company: "Samsang", location: "Seoul, South Korea", description: "Analyze complex datasets to extract insights, build predictive models, and support data-driven decision-making." },
  { title: "Product Manager", company: "MicroSoft", location: "Remote", description: "Oversee product development from concept to launch, aligning business goals with user needs and cross-functional team efforts." },

];

function displayJobs(jobList) {
  const container = document.getElementById("jobsContainer");
  if (!container) return;
  container.innerHTML = "";

  if (jobList.length === 0) {
    container.innerHTML = "<p>No jobs found.</p>";
    return;
  }

  jobList.forEach(job => {
    const card = document.createElement("div");
    card.classList.add("job-card");
    card.innerHTML = `
      <h3>${job.title}</h3>
      <p><strong>${job.company}</strong> — ${job.location}</p>
      <p>${job.description}</p>
      <button onclick="applyJob('${job.title}')">Apply Now</button>
    `;
    container.appendChild(card);
  });
}

function searchJobs() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = jobs.filter(
    j =>
      j.title.toLowerCase().includes(query) ||
      j.company.toLowerCase().includes(query) ||
      j.location.toLowerCase().includes(query)
  );
  displayJobs(filtered);
}

function applyJob(title) {
  alert(`You have applied for the ${title} position!`);
}

if (document.getElementById("jobsContainer")) {
  displayJobs(jobs);
}

function registerUser(e) {
  e.preventDefault();
  const name = document.getElementById("registerName").value;
  const email = document.getElementById("registerEmail").value;
  const password = document.getElementById("registerPassword").value;

  localStorage.setItem("user", JSON.stringify({ name, email, password }));
  alert("Registration successful! You can now log in.");
  window.location.href = "login.html";
}

function loginUser(e) {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const user = JSON.parse(localStorage.getItem("user"));
  if (user && user.email === email && user.password === password) {
    alert(`Welcome back, ${user.name}!`);
    window.location.href = "index.html";
  } else {
    alert("Invalid email or password.");
  }
}

const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  if (themeToggle) themeToggle.textContent = "☀️ Light Mode";
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("theme", "dark");
      themeToggle.textContent = "☀️ Light Mode";
    } else {
      localStorage.setItem("theme", "light");
      themeToggle.textContent = "🌙 Dark Mode";
    }
  });
}


document.getElementById("postJobForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const successMsg = document.createElement("div");
  successMsg.classList.add("success-message");
  successMsg.textContent = "Job posted successfully!";
  document.body.appendChild(successMsg);

  setTimeout(() => {
    successMsg.classList.add("hide");
    setTimeout(() => successMsg.remove(), 400);
  }, 3000);

  e.target.reset();
});
