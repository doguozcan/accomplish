# Accomplish

A simple task manager. Add your tasks, check them off when they are done and see how far you have come.

# Features

- Accounts to sign up and sign in, so only you can see your tasks.
- Tasks that you can add, view, edit and delete.
- Check off tasks with one click, or uncheck them.
- Two lists that keep tasks to do apart from tasks that are done.
- Progress bar that shows how many tasks you have done.
- Confetti when you finish a task, which you can turn off.
- Light and dark mode that you can switch at any time.

# Screenshots

## Home

![Home page](docs/screenshots/home.png)

## Create Task

![Create task page](docs/screenshots/create-task.png)

## Tasks

![Tasks page](docs/screenshots/tasks.png)

## Complete Task

![Completing a task with confetti](docs/screenshots/complete-task.png)

# Installation

## Clone the repository

```bash
git clone https://github.com/doguozcan/accomplish.git
```

## Navigate to the project directory

```bash
cd accomplish
```

## Install the dependencies

```bash
npm install
```

## Create the environment file

```bash
cp .env.example .env
```

## Generate the application key

```bash
node ace generate:key
```

## Run the database migrations

```bash
node ace migration:run
```

## Start the development server

```bash
npm run dev
```
