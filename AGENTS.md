# StudyFlow Project Instructions

## Team and course

- Course: PED 379 — Web Programming
- Section: 03-p
- Nazymkhan Moldir — Student ID 240116020
- Abdrakhman Aruzhan — Student ID 240116010
- Askarbek Yeldos — Student ID 240116059

## Project structure

- `index.html` — semantic page structure and labeled task form.
- `styles.css` — all visual styles and responsive layouts.
- `app.js` — task behavior, validation, `localStorage`, dashboard updates, and quote API integration.
- `.vscode/launch.json` — VS Code Chrome launch and attach configurations.
- `AGENTS.md` — project-specific instructions and technical requirements for AI assistance.
- `README.md` — project overview, setup, team information, and AI-use disclosure.

## Coding rules

- Keep the code beginner-friendly, clearly organized, and consistent with existing patterns.
- Use semantic HTML elements and meaningful, descriptive names.
- Connect every form control to a visible `<label>` using matching `for` and `id` attributes.
- Use event listeners; do not add inline JavaScript event attributes.
- Keep all styles in the external `styles.css` file.
- Use Flexbox or CSS Grid and media queries for responsive layouts.
- Build dynamic UI with DOM methods. Use `textContent` for user-provided or API-provided text.
- Keep task data in browser `localStorage`; report storage errors visibly and in the console.
- Handle API requests with `fetch()`, `async`/`await`, JSON parsing, and `try`/`catch`. Keep loading, success, empty, and error states visible.
- Do not commit API keys, credentials, or other secrets.
- Add comments only when they clarify non-obvious behavior.
- Preserve existing functionality and avoid unrelated features or dependencies.

## Technical requirements

- Use standard HTML5, CSS3, and vanilla ES6+ JavaScript only.
- Do not add Bootstrap, Tailwind, jQuery, React, or other frameworks unless the instructor explicitly approves them.
- Do not add inline CSS or inline JavaScript.
- Keep the application free of syntax errors and unhandled console errors.
- Test Add Task and Edit Task validation, including required title and course fields and valid due dates, as well as task actions, `localStorage`, dashboard updates, responsive layouts, and quote API states after relevant changes.

## Before submission

- Keep team details consistent with the README and source-file headers; add the live-site link once the application is deployed.
- Ensure all team members review and understand the full submitted code.
- Keep Git commits incremental and meaningful, with contributions attributable to each group member.
- Include the required project files and the same project version in the GitHub repository and Moodle ZIP.
