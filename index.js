const fs = require("fs");

const task_command = process.argv[2];

// const task_command_obj = {
//     "add": newTask(process.argv[3]),
//     "update" : updateTask(process.argv[3],process.argv[4]),
//     "delete" : deleteTask(process.argv[3]),
//     "mark-in-progress":taskProgress(process.argv[3]),
//     "mark-done":taskProgress(process.argv[3]),
//     "list" : listTask(process.argv[3] ? process.argv[3] : "")
// }

if (task_command == "add") {
  newTask(process.argv[3]);
} else if (task_command == "update") {
  updateTask(process.argv[3], process.argv[4]);
} else if (task_command == "delete") {
  deleteTask(process.argv[3]);
} else if (task_command == "mark-in-progress") {
  taskProgress(process.argv[3]);
} else if (task_command == "mark-done") {
  taskProgress(process.argv[3]);
} else {
  listTask(process.argv[3] ? process.argv[3] : "");
}

// if (task_command == "list")
// task_command_obj[task_command]

function newTask(data) {
  console.log(data);
  const today = new Date();
  // Convert to IST (UTC +5:30)
  const istOffset = 5.5 * 60; // IST is +5:30 in minutes
  const localTime = new Date(today.getTime() + istOffset * 60000);
  console.log(localTime);

  const dataToWrite = {
    id: "2",

    description: data,

    status: "todo",
    //(todo, in-progress, done)
    createdAt: localTime,

    updatedAt: localTime,
  };
  
  fs.appendFile("taskData.json", JSON.stringify(dataToWrite), function (err) {
    if (err) {
      return console.error(err);
    }

    // If no error the remaining code executes

    console.log(`Task added successfully (ID: ${dataToWrite.id})`);

    // Reading the file
    // fs.readFile("sample.txt", function (err, data) {
    //     if (err) {
    //         return console.error(err);
    //     }
    //     console.log("Data read : " + data.toString());

    // });
  });
}

function updateTask(taskId, description) {

  console.log(`${taskId}  ${description}`);
}

function deleteTask(taskId) {
  console.log(taskId);
}

function taskProgress(taskStatus) {
  console.log(`${taskStatus}  ${task_command}`);
}
function listTask(taskStatus) {
  console.log(taskStatus);
}
// # Adding a new task
// task-cli add "Buy groceries"
// # Output: Task added successfully (ID: 1)

// # Updating and deleting tasks
// task-cli update 1 "Buy groceries and cook dinner"
// task-cli delete 1

// # Marking a task as in progress or done
// task-cli mark-in-progress 1
// task-cli mark-done 1

// # Listing all tasks
// task-cli list

// # Listing tasks by status
// task-cli list done
// task-cli list todo
// task-cli list in-progress
