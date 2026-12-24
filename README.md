# The Art of Alignment

An accessible, multi-page educational website about foot and ankle health for dancers. Built with semantic HTML, modern CSS, and a small amount of vanilla JavaScript—no build step or framework required.

## Preview locally

From the project directory, run:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## GitHub Pages

The site uses relative URLs and can be deployed directly from the repository root. In the repository settings, open **Pages**, choose **Deploy from a branch**, and select the root of the desired branch.

## Project structure

- `index.html` — home
- `anatomy.html` — anatomy and biomechanics
- `injuries.html` — common injuries and warning signs
- `exercises.html` — movement preparation and prevention
- `research.html` — research literacy and authoritative resources
- `about.html` — mission, scope, and help-finding guidance
- `assets/js/content.js` — structured educational content
- `assets/js/app.js` — shared site header, footer, and page rendering
- `assets/css/styles.css` — responsive design system
- `assets/js/media.js` — licensed image placements, enlargement viewer, and visible credits
- `public/images/` — locally stored dance photography, anatomy plates, and injury images
- `image-credits.json` — original source, creator, license, attribution, and changes for every image

## Image sources and remaining photography

The site uses Pexels dance photography and licensed OpenStax, Gray’s Anatomy, Sobotta, and clinical images from Wikimedia Commons. Each image retains its own license, recorded in `image-credits.json` and shown in the website’s expandable footer credits. Medical diagrams keep their original labels and can be enlarged. The anatomy orientation controls filter the structure list; published reference plates retain their original labeled orientations rather than being relabeled as different views. Hotspots use only identified atlas landmarks.

Five exercise demonstrations still need original photographs: tripod-foot awareness, slow parallel calf raise, single-leg balance map, knee-to-wall ankle glide, and landing rehearsal. The website marks each photograph space explicitly. See [the photography brief](public/images/exercises/PHOTO-BRIEF.md) for the required starting/ending positions and framing. No unrelated stock fitness photo is used as an exercise demonstration.

The image update was checked in Chrome at desktop (1440px) and mobile (390px) widths. All six pages, locally stored images, anatomy view/layer controls, image enlargement, dance movement tabs, glossary search, and image credits were reviewed. No external image hotlinks or generated anatomical artwork are used.

## Important note

This project is educational and is not a substitute for individualized medical care. Exercise descriptions are intentionally conservative and include stop criteria. Anyone with pain, injury, or health concerns should consult a qualified healthcare professional.
