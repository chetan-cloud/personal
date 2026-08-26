# Personal website

A minimal black-and-white portfolio and photography gallery built with plain HTML, CSS, and JavaScript.

## Preview

Open `index.html` directly, or serve the directory locally:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Add your photographs

Place images in an `images/` folder. In `index.html`, replace a placeholder such as:

```html
<div class="placeholder image-1" role="img" aria-label="..."></div>
```

with:

```html
<img class="placeholder" src="images/photo-name.jpg" alt="Describe the photograph" />
```

Update the title, year, biography, location, and contact email in `index.html`.
