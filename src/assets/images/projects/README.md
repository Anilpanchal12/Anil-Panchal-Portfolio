# Project Images & Screenshots

Place your real project screenshots in this folder (JPG, JPEG, PNG, or WebP).
Use descriptive lowercase filenames, for example:

- `car-price-predictor.webp`
- `car-price-predictor-form.webp`
- `foodexpress-dashboard.webp`
- `foodexpress-tracking.webp`

## How to add images to a project

1. Drop your image files into this folder (`src/assets/images/projects/`).
2. Import them at the top of `src/data/projects.js`:

```js
import carCover from '../assets/images/projects/car-price-predictor.webp';
import carForm from '../assets/images/projects/car-price-predictor-form.webp';
```

3. Assign the cover image and optional screenshots array on that project object:

```js
image: carCover,
imageAlt: 'Second-Hand Car Price Predictor dashboard interface',
imageCaption: 'Prediction dashboard showing INR resale estimate',
screenshots: [
  {
    src: carForm,
    alt: 'Vehicle input form in Second-Hand Car Price Predictor',
    caption: 'Interactive input form for brand, model, year, and fuel type',
  },
],
```

- You may also pass plain imported image variables in `screenshots` (e.g. `[carForm]`) if you don't need custom captions.
- Remove an entry or leave `image: ''` / `screenshots: []` to fall back cleanly to the designed editorial schematic on the card.
- Avoid remote URLs — local ES imports are bundled and optimized automatically by Vite.
