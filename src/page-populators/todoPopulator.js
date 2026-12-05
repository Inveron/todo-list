export function todoPopulator(parent, todo) {
    let desc = document.createElement("p");
    desc.classList.add("info-text");
    desc.innerHTML = "Description: " + todo.desc;
    parent.appendChild(desc);

    let due = document.createElement("p");
    due.classList.add("info-text");
    due.innerHTML = "Due date: " + todo.duedate;
    parent.appendChild(due);

    let priority = document.createElement("p");
    priority.classList.add("info-text");
    priority.innerHTML = "Priority: " + todo.priority;
    parent.appendChild(priority);

    let completed = document.createElement("p");
    completed.classList.add("info-text");
    completed.innerHTML = "Completed? " + todo.completed;
    parent.appendChild(completed);
}