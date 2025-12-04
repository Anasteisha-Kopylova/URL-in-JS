export function filterTasks(tasks, { status, search }) {
  return tasks.filter(
    (task) =>
      (status === "all" || task.status === status) &&
      task.title.toLowerCase().includes(search.toLowerCase())
  );
}

export function renderTasks(taskList, tasksArray) {
  taskList.innerHTML = "";
  const ul = document.createElement("ul");

  tasksArray.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task";
    li.textContent = task.title + " ";

    const detailsLink = document.createElement("a");
    detailsLink.href = `task.html?id=${task.id}`;
    detailsLink.textContent = "Деталі";
    li.appendChild(detailsLink);

    ul.appendChild(li);
  });

  taskList.appendChild(ul);
}

export function getFiltersFromURL() {
  const url = new URL(window.location.href);
  return {
    status: url.searchParams.get("status") || "all",
    search: url.searchParams.get("search") || "",
  };
}

export function setFiltersToURL(filters, replace = false) {
  const url = new URL(window.location.href);
  url.searchParams.set("status", filters.status);
  url.searchParams.set("search", filters.search);
  if (replace) {
    history.replaceState(null, "", url);
  } else {
    history.pushState(null, "", url);
  }
}
