# Brightside — Week 3 JavaScript Interactivity

A responsive landing page enhanced with plain JavaScript.

## Files
- `index.html` — semantic page structure and interactive elements
- `styles.css` — responsive styling, states, and reduced-motion support
- `script.js` — mobile navigation, form validation, dynamic feedback, and current year
- `REPORT.docx` — technical report for the Week 3 task

## Run locally
Open `index.html` in a modern browser. No build tools, dependencies, or server are required.

## Interactive features
1. Responsive navigation menu toggles on mobile, updates `aria-expanded`, closes after navigation, and supports Escape.
2. Contact form validates name, email, and message fields on blur and submit.
3. Error text, invalid field styling, focus handling, and a live status message provide feedback.
4. Footer year updates automatically.

## Testing checklist
- [ ] Open the page at desktop, tablet, and mobile widths.
- [ ] At mobile width, open and close the navigation menu.
- [ ] Confirm the menu closes after choosing a link and with Escape.
- [ ] Submit the form empty and verify validation messages.
- [ ] Enter an invalid email and short message and verify errors.
- [ ] Submit valid values and verify the success/demo message.
- [ ] Check keyboard navigation and visible focus indicators.

## Important note
The contact form is front-end only. It validates input and displays a confirmation message but does not send or store submissions because no backend/API endpoint is configured.
