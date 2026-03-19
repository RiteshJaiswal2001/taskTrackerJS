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

const fs = require("fs");

const task_command = process.argv[2];

if (task_command == "add") {
  newTask(process.argv[3]);
} else if (task_command == "update") {
  updateTask(process.argv[3], process.argv[4]);
} else if (task_command == "delete") {
  deleteTask(process.argv[3]);
} else if (task_command == "mark-in-progress") {
  taskProgress(task_command, process.argv[3]);
} else if (task_command == "mark-done") {
  taskProgress(task_command, process.argv[3]);
} else {
  listTask(process.argv[3] ? process.argv[3] : "");
}
function latestDate() {
  const today = new Date();
  // Convert to IST (UTC +5:30)
  const istOffset = 5.5 * 60; // IST is +5:30 in minutes
  const localTime = new Date(today.getTime() + istOffset * 60000);
  return localTime;
}
function newTask(data) {
  fs.readFile("taskData.json", (err, jsonData) => {
    let previousdata = [];
    if (!err) {
      previousdata = JSON.parse(jsonData);
    }

    const dataToWrite = {
      id: previousdata.length,

      description: data,

      status: "todo",
      //(todo, in-progress, done)
      createdAt: latestDate(),

      updatedAt: latestDate(),
    };
    previousdata.push(dataToWrite);
    fs.writeFile("taskData.json", JSON.stringify(previousdata), function (err) {
      if (err) {
        return console.error(err);
      }

      // If no error the remaining code executes

      console.log(`Task added successfully (ID: ${dataToWrite.id})`);
    });

    console.log(previousdata);
  });
}

function updateTask(taskId, description) {
  fs.readFile("taskData.json", (err, data) => {
    if (err) {
      console.log(`Error in read File: ${err.message}`);
      return;
    }
    const arr = JSON.parse(data);

    for (let i = 0; i < arr.length; i++) {
      if (arr[i].id == taskId) {
        arr[i].description = description;
        arr[i].updatedAt = latestDate();
        console.log(arr[i]);

        fs.writeFile("taskData.json", JSON.stringify(arr), function (err) {
          if (err) {
            return console.error(err);
          }
          console.log("task updated succesfully.");
        });

        return;
      }
    }
    console.log("there is no matching id.");
  });
  // console.log(`${taskId}  ${description}`);
}

function deleteTask(taskId) {
  fs.readFile("taskData.json", (err, data) => {
    if (err) {
      console.log(`Error in read File: ${err.message}`);
      return;
    }
    const arr = JSON.parse(data);

    const deletedTaskArr = arr.filter((task) => {
      return task.id != taskId;
    });

    if (arr.length === deletedTaskArr.length) {
      console.log("There is not a task with this id.");
      return;
    }

    fs.writeFile(
      "taskData.json",
      JSON.stringify(deletedTaskArr),
      function (err) {
        if (err) {
          return console.error(err);
        }
        console.log("Task deleted Succesfully.");
      },
    );
  });
}

function taskProgress(taskStatus, taskId) {
  fs.readFile("taskData.json", (err, data) => {
    if (err) {
      console.log(`Error in read File: ${err.message}`);
      return;
    }
    const arr = JSON.parse(data);

    for (let i = 0; i < arr.length; i++) {
      if (arr[i].id == taskId) {
        arr[i].status = taskStatus;

        console.log(arr[i]);

        fs.writeFile("taskData.json", JSON.stringify(arr), function (err) {
          if (err) {
            return console.error(err);
          }
          console.log("task progress updated succesfully.");
        });

        return;
      }
    }
    console.log("there is no matching id.");
  });
}
function listTask(taskStatus) {
  fs.readFile("taskData.json", (err, data) => {
    if (err) {
      console.log(`Error in reading file:${err.message}`);
    }
    const arr = JSON.parse(data);
    if (taskStatus) {
      const filter_arr = arr.filter((task) => {
        return task.status === taskStatus;
      });

      console.log(filter_arr);

      return;
    }

    console.log(arr);
  });
}
