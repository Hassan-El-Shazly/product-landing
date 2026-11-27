# FizzUp - product landing page

A practice project for learning HTML and CSS. FizzUp is a made-up soda brand; the numbers on the label are sample values.

**Live:** https://hassan-el-shazly.github.io/product-landing/

![Screenshot of the FizzUp landing page: the headline and the CSS-only can](screenshot.jpg)

## What is in it
- A can drawn with CSS only (shapes, `border-radius`, `box-shadow`, a floating animation)
- A flavor picker: three buttons re-color the whole page
- Scrolling marquee strip (a CSS animation, no JavaScript)
- Photo section with offset "sticker" shadows
- A nutrition-style label built with an HTML `<table>`
- Responsive layout with a mobile menu, respects `prefers-reduced-motion`
- The flavor buttons expose the chosen one with `aria-pressed` for screen readers

## What it teaches
- CSS custom properties: `html[data-flavor='citrus']` swaps four variables and everything follows
- Keyframe animations (float, bubbles, marquee) and `transform`
- Grid and flexbox, and when to use a table for real tabular data
- JavaScript basics: `dataset`, `classList`, event listeners, `IntersectionObserver`

## Credits
Photos from [Unsplash](https://unsplash.com), free to use under the [Unsplash License](https://unsplash.com/license). Fonts: Anton and Manrope from Google Fonts.

Built by Hassan El Shazly as a learning project.
