#!/usr/bin/env node

const { addTask, updateTask, deleteTask, updateStatus, listTasks } = require("./services/taskService");

const args = process.argv.slice(2);
const command = args[0];

function parseTaskId(value) {
    const id = Number.parseInt(value, 10);

    if (Number.isNaN(id)) {
        console.log("A valid numeric task ID is required.");
        process.exit(1);
    }

    return id;
}

function parseDescription(value, action) {
    if (!value || !value.trim()) {
        console.log(`A task description is required to ${action}.`);
        process.exit(1);
    }

    return value.trim();
}

switch(command){
    case "add":
        addTask(parseDescription(args[1], "add"));
        break;
    case "update":
        updateTask(parseTaskId(args[1]), parseDescription(args[2], "update"));
        break;
    case "delete":
        deleteTask(parseTaskId(args[1]));
        break;
    case "mark-in-progress":
        updateStatus(parseTaskId(args[1]), "in-progress");
        break;
    case "mark-done":
        updateStatus(parseTaskId(args[1]), "done");
        break;
    case "list":
        listTasks(args[1]);
        break;
    default:
        console.log("Invalid command! Use add, update, delete, mark-in-progress, mark-done or list.");
}
