const assert = require("assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync, spawnSync } = require("child_process");

const cliPath = path.join(__dirname, "index.js");
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "task-cli-test-"));

function run(args) {
    return execFileSync("node", [cliPath, ...args], {
        cwd: tempDir,
        encoding: "utf8"
    }).trim();
}

function runFailure(args) {
    const result = spawnSync("node", [cliPath, ...args], {
        cwd: tempDir,
        encoding: "utf8"
    });

    assert.notStrictEqual(result.status, 0, `Expected failure for args: ${args.join(" ")}`);

    return (result.stdout || result.stderr).trim();
}

assert.strictEqual(run(["add", "first task"]), "Task added successfully (ID: 1)");
assert.strictEqual(run(["list"]), "ID: 1, Description: first task, Status: todo");
assert.strictEqual(run(["update", "1", "updated task"]), "Task updated");
assert.strictEqual(run(["mark-in-progress", "1"]), "Task marked as in-progress");
assert.strictEqual(run(["list", "in-progress"]), "ID: 1, Description: updated task, Status: in-progress");
assert.strictEqual(run(["mark-done", "1"]), "Task marked as done");
assert.strictEqual(run(["list", "done"]), "ID: 1, Description: updated task, Status: done");
assert.strictEqual(run(["delete", "1"]), "Task deleted");
assert.strictEqual(run(["list"]), "No tasks found!");

assert.strictEqual(runFailure(["add"]), "A task description is required to add.");
assert.strictEqual(runFailure(["update", "foo", "task"]), "A valid numeric task ID is required.");
assert.strictEqual(runFailure(["mark-done", "foo"]), "A valid numeric task ID is required.");

const storedTasks = JSON.parse(fs.readFileSync(path.join(tempDir, "tasks.json"), "utf8"));
assert.deepStrictEqual(storedTasks, []);

console.log("All validation checks passed.");
