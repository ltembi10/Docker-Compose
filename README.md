# Recipe Sharing Application

A full-stack web application for viewing, creating, searching, and sharing recipes. The application uses React for the frontend and Node.js with Express for the backend. It also uses Docker, GitHub Actions, and Google Cloud Run as part of the development and deployment process.

**Live Application:** https://recipe-frontend-856415311400.us-central1.run.app

**GitHub Repository:** https://github.com/ltembi10/Docker-Compose

**Jira Project:** https://bmcu.atlassian.net/jira/software/projects/RSA/boards/2/backlog?selectedIssue=RSA-5

**Confluence:** https://bmcu.atlassian.net/wiki/x/EYAH

This project was developed for a software development course. It provided an opportunity to practice full-stack development, Git workflows, AI-assisted development, Docker, automated testing, CI/CD, cloud deployment, and Agile project management.

---

## 1. Project Overview

The Recipe Sharing Application provides users with a simple way to create, view, and search for recipes.

The main goal was to build an application where people can share recipes and find meal ideas by searching for recipe names or ingredients.

**Target users:**
- Home cooks looking for meal ideas.
- Students and busy people who want simple recipes.
- People who want to share their own recipes.

## 2. Features

### Completed Features

- View recipes in an organized card layout.
- Create recipes using a name, ingredients, cooking time, and instructions.
- Search recipes by name or ingredient.
- Case-insensitive recipe searching.
- Form validation when submitting recipes.
- Loading state while recipes are being retrieved.
- Backend API for managing recipe information.
- Docker configuration for the frontend and backend.
- GitHub Actions workflow for automated testing and deployment.
- Frontend deployment to Google Cloud Run.

### Future Improvements

- AI-powered recipe recommendations based on available ingredients.
- Editing and deleting recipes through the user interface.
- User accounts and personal profiles.
- Favorites and recipe ratings.
- Additional frontend component tests.

## 3. Technology Stack

| Area | Technology |
|---|---|
| Frontend | React, Vite, JavaScript, HTML, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Containers | Docker, Docker Compose, Nginx |
| CI/CD | GitHub Actions |
| Cloud | Google Cloud Run |
| Testing | Jest, Supertest, Vitest |
| Version Control | Git and GitHub |
| Project Management | Jira and Confluence |
| Development Tools | Visual Studio Code, ChatGPT, Claude AI |

## 4. Project Structure

The project is organized into separate frontend and backend folders.

```text
Docker-Compose/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── backend/
│   ├── test/
│   │   └── api.test.js
│   ├── database.js
│   ├── server.js
│   ├── Dockerfile
│   └── .dockerignore
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── recipeSearch.js
│   │   └── recipeSearch.test.js
│   ├── App.test.jsx
│   ├── Dockerfile
│   └── .dockerignore
├── docker-compose.yml
├── cloudbuild-backend.yaml
├── cloudbuild-frontend.yaml
└── README.md
```

## 5. Running the Application Locally

### Using Docker

Docker Compose can be used to run the frontend and backend together.

**Requirements:**
- Docker Desktop installed and running.
- Git installed.

Clone the repository:

```bash
git clone https://github.com/ltembi10/Docker-Compose.git
```

Open the project folder:

```bash
cd Docker-Compose
```

Build and start the application:

```bash
docker compose up --build
```

The frontend and backend will run using the ports configured in `docker-compose.yml`.

To stop the application, press `Ctrl + C` and run:

```bash
docker compose down
```

### Running Without Docker

**Requirements:**
- Node.js
- npm

First, start the backend:

```bash
cd backend
npm install
npm start
```

Then open a second terminal and start the frontend:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend address displayed in the terminal.

The frontend uses the `VITE_API_URL` environment variable to communicate with the backend. If no value is provided, the application uses its configured local default.

## 6. API Endpoints

