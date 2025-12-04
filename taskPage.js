import { tasks } from "./tasks.js";

const details = document.getElementById("task-details");
const backBtn = document.getElementById("backBtn");

const url = new URL(window.location.href);
const id = Number(url.searchParams.get("id"));
const task = tasks.find((t) => t.id === id);

if (!task) {
  details.textContent = "Задача не знайдена.";
  backBtn.addEventListener("click", () => history.back());
} else {
  details.innerHTML = `
    <p><strong>Задача:</strong> ${task.title}</p>
    <p><strong>Статус:</strong> ${
      task.status === "done" ? "Виконано" : "Невиконано"
    }</p>
  `;
  backBtn.addEventListener("click", () => history.back());
}
