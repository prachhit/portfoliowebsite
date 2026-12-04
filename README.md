# Prachhit Shah — Personal Portfolio

A responsive, single-page personal portfolio built with plain HTML, CSS and JavaScript.

## Included
- Responsive glassmorphism hero with an interactive Dairy Management / CareerPath showcase and a secondary CSS 3D PS prism
- Theme-aware project preview concepts, GitHub card, technology badges and social profile links
- Six persistent color themes with a floating appearance control center and quick dark/light toggle
- Responsive navigation with active section indicators and mobile layout
- “Beyond the Screen” photo journal with category filters, a keyboard/touch lightbox and local gallery assets
- Seven selectable canvas cursor effects (Plasma Trail by default), with touch-device and reduced-motion support
- Pointer-reactive 3D prism, project-card tilt and scroll parallax
- Theme-aware glass styling, navigation, project cards, buttons, hero prism and cursor glow
- GitHub profile card and repository cards for CareerPath, MediCare, Plant Disease Detection, WildEye Animal Detector and Five Queen Puzzle
- Dairy Management System project card with the supplied technology and workflow details
- Scroll reveal animations
- Project detail modal previews
- Touch-device and reduced-motion support, plus basic SEO metadata

## Run locally
No build tools or package installation required.

1. Extract the ZIP.
2. Open `index.html` in a browser.

For a local development server, run from this folder:
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.

## Personalise before publishing
Search in `index.html` and replace:
- `YOUR_EMAIL@example.com` with your real email address.
- Project descriptions if you want more precise wording.
- Add your GitHub, LinkedIn and other social links.
- Replace the clearly labeled illustrative project previews with genuine app screenshots when available.
- Add a CV file and download link only if you decide to offer a CV download later; the CV control is currently omitted.
- Add the Dairy Management System repository URL when available.
- Add a project description and source files to the Five Queen Puzzle repository before publishing a project summary.
- Update the education / journey section with your real school, course and dates.
- Add photographs to `assets/gallery/`, then duplicate a `.gallery-card` in the gallery section of `index.html`. Update its image path, intrinsic `width` and `height`, alt text, visible title/category label, `data-gallery-title`, `data-gallery-caption`, and `data-category` (`places`, `nature`, `personal`, or `creative`). The gallery filter and lightbox include new cards automatically.

## Deploy
You can publish this static site using GitHub Pages, Netlify, Vercel or any standard web host. Upload the contents of this folder (not the ZIP itself) to the hosting provider.

## Important
The project visuals in this starter are CSS-built illustrative previews, not screenshots of your running apps. The project detail modals are local portfolio previews; real external live demos and source links should be added once you provide those URLs.