The backend provides REST API endpoints for working with recipes.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/recipes` | Retrieve all recipes |
| GET | `/api/recipes/:id` | Retrieve one recipe |
| POST | `/api/recipes` | Create a new recipe |
| DELETE | `/api/recipes/:id` | Delete a recipe |
| GET | `/api/health` | Check API health |

The API allows the frontend to communicate with the backend and retrieve or submit recipe information.

## 7. Testing

Testing was included as part of the project to check application functionality.

### Backend Testing

Jest and Supertest were used to create backend API tests.

The tests cover areas such as:
- Retrieving recipes.
- Creating recipes.
- Validating recipe information.
- Retrieving recipes by ID.
- Handling missing recipes.
- Deleting recipes.
- Checking the health endpoint.

**Testing limitation:** The backend test suite encountered a MongoDB connection issue when running through Jest. Although the tests were created, I was unable to resolve the connection issue and fully verify that the complete backend test suite passed before submission.

### Frontend Testing

Vitest was used for frontend unit testing.

The project includes:
- Six unit tests for the recipe search function.
- Utility-function tests for recipe validation and cooking time formatting.

Component-level tests for the main React application were not completed.

### Testing Commands

Backend:

```bash
cd backend
npm test
```

Frontend:

```bash
cd frontend
npm test
```

## 8. Docker and Containerization

Docker was used to package the frontend and backend into separate containers.

**Backend Dockerfile:**
- Uses a Node.js base image.
- Installs project dependencies.
- Runs the Express application.

**Frontend Dockerfile:**
- Uses a multi-stage build.
- Builds the React application with Vite.
- Uses Nginx to serve the production frontend files.

**Docker Compose:**

Docker Compose was configured to run the frontend and backend services together.

The project also includes `.dockerignore` files to prevent unnecessary files from being included in the Docker images.

## 9. CI/CD Pipeline

A GitHub Actions workflow was created in:

`.github/workflows/deploy.yml`

The workflow is designed to automate parts of the testing, building, and deployment process.

The pipeline includes:

1. Checking out the GitHub repository.
2. Setting up the Node.js environment.
3. Installing project dependencies.
4. Running the configured frontend and backend tests.
5. Building and deploying application services to Google Cloud Run when the required conditions are met.

The deployment workflow uses GitHub repository secrets for Google Cloud authentication and configuration.

The backend testing issue described in the Testing section means the complete automated test and deployment process was not fully verified in the final project state.

## 10. Google Cloud Deployment

Google Cloud Run was used to host the application.

The project includes separate deployment configurations for the frontend and backend.

The frontend is deployed and accessible online:

**Live Frontend:**

https://recipe-frontend-856415311400.us-central1.run.app

The project also includes Cloud Build configuration files:

- `cloudbuild-backend.yaml`
- `cloudbuild-frontend.yaml`

These files support the cloud build and deployment configuration.

## 11. Git and GitHub Workflow

Git and GitHub were used to manage the source code and track development changes.

The development process included:
- Creating feature branches for different improvements.
- Making commits with descriptive messages.
- Using pull requests to review changes.
- Merging completed work into the main branch.
- Using GitHub Actions to automate parts of the development workflow.

Examples of development branches included:

- `fix/ci-pipeline`
- `chore/dockerfile-improvements`
- `feature/recipe-search`
- `fix/backend-test-import-path`
- `docs/readme-update`

## 12. AI-Assisted Development

AI tools were used during development to help with planning, understanding errors, reviewing code, and improving the application.

Examples of how AI supported the project included:

| Area | How AI Helped |
|---|---|
| CI/CD | Helped identify workflow problems and improve the deployment process. |
| Docker | Provided guidance on Dockerfiles and container configuration. |
| Backend Testing | Helped interpret Jest errors and investigate incorrect file paths. |
| Frontend Development | Assisted with the recipe search feature and unit tests. |
| Git Workflow | Provided guidance on branches, commits, and pull requests. |
| Documentation | Helped organize and improve the README and project documentation. |

AI suggestions were reviewed and adjusted during development. Changes were checked against the actual project files and application behavior.

**Reflection:**

AI tools made it easier to understand unfamiliar technologies and work through development problems. However, not every suggestion worked immediately. I still needed to check file paths, review error messages, make changes, and test the application myself.

## 13. Challenges and Lessons Learned

Several challenges came up during the development process.

| Challenge | Lesson Learned |
|---|---|
| Dependency and lock-file problems | Keep `package.json` and `package-lock.json` synchronized. |
| Incorrect configuration file names | Check file names and locations carefully. |
| CI/CD workflow problems | Separate testing and deployment steps and check when each should run. |
| Docker configuration | Keep Dockerfiles and `.dockerignore` files in the correct folders. |
| Backend testing issues | Read error messages carefully and investigate database connection problems. |
| Git workflow | Use feature branches and descriptive commits to organize changes. |

The project helped improve my understanding of full-stack development, debugging, containerization, automated workflows, and cloud deployment.

## 14. Project Status and Future Improvements

**Current Status:** The main application features have been developed, and the frontend is deployed and accessible through Google Cloud Run.

### Completed

- React frontend.
- Node.js and Express backend.
- Recipe creation and viewing.
- Recipe search by name and ingredient.
- Backend API endpoints.
- Dockerfiles and Docker Compose configuration.
- GitHub Actions workflow.
- Frontend deployment to Google Cloud Run.
- Project documentation in Confluence.
- Project planning and task tracking in Jira.

### Future Improvements

- Complete and verify the backend automated test suite.
- Add AI-powered recipe recommendations.
- Add recipe editing and deletion through the frontend.
- Improve database persistence and deployment configuration.
- Add user accounts and favorites.
- Expand frontend component testing.
- Improve the mobile user experience.

## 15. Project Planning and Documentation

Jira and Confluence were used to organize and document the project.

**Jira**

Jira was used to create and track project tasks, organize development work, and monitor completion.

https://bmcu.atlassian.net/jira/software/projects/RSA/boards/2/backlog?selectedIssue=RSA-5

**Confluence**

Confluence was used to document the project overview, technical decisions, development progress, challenges, and AI usage.

https://bmcu.atlassian.net/wiki/x/EYAH

---

## Conclusion

The Recipe Sharing Application provided practical experience in building a full-stack web application and using modern software development tools.

Through this project, I gained experience with React, Node.js, Express, Docker, GitHub Actions, Git, Jira, Confluence, and Google Cloud Run. I also learned how to troubleshoot development problems, work with automated workflows, and use AI tools as support during software development.
