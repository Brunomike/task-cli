# task-cli

`task-cli` is a small Node.js command-line app for managing a local task list. It stores tasks in a `tasks.json` file in the directory where you run the command, so each folder can keep its own separate task list.

Project reference: https://roadmap.sh/projects/task-tracker

## Features

- Add a task with an auto-incrementing ID
- Update an existing task description
- Delete a task
- Mark a task as `in-progress`
- Mark a task as `done`
- List all tasks or filter by status
- Persist tasks to a local JSON file

## Project Structure

```text
task-cli/
├── index.js                  # CLI entry point and argument parsing
├── services/
│   └── taskService.js        # Task operations and business logic
├── utils/
│   └── file.js               # JSON file read/write helpers
├── test.js                   # End-to-end validation script
├── package.json
└── README.md
```

## Requirements

- Node.js 18+ recommended
- npm

## Installation

Install dependencies:

```bash
npm install
```

To make the CLI available as a local executable from this project:

```bash
npm link
```

After linking, you can run commands with:

```bash
task-cli <command>
```

You can also run it directly without linking:

```bash
node index.js <command>
```

## Usage

### Add a task

```bash
task-cli add "Buy groceries"
```

### Update a task

```bash
task-cli update 1 "Buy groceries and cook dinner"
```

### Delete a task

```bash
task-cli delete 1
```

### Mark a task as in progress

```bash
task-cli mark-in-progress 1
```

### Mark a task as done

```bash
task-cli mark-done 1
```

### List all tasks

```bash
task-cli list
```

### List tasks by status

```bash
task-cli list todo
task-cli list in-progress
task-cli list done
```

## Data Storage

- Tasks are stored in a `tasks.json` file.
- The file is created automatically the first time you run a command that needs storage.
- The file is written in the current working directory, not necessarily the project directory.

Example task object:

```json
{
  "id": 1,
  "description": "Buy groceries",
  "status": "todo",
  "createdAt": "2026-03-23T18:31:18.705Z",
  "updatedAt": "2026-03-23T18:31:18.705Z"
}
```

## Validation

Run the validation suite with:

```bash
npm test
```

This checks the main CLI flows and invalid-input handling.
