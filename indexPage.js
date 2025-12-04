import { tasks } from "./tasks.js";
import { filterTasks, renderTasks, getFiltersFromURL, setFiltersToURL } from "./tasksUtils.js";

const taskList = document.querySelector(".task-list");
const searchInput = document.getElementById("search");
const statusSelect = document.getElementById("statusFilter");

function updateUI(filters) {
  statusSelect.value = filters.status;
  searchInput.value = filters.search;
  renderTasks(taskList, filterTasks(tasks, filters));
}

function applyFilters(replace = false) {
  const filters = { status: statusSelect.value, search: searchInput.value };
  setFiltersToURL(filters, replace);
  updateUI(filters);
}

window.addEventListener("DOMContentLoaded", () => {
  const filters = getFiltersFromURL();
  updateUI(filters);
});

searchInput.addEventListener("input", () => applyFilters());
statusSelect.addEventListener("change", () => applyFilters());

window.addEventListener("popstate", () => {
  const filters = getFiltersFromURL();
  updateUI(filters);
});
