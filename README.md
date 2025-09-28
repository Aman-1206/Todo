# React Todo App

A simple **React Todo App** with features like adding, editing, deleting, and marking todos as completed. Todos persist in the browser using **localStorage**.

---

## Features

- Add new todos
- Edit existing todos
- Delete todos
- Toggle completion status (checkbox)
- Todos persist across page refresh using `localStorage`
- Clean and responsive UI

---

## Tech Stack

- **React** (Functional Components + Hooks)
- **CSS** for styling
- **uuid** for generating unique IDs for todos

---

## Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd todo-app
npm install 
```
## Usage
```bash
Type your todo in the input box.

Click Save to add a new todo.

Click Edit to modify an existing todo; the text will appear in the input box. After editing, click Update to save changes.

Click Delete to remove a todo.

Check/uncheck the checkbox to mark a todo as completed.

Todos persist even after refreshing the page.
```
## Folder Structure
```
todo-app/
├─ public/
├─ src/
│  ├─ components/
│  │  └─ Navbar.js
│  ├─ App.jsx
│  ├─ App.css
│  └─ index.js
├─ package.json
└─ README.md
```
## Dependencies
- React

- uuid (npm install uuid)

## License
```
This project is licensed under the MIT License.
```
## Notes
- Make sure to install uuid before running the app:

```
npm install uuid
```


- This app uses React Hooks like useState and useEffect to manage state and persist todos in localStorage.