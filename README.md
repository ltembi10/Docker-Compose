# Recipe Sharing App

A full-stack web application for viewing, creating, searching, and sharing recipes. It is built with React and Node.js, containerized with Docker, tested automatically, and deployed to Google Cloud Run through a GitHub Actions pipeline.

**Live application:** https://recipe-frontend-856415311400.us-central1.run.app
**Repository:** https://github.com/ltembi10/Docker-Compose
**Jira project:** https://bmcu.atlassian.net/jira/software/projects/RSA/boards/2/backlog?selectedIssue=RSA-5
**Confluence space:** https://bmcu.atlassian.net/wiki/x/EYAH

> This project was built for a software development course. The goal was to practice modern development workflows: Git branching and pull requests, AI-assisted development, Docker, CI/CD, cloud deployment, and Agile planning with Jira and Confluence.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Tech Stack](#tech-stack)
4. [Project Structure](#project-structure)
5. [Running the Application Locally](#running-the-application-locally)
6. [API Endpoints](#api-endpoints)
7. [Testing](#testing)
8. [Docker](#docker)
9. [CI/CD Pipeline](#cicd-pipeline)
10. [Google Cloud Deployment](#google-cloud-deployment)
11. [Git Workflow](#git-workflow)
12. [AI Usage](#ai-usage)
13. [Challenges and Lessons Learned](#challenges-and-lessons-learned)
14. [Project Status and Roadmap](#project-status-and-roadmap)
15. [Planning and Documentation](#planning-and-documentation)

---

## Project Overview

Home cooks often struggle to find recipes that fit what they want to cook or the ingredients they already have. The Recipe Sharing App gives users a simple place to publish recipes and find them again, with search by recipe name or ingredient.

**Target users**
- Home cooks and beginners looking for meal ideas
- Students and busy people cooking on a budget
- Anyone who wants an easy way to share their own recipes

## Features

**Working now (MVP)**
- View all recipes in an organized card layout
- Create a recipe with a name, cook time, ingredients, and instructions
- Search recipes by name or ingredient (not case sensitive)
- Form validation on recipe submissions
- Loading state while recipes are fetched
- Recipes persist after refreshing the page [confirm how, see Data Storage below]
- Automated backend and frontend tests
- Automated build and deployment through GitHub Actions

**Planned**
- AI-powered recipe recommendations based on the ingredients a user has
- Recipe editing and deleting from the interface
- User accounts, favorites, and ratings

### Data Storage

[Pick the one that is true and delete the other.]

- *Option A:* Recipes are stored in a JSON file in the backend container (`/app/data`). Locally this survives restarts when a Docker volume is mounted. On Cloud Run the filesystem is temporary, so recipes can reset when the service restarts or scales to zero.

## Tech Stack

| Area | Technology |
|---|---|
| Frontend | React, Vite, JavaScript, HTML, CSS |
| Backend | Node.js, Express.js, REST API |
| Containers | Docker, Docker Compose, Nginx (serves the built frontend) |
| CI/CD | GitHub Actions |
| Cloud | Google Cloud Run, Google Container Registry |
| Testing | Jest and Supertest (backend), Vitest (frontend) |
| Tools | Git and GitHub, Visual Studio Code, Jira, Confluence |
| AI tools | [List the tools you actually used, e.g. ChatGPT, Claude, GitHub Copilot] |

## Project Structure

```
Docker-Compose/
├── .github/workflows/
│   └── deploy.yml              # CI/CD pipeline
├── backend/
│   ├── api.test.js             # Backend API tests (Jest + Supertest)
│   ├── database.js
│   ├── server.js               # Express API
│   ├── Dockerfile
│   └── .dockerignore
├── frontend/
│   ├── src/
│   │   ├── App.jsx             # Main React component
│   │   ├── App.css
│   │   ├── recipeSearch.js     # Search filter logic
│   │   └── recipeSearch.test.js
│   ├── App.test.jsx            # Frontend utility tests (Vitest)
│   ├── Dockerfile
│   └── .dockerignore
├── docker-compose.yml
├── cloudbuild-backend.yaml
├── cloudbuild-frontend.yaml
└── README.md
```

## Running the Application Locally

### With Docker (recommended)

**Requirements:** Docker Desktop, running.

```bash
git clone https://github.com/ltembi10/Docker-Compose.git
cd Docker-Compose
docker compose up --build
```

Then open:
- Frontend: `http://localhost:[FRONTEND_PORT from docker-compose.yml]`
- Backend API: `http://localhost:[BACKEND_PORT]/api/recipes`

Stop everything with `Ctrl + C`, then `docker compose down`.

### Without Docker

**Requirements:** Node.js 20 (18 or newer also works) and npm.

1. Start the backend:
   ```bash
   cd backend
   npm install
   npm start
   ```
   The API runs on `http://localhost:[BACKEND_PORT]`.

2. In a new terminal, start the frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Open the address shown in the terminal.

3. Check that it works: add a recipe with the form, refresh the page, try the search box, and visit `/api/recipes` on the backend to see the stored data.

The frontend reads the backend address from the `VITE_API_URL` environment variable. If it isn't set, it uses `http://localhost:5000`. In Docker, this value is passed at build time as a build argument.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/recipes` | Get all recipes |
| GET | `/api/recipes/:id` | Get one recipe |
| POST | `/api/recipes` | Create a recipe |
| DELETE | `/api/recipes/:id` | Delete a recipe |
| GET | `/api/health` | Health check |

**Example recipe**
```json
{
  "name": "Pasta",
  "ingredients": "Pasta\nGround beef\nTomato sauce",
  "instructions": "Cook the pasta, prepare the sauce, and combine.",
  "cookTime": "25 minutes"
}
```
> Check this example against what your API really accepts, especially the format of `ingredients` and `cookTime`.

## Testing

**Backend (Jest + Supertest)**
`backend/api.test.js` tests the API: retrieving recipes, creating recipes, validating input, retrieving by ID, handling a missing recipe, deleting recipes, and the health endpoint.

**Frontend (Vitest)**
- `frontend/src/recipeSearch.test.js` has 6 unit tests for the search filter, which is the real function used by the app.
- `frontend/App.test.jsx` contains utility-function tests (recipe validation and cooking time formatting). These test helper logic inside the test file, not the React component itself.

Component-level tests for `App.jsx` are not written yet and are on the roadmap.

**Running the tests**
```bash
cd backend && npm test
cd frontend && npm test
```

The CI pipeline runs both on every push and pull request. During development, a test was deliberately changed to fail, and the pipeline correctly stopped. Restoring the test made it pass again.

## Docker

- `backend/Dockerfile`: Node 20 Alpine image. Installs production dependencies with `npm ci`, runs as the non-root `node` user, and exposes port 5000.
- `frontend/Dockerfile`: two stages. Stage one builds the Vite app with Node 20 and takes the backend URL as the `VITE_API_URL` build argument. Stage two copies the built files into an Nginx image and serves them on port 80.
- `.dockerignore` files in both folders keep `node_modules`, `.env`, and `.git` out of the images.
- `docker-compose.yml` runs both services together.

## CI/CD Pipeline

Defined in `.github/workflows/deploy.yml`, with two jobs:

1. **test** (runs on every push and pull request to `main`): checks out the code, sets up Node.js 20, installs dependencies with `npm ci`, and runs the backend and frontend tests.
2. **deploy** (runs only after tests pass, and only on a push to `main`, never on a pull request): authenticates to Google Cloud, builds and pushes the backend image, deploys it to Cloud Run, reads the backend URL, builds the frontend image with that URL, and deploys it to Cloud Run.

**Required GitHub secrets** (names only): `GCP_SA_KEY`, `GCP_PROJECT_ID`, `GCP_REGION`.

## Google Cloud Deployment

Two Cloud Run services:
- `recipe-backend`: the API, on port 5000
- `recipe-frontend`: the React app served by Nginx, on port 80

Deployment can run through the GitHub Actions pipeline above, or manually with the Cloud Build files `cloudbuild-backend.yaml` and `cloudbuild-frontend.yaml`. A billing alert is set on the project to avoid unexpected charges.

**Live application:** https://recipe-frontend-856415311400.us-central1.run.app

## Git Workflow

New work is done on feature branches and merged into `main` through pull requests, each with a descriptive commit message and a short description of what changed, why, and how it was tested.

| Branch | Purpose |
|---|---|
| `fix/ci-pipeline` | Fixed the workflow so it deploys only on pushes to `main`, corrected the Vite config filename, and synced the lock files |
| `chore/dockerfile-improvements` | Updated Dockerfiles to Node 20, switched to `npm ci`, and added `.dockerignore` files |
| `feature/recipe-search` | Added the recipe search box and unit tests |
| `fix/backend-test-import-path` | Fixed the backend test importing `server.js` from the wrong path |
| `docs/readme-update` | Rewrote this README |

> Only list branches that were really merged, and check the names against your repository's Pull requests tab.

## AI Usage

AI tools were used throughout development for planning, learning, debugging, and reviewing code. Suggestions were always read, tested, and adjusted before being used.

**Tools used:** Claude AI

**Specific examples** | Task | How AI helped | What I checked or changed myself |
|---|---|---|
| Fixing the Cloud Build files | Spotted indentation errors in the starter `cloudbuild-backend.yaml` and `cloudbuild-frontend.yaml` that would have failed with a parse error | Corrected the YAML, replaced the backend URL placeholder with my real Cloud Run URL, and checked that the deployment ran |
| Reviewing the GitHub Actions workflow | Found that the pipeline deployed on pull requests, built the frontend before the backend URL existed, and used outdated action versions | Split the workflow into separate `test` and `deploy` jobs, limited deploys to pushes to `main`, reordered the steps, and confirmed the test job ran on a PR |
| Diagnosing the failing CI test job | Explained from the log that `npm ci` failed because `package.json` and `package-lock.json` were out of sync | Regenerated both lock files (using Docker, since Node was not installed locally) and committed them together |
| Catching a typo | Noticed from a screenshot that my config file was named `vite.congif.js` | Renamed it to `vite.config.js` and committed the fix |
| Improving the Dockerfiles | Suggested Node 20, `npm ci`, a non-root user, and `.dockerignore` files | Built both images locally to confirm they worked, and moved the `.dockerignore` files to the correct folders after I put them in nested ones |
| Reading a Jest failure | Identified from the CI log that `api.test.js` imported `../server` when `server.js` is in the same folder | Changed the import to `./server`, then ran the tests myself to confirm they passed |
| Building the recipe search feature | Helped design the filter function, the search box, and six unit tests | Tried the feature in the browser with my own recipes and ran the tests before committing |
| Learning the Git workflow | Walked me through branches, commits, and pull requests step by step, and helped write the PR descriptions | Created each branch, resolved path errors myself, and merged the pull requests after the checks passed |
| Planning and documentation | Helped turn my notes into a full project proposal and a more detailed README | Edited both so they matched what I actually built, and removed anything I hadn't done |

| Task | How AI helped | What I checked or changed myself |
|---|---|---|
| CI pipeline failures | Explained the `npm ci` error caused by `package-lock.json` being out of sync with `package.json` | Regenerated the lock files with Docker and confirmed the CI test job installed correctly |
| Workflow design | Pointed out that the original workflow could deploy on pull requests and built the frontend before the backend URL existed | Split it into separate test and deploy jobs and reordered the steps |
| Backend test failure | Helped read the Jest log and identify the wrong `require('../server')` path | Fixed the import and ran the tests myself |
|

**Reflection:** AI sped up development and made unfamiliar tools easier to understand, especially when reading error messages. It was not always right the first time. File paths, folder locations, and tool versions often needed to be checked against the real project, which is why testing and reading the actual output remained essential.

## Challenges and Lessons Learned

| Challenge | What happened | How it was solved |
|---|---|---|
| Out-of-sync lock files | `npm ci` failed in CI because `package.json` listed packages missing from `package-lock.json` | Regenerated the lock files with `npm install` (run through Docker) and committed them together |
| Misspelled config file | `vite.congif.js` was ignored by Vite | Renamed it to `vite.config.js` |
| Pipeline deployed on pull requests | The original workflow ran the deploy steps for PRs | Split into `test` and `deploy` jobs, with deploy limited to pushes to `main` |
| Wrong build order | The frontend was built before the backend URL existed | Deploy the backend first, read its URL, then build the frontend |
| Wrong test import path | Backend tests failed with `Cannot find module '../server'` | Changed the import to `./server` |
| Local tooling | `npm` was not installed locally and Docker Desktop was not running | Ran Node commands inside Docker and started Docker Desktop first |
| Nested folders | `.dockerignore` files were created inside duplicate subfolders | Moved them next to their Dockerfiles |

**Lessons learned**
- Automated tests are only useful if they actually run in CI. Several problems stayed hidden until the pipeline ran.
- Commit `package.json` and `package-lock.json` together.
- Small branches and pull requests make changes easy to review and easy to undo.
- Check paths and folder locations before assuming code is wrong.

## Project Status and Roadmap

**Status:** MVP completed. [Update this to describe the current state of the deployment.]

**Completed**
- React frontend and Node.js/Express backend
- Create, view, and search recipes
- Docker containerization and Docker Compose
- Backend tests and frontend unit tests
- GitHub Actions CI/CD pipeline
- Cloud Run deployment attempt, with the live URL above
- Git workflow with feature branches and pull requests

**Roadmap**
- AI-powered recipe recommendations
- Edit and delete recipes from the interface
- Persistent database storage
- Component-level frontend tests
- User accounts, favorites, and ratings
- Improved UI and mobile layout

## Planning and Documentation

- **Jira:** epics, user stories, and sprint planning, with completed work tracked in the board. (https://bmcu.atlassian.net/jira/software/projects/RSA/boards/2/backlog?selectedIssue=RSA-5)
- **Confluence:** project proposal, progress and decisions, and an AI usage log. (https://bmcu.atlassian.net/wiki/x/EYAH)

- Deployment verification update.
