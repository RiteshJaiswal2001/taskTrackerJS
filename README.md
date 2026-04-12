# 📝 Task CLI (Node.js)

A simple **Command Line Interface (CLI)** application built using Node.js to manage tasks.
You can **add, update, delete, mark progress, and list tasks** easily using terminal commands.

---

## 🚀 Features

* Add new tasks
* Update existing tasks
* Delete tasks
* Mark tasks as:

  * `todo`
  * `in-progress`
  * `done`
* List all tasks
* Filter tasks by status
* Stores data in a local JSON file (`taskData.json`)

---

## 📦 Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd <your-project-folder>
```

2. Make sure Node.js is installed:

```bash
node -v
```

---

## ▶️ Usage

Run commands using:

```bash
node index.js <command> [arguments]
```

---

## 🧾 Commands

### ➕ Add a new task

```bash
node index.js add "Buy groceries"
```

**Output:**

```
Task added successfully (ID: 1)
```

---

### ✏️ Update a task

```bash
node index.js update 1 "Buy groceries and cook dinner"
```

---

### ❌ Delete a task

```bash
node index.js delete 1
```

---

### 🔄 Mark task as in-progress

```bash
node index.js mark-in-progress 1
```

---

### ✅ Mark task as done

```bash
node index.js mark-done 1
```

---

### 📋 List all tasks

```bash
node index.js list
```

---

### 🔍 List tasks by status

```bash
node index.js list done
node index.js list todo
node index.js list in-progress
```

---

## 🗂️ Data Storage

All tasks are stored in a file:

```
taskData.json
```

### Example structure:

```json
[
  {
    "id": 1,
    "description": "Buy groceries",
    "status": "todo",
    "createdAt": "2026-03-19T10:00:00.000Z",
    "updatedAt": "2026-03-19T10:00:00.000Z"
  }
]
```

---

## ⚙️ Tech Stack

* Node.js
* File System Module (`fs`)

---

## ⚠️ Notes

* Ensure `taskData.json` exists (or it will be created automatically).
* IDs are unique per task.
* Status values:

  * `todo`
  * `in-progress`
  * `done`

---

## Project Link
https://roadmap.sh/projects/task-tracker


## 📄 License

This project is open-source and available under the MIT License.
