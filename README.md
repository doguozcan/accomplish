# Accomplish

A straightforward task management application built with the [VISA stack](https://github.com/doguozcan/visa).

# Screenshots

## Home

![Home page](docs/screenshots/home.png)

## Sign Up

![Sign up page](docs/screenshots/sign-up.png)

## Tasks

![Tasks page](docs/screenshots/tasks.png)

## Completed Tasks

![Completed tasks page](docs/screenshots/completed-tasks.png)

## New Task

![New task page](docs/screenshots/create-task.png)

## Edit Task

![Edit task page](docs/screenshots/edit-task.png)

## Complete Task

![Complete task page with a success toast](docs/screenshots/complete-task.png)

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

## Run the migrations

```bash
node ace migration:run
```

## Execute seeders

```bash
node ace db:seed
```

## Start the development server

```bash
npm run dev
```

Sign in with the test user `johndoe@example.com` and the password `password`, or sign up to create a brand new account.
