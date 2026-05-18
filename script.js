// Add a new task to the list
function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim(); // Remove extra spaces

  if (text === "") return; // Don't add empty tasks

  // Create a new list item
  const li = document.createElement("li");
  li.textContent = text;

  // Click on task to mark it as done (toggle)
  li.onclick = () => li.classList.toggle("done");

  // Create a delete button for this task
  const del = document.createElement("button");
  del.textContent = "✕";
  del.className = "del";
  del.onclick = (e) => {
    e.stopPropagation(); // Prevent triggering the done toggle
    li.remove();         // Remove the task from the list
  };

  li.appendChild(del); // Add delete button inside the task
  document.getElementById("taskList").appendChild(li); // Add task to list
  input.value = ""; // Clear the input field
}

// Allow pressing Enter to add a task
document.getElementById("taskInput").addEventListener("keydown", (e) => { if (e.key === "Enter") addTask(); });
