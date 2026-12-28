---
name: sikshit-frontend-structure
description: Use when adding, moving or reviewing any file in client/src of the sikshitBharat repo, to decide which folder it belongs in and what it may import.
---

# Sikshit Bharat frontend structure

The client is organised by feature. Stack: React 19, Vite, plain JavaScript (no TypeScript), Tailwind 4, shadcn, Redux Toolkit with RTK Query, react-router 7, Clerk.

## Before you start

1. Read "Where code goes" in `CONTRIBUTING.md`. If it disagrees with this skill, follow `CONTRIBUTING.md` and tell the user about the difference.
2. Look at what exists in `client/src` now. The tree below is the target, so some folders may not exist yet.
3. For student screens, read `docs/student-screens.md` for the current steps and field rules.
4. If the user asked only for advice or a plan, do not change files. Existing files are moved only when the user asks for that.

## Target tree

```
client/src/
├── App.jsx, main.jsx    providers and entry point
├── routes/index.jsx     paths only, no page markup
├── store/               configureStore + the one RTK Query API
├── pages/               only pages that belong to no feature: Home, NotFound
├── features/
│   ├── landingPage/     landing page sections and their content
│   ├── auth/            Google sign-up (Clerk), mobile OTP
│   ├── eligibility/     eligibility check, not eligible, waitlist
│   ├── application/     the student application form
│   ├── student/         after approval: home, progress, funding
│   ├── donor/
│   ├── verification/    verifier screens
│   └── admin/
└── shared/
    ├── components/ui/      shadcn components
    ├── components/form/    form inputs used by several features
    ├── components/layout/  header, footer, page shells
    ├── components/common/
    ├── hooks/
    └── lib/
```

Inside a feature, create only what is needed:

```
features/<name>/
├── api.js         RTK Query endpoints, added with api.injectEndpoints()
├── slice.js       only for state the server does not own
├── pages/         routed pages of this feature
├── components/    used only by this feature
├── hooks/
└── data/          static content such as labels and options
```

`features/application/` also has `steps/`, with one file or folder per form step: consent, aboutYou, school, course, documents, story, review.

## Where does a new file go?

Take the first line that matches:

1. A shadcn component: run `npm --prefix client run ui:add -- <name>` from the repo root. It goes in `shared/components/ui/`.
2. A routed page of a feature: `features/<name>/pages/`. Never put it in `client/src/pages/`.
3. A step of the student application: `features/application/steps/`.
4. A basic form input (text input, select, checkbox, radio group, field wrapper): `shared/components/form/`.
5. A call to the backend: `features/<name>/api.js`.
6. Anything used by one feature: inside that feature.
7. Anything used by two or more features: `shared/`.

If no feature fits, name the new feature after the business area, using the matching folder name in `server/src/modules/` when there is one. Tell the user which name you chose.

## Import rules

- Use the `@/` alias across folders. Relative imports are fine inside one feature.
- `shared/` never imports from `features/`, `pages/` or `routes/`.
- A feature does not import another feature's components, pages or slice. It may use the query hooks exported from another feature's `api.js`. If it needs a component, move that component to `shared/`.
- `routes/index.jsx` imports pages. Pages and features do not import from `routes/`.

## Data and state

- There is one RTK Query API, in `store/api.js`. Do not create a second one, and do not call `fetch` or axios from components. `features/donor/api.js` is the example to copy.
- Use a slice only for state the server does not own, such as unsaved multi-step form values. Register it in `store/index.js`.
- `data/` holds static content only. Do not put sample students, fake statuses or other server data there.

## Pages and layout

- A page connects data to components and stays short. Form markup goes in a step or component.
- Do not repeat the header, sidebar and page shell in every page. Use one layout component with nested routes and `<Outlet />`.
- Define the list of application steps once in `features/application/` and use it for the sidebar, the home screen and back/next navigation.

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
