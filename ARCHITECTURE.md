# Architecture Overview

This codebase implements a browser based task management application designed for workflow tracking. Built as a selt-contained frontend application allowing the user to prioritize the tasks and tagging directly in the user's browser, utilizing Web Storage API`(local storage)` for data persistence.

## 1. Project structure

```text
Week4-project/                      # Project root folder.
├──css/                             # Folder with all the styles.
│   ├──base.css                     # Global resets, CSS variables, and HTML typography baselines.
│   ├──components.css               # Styles for UI components.
│   ├──layout.css                   # High level structure layout rules for containers and grids.
│   ├──main.css                     # Style entry point that aggregates and applies all CSS layers.
│   └──pages.css                    # Styles scoped strictly to specific layout views.
├──dist/                            # Production build folder containing compiled files.
├──images/                          # Graphics such as icons.
├──src/                             # TypeScript appliction source code.
│   ├──components/                  # Modular, isolated and reusable UI building blocks.
│   │    ├──taskDetail.ts           # Single task details.
│   │    ├──taskForm.ts             # Form handler for creating each task.
│   │    └──taskList.ts             # List view of all the tasks.
│   ├──pages/                       # Main orchestrator views that house the structural components.
│   │    ├──detailPage.ts           # Page component representing the details view.
│   │    └──homePage.ts             # Dashboard page layout aggregating forms,lists and filters.
│   ├──utils/                       # Folder for utilities.
│   │    └──dom.ts                  # Having reusable elements from the doc.
│   ├──main.ts                      # Application entry point initializing the global state and router.
│   ├──router.test.ts               # Tests validating router matching and history changes.
│   ├──router.ts                    # Client side router handling view navigation without page reloads.
│   ├──storageMiddleware.ts         # Synchronizes state change automatically.
│   ├──store.test.ts                # Tests verifying state mutations, actions and store behavior.
│   └──store.ts                     # Centralized state management.
├──.gitignore                       # Specifies intentionally untracked files to ignore.
├──ARCHITECTURE.md                  # Structural blueprints and system design.
├──eslint.config.ts                 # Static code quality rules, standards and linter parameters.
├──index.html                       # The single shell HTML file where the SPA mounts.
├──jest.config.js                   # Test runner environment configurations for TypeScript testing.
├──package-lock.json                # Locked snapshot of exact external dependency versions.
├──package.json                     # Manifest declaring project metadata, run scripts and npm dependencies.
├──README.md                        # Setup instructions, quickstart steps and general repo summary.
└──tsconfig.json                    # Compiler parameters enforcing code strictness rules for TypeScript.
```

## 2. High-level System Diagram

```

                +--------------------------------+

                |        Browser Environment     |
                |                                |
[ User ]  <==========> [ UI Components ] <==========>[ Central Store ]
  (Interacts            (Pages and forms)   (State       (store.ts)
    with UI)                                changes)         |
                                                             | (Tirggers
                                                             |  Updates)
                                                             |
                                                             v
                                                    [ Storage Middleware ]
                                                    (storageMiddleware.ts)
                                                             |
                                                             |(Persists
                                                             |  State)
                                                             |
                                                             v
                                                    [ LocalStorage API ]
                                                      (Browser Storage)
```

## 3. Core Components

### 3.1. Client-Side SPA Frontend

- **Name:** Task Manager Web Application
- **Description:** A standalone browser application that handles page navigation, form validation , state management and UI rendering.
- **Technologies:** HTML5, CSS# and TypeScript (Compiled down to standard browser ready JavaScript)
- **Deployment:** Github Pages.

## 3.2 App State Store (`store.js`)

- **Name**: App state store
- **Description:** The central brain of the application. It saves your current page aroute and your list of tasks. It manages adding, completing and deleting tasks cleanly in one place.
- **Technologies:** TypeScript shapes and list options.

## 4.Data Stores

### 4.1 Browser Storage

- **Name:** Browser LocalStorage
- **Type:** LocalStorage
- **Purpose:** Saves your task list inside the browser so your data is not lost when you refresh or close the page.
- **Key schemas/collections:** Saved under the key name `'my_tasks'`

## 5. Deployment & Infrastructure

- **Deployment:** Github Pages

## 6. Developement & Testing Environment

- **Testing Frameworks:** Jest and Babel.
- **Code Quality Tools:** ESLint and TypeScript code checks.

## 7. Future Considerations? Roadmap

- Connect to a backend database to save tasks securely online.
- Add user accounts and a secure login screen.

## 8. Project Identification

- **Project Name:** Task Manager
- **Repository URL:** <[Github Repository Link](https://github.com/fathimafadwah/Week4-project)>
- **Primary Contact/ Team:** Fathima Fadwah
- **Date of last Update:** 2026-08-04
