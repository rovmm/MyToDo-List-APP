const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

// On récupère les tâches sauvegardées, sinon on part d'une liste vide
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
renderTasks(); // Et on les affiche tout de suite

// On écoute le clic sur le bouton pour ajouter une tâche
addBtn.addEventListener("click", addTask);

// On permet aussi d'ajouter une tâche en appuyant sur Entrée
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const text = input.value.trim(); // On nettoie le texte saisi
  
  // Si la tâche est vide, on prévient l'utilisateur
  if (text === "") {
    alert("Oups ! Il faut écrire quelque chose avant d'ajouter une tâche.");
    return;
  }

  
  const task = { text, completed: false };
  tasks.push(task); 
  input.value = ""; 
  saveTasks(); 
  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = ""; 
  
  
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task.text;

    
    if (task.completed) li.classList.add("completed");

    
    li.addEventListener("click", () => toggleTask(index));

    
    const delBtn = document.createElement("button");
    delBtn.innerHTML = "🗑️";
    delBtn.classList.add("delete-btn");
    delBtn.addEventListener("click", (e) => {
      e.stopPropagation(); 
      deleteTask(index);
    });

    li.appendChild(delBtn);
    taskList.appendChild(li);
  });
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}