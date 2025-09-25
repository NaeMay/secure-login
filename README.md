# secure-login
“Secure Login Demo for Patriot-Security-AI”

## Description
Developed the **Basic Login Form with Mock Encryption (Secure Login Demo)** as part of freeCodeCamp’s Front End Development Libraries certification. This HTML/CSS/JavaScript project demonstrates a secure login interface for **PatriotSecurity AI**, featuring mock encryption (Base64 with string reversal), a password strength indicator, a text-based CAPTCHA, and a mock backend for authentication. The form uses a patriotic color scheme (MAGA red `#b22234`, blue `#3c3b6e`, gold `#feac32`, dark green `#00471b` for accents) with a futuristic glitch effect on the logo and titles, a Pixabay background (`https://cdn.pixabay.com/photo/2016/11/29/09/16/architecture-1868667_1280.jpg`), and aligns with my **PatriotPlates AI & PatriotSecurity AI Interactive Menu**, **Technology Industry Growth Bar Chart**, and **Top 100 Movies Treemap** projects for the 2026 launch. Inspired by Donald Trump’s no-tax-on-tips policy, Elon Musk’s AI innovation with xAI, and Gordon Ramsay’s pursuit of excellence, this project complements my roles as a **Front-End Developer**, **FoodTech Entrepreneur**, and **Cybersecurity Analyst** in **West Columbia, SC** (flexible for **Miami or Tampa, FL**). It integrates with my Stratford Cooking and Catering Diploma with Highest Honors and adheres to WCAG 2.1 Level AA accessibility standards.

## Features
- **Login Form**: Accepts username, password, and CAPTCHA inputs with XSS sanitization to prevent invalid characters.
- **Mock Encryption**: Simulates encryption using Base64 encoding and string reversal, with delayed decryption feedback.
- **Password Strength Indicator**: Displays real-time password strength (Weak, Medium, Strong) based on length and character types.
- **Text-Based CAPTCHA**: Requires users to enter a displayed number (e.g., “42”) with a refresh button for new challenges.
- **Mock Backend**: Simulates server authentication with a 2-second delay, validating against a mock user (username: “patriot”, password: “Secure123!”).
- **Patriotic Branding**: Uses MAGA red (`#b22234`) for social links and titles, blue (`#3c3b6e`) for buttons and labels, and gold (`#feac32`) for hover effects, with a glitched logo and titles, matching the **PatriotPlates AI & PatriotSecurity AI Interactive Menu**.
- **Responsive Design**: Adapts to mobile devices with media queries (`<600px`, `<400px`) for smaller fonts and padding.
- **Accessibility**: Implements ARIA attributes (e.g., `aria-live` for messages and strength updates) and keyboard navigation (Tab, Enter) for WCAG 2.1 Level AA compliance.
- **Social Integration**: Includes a footer with links to GitHub, X, LinkedIn, and freeCodeCamp profiles, styled with Font Awesome 6.5.1 icons in MAGA red, hovering to gold.
- **Synergy**: Aligns with **PatriotPlates AI & PatriotSecurity AI Interactive Menu** (e.g., Secure Login Demo as a free service), **RPG Creature Search** (cybersecurity theme), and other portfolio projects through a shared futuristic aesthetic and background.

## Achievements
- Demonstrated proficiency in HTML forms, CSS styling, and JavaScript for secure user interactions with dynamic feedback.
- Integrated advanced cybersecurity features (mock encryption, password strength, CAPTCHA, mock backend) into a user-friendly interface.
- Maintained a cohesive futuristic aesthetic with a glitched logo and Pixabay background, inspired by Trump’s no-tax-on-tips policy, Musk’s xAI leadership, and Ramsay’s culinary standards.
- Ensured accessibility for users with disabilities, leveraging my experience with Erb’s palsy.
- Strengthened portfolio for **PatriotPlates AI** and **PatriotSecurity AI** 2026 launch.

## Code Sample
Below is the `mockEncrypt` function from `script.js`, which simulates encryption for the login form (for demo purposes only):
```javascript
function mockEncrypt(password) {
  // Simulate encryption with a simple Base64 encoding (not secure, just for show)
  return btoa(password.split('').reverse().join('')); // Reverse string then encode
}
