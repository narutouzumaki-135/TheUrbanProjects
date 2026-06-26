## Goal

Let the navbar sit directly on the hero with no chips or background plates, so it blends into the page.

## Changes (mobile, `src/routes/index.tsx` → `Nav`)

1. **Logo** — Remove the cream pill wrapper (`bg-urban-cream`, ring, shadow). Render the logo image on its own. Keep the larger `h-7` size so it stays readable.
2. **Hamburger button** — Drop `bg-white/10`, `ring-1 ring-white/25`, and `backdrop-blur-sm`. Keep the 44px tap area (`h-11 w-11`) and white icon so only the icon shows.
3. **JOIN pill** — Keep as-is (solid red pill is the intentional CTA accent against the transparent bar).
4. **Dropdown panel** — Keep the dark blurred panel when open so links stay legible while the menu is expanded. No change.
5. **Desktop** — Already transparent; no change.

## Risk

The logo currently appears invisible against the hero, which is why we added the cream chip. Going fully transparent will only look good if the logo art itself has enough contrast on the dark hero. If it disappears again, the fix will be to swap to a light/white version of the logo asset rather than reintroducing a background chip.
