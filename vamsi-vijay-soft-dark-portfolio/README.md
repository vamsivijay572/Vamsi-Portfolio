# Vamsi Vijay — Dark Portfolio

A clean, minimal, dark-themed portfolio built with **vanilla HTML, CSS and JavaScript**. No frameworks,
no build step. Open `index.html` in a browser, or deploy the folder as-is to any static host.

## Files

```
index.html         The full one-page site (Hero → About → Skills → Experience →
                    Projects → Process → Education → Certifications → Resume →
                    Contact → Footer)
css/style.css       Dark theme tokens, layout, subtle animations
js/script.js        Nav, scroll reveal, form validation, back-to-top
assets/images/      Your uploaded photo is already placed here as profile.jpg
assets/resume/      Drop your resume PDF here
```

## Your photo

Your uploaded photo is already in place at `assets/images/profile.jpg` and shows in the hero section.
To swap it later, just replace that file with a new image of the same name.

## Add your resume

Drop your resume PDF at:

```
assets/resume/Vamsi-Vijay-Resume.pdf
```

Both "Download Resume" buttons already point to this path.

## Personalize

Your LinkedIn, GitHub, email and phone are already wired in throughout the site.
One thing worth double-checking: the Figma link was built from the profile name you
gave ("Vamsi Kamana") as `figma.com/@vamsikamana` — confirm that's your actual
profile URL and fix it in `index.html` if not (search for `vamsikamana`).

Still to personalize:
- College name and graduation year in **Education**
- Project links (`View Details` / `GitHub`) — currently `#` placeholders

## Wire up the contact form

The form validates input and shows a success state, but doesn't send anywhere yet.
Point the `submit` handler in `js/script.js` at a service like Formspree or EmailJS,
or your own backend endpoint, to make it functional.

## Deploy

Drag the whole folder into **Netlify Drop**, run `vercel deploy`, or push to a repo
and enable **GitHub Pages**.

## Design notes

- Colors: muted charcoal-plum background `#1A1926`, dark cards `#242236`, pastel indigo/pink/sky
  accents (`#A79BF0`, `#F6A8CB`, `#7FCFE8`) popping against the dark base — rotated across
  icons, tags and buttons for variety
- Typography: Poppins (headings) + Inter (body)
- Hero photo is circular with a soft pastel gradient ring
- Soft dark theme only, no toggle
- Minimal motion: fade-in on load, scroll reveal, subtle hover states — nothing heavy
