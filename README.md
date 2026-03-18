# Next.js Boilerplate

A simple, clean Next.js starter with TypeScript, Tailwind CSS, ESLint, Prettier, and Husky pre-commit hooks.

## Stack

- **Next.js 14** — App Router
- **TypeScript** — Type safety
- **Tailwind CSS** — Utility-first styling
- **ESLint** — Code linting
- **Prettier** — Code formatting
- **Husky + lint-staged** — Pre-commit hooks

## Folder Structure

```
src/
├── app/
│   ├── globals.css      # Global styles (Tailwind)
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
└── components/
    └── Button.tsx       # Example component
```

## Getting Started

### 1. Clone & install

```bash
git clone https://github.com/your-username/nextjs-boilerplate.git
cd nextjs-boilerplate
npm install
```

### 2. Set up Husky (pre-commit hooks)

```bash
npm run prepare
```

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Script                 | Description                      |
| ---------------------- | -------------------------------- |
| `npm run dev`          | Start development server         |
| `npm run build`        | Build for production             |
| `npm run start`        | Start production server          |
| `npm run lint`         | Run ESLint                       |
| `npm run lint:fix`     | Auto-fix lint errors             |
| `npm run format`       | Format all files with Prettier   |
| `npm run format:check` | Check formatting without writing |

## Pre-commit Hook

Every time you run `git commit`, Husky will automatically:

1. Run **ESLint** and auto-fix issues on staged `.ts` / `.tsx` files
2. Run **Prettier** to format staged files

If there are unfixable errors, the commit will be **blocked** until you fix them.
