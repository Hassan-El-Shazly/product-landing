# FizzUp - product landing page

A one-page site for a made-up sparkling soda, built to practise HTML, CSS and a little JavaScript. The can is drawn in CSS, so the page needs no product photo at all.

**Live:** https://hassan-el-shazly.github.io/product-landing/

![Screenshot: the FizzUp headline and the soda can](screenshot.jpg)

FizzUp isn't a real brand. The name, the flavors, the label numbers and the price are all made up.

## What's on the page
- A bold headline and the can, in the first screen
- Three flavors. Picking one sets `data-flavor` on `<html>`, and four CSS variables recolor the whole page, the can included
- A label table, a scrolling marquee and a mobile menu
- Semantic HTML, `aria-pressed` on the flavor buttons, and `prefers-reduced-motion` turns the animations off

## How to run it

Open `index.html` in a browser, or:

```bash
git clone https://github.com/Hassan-El-Shazly/product-landing.git
cd product-landing
python3 -m http.server 8000
```

## Credits
Photos from [Unsplash](https://unsplash.com). Fonts: Anton and Manrope, from Google Fonts.
