# Task List Manager – C346 CA1

A simple React Native mobile app that helps users keep track of their tasks. Each task has a description and a status (**Completed** or **Not Completed**), and the app can show an overall summary of how many tasks are done.

## Features

- **Task list grouped by status** – Tasks are displayed in a `SectionList` with two colour-coded sections: *Not Completed* (orange) and *Completed* (green).
- **Add tasks** – Enter a task description and pick its status from a dropdown.
- **Edit tasks** – Tap any task to change its description or status. Changing the status automatically moves the task to the correct section.
- **Delete tasks** – Remove a task from the Edit screen.
- **Overall Status summary** – One button shows the number of completed and incomplete tasks, and the percentage of tasks completed.
- **Styled UI** – Built with `StyleSheet` and Flexbox: rounded list items, coloured section headers and side-by-side buttons.

### Additional Features
- **Input validation** – An alert appears if the user tries to save an empty task (or one with only spaces). Extra spaces are trimmed before saving.
- **Delete confirmation** – A Yes/No alert asks the user to confirm before a task is deleted.

## Screenshots

Home screen:

<img alt="Home.png" src="Screenshot/Home.png" width="150"/>

Add screen:

<img alt="Add.png" src="Screenshot/Add.png" width="150"/>

Edit screen:

<img alt="Edit.png" src="Screenshot/Edit.png" width="150"/> |



Overall Status:

<img alt="Status.png" src="Screenshot/Status.png" width="150"/> | 

Delete Confirmation:

<img alt="Delete.png" src="Screenshot/Delete.png" width="150"/> | 

Input Validation:

<img alt="Input.png" src="Screenshot/Input.png" width="150"/> |



## Project Structure
| File | Purpose |
|---|---|
| `App.js` | Entry point; loads the navigation |
| `Navigation.js` | Stack navigator with the Home, Add and Edit screens |
| `Data.js` | Task data, split into Not Completed and Completed sections |
| `Home.js` | Main screen with the SectionList, Add Task and Overall Status buttons |
| `Add.js` | Screen for adding a new task |
| `Edit.js` | Screen for editing or deleting a task |