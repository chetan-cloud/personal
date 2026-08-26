# Personal website

A minimal black-and-white resume site and photography gallery built with plain HTML and CSS.

## Preview

Open `index.html` directly, or serve the directory locally:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Add your photographs

Place images in an `images/` folder. In `photos/index.html`, replace a placeholder such as:

```html
<div class="empty-photo">Photograph 01</div>
```

with:

```html
<img src="../images/photo-name.jpg" alt="Describe the photograph" />
```

Update the title, year, biography, location, and contact email in `index.html`.
