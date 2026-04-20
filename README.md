# File Explorer

A simple file explorer built with React and Vite. The app renders a nested folder tree and lets you add files, add folders, rename items, and delete items directly from the UI.

## Features

- Expand and collapse folders
- Add new files and folders
- Rename files and folders
- Delete files and folders
- Recursive tree rendering with React components

## Tech Stack

- React 19
- Vite 7
- Tailwind CSS 4

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Project Structure

```text
src/
  App.jsx
  main.jsx
  index.css
  component/
    FileItem.jsx
```

## GitHub Setup

If this project is not a git repository yet:

```bash
git init
git add .
git commit -m "Initial commit"
```

Add GitHub as a remote without affecting any GitLab remote:

```bash
git remote add github https://github.com/<your-username>/<your-repo>.git
git push -u github main
```

If you also use GitLab later, keep it as a separate remote:

```bash
git remote add gitlab https://gitlab.com/<your-username>/<your-repo>.git
```

Check configured remotes anytime with:

```bash
git remote -v
```
