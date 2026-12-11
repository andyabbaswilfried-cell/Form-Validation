# Form Validation

A simple registration form built with HTML, CSS, and JavaScript. It provides real-time client-side validation and accessible error feedback.

## Features

- Validates an email address
- Requires a username of at least 3 characters
- Requires a password of at least 8 characters
- Confirms that both password fields match
- Displays success and error states with accessible `aria-invalid` attributes
- Announces the final submission result with an ARIA live region

## Getting Started

No build tools or dependencies are required.

1. Clone the repository.
2. Open `index.html` in a browser.

You can also serve the project locally:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project Structure

- `index.html` - Registration form markup
- `style.css` - Form layout and visual states
- `script.js` - Validation logic and form submission handling

## Validation Rules

| Field | Rule |
| --- | --- |
| Email | Must be a valid email address |
| Username | At least 3 characters |
| Password | At least 8 characters |
| Confirm password | Must match the password |