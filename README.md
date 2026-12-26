# Smart Campus Service Management

`React` `TypeScript` `Firebase Authentication` `Cloud Firestore` `Vite`

When a classroom projector breaks, reporting it is only half the problem. Students also need to know who’s working on it and when it’s fixed. I built Smart Campus to keep everyone looking at the same request.

[Open the app](https://campus-fdb87.web.app/) · [Explore the walkthrough without signing in](https://shreyank-parmar.vercel.app/projects/smart-campus)

![Smart Campus service request interface](https://raw.githubusercontent.com/Shreyank5478/portfolio/main/public/previews/campusserve.webp)

## How a repair moves through the app

| Student | Technician | Administrator |
| --- | --- | --- |
| Reports an issue with its location and tracks progress. | Picks up a request, updates its status and records the resolution. | Reviews the queue and assigns work to staff. |

## A bug I fixed

New requests briefly appeared twice. React added a ticket after submission, then the Firestore listener added it again. [Removing the manual update](https://github.com/Shreyank5478/Smart-Campus-Service-Management/commit/2b7086f9f39dc84d4e390ca8103b7c96a866732b) gave the list a single source of updates.

### Run the regression test without a Firebase account

From the repository root, run:

```bash
npm ci
npm test
```

The [component test](src/App.test.tsx#L27-L45) simulates a Firestore update arriving before the form finishes submitting. It then sends the same update again. The student should see one matching request, even when the snapshot includes a second student’s ticket.

The test also checks that the listener is removed when the component closes. It uses mock Firebase data, so it doesn’t verify production Firestore permissions.

## Tech stack

- **Frontend:** React 18 + Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Backend & DB:** Firebase Auth + Cloud Firestore
- **Hosting:** Firebase Hosting

---

## Local setup

If you want to run this locally or contribute to the project:

### 1. Clone & Install
```bash
git clone https://github.com/Shreyank5478/Smart-Campus-Service-Management.git
cd Smart-Campus-Service-Management
npm install
```

### 2. Configure Firebase
1. Create a project in the [Firebase Console](https://console.firebase.google.com/).
2. Enable Authentication (Email/Password), Firestore Database, and Storage.
3. Copy `.env.example` to `.env` and fill in the `VITE_FIREBASE_*` settings from your Firebase web app.
4. Use an isolated test project with sample data. Before a real rollout, restrict role assignment and request updates in [Firestore rules](firestore.rules) and test permissions for each role.

### 3. Run the App
```bash
npm run dev
```
Open the local URL displayed by Vite in the terminal.

---

Found a bug or want to suggest a feature? Open an issue on this repository!