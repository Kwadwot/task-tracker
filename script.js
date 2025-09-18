// Section 1: TODOs
// TODO: Register submissions from the user on the form.
// TODO: Determine the value of the data submitted and add it to a JavaScript array calle
// TODO: Call the render function to update the table with the new tasks.


// Section 2: App State Variables
let tasks = [];

const taskForm = document.getElementById("taskForm");
const taskTable = document.getElementById("taskTable");

// console.log(taskForm)


// Function to handle form submissions
function handleSubmission(event) {

    event.preventDefault(); // this function stops our form from reloading the page

    // TODO: Get form input values
    const taskName = document.getElementById('taskName').value;
    const taskDescription = document.getElementById('taskDescription').value;
    const taskDeadline = document.getElementById('taskDeadline').value;

    // TODO: Validate input fields
    if (!taskName || !taskDeadline){
        alert('Task name and deadline are required!');
        return;
    }

    // TODO: Update the tasks array
    // tasks.push({ name: taskName, description: taskDescription, deadline: taskDeadline});

    // create a more comprehensive newTask object to push
    const newTask = {
        id: Date.now(),
        name: taskName,
        description: taskDescription,
        deadline: taskDeadline,
        completed: false,
        // createdAt: new Date().toISOString() // Can be used later
    };

    tasks.push(newTask);

    saveTasks(); // save tasks to localStorage

    taskForm.reset();

    render();
}


// Function to mark a task as complete
function markTaskComplete(button) {
    // const row = button.closest('tr'); 
    // const rowIndex = Array.from(taskTable.rows).indexOf(row) - 1; // -1 to account for header
    
    // // Validate rowIndex and set task completed = true
    // if (rowIndex >= 0 && rowIndex < tasks.length) {
    //     tasks[rowIndex].completed = true;

    //     // Visual effects and disabling button
    //     row.style.textDecoration = 'line-through';
    //     row.style.opacity = '0.6'; // Fades button 
    //     button.textContent = 'Completed'; // Update button text
    //     button.disabled = true;
    // }

    const taskId = parseInt(button.dataset.taskId);

    const task = tasks.find(task => task.id === taskId);
    if (task) {
        task.completed = true;

        // save update and re-render
        saveTasks();
        render();
    }
}


// Function to remove a task
function removeTask(button) {
    // const row = button.closest('tr');
    // const rowIndex = Array.from(taskTable.rows).indexOf(row) - 1;
    
    // if (rowIndex >= 0 && rowIndex < tasks.length) {
    //     tasks.splice(rowIndex, 1);
    //     render();
    // }

    const taskId = parseInt(button.dataset.taskId);
    tasks = tasks.filter(task => task.id !== taskId);
    saveTasks();
    render();
}


// Function to render tasks in the table
function render() {
    // TODO: Use array methods to create a new table row of data for each item in the arr

    // Validate and prompt for tasks when tasks array is empty
    if (tasks.length === 0) {
        taskTable.innerHTML = '<tr><td colspan="5" style="text-align: center; color: #666;">No tasks yet. Add one above!</td></tr>';
        return;
    }

    // Improved innerHTML for rendering
    taskTable.innerHTML = `
        <thead>
            <tr>
                <th>Task Name</th>
                <th>Description</th>
                <th>Deadline</th>
                <th>Status</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            ${tasks.map(task => `
                <tr class="${task.completed ? 'completed' : ''}">
                    <td>${task.name}</td>
                    <td>${task.description}</td>
                    <td>${task.deadline}</td>
                    <td class="status-${task.completed ? 'completed' : 'pending'}">${task.completed ? 'Completed' : 'Pending'}</td>
                    <td>
                        ${!task.completed ? `<button data-task-id="${task.id}" onclick="markTaskComplete(this)">Complete</button>` : ''}
                        <button data-task-id="${task.id}" onclick="removeTask(this)">Remove</button>
                    </td>
                </tr>
                `).join('')}
            </tbody>
        `;

        // Previos buttons:
        // <td><button onclick="markTaskComplete(this)">Complete</button></td>
        // <td><button onclick="removeTask(this)">Remove</button></td>
}


// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem("taskTrackerTasks", JSON.stringify(tasks));
}


// Save tasks to localStorage
function loadTasks() {
    const savedTasks = localStorage.getItem("taskTrackerTasks");
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
}


// Function to initialize the table
function init() {

    taskTable.innerHTML = ''; // Clear the table
    tasks = []; // Reset the tasks array

    loadTasks(); // Added to load tasks from localStorage
    render(); // Call the render function
}


// Event listener for form submission
taskForm.addEventListener('submit', handleSubmission);


// Call the init function to set up the initial state of the app
init();