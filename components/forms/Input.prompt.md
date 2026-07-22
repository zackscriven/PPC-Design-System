Form inputs for funnel and application pages; plum focus ring, Nunito labels.

```jsx
<Input label="First name" placeholder="Your name" />
<Input label="Phone" optional hint="Only if you'd like a text back" />
<Input as="textarea" label="Message" />
<ConsentCheckbox>I consent to receive non-marketing text messages from Private Practice Collective LLC…</ConsentCheckbox>
```

Consent checkboxes ship unchecked, always two separate ones (non-marketing + marketing) on lead forms — A2P requirement.
