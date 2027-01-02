---
name: sikshit-frontend-structure
description: Use when adding, moving or reviewing any file in client/src of the sikshitBharat repo, to decide which folder it belongs in and what it may import.
---

# Sikshit Bharat frontend structure

The client is organised by feature. Everything for the student side lives in `features/student/`, and nowhere else. Auth is global: it lives in `features/auth/` and serves every role. Stack: React 19, Vite, plain JavaScript (no TypeScript), Tailwind 4, shadcn, Redux Toolkit with RTK Query, react-router 7, Clerk.

## Before you start

1. Read "Where code goes" in `CONTRIBUTING.md`. If it disagrees with this skill, follow `CONTRIBUTING.md` and tell the user about the difference.
2. Look at what exists in `client/src` now. The tree below is the target, so some folders may not exist yet.
3. For student screens, read `docs/student-screens.md` for the current steps and field rules.
4. If the user asked only for advice or a plan, do not change files. Existing files are moved only when the user asks for that.

## Target tree

```
client/src/
├── main.jsx             entry point: error boundary, router and providers
├── App.jsx              every route, as <Routes> and <Route>
├── store/               configureStore + the one RTK Query API
├── pages/               only pages that belong to no feature: Home, NotFound
├── features/
│   ├── landingPage/     landing page sections and their content
│   ├── auth/            GLOBAL, for every role: sign in, verify mobile, account, Clerk token
│   ├── student/         ALL student code, see below
│   ├── donor/
│   ├── verification/    verifier screens
│   └── admin/
└── shared/              only code used by two or more features
    ├── components/ui/      shadcn components
    ├── components/form/    form inputs that auth also uses
    ├── components/layout/  site header and footer
    ├── components/common/  button, card, notice and small text, container, eyebrow
    └── lib/
```

Everything a student sees or uses goes here:

```
features/student/
├── api.js           every student endpoint (RTK Query)
├── slice.js         only what the server does not have yet, such as answers given before sign-up
├── eligibility/     welcome, eligibility check, not eligible, no institute, waitlist,
│                    and StudentSignIn and StudentVerifyMobile, which add student details to auth
├── application/     the application form: steps/, pages/, components/, data/, lib/
├── dashboard/       after approval: home, progress, monthly update, exam result, funding
├── components/      used by several student areas: form/, layout/, common/
├── data/            screens (each page's title and step), options, navigation, status labels
├── hooks/           useStudent: the signed-in student and application, ready for the screens
└── lib/             mappers.js is the only file that translates between API and form values
```

Inside any other feature, create only what is needed:

```
features/<name>/
├── api.js         RTK Query endpoints, added with api.injectEndpoints()
├── slice.js       only for state the server does not own
├── pages/         routed pages of this feature
├── components/    used only by this feature
├── hooks/
└── data/          static content such as labels and options
```

`features/student/application/steps/` has one file per form step: Consent, AboutYou, School, CourseFee, Documents, Story, Review.

## Where does a new file go?

Take the first line that matches:

1. A shadcn component: run `npm --prefix client run ui:add -- <name>` from the repo root. It goes in `shared/components/ui/`.
2. Sign in, OTP, session or account code: `features/auth/`, written for every role. A role passes its own paths, text and extra content as props or children. Never put student, donor or other role-specific code here.
3. Anything for students: inside `features/student/`, never in `shared/`, `store/` or `client/src/pages/`.
   - A form step: `application/steps/`.
   - Another routed page: `pages/` in its area (`eligibility/`, `application/` or `dashboard/`). Add its path to `App.jsx`, and its title and step to `data/screens.js`.
   - Used by one area: inside that area.
   - Used by several areas: `components/`, `data/`, `hooks/` or `lib/` directly under `features/student/`. Form inputs go in `components/form/`.
4. A routed page of another feature: `features/<name>/pages/`. Never put it in `client/src/pages/`.
5. A call to the backend: `features/<name>/api.js`.
6. Anything used by one feature: inside that feature.
7. Anything used by two or more features: `shared/`. When a feature such as donor needs a student component, move that component to `shared/` then, not before.

If no feature fits, name the new feature after the business area, using the matching folder name in `server/src/modules/` when there is one. Tell the user which name you chose.

## Import rules

- Use the `@/` alias across folders. Relative imports are fine inside one feature.
- `shared/` never imports from `features/` or `pages/`.
- A feature does not import another feature's components, pages or slice. It may use the query hooks exported from another feature's `api.js`. If it needs a component, move that component to `shared/`.
- `features/auth/` is the exception: any feature may import its pages, hooks and `slice.js`. Auth itself imports only from `shared/` and `store/`, never from another feature.
- `App.jsx` imports pages and layouts and holds every route. There is no `routes/` folder. Only `main.jsx` imports `App.jsx`.
- `store/index.js` imports each feature's `slice.js`.
- Student areas do not import each other's files. If two areas need the same code, move it up to `features/student/`.

## Data and state

- There is one RTK Query API, in `store/api.js`. Do not create a second one, and do not call `fetch` or axios from components. `features/donor/api.js` is the example to copy.
- Use a slice only for state the server does not own, such as unsaved multi-step form values. Register it in `store/index.js`.
- `data/` holds static content only, never sample records.

## Pages and layout

- A page connects data to components and stays short. Form markup goes in a step or component.
- Do not repeat the header, sidebar and page shell in every page. Use one layout component with nested routes and `<Outlet />`. The student layouts read each page's title and step from `features/student/data/screens.js`.
- Define the list of application steps once in `features/student/application/` and use it for the sidebar, the home screen and back/next navigation.

## Naming

- Feature folders and most files: camelCase (`landingPage/`, `heroSection.jsx`).
- Keep the names of existing PascalCase files such as `Home.jsx` and `AuthTokenBridge.jsx`.
- Component names in code: PascalCase. Hooks start with `use`.

## Do not

- Create empty files or folders ahead of time.
- Add TypeScript, a second state library or a new top-level folder in `client/src/` without asking.
- Mix file moves with behaviour changes in one commit.

## Check before finishing

1. Every new file matches the "Where does a new file go?" list.
2. No import breaks the import rules, and moved files have no old import paths left.
3. If code changed, run `npm run check` from the repo root (lint, format check, client build) and report the result.
4. Tell the user which files were added or moved, and where.
