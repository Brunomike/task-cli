const { readTasks, writeTasks } = require('../utils/file');

function addTask(description) {
    const tasks = readTasks();
    const newTask = {
        id: tasks.length ? tasks[tasks.length - 1].id + 1 : 1,
        description,
        status: "todo",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    tasks.push(newTask);
    writeTasks(tasks);
    console.log(`Task added successfully (ID: ${newTask.id})`);
}

function updateTask(id,description){
    const tasks = readTasks();

    const task = tasks.find(t => t.id === id);
    if(!task) return console.log("Task not found!");
    
    task.description = description;
    task.updatedAt = new Date().toISOString();
    writeTasks(tasks);
    console.log("Task updated");
}

function deleteTask(id){
    let tasks = readTasks();

    const filteredTasks = tasks.filter(t => t.id !== id);
    if(tasks.length === filteredTasks.length) return console.log("Task not found!");

    writeTasks(filteredTasks);
    console.log("Task deleted");
}

function updateStatus(id,status){
    const tasks = readTasks();

    const task = tasks.find(t => t.id === id);
    if(!task) return console.log("Task not found!");
    
    task.status = status;
    task.updatedAt = new Date().toISOString();
    writeTasks(tasks);
    console.log(`Task marked as ${status}`);
}

function listTasks(filter){
    const tasks = readTasks();

    const filteredTasks = filter ? tasks.filter(t => t.status === filter) : tasks;
    
    if(filteredTasks.length === 0) return console.log("No tasks found!");
    
    filteredTasks.forEach(task => {
        console.log(`ID: ${task.id}, Description: ${task.description}, Status: ${task.status}`);
    });
}

module.exports = {
    addTask,
    updateTask,
    deleteTask,
    updateStatus,
    listTasks
};
