Inline logo lockup — use this in UIs instead of the .svg files so the wordmark renders in real Playfair/Nunito. Geometry mirrors the canonical files in `assets/` (official SVGs use `<text>` + webfonts, so inside `<img>` they fall back to Georgia — fine for print/handoff, not for live UI).

```jsx
<Logo brand="collective" height={44} />
<Logo brand="crm" tone="dark" />
<Logo kind="mark" height={56} />
<Logo kind="stacked" height={120} />
```

brand picks the lockup (company vs product — never cross surfaces); tone="dark" for deep-plum backgrounds. Never recolor the framed-P mark itself.
