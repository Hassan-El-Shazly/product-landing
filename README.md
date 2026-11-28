# FizzUp - product landing page

A one-page site for a made-up sparkling soda brand. I built it as a front-end practice project to learn how far plain HTML, CSS and a little JavaScript can go without a single image for the product.

**Live demo:** https://hassan-el-shazly.github.io/product-landing/

![Screenshot of the FizzUp landing page: the big headline and the soda can drawn in CSS](screenshot.jpg)

## The idea

FizzUp does not exist. The brand, the flavors, the label numbers and the price are all invented for this project.

The page sells one product with one idea: "real juice, less sugar, more bubbles". Everything on it points at that - a bold headline, a can you can look at, three flavors to pick from, and a label you can read.

## What problem it solves

A product landing page has to answer four questions fast, before the visitor scrolls away:

1. What is this? - the headline and the can, in the first screen.
2. Why should I care? - "20% real fruit juice, 40% less sugar".
3. Which one do I want? - a flavor picker that recolors the whole page, so each flavor feels different.
4. What do I do next? - a single button, repeated in the navbar.

The page also has to stay light. The can is drawn with CSS instead of a photo, so the most important visual costs no download at all.

## Tech used

- **HTML5** - semantic sections (`header`, `section`, `figure`, `table`), no frameworks.
- **CSS3** - custom properties for the color themes, grid and flexbox for the layout, keyframes for the floating can, the bubbles and the marquee.
- **JavaScript (about 40 lines)** - the flavor picker, the mobile menu and the scroll reveal. No libraries, no build step.
- **GitHub Pages** - hosting, straight from the `main` branch.

## How to run it

There is nothing to install and nothing to build.

```bash
git clone https://github.com/Hassan-El-Shazly/product-landing.git
cd product-landing
```

Then open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## How it works

- **One attribute, three themes.** Each flavor button sets `data-flavor` on `<html>`. Four CSS variables change with it (`html[data-flavor='citrus'] { ... }`), and every color on the page follows: background, accents, the can, the button shadows.
- **The can is CSS only.** A few divs with `border-radius`, gradients and `box-shadow` make the body, the rim and the shine.
- **The flavor text has one home.** The big word, the can label and the description all live in `data-` attributes on each button, so the HTML is the only place they are written.
- **Accessibility.** The flavor group is a `role="group"` with `aria-pressed` on the chosen button, decorative parts are `aria-hidden`, and `prefers-reduced-motion` turns the animations off.
- **Responsive.** The layout folds to one column on phones, with a small menu button.

## What I learned

- How far CSS custom properties go: a whole theme change with one attribute and no JavaScript for the colors.
- Drawing shapes with CSS instead of shipping an image, and when an image is still the better answer.
- Keeping the number of moving parts small: three short JavaScript behaviors, each with one job.

## Credits

- Photos from [Unsplash](https://unsplash.com), free to use under the [Unsplash License](https://unsplash.com/license).
- Fonts: Anton and Manrope, from Google Fonts.

Built by [Hassan El Shazly](https://hassan-el-shazly.github.io) as a learning project.
