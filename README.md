# Task Manager

It is a way to manage your task more efficiently.

## Features

- Create new tasks
- Mark tasks as completed
- Know the number of pending, total and completed tasks
- View each task in details

## Tech Stack

**Frontend:** HTML, CSS, TS(compiled to JS )

**State & Persistence:** Local Storage

**Build Tool**: TSC (TypeScript Compiler)

**Deployment**: GitHub Pages / Netlify

## TypeScript Features Used

- **Enums:**Gave priorities to tasks as (`Low`,`Medium`,`High`)
- **ES Modules:** Organized the codes to modules using `import` and `export` statements.

## Project Structure

```text
Week4-project/
├──css/
│   ├──base.css
│   ├──components.css
│   ├──layout.css
│   ├──main.css
│   └──pages.css
├──dist/
├──images/
├──src/
│   ├──components/
│   │    ├──taskDetail.ts
│   │    ├──taskForm.ts
│   │    └──taskList.ts
│   ├──pages/
│   │    ├──detailPage.ts
│   │    └──homePage.ts
│   ├──utils/
│   │    └──dom.ts
│   ├──main.ts
│   ├──router.test.ts
│   ├──router.ts
│   ├──storageMiddleware.ts
│   ├──store.test.ts
│   └──store.ts
├──.gitignore                      
├──ARCHITECTURE.md
├──eslint.config.ts
├──index.html
├──jest.config.js
├──package-lock.json
├──package.json
├──README.md
└──tsconfig.json
```

## How to Run

1. **Clone the repository:**

```bash
git clone <your-repository-url>
cd task-manager
cd Week4-project
```

2. **Install deelopement dependencies:**

```bash
npm install
```

3. **Complie the source and launch:**
   **Using standard TypeScript compilation:**

```bash
tsc
```

_Then open 'index.html' directly in your browser ir run it via a local love server extension._

## How to Type-Check

Run the TypeScript compiler in no-emit mode to isntantly check the entire project for type violations without generating any JavaScript files:

```bash
tsc --noEmit
```

## How to Test

Run the automated test suite to verify task creation, deletion and storage logic:

```bash
npm test
```

## Demo

[Click here to see the working demo.](https://github.com/user-attachments/assets/fcf76b4a-43a8-4af9-90d2-2e71ddf2f92f)
