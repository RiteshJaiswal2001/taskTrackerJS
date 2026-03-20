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

const fs = require("fs/promises");

const task_command = process.argv[2];

if (task_command == "add") {
  newTask(process.argv[3]);
} else if (task_command == "update") {
  updateTask(process.argv[3], process.argv[4]);
} else if (task_command == "delete") {
  deleteTask(process.argv[3]);
} else if (task_command == "mark-in-progress" || task_command == "mark-done") {
  taskProgress(task_command.slice(5), process.argv[3]);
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
async function newTask(description) {
  try {
    const data = await fs.readFile("taskData.json", "utf-8");

    const arr = data ? JSON.parse(data) : [];

    const dataToWrite = {
      id: arr.length,

      description: description,

      status: "todo",
      //(todo, in-progress, done)
      createdAt: latestDate(),

      updatedAt: latestDate(),
    };
    arr.push(dataToWrite);
    await fs.writeFile("taskData.json", JSON.stringify(arr, null, 2));

    console.log(`Task added successfully (ID: ${dataToWrite.id})`);
  } catch (error) {
    console.log(`Error : ${error.message}`);
  }
}

async function updateTask(taskId, description) {
  if (!taskId) {
    console.log("Task id is required.");
    return;
  }
  if (!description || !description.trim()) {
    console.log("Description can`t be empty.");
    return;
  }
  const id = Number(taskId);
  try {
    const data = await fs.readFile("taskData.json", "utf-8");

    const arr = data ? JSON.parse(data) : [];

    const task = arr.find((task) => task.id == id);
    if (!task) {
      console.log("There is no task with this id.");
      return;
    }
    task.description = description;
    task.updatedAt = latestDate();
    // console.log(task);

    await fs.writeFile("taskData.json", JSON.stringify(arr, null, 2));

    console.log("task updated succesfully.");
  } catch (error) {
    console.log(`Error : ${error.message}`);
  }
}

async function deleteTask(taskId) {
  if (!taskId) {
    console.log("Task id is required.");
    return;
  }
  const id = Number(taskId);
  try {
    const data = await fs.readFile("taskData.json", "utf-8");

    const arr = data ? JSON.parse(data) : [];
    const deletedTaskArr = arr.filter((task) => {
      return task.id != id;
    });

    if (arr.length === deletedTaskArr.length) {
      console.log("There is not a task with this id.");
      return;
    }

    await fs.writeFile(
      "taskData.json",
      JSON.stringify(deletedTaskArr, null, 2),
    );

    console.log("Task deleted successfully.");
  } catch (error) {
    console.log(`Error : ${error.message}`);
    return;
  }
}

async function taskProgress(taskStatus, taskId) {
  const validateTaskStaus = ["todo", "in-progress", "done"];
  if (!taskProgress || !validateTaskStaus.includes(taskStatus)) {
    console.log("Invalid status. Use: todo | in-progress | done");
    return;
  }

  if (!taskId) {
    console.log("Task id is required.");
    return;
  }
  const id = Number(taskId);
  try {
    const data = await fs.readFile("taskData.json", "utf-8");

    const arr = data ? JSON.parse(data) : [];

    const task = arr.find((task) => task.id == id);

    if (!task) {
      console.log("There is no task with this id.");
      return;
    }

    task.status = taskStatus;

    await fs.writeFile("taskData.json", JSON.stringify(arr, null, 2));

    console.log("Task status updated succesfully.");
  } catch (error) {
    console.log(`Error : ${error.message}`);
    return;
  }
}
async function listTask(taskStatus) {
  try {
    const data = await fs.readFile("taskData.json", "utf-8");

    const arr = data ? JSON.parse(data) : [];

    const result = taskStatus
      ? arr.filter((task) => task.status === taskStatus)
      : arr;

    console.log(result);
  } catch (error) {
    console.log(`Error :${error.message}`);
  }
}
