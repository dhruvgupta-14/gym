# TSG Gym · IIT Kharagpur

A responsive, animated frontend for the **Technology Students' Gymkhana (TSG) gym portal** at IIT Kharagpur. Members can browse daily workout slots, read the gym rules, check notices, contact the team and manage their profile.

Built with **React 18, Vite, Tailwind CSS and shadcn/ui**. Includes light and dark themes.

> This is a frontend-only project. Forms (login, signup, profile, contact) run in demo mode with simulated requests, ready to be wired to a backend.

![Home page (dark mode)](docs/screenshots/home-hero.png)

## Features

- **Animated hero**: typewriter headline that cycles words, a slow background zoom, floating gradient blobs, staggered entrance animations and a scroll cue.
- **Slot carousel**: loops endlessly with the active card centred, autoplays and pauses on hover, focus or when off-screen, and supports swipe, arrow keys and clickable dots. Each slot shows a live seat meter and its availability.
- **Scroll-reveal animations**: a lightweight `IntersectionObserver` hook with no animation library.
- **Light / dark mode**: follows the system preference, is remembered in `localStorage`, and loads without a flash of the wrong theme.
- **Responsive layout**: sticky glass navbar, slide-in mobile drawer, and an account sidebar that turns into scrollable tabs on small screens.
- **Pages**: Home, Rules, Notices (timeline), Contact (floating-label form), Login, Signup, Edit Profile, Change Password (strength meter), "Coming soon" placeholders and a custom 404 page.
- **Accessibility**: semantic landmarks, labelled controls, visible focus rings, `aria-*` on interactive widgets, and `prefers-reduced-motion` support.
- **Optional reCAPTCHA** on the login page, enabled through an environment variable.

## Screenshots

| Slots carousel | Rules |
| --- | --- |
| ![Slots](docs/screenshots/slots.png) | ![Rules](docs/screenshots/rules.png) |
| **Login** | **Edit profile** |
| ![Login](docs/screenshots/login.png) | ![Profile](docs/screenshots/profile.png) |

| Contact | Mobile | Mobile menu |
| --- | --- | --- |
| ![Contact](docs/screenshots/contact.png) | ![Mobile home](docs/screenshots/mobile-home.png) | ![Mobile menu](docs/screenshots/mobile-menu.png) |

## Tech stack

| | |
| --- | --- |
| Framework | [React 18](https://react.dev) + [Vite 5](https://vitejs.dev) |
| Routing | [React Router 6](https://reactrouter.com) |
| Styling | [Tailwind CSS 3](https://tailwindcss.com) + `tailwindcss-animate` |
| UI primitives | [shadcn/ui](https://ui.shadcn.com) (Radix UI) |
| Icons | [lucide-react](https://lucide.dev), [react-icons](https://react-icons.github.io/react-icons/) |

## Getting started

Requires **Node.js 18+**.

```bash
git clone https://github.com/dhruvgupta-14/gym.git
cd gym
npm install
npm run dev
```

Then open <http://localhost:5173>.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

### Environment variables

Copy `.env.example` to `.env` to set optional values:

| Variable | Description |
| --- | --- |
| `VITE_RECAPTCHA_SITE_KEY` | Google reCAPTCHA v2 site key. If it's not set, the CAPTCHA is hidden. |

## Project structure

```
src/
├── components/ui/   # shadcn/ui primitives (button, popover, avatar, …)
├── data/            # Static content: slots, rules, notices, links, dropdown options
├── hooks/           # useInView (scroll reveal), useTheme (dark mode)
├── lib/             # cn() class-name helper
├── page/            # Route-level pages
│   └── auth/        # Login, Signup and their shared AuthShell
├── shared/          # Layout, Navbar, Footer, Hero, SlotCarousel, Reveal, Toast, …
├── App.jsx          # Routes
├── index.css        # Theme tokens, component classes, animations
└── main.jsx
```

All page content (slots, rules, notices, departments, halls…) lives in `src/data/`. To connect a backend, swap those modules for API calls.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home: hero, slot carousel, rules preview |
| `/rules` | All gym rules |
| `/notice` | Notices timeline |
| `/contact` | Contact details and message form |
| `/login`, `/signup` | Authentication |
| `/user/editProfile` | Edit profile |
| `/user/changePassword` | Change password |
| `/user/membership/*`, `/user/printCard`, `/user/slotChange` | Coming soon |
| `*` | 404 |

## Deployment

The app builds to a static site in `dist/`. Because it uses client-side routing, configure your host to rewrite all paths to `index.html`. For example, on Vercel add a `vercel.json` with `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }`, or on Netlify add `/* /index.html 200` to `public/_redirects`.

## Roadmap

- [ ] Connect authentication and slot booking to a backend API
- [ ] Membership forms, iCard printing and slot-change requests
- [ ] Admin dashboard for publishing notices and managing slots

## Acknowledgements

Logos and campus imagery belong to the Technology Students' Gymkhana and IIT Kharagpur.
