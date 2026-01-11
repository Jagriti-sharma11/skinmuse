


// Existing references
const loginForm = document.getElementById("login");
const signupForm = document.getElementById("signup");
const userInfo = document.getElementById("user-display");


// Show saved user (if already logged in)
window.addEventListener("DOMContentLoaded", () => {
  const savedUser = localStorage.getItem("user");
  if (savedUser) {
    userInfo.textContent = `👤 Welcome, ${savedUser}`;
  }
});

// Login button logic
loginForm.querySelector("button").addEventListener("click", () => {
  const email = loginForm.querySelector("input[type='email']").value;
  if (email) {
    localStorage.setItem("user", email);
    userInfo.textContent = `👤 Welcome, ${email}`;
    document.getElementById("modal").style.display = "none";
  }
});

// Sign Up button logic
signupForm.querySelector("button").addEventListener("click", () => {
  const name = signupForm.querySelector("input[type='text']").value;
  const email = signupForm.querySelector("input[type='email']").value;

  if (name && email) {
    localStorage.setItem("user", name);
    userInfo.textContent = `👤 Welcome, ${name}`;
    document.getElementById("modal").style.display = "none";
  }
});

// Modal logic
const openModal = document.getElementById('open-modal');
const closeModal = document.getElementById('close-modal');
const modal = document.getElementById('modal');

openModal.addEventListener('click', () => {
  modal.style.display = 'flex';
});

closeModal.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});

// Tab switching
function showForm(type) {
  document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.form').forEach(form => form.classList.remove('active'));

  document.querySelector(`#${type}`).classList.add('active');
  document.querySelector(`.tab-button[onclick*="${type}"]`).classList.add('active');

}

// Signup: Display username
document.getElementById('create-account').addEventListener('click', () => {
  const name = document.getElementById('signup-name').value;
  if (name) {
    document.getElementById('user-display').innerText = `Hi, ${name.split(' ')[0]}`;
    modal.style.display = 'none';
  }
});

// ========== QUIZ LOGIC ========== //
const quizData = [
  {
    question: "How does your skin feel after washing?",
    options: [
      { text: "Tight and dry", type: "Dry" },
      { text: "Oily and greasy", type: "Oily" },
      { text: "Dry in some areas, oily in others", type: "Combination" },
      { text: "Red or irritated", type: "Sensitive" }
    ]
  },
  {
    question: "How often do you notice a shine on your face?",
    options: [
      { text: "Rarely", type: "Dry" },
      { text: "Very often", type: "Oily" },
      { text: "Forehead/nose mostly", type: "Combination" },
      { text: "Only with harsh products", type: "Sensitive" }
    ]
  },
  {
    question: "Which issue bothers you the most?",
    options: [
      { text: "Flaky patches", type: "Dry" },
      { text: "Large pores, acne", type: "Oily" },
      { text: "Both dryness and oiliness", type: "Combination" },
      { text: "Redness or stinging", type: "Sensitive" }
    ]
  }
];

