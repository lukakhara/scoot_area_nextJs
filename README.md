# ScootArea

An electric scooter sales platform built with Next.js. Browse scooters, compare models, and view details in multiple languages.

![ScootArea screenshot](./docs/screenshot.png)

**Live demo:** [your-demo-url]([https://your-demo-url](https://scoot-area-next-js.vercel.app/en))

## Features

- Scooter catalog with detail pages
- Server-side rendering with the Next.js App Router
- Multi-language support via `next-intl`
- Fully custom UI components (no component library)
- Responsive layout for mobile and desktop

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Internationalization:** next-intl
- **Styling:** Tailwind CSS
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

```bash
git clone https://github.com/your-username/scootarea.git
cd scootarea
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   └── [locale]/        # Localized routes
├── components/          # Reusable UI components
├── i18n/                # next-intl configuration
├── messages/            # Translation files (en, ka, ...)
└── lib/                 # Helpers and utilities
```

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start the dev server     |
| `npm run build`   | Create a production build |
| `npm start`       | Run the production build |
| `npm run lint`    | Lint the codebase        |

## Roadmap

- [ ] Cart and checkout flow
- [ ] Search and filtering
- [ ] Backend API and database
- [ ] Automated tests

## Author

**Luka Kharaishvili** — Frontend developer, Tbilisi, Georgia
[GitHub]([https://github.com/your-username](https://github.com/lukakhara)) · [LinkedIn]([https://linkedin.com/in/your-profile](https://www.linkedin.com/in/luka-kharaishvili-222066289/))

## License

MIT
