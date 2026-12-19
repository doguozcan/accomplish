# Accomplish

A straightforward task management application built with the [VISA stack](https://github.com/doguozcan/visa).

# Tech Stack

<table>
  <tr>
    <td>Backend</td>
    <td><a href="https://adonisjs.com">Adonis</a>. A backend-first, batteries-included, type-safe framework for building robust server-side applications.</td>
  </tr>

  <tr>
    <td>Frontend</td>
    <td><a href="https://vuejs.org">Vue</a>. An approachable, performant, and versatile framework for building reactive user interfaces.</td>
  </tr>

  <tr>
    <td>Bridge</td>
    <td><a href="https://inertiajs.com">Inertia</a>. A seamless bridge between Adonis and Vue, enabling SPA experiences with server-side routing.</td>
  </tr>

  <tr>
    <td>Components</td>
    <td><a href="https://shadcn-vue.com">Shadcn</a>. A collection of beautifully designed, accessible, and customizable UI components.</td>
  </tr>
</table>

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
