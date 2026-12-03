# StudyFlow — University Study Planner

StudyFlow is a simple, responsive study planner for university students. It helps students organize coursework, keep track of deadlines, and see their task completion progress.

## Features

- Add tasks with a title, course, due date, and priority.
- Edit, complete, and delete tasks.
- Save tasks in browser `localStorage` so they remain after refresh.
- View upcoming deadlines and dashboard task counts.
- Track completed tasks with a progress bar.
- Get motivational quotes from DummyJSON, with loading, empty, error, and retry states.
- Use the planner on desktop and mobile.

## Technologies

- Semantic HTML5
- CSS3 (Flexbox, Grid, and media queries)
- Vanilla ES6+ JavaScript
- Browser `localStorage`
- DummyJSON Quotes API

## API

StudyFlow retrieves a random motivational quote from:

`https://dummyjson.com/quotes/random`

The application requests the API with `fetch()` and displays the returned quote and author. No API key is required. An internet connection is needed for quote retrieval; task management works locally in the browser.

## Setup

1. Download or clone the project repository.
2. Open `index.html` in a modern web browser.
3. If browser restrictions prevent local API requests, run the files using a local web server.

No package installation or build step is required.

## Project files

```text
StudyFlow/
├── index.html
├── styles.css
├── app.js
├── .vscode/
│   └── launch.json
├── README.md
└── AGENTS.md
```

## Team

Course: PED 379 — Web Programming  
Section: 03-p

| Student name | Student ID | Role / contributions |
|---|---|---|
| Nazymkhan Moldir (Moldir) | 240116020 | HTML structure and frontend |
| Abdrakhman Aruzhan (Aruzhan) | 240116010 | JavaScript, form validation, and testing |
| Askarbek Yeldos (Yeldos) | 240116059 | CSS, responsive design, and documentation |

GitHub repository: [StudyFlow on GitHub](https://github.com/molya-naz/StudyFlow)

Live application: [Live application link, if available]

## UI/UX Design Reference

[Final Canva design](https://canva.link/vnmyk1vpk8fc48h)

## AI assistance disclosure

AI assistance was used during the project to plan the StudyFlow scope and page structure; create and refine the semantic HTML and responsive CSS; implement task management, localStorage persistence, dashboard updates, form validation, and the DummyJSON Quotes API integration; review the application against the midterm requirements; test behavior in a browser; and draft the project documentation. The AI assistant contributed code and review suggestions, but did not make decisions about student identities or individual team contributions. Team members must verify the submitted work, understand the full codebase, accurately document their own contributions, and update this disclosure if they use additional AI assistance.

## Final submission checklist

- [ ] Add the live application link when the app is deployed.
- [ ] Confirm individual contributions are reflected accurately in the GitHub commit history.
- [ ] Confirm the instructor approves the selected REST API.
- [ ] Submit the same final project version to GitHub and as a Moodle ZIP.
- [ ] Ensure all team members can explain the complete project for the presentation and oral defense.
