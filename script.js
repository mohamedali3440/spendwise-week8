const budgetForm = document.getElementById("budgetForm");
const savingsDisplay = document.getElementById("savings");
const resultMessage = document.getElementById("resultMessage");

budgetForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const income = Number(document.getElementById("income").value);
  const expenses = Number(document.getElementById("expenses").value);
  const savings = income - expenses;

  savingsDisplay.textContent = "KSh " + savings.toLocaleString("en-KE", {maximumFractionDigits: 2});
  if (savings > 0) {
    resultMessage.textContent = "Great! This is what remains after your expenses.";
  } else if (savings === 0) {
    resultMessage.textContent = "Your income and expenses are equal. Try finding room to save.";
  } else {
    resultMessage.textContent = "Your expenses are higher than your income. Review your budget.";
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
menuToggle.addEventListener("click", function () {
  navMenu.classList.toggle("open");
});
navMenu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navMenu.classList.remove("open");
  });
});
